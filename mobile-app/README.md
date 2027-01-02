# OWL PIC Mobile App

This folder contains a separate Capacitor wrapper for the existing OWL PIC website. It does not replace the GitHub Pages website.

## Targets

- Android phones and tablets
- iPhone and iPad
- Installable web app on supported browsers

## Current architecture

The existing HTML, CSS, JavaScript, and Supabase application remain the shared web experience. `scripts/prepare-web.mjs` copies the repository website files into `www/` before Capacitor syncs them to native projects. The root website also has a web app manifest and OWL PIC app icon.

## Windows setup — Android

Before starting, install:

- Node.js 24 or newer.
- Android Studio 2026.1.4 or newer.
- An Android SDK platform (API 26 or newer) through Android Studio's SDK Manager.

Capacitor 9 uses Android Studio and the Android SDK for Android builds. Android Studio supplies the appropriate JDK; do not install a separate JDK unless a build error specifically requires it.

Then:

1. Open a terminal in this folder (`mobile-app`).
2. Run `npm install`.
3. Run `npm run build:web` to prepare the website files.
4. Run `npm run android:add` once to create the Android project.
5. Run `npm run cap:sync` after website or plugin changes.
6. Run `npm run cap:doctor` to check the Capacitor setup.
7. Run `npm run android:open` to open Android Studio.
8. In Android Studio, wait for Gradle sync, select an emulator or connected Android device, then press Run.

If Android Studio reports that an SDK component is missing, install the requested component through Android Studio's SDK Manager and retry.

The generated `android/` native project should be committed to this repository after it is created and reviewed. Generated web output and build caches should not be committed.

## Apple build

The iOS project can be created with `npm run ios:add`, but compiling, signing, and preparing the iOS release requires macOS and Xcode. Since the owner works on Windows, use a macOS cloud build service or a trusted Mac build machine for the iOS release.

## Web app installation

Deploy the website branch's manifest and icon files with the site. On supported browsers, members can use the browser's install/add-to-home-screen option. Native store apps still require their own builds, signing, testing, and review.

## Important

- Keep the production website and Supabase database as the source of truth.
- Do not add Supabase service-role keys, Meta app secrets, signing keys, or private certificates to this repository.
- Configure OAuth callback URLs for the native app separately when the mobile app's final URL scheme and hosting are confirmed.
- Do not cache authenticated/private member data or Supabase API responses in a service worker.
- Test sign-in, uploads, video playback, voting, deep links, privacy, and responsive layouts on real devices before store submission.
- This scaffold is not yet a store-ready release.
