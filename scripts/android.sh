#!/usr/bin/env bash
set -euo pipefail

fail() { echo "$*" >&2; exit 1; }

windows=false
if [[ -n ${WSL_DISTRO_NAME:-} || $(uname -r) == *microsoft* ]]; then
  windows=true
fi

# Avoid the UNC working directory warning when calling cmd.exe from WSL.
windows_env() {
  (cd /mnt/c && cmd.exe /d /c "echo %$1%") | tr -d '\r'
}

configure_linux() {
  export ANDROID_HOME="${ANDROID_HOME:-${ANDROID_SDK_ROOT:-$HOME/applications/android}}"
  local jdk="/usr/lib/jvm/java-21-openjdk-$(dpkg --print-architecture)"
  if [[ -x "$jdk/bin/javac" ]]; then
    export JAVA_HOME="$jdk"
  fi
  export PATH="${JAVA_HOME:+$JAVA_HOME/bin:}$ANDROID_HOME/cmdline-tools/latest/bin:$ANDROID_HOME/platform-tools:$PATH"
}

if "$windows"; then
  configure_linux
  studio=${STUDIO_WINDOWS:-/mnt/c/Program Files/Android/Android Studio/bin/studio64.exe}
fi

configure_tools() {
  if "$windows"; then
    local sdk=${ANDROID_WINDOWS_HOME:-}
    if [[ -z "$sdk" ]] && command -v cmd.exe >/dev/null; then
      local appdata
      if appdata=$(windows_env LOCALAPPDATA); then
        sdk="$(wslpath -u "$appdata")/Android/Sdk"
      fi
    fi
    adb=${ADB_WINDOWS:-$sdk/platform-tools/adb.exe}
    emulator=${EMULATOR_WINDOWS:-$sdk/emulator/emulator.exe}
  else
    adb=${ANDROID_HOME:+$ANDROID_HOME/platform-tools/}adb
    emulator=${ANDROID_HOME:+$ANDROID_HOME/emulator/}emulator
  fi
}

setup() {
  configure_linux
  if ! javac -version 2>&1 | grep -q '^javac 21\.'; then
    sudo apt-get update
    sudo apt-get install -y openjdk-21-jdk
    configure_linux
  fi
  command -v sdkmanager >/dev/null || fail "Install Linux Android Command-line Tools in $ANDROID_HOME/cmdline-tools/latest first."
  sdkmanager --sdk_root="$ANDROID_HOME" --licenses
  sdkmanager --sdk_root="$ANDROID_HOME" platform-tools 'platforms;android-36' 'build-tools;35.0.0' 'build-tools;36.0.0'
  npm ci
  npm run android:sync
}

doctor() {
  local missing=0
  check() {
    local label=$1
    shift
    if "$@" >/dev/null 2>&1; then
      echo "[OK] $label"
    else
      echo "[MISSING] $label"
      missing=1
    fi
  }
  check 'Node.js 22+' node -e 'process.exit(Number(process.versions.node.split(".")[0]) < 22 ? 1 : 0)'
  check 'Capacitor CLI' test -x node_modules/.bin/cap
  check 'JDK 21' grep -q '^javac 21\.' <<<"$(javac -version 2>&1 || true)"
  check 'SDK Manager' command -v sdkmanager
  check 'Android SDK 36' test -f "${ANDROID_HOME:-}/platforms/android-36/android.jar"
  check 'Build Tools 35.0.0' test -x "${ANDROID_HOME:-}/build-tools/35.0.0/aapt2"
  check 'Gradle wrapper' test -x android/gradlew
  check 'ADB' command -v "$adb"
  check 'Android Emulator' command -v "$emulator"
  if "$windows"; then
    check 'Windows Android Studio' test -x "$studio"
  fi
  return "$missing"
}

start_emulator() {
  command -v "$emulator" >/dev/null || fail "Android Emulator not found. Check EMULATOR_WINDOWS."
  local avd=${AVD:-} list
  list=$("$emulator" -list-avds | tr -d '\r')
  [[ -n "$list" ]] || fail "Create a virtual device in Android Studio first."
  if [[ -z "$avd" && "$list" == *$'\n'* ]]; then
    fail "Select one with make android-emulator AVD=NAME"$'\n'"$list"
  fi
  avd=${avd:-$list}
  grep -Fxq -- "$avd" <<<"$list" || fail "Unknown AVD: $avd"
  echo "Starting $avd (log: android/emulator.log)"
  nohup "$emulator" -avd "$avd" >android/emulator.log 2>&1 </dev/null &
}

install_apk() {
  local apk=android/app/build/outputs/apk/debug/app-debug.apk
  if "$windows"; then
    local temp_dir
    temp_dir=$(windows_env TEMP)
    temp_dir=$(wslpath -u "$temp_dir")
    copy=$(mktemp --suffix=.apk "$temp_dir/firewall-XXXXXXXX")
    trap 'rm -f -- "$copy"' EXIT
    cp "$apk" "$copy"
    apk=$(wslpath -w "$copy")
  fi
  "$adb" "${target[@]}" install -r "$apk"
}

case "$1" in
  setup) setup; exit ;;
  debug) exec npm run android:debug ;;
  clean) cd android; exec ./gradlew clean ;;
  open)
    if "$windows"; then
      [[ -x "$studio" ]] || fail "Set STUDIO_WINDOWS to the WSL path of studio64.exe."
      project=$(wslpath -w "$PWD/android")
      nohup "$studio" "$project" >android/studio.log 2>&1 </dev/null &
    else
      exec node_modules/.bin/cap open android
    fi
    exit ;;
esac

configure_tools
case "$1" in
  doctor) doctor; exit ;;
  emulator) start_emulator; exit ;;
esac

command -v "$adb" >/dev/null || fail "ADB not found. Check ADB_WINDOWS."
target=()
if [[ -n "${ANDROID_SERIAL:-}" ]]; then
  target=(-s "$ANDROID_SERIAL")
fi
case "$1" in
  devices) exec "$adb" devices -l ;;
  install) install_apk ;;
  run)
    app_id=$(node -p "require('./capacitor.config.json').appId")
    exec "$adb" "${target[@]}" shell am start -W -n "$app_id/.MainActivity" ;;
  logs) exec "$adb" "${target[@]}" logcat ;;
  *) fail "Unknown Android command: $1" ;;
esac
