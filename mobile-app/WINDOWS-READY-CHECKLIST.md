# OWL PIC — Windows Android Preparation Checklist

**Repository:** `dontedb/OwlPicv1`  
**Branch:** `owlpic-app-development`  
**Purpose:** Complete the repository-side preparation before the owner installs Android Studio on Windows.

This guide is intentionally separate from the production website. Do not merge this branch into `main` as part of setup.

## What is already prepared

- Capacitor app wrapper is configured as **OWL PIC**.
- App identifier is `com.drivenbyx.owlpic`.
- Website files are copied into the app's local web bundle by `npm run build:web`.
- Android and iOS helper commands are defined in `mobile-app/package.json`.
- A GitHub Actions workflow checks the web-bundle preparation on the development branch.
- The master feature and acceptance checklist is `APP-IMPLEMENTATION-CHECKLIST.md`.

## What still requires the Windows computer

- Install Node.js 24 or newer.
- Install Android Studio and the Android SDK.
- Create an Android Virtual Device (AVD).
- Generate the native Android project with Capacitor.
- Run Gradle sync, build, install, and test on the emulator.
- Review and commit the generated Android project to this development branch.

## Windows setup — do these steps in order

### 1. Install Node.js

Install the current Node.js 24 LTS-or-newer release from the official Node.js website:

https://nodejs.org/en/download

After installation, open **PowerShell** and run:

```powershell
node --version
npm --version
```

Node must report version 24 or newer. If PowerShell says a command is not recognized, close and reopen PowerShell after installing Node.

### 2. Install Android Studio

Official download:

https://developer.android.com/studio

In the installer, keep the Android SDK, Android SDK Platform, Android Virtual Device, and Android Emulator components selected. Let Android Studio install the recommended JDK; do not install a separate JDK unless a specific build error asks for one.

Open Android Studio once and allow its Setup Wizard to finish downloading the SDK components.

### 3. Create the virtual Android phone

In Android Studio:

1. Open **Device Manager**.
2. Choose **Create Virtual Device**.
3. Select a Pixel phone profile (Pixel 8 is a suitable initial test profile if available).
4. Select a stable Android system image, preferably the recommended current API image.
5. Download the image if prompted.
6. Finish creating the device and start it once.
7. Confirm that the Android home screen appears.

If the emulator cannot start, check that hardware virtualization is enabled in Windows/UEFI and that Android Studio's recommended emulator acceleration is installed. Do not change BIOS settings unless you are comfortable doing so.

### 4. Open the development repository

Use the development branch only:

https://github.com/dontedb/OwlPicv1/tree/owlpic-app-development

Download or clone that branch to a folder on the Windows computer. Do not use the production `main` branch for these app steps.

Open PowerShell in the repository's `mobile-app` folder. For example, if the repository is in Documents:

```powershell
cd "$HOME\Documents\OwlPicv1\mobile-app"
```

Adjust the path if the repository is saved somewhere else.

### 5. Install dependencies and prepare the website bundle

Run these commands one at a time:

```powershell
npm install
npm run build:web
npm run cap:doctor
```

If a command reports an error, stop and share the complete error text before trying random fixes.

### 6. Generate the Android project

Only after the previous steps complete successfully, run:

```powershell
npm run android:add
```

This creates the native `android/` project. If Capacitor says the Android platform already exists, do not delete it; share the message so we can inspect the existing project.

### 7. Synchronize and open Android Studio

```powershell
npm run cap:sync
npm run android:open
```

Wait for Android Studio and Gradle sync to finish. Select the virtual Pixel device and press **Run**.

### 8. First test pass

Do not call the app release-ready after it merely opens. Test and record:

- App opens without a blank screen.
- OWL PIC branding and responsive layout display correctly.
- Sign-up, sign-in, sign-out, and session restoration.
- Internal navigation and back navigation.
- Fashion, Build the Look, Winning Look, Music, GoGo, Sports, Pic A Play, Challenge Chain, and Community.
- Voting and likes use real server-confirmed results.
- My Closet shows only the signed-in member's authorized data.
- Image selection and uploads.
- External links and media.
- Admin access remains protected by server-side authorization.
- Network loss and recovery do not expose stale private data.

Use test accounts and non-sensitive test content. Never share passwords, access tokens, private keys, or app secrets in chat or GitHub.

## Known items that are not solved by Android Studio installation alone

- Native Facebook OAuth callback/deep-link configuration still needs to be designed and tested.
- iOS compilation and signing require macOS and Xcode (or a trusted macOS cloud build service).
- Hey Owl weather and dining providers and secure server-side integrations have not yet been selected.
- Camera, notifications, sharing, permissions, and device-specific behavior need testing.
- Store artwork, privacy disclosures, signing, store listings, and release approvals remain future tasks.

## Completion record

Mark a step complete only after its command or acceptance check has actually succeeded.

- [ ] Node.js 24+ installed and verified.
- [ ] Android Studio installed and opened successfully.
- [ ] Android SDK and emulator installed.
- [ ] Virtual Android phone boots successfully.
- [ ] Dependencies installed.
- [ ] Web bundle generated.
- [ ] Capacitor doctor reviewed.
- [ ] Native Android project generated.
- [ ] Gradle sync completed.
- [ ] OWL PIC installed and launched in emulator.
- [ ] First test pass recorded.
- [ ] Android project reviewed and committed to `owlpic-app-development`.

**Safety rule:** No production merge, production website change, or public store release without explicit owner approval.
