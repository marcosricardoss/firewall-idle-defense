# FIREWALL — Idle Cyber Defense (V1.2.10)

An offline-first, single-page HTML5 idle defense game for mobile and desktop. No server, accounts, paid services, or remote assets required.

## Run locally

A static HTTP server is recommended. From this directory:

```bash
python -m http.server 8000
```

Open http://localhost:8000. You can also open index.html directly for the basic game, but PWA service workers need HTTPS or localhost.

## Android with Capacitor

Use Node.js 22+, JDK 21 and Android SDK Platform 36. Set ANDROID_HOME
to your SDK directory or configure it in Android Studio.

```bash
npm ci
npm run android:open
```

Select a device or emulator (Android 7.0 or newer) and click Run.
After editing the game, run `npm run android:sync` before running it again.
Edit the root game files directly. The generated `www/` directory is
replaced on each build. The app bundles the game for offline play and
keeps its saves separate from browser saves.

Run `npm run android:debug` on Linux or macOS to generate
`android/app/build/outputs/apk/debug/app-debug.apk`. Alternatively, once
the workflow is on the default branch, select **Actions → Android debug APK
→ Run workflow** and download the artifact from the completed run.

### Android commands for Ubuntu on WSL

Install Node.js 22+ and Linux Android Command-line Tools first. The Make
targets use `$ANDROID_HOME` or default to `~/applications/android` on WSL.
Install Android Studio, Platform-Tools and the emulator on Windows, then
create a virtual device in Device Manager.

| Command | Action |
| --- | --- |
| `make android-setup` | Install JDK 21 via apt if needed, prompt for SDK licenses, install Android SDK packages, run npm ci and sync Capacitor |
| `make android-doctor` | Check prerequisites and report missing tools |
| `make android-sync` | Rebuild web assets and sync Capacitor |
| `make android-open` | Sync and open the Android project in Windows Android Studio |
| `make android-emulator` | Start a Windows virtual device. Use `AVD=Pixel_7` to select one by name |
| `make android-devices` | List devices connected to Windows ADB |
| `make android-debug` | Sync and build a debug APK in WSL |
| `make android-install` | Build and install the APK on a running device |
| `make android-run` | Build, install and launch the game |
| `make android-logs` | Stream device logcat until Ctrl+C |
| `make android-clean` | Clean Android build outputs with Gradle |

Wait for the emulator to boot before running `make android-run`. With multiple
devices, pass `ANDROID_SERIAL=emulator-5554` to install, run or logs using
the ID from `make android-devices`. Custom Windows installations can set
`ANDROID_WINDOWS_HOME` (SDK directory), `ADB_WINDOWS`, `EMULATOR_WINDOWS`
or `STUDIO_WINDOWS` (executables) using WSL paths such as
`/mnt/c/Android/Sdk/platform-tools/adb.exe`.

## Build and publish on itch.io

Run `python3 scripts/package.py v1.2.10` with Python 3 and Node.js installed.
The resulting `firewall-v1.2.10-itchio.zip` includes the game files and assets,
with `index.html` at the root. Omitting the tag uses the version in the HTML.
The script checks JavaScript syntax and sets the badge and a content-based
service worker cache key inside the ZIP. Source files stay unchanged.

### One-time setup

1. Create the game on itch.io as an HTML project. Keep it in draft until tested.
2. In GitHub, open **Settings → Secrets and variables → Actions**.
   Add the repository secret `BUTLER_API_KEY` from [itch.io API keys](https://itch.io/user/settings/api-keys).
   Add repository variables `ITCH_USERNAME` and `ITCH_GAME`. For
   `https://example.itch.io/firewall-idle-defense`, use `example` and
   `firewall-idle-defense`, respectively.
3. After the first upload, edit the game on itch.io and mark the `html5`
   upload as playable in the browser. Enable mobile support and test the embed.
   [Butler upload guide](https://itch.io/docs/butler/pushing.html)

### GitHub Actions

- Push to `develop` to validate the game.
- Push to `main` to validate and store a downloadable ZIP in the workflow run.
- Push a new `vX.Y.Z` tag to upload the ZIP to itch.io and create a GitHub
  Release with generated notes and the same ZIP.
- To redeploy an existing tag containing the build script, select **Actions →
  FIREWALL → Run workflow** on the default branch and enter the tag. This
  updates the live HTML5 channel and replaces the matching release ZIP.
  Existing release notes are preserved.

For example, after merging the workflow and game changes, tag the intended commit:

```bash
git tag v1.2.10
git push origin v1.2.10
```

## Publish with GitHub Pages

Create a public repository (for example `firewall-idle-defense`) and upload all files in this directory to its root. Under **Settings > Pages**, choose **Deploy from a branch**, your default branch, and `/(root)`. Give Pages time to deploy and verify the published URL.

## Controls / features

- Automatic attacks, waves, enemies, bosses, drones and activated skills
- Temporary upgrades bought with Bytes during each run
- Defense Drones and automatic skill activation (AI Controller) remain available through normal progression.
- Tester mode unlocks two independent debug toggles in combat. Enable Auto Upgrade in Protocols / AI during combat to reveal Purchase strategy. Changes apply on the next automatic purchase cycle and persist across runs. Skill activation is independent. Speeds allows 1× through 5× without research. Both start off each run and require no purchase. Tester access stays local when saves are transferred.
- Permanent DC workshop, RP research, seven infrastructure tiers
- Offline resource generation based on wall-clock elapsed time
- Save & Exit, export/import save, daily missions, achievements
- Synthesized sound optional; all data stored on the player's device

## Roadmap

Planned work after V1.2.10, in priority order:

- [ ] Playtest early and late waves to tune enemy difficulty, rewards, and upgrade costs.
- [ ] Verify all 14 Workshop upgrades take effect in the next battle without changing temporary prices.
- [ ] Import V1.0.5 saves and check that progress and legacy bonuses survive a reload.
- [ ] Test combat controls and upgrade scrolling on small phone screens.
- [ ] Update release instructions, build the itch.io ZIP, and test the embedded game and offline play.

## Important caveats

This is an independent V1.0 standalone implementation of the chat prototype, not an automated extraction of the chat's V0.9 source. It retains the core gameplay and subsystems but requires real playtesting and balancing. Save migration from earlier versions works only if the browser origin shares the original storage key. Offline gains and daily missions trust the player's system clock. No centralized save synchronization or anti-cheat. Game progress may be lost if site storage is cleared, so export the save periodically.

## License

All rights reserved pending selection of an open-source or commercial license by the game author. Do not imply third-party assets or brands endorse this project.

## V1.0.5
Fixed combat layout with independently scrollable upgrade list; redesigned first-tier CPU. Save key and game rules unchanged.

## V1.0.5
- Matching CPU artwork on home and combat.
- Brighter dashed attack range, unchanged radius.

V1.0.5: bilingual contextual item help for purchases and research.

V1.0.5 revision: aligned contextual help and purchase buttons.

## V1.1.0
Shared workshop upgrades in Attack, Security and System. Legacy bonuses retained; new permanent levels apply to next battle. Temporary prices remain independent. Multithreading grants one target per five permanent levels.

## V1.2.0
- The battlefield fills the available space. The camera zooms out as detection range increases, while the grid stays fixed.
- Workshop and combat upgrades share a detection range limit of 220 px.
- Infrastructure previews share a circuit background and use updated chip designs for T01–T05.
- The game checks for an updated page online and keeps a cached copy for offline play.

## V1.2.1
- Combat now uses the same tier icons as the infrastructure previews.
- In-game dialogs in English and Portuguese confirm changes to saved progress and the end of a run. Combat pauses while the confirmation is open.

## V1.2.2
- Enemies now enter from outside the visible battlefield and move toward the CPU. Spawn positions account for screen size and camera zoom.
- The game now supports Android through Capacitor. A manual GitHub Actions workflow builds a debug APK.

## V1.2.10

- Testers can toggle Auto Upgrade and combat speeds up to 5× independently without buying a module or completing research.
- The purchase strategy selector now appears in Protocols / AI while Auto Upgrade is on. Skill automation works independently.
- Autonomous Network now requires only Defense Drones and AI Controller.
- Imported saves retain compatible suspended runs. Tester access stays local to each installation.

## V1.2.9

- Removed generic temporary and permanent upgrade notes from item help dialogs in both languages.
- Redesigned the T07 icon as an android in profile with a sensor at the temple.

## V1.2.8

- Battle music now restarts at the beginning of each new run.
- The dancer now hides along with the pulse meter when music or music visuals are off.
- Removed the CORE_01 label from the T01 infrastructure preview while keeping it on the home screen.
- Moved the WAVE CLEAR message lower to avoid overlap with the detection ring at minimum range.

## V1.2.7

- Added looping battle music with a separate on/off switch. Pausing lowers the music to 20% of the selected volume.
- Added music-reactive core and range animations, glowing circuits, a pulse meter and a dancer with four routines. Players can adjust the intensity or turn the effects off.
- Included game assets in Android and itch.io builds and added Android development commands to the Makefile.

## V1.2.6

- Fixed a bug that set enemy health to the battlefield height. Enemies now spawn with health based on their type and wave.

## V1.2.5

- Simplified the bottom-left combat label to show only the current core ID.

## V1.2.4

- Moved the core ID and infrastructure name to the bottom-left corner of the battlefield to prevent overlap with NETWORK LIVE.

## V1.2.3
- The core ID and localized infrastructure name now appear below NETWORK LIVE, leaving the CPU unobstructed.
- The boss warning and health bar sit lower to avoid overlapping the infrastructure label.
