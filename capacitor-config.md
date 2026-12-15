Vamos organizar a instalação do zero, aproveitando o que você já possui. Executei novamente o diagnóstico no WSL e consultei os caminhos de instalação no Windows.

A ideia é manter o desenvolvimento no **WSL** e executar a interface gráfica do Android Studio e o emulador no **Windows**.

# 1. Checklist de instalação

### WSL — Ubuntu 22.04

| Dependência | Versão instalada | Necessário | Status |
|---|---|---|---|
| Node.js | 24.16.0 | 22+ | ✅ |
| NPM | 11.13.0 | Instalado | ✅ |
| Make | Instalado | Instalado | ✅ |
| Capacitor | 8.7.1 | 8 | ✅ |
| Java JDK | 17 | 21 | ❌ |
| Android SDK Manager | Instalado | Instalado | ✅ |
| Android SDK Platform | 31 | 36 | ❌ |
| Android Build Tools | 34 | 35 e 36 | ❌ |
| Gradle Wrapper | Instalado | Instalado | ✅ |
| JAVA_HOME | Ausente | Configurar | ⚠️ |
| ANDROID_HOME | Ausente | Configurar | ⚠️ |

### Windows

| Dependência | Status |
|---|---|
| Android Studio | ❌ Não encontrado |
| Android SDK | ❌ Não encontrado |
| Android Emulator | ❌ Não encontrado |
| Android Platform Tools (ADB) | ❌ Não encontrado |
| Dispositivo virtual (AVD) | ❌ Não encontrado |
| Aceleração de hardware | ⚠️ Verificar |

As ferramentas do Windows foram verificadas nos caminhos padrão e no PATH. Caso estejam instaladas em outro diretório, podemos configurar os caminhos personalizados.

---

# 2. Instalação no Windows

Vamos começar pelo Windows.

## 2.1. Verificar a virtualização

Abra o **Gerenciador de Tarefas**:

```text
Ctrl + Shift + Esc
```

Acesse:

**Desempenho → CPU**

Procure pela informação:

```text
Virtualização: Habilitado
```

Caso esteja desabilitada, será necessário habilitar na BIOS.

| Processador | Configuração da BIOS |
|---|---|
| Intel | Intel Virtualization Technology (VT-x) |
| AMD | SVM Mode / AMD-V |

Como você já utiliza WSL2, provavelmente essa configuração está habilitada.

## 2.2. Habilitar recursos do Windows

Pressione `Win + R` e execute:

```text
optionalfeatures
```

Verifique se os seguintes recursos estão habilitados:

- [x] Plataforma de Máquina Virtual (Virtual Machine Platform)
- [x] Plataforma do Hipervisor do Windows (Windows Hypervisor Platform)
- [x] Subsistema do Windows para Linux (WSL)

Caso faça alguma alteração, reinicie o computador.

O Android Emulator suporta a aceleração pelo Windows Hypervisor Platform. [Documentação oficial](https://developer.android.com/studio/run/emulator-acceleration).

## 2.3. Instalar Android Studio

**[Baixar Android Studio para Windows](https://developer.android.com/studio)**

Durante a instalação:

1. Execute o instalador `.exe`.
2. Selecione Android Studio.
3. Selecione Android Virtual Device, se disponível.
4. Mantenha o diretório padrão.
5. Finalize a instalação.
6. Abra o Android Studio.
7. Escolha **Standard** no assistente inicial.
8. Aceite as licenças e aguarde os downloads.

### Verificar a instalação

Abra o **PowerShell do Windows**:

```powershell
Test-Path "C:\Program Files\Android\Android Studio\bin\studio64.exe"
```

Resultado esperado:

```text
True
```

## 2.4. Instalar Android SDK

Dentro do Android Studio, na tela inicial, acesse:

**More Actions → SDK Manager**

Verifique o campo **Android SDK Location**.

No seu computador, o caminho padrão esperado é:

```text
C:\Users\marco\AppData\Local\Android\Sdk
```

### Aba SDK Platforms

Selecione:

| Componente | Instalar |
|---|---|
| Android 16 (API 36) | ✅ |
| Android 15 (API 35) | Opcional |
| Android 14 (API 34) | Opcional |

### Aba SDK Tools

Selecione:

| Componente | Instalar |
|---|---|
| Android SDK Build-Tools | ✅ |
| Android SDK Command-line Tools (latest) | ✅ |
| Android SDK Platform-Tools | ✅ |
| Android Emulator | ✅ |
| Google USB Driver | Opcional |
| NDK | Não é necessário |
| CMake | Não é necessário |

Clique em **Apply → OK** e aguarde.

### Verificar a instalação

No PowerShell:

```powershell
$SDK = "$env:LOCALAPPDATA\Android\Sdk"
```

Verifique cada componente:

```powershell
Test-Path "$SDK\platforms\android-36\android.jar"
```

```powershell
Test-Path "$SDK\platform-tools\adb.exe"
```

```powershell
Test-Path "$SDK\emulator\emulator.exe"
```

```powershell
Test-Path "$SDK\cmdline-tools\latest\bin\sdkmanager.bat"
```

Todos devem retornar:

```text
True
```

Confira as versões:

```powershell
& "$SDK\platform-tools\adb.exe" version
```

```powershell
& "$SDK\emulator\emulator.exe" -version
```

Verifique a aceleração de hardware:

```powershell
& "$SDK\emulator\emulator.exe" -accel-check
```

O resultado deve indicar que o hipervisor está disponível e utilizável.

## 2.5. Criar o emulador Android

Na tela inicial do Android Studio:

**More Actions → Virtual Device Manager → Create Virtual Device**

Se estiver com um projeto aberto:

**View → Tool Windows → Device Manager → + → Create Virtual Device**

[Documentação oficial do Device Manager](https://developer.android.com/studio/run/managing-avds).

### Configuração recomendada para o FIREWALL

| Configuração | Valor |
|---|---|
| Categoria | Phone |
| Dispositivo | Pixel 7 |
| Nome do emulador | `Pixel_7` |
| Android | 16 |
| API | 36 |
| Arquitetura | x86_64 para Windows Intel/AMD |
| Imagem | Google APIs |
| RAM | 2048 MB |
| Armazenamento | 8 GB |
| Graphics | Automatic |
| Orientação | Portrait |

Baixe a imagem do sistema e clique em **Finish**.

Depois, clique no botão ▶ para iniciar o emulador.

### Verificar o emulador

No PowerShell:

```powershell
& "$SDK\emulator\emulator.exe" -list-avds
```

Resultado esperado:

```text
Pixel_7
```

Com o emulador aberto:

```powershell
& "$SDK\platform-tools\adb.exe" devices
```

Resultado esperado:

```text
List of devices attached
emulator-5554    device
```

O identificador pode variar.

---

# 3. Instalação no WSL

Agora vamos configurar o ambiente Linux.

## 3.1. Verificar ferramentas existentes

Abra o terminal do WSL:

```bash
cd ~/dev/firewall-idle-defense
```

Execute:

```bash
node -v
npm -v
make --version
java -version
javac -version
npx cap --version
```

Esses componentes já foram identificados no seu ambiente. Apenas o Java precisa ser atualizado entre eles.

## 3.2. Instalação automática pelo Makefile

Como já implementamos o comando de configuração, você pode executar:

```bash
make android-setup
```

Esse comando realiza:

- Instalação do OpenJDK 21, caso necessário.
- Configuração das variáveis durante a execução.
- Solicitação de aceite das licenças Android.
- Instalação do Android SDK 36.
- Instalação do Build Tools 35 e 36.
- Instalação do Platform Tools.
- Instalação das dependências NPM.
- Sincronização do Capacitor.

Ele poderá solicitar sua senha do `sudo` e a confirmação das licenças.

**Se utilizar esse comando com sucesso, pode pular as etapas de instalação manual abaixo e seguir para a configuração permanente das variáveis.**

## 3.3. Instalar Java 21 manualmente

```bash
sudo apt update
sudo apt install -y openjdk-21-jdk
```

### Verificar

```bash
ls /usr/lib/jvm
```

Deverá aparecer:

```text
java-21-openjdk-amd64
```

Verifique diretamente:

```bash
/usr/lib/jvm/java-21-openjdk-amd64/bin/java -version
```

## 3.4. Configurar variáveis de ambiente permanentemente

Seu Android SDK já está instalado em:

```text
/home/marcos/applications/android
```

Abra o arquivo `.bashrc`:

```bash
nano ~/.bashrc
```

Adicione ao final:

```bash
# =======================================
# JAVA 21
# =======================================
export JAVA_HOME=/usr/lib/jvm/java-21-openjdk-amd64
export PATH="$JAVA_HOME/bin:$PATH"

# =======================================
# ANDROID SDK - LINUX
# =======================================
export ANDROID_HOME="$HOME/applications/android"
export PATH="$ANDROID_HOME/cmdline-tools/latest/bin:$PATH"
export PATH="$ANDROID_HOME/platform-tools:$PATH"
export PATH="$ANDROID_HOME/build-tools/36.0.0:$PATH"

# =======================================
# ANDROID SDK - WINDOWS
# =======================================
export ANDROID_WINDOWS_HOME="/mnt/c/Users/marco/AppData/Local/Android/Sdk"

export ADB_WINDOWS="$ANDROID_WINDOWS_HOME/platform-tools/adb.exe"

export EMULATOR_WINDOWS="$ANDROID_WINDOWS_HOME/emulator/emulator.exe"

export STUDIO_WINDOWS="/mnt/c/Program Files/Android/Android Studio/bin/studio64.exe"
```

Os caminhos do Windows acima consideram a instalação padrão.

Salve utilizando:

```text
Ctrl + O
Enter
Ctrl + X
```

Recarregue as configurações:

```bash
source ~/.bashrc
```

### Verificar

```bash
echo "$JAVA_HOME"
echo "$ANDROID_HOME"
echo "$ANDROID_WINDOWS_HOME"
echo "$ADB_WINDOWS"
echo "$EMULATOR_WINDOWS"
echo "$STUDIO_WINDOWS"
```

```bash
java -version
javac -version
sdkmanager --version
```

## 3.5. Instalar Android SDK 36 manualmente

O SDK Manager já está instalado no seu WSL.

Verifique:

```bash
which sdkmanager
```

Resultado esperado:

```text
/home/marcos/applications/android/cmdline-tools/latest/bin/sdkmanager
```

Aceite as licenças:

```bash
sdkmanager --licenses
```

Instale os componentes:

```bash
sdkmanager \
  "platform-tools" \
  "platforms;android-36" \
  "build-tools;35.0.0" \
  "build-tools;36.0.0"
```

[Documentação oficial do SDK Manager](https://developer.android.com/tools/sdkmanager).

### Verificar

```bash
sdkmanager --list_installed
```

Ou diretamente pelos diretórios:

```bash
ls "$ANDROID_HOME/platforms"
```

Deve incluir:

```text
android-36
```

```bash
ls "$ANDROID_HOME/build-tools"
```

Deve incluir:

```text
35.0.0
36.0.0
```

## 3.6. Verificar Capacitor e Gradle

Dentro do projeto:

```bash
cd ~/dev/firewall-idle-defense
```

```bash
npm ci
```

```bash
npx cap doctor
```

Verifique o Gradle:

```bash
./android/gradlew --version
```

O Gradle Wrapper fará o download da versão configurada pelo projeto na primeira execução.

Não precisa instalar o Gradle globalmente.

---

# 4. Verificar comunicação entre WSL e Windows

Com o Android Studio instalado no Windows, execute no WSL:

### Android Studio

```bash
test -x "$STUDIO_WINDOWS" && echo "Android Studio OK"
```

### ADB

```bash
"$ADB_WINDOWS" version
```

### Emulador

```bash
"$EMULATOR_WINDOWS" -version
```

### Dispositivos virtuais

```bash
"$EMULATOR_WINDOWS" -list-avds
```

### Dispositivos conectados

```bash
"$ADB_WINDOWS" devices
```

Se esses comandos funcionarem, o WSL estará conseguindo utilizar as ferramentas do Windows.

---

# 5. Diagnóstico completo pelo Makefile

Depois de todas as instalações, execute:

```bash
make android-doctor
```

O resultado esperado é:

```text
[OK] Node.js 22+
[OK] Capacitor CLI
[OK] JDK 21
[OK] SDK Manager
[OK] Android SDK 36
[OK] Build Tools 35.0.0
[OK] Gradle wrapper
[OK] ADB
[OK] Android Emulator
[OK] Windows Android Studio
```

---

# 6. Executar o FIREWALL no Android

### Iniciar o emulador

```bash
make android-emulator
```

### Verificar conexão

```bash
make android-devices
```

### Compilar, instalar e executar

```bash
make android-run
```

### Acompanhar logs

```bash
make android-logs
```

---

# 7. Resumo da arquitetura

```text
WINDOWS
│
├── VS Code
│   └── Extensão WSL
│
├── Android Studio
│   ├── Android SDK
│   ├── Platform Tools (ADB)
│   └── Android Emulator
│       └── Pixel 7
│
└── WSL Ubuntu 22.04
    ├── Node.js
    ├── NPM
    ├── Make
    ├── Java 21
    ├── Android SDK 36
    ├── Build Tools
    ├── Gradle Wrapper
    │
    └── firewall-idle-defense
        ├── Capacitor
        ├── Makefile
        ├── index.html
        ├── android/
        └── www/
```

**Minha recomendação de ordem de instalação:**

1. Instalar Android Studio no Windows.
2. Instalar os componentes pelo SDK Manager do Windows.
3. Criar e testar o Pixel 7.
4. Executar `make android-setup` no WSL.
5. Configurar o `.bashrc`.
6. Executar `make android-doctor`.
7. Executar `make android-run`.

Você não precisa instalar outro Android Studio dentro do WSL, nem outro emulador Linux para esse fluxo.