# OWL PIC Mobile App

This folder contains a separate Capacitor wrapper for the existing OWL PIC website. It does not replace the GitHub Pages website.

## Targets

- Android phones and tablets
- iPhone and iPad
- Existing web experience

## Current architecture

The existing HTML, CSS, JavaScript, and Supabase application remain the shared web experience. `scripts/prepare-web.mjs` copies the repository's website files into `www/` before Capacitor syncs them to native projects.

## Windows setup

1. Install Node.js 24 or newer.
2. Install Android Studio and its Android SDK.
3. Open a terminal in this folder.
4. Run `npm install`.
5. Run `npm run android:add` once to create the Android project.
6. Run `npm run cap:sync` after website changes.
7. Run `npm run android:open` to open Android Studio.

## Apple build

The iOS project can be created with `npm run ios:add`, but compiling, signing, and preparing the iOS release requires macOS and Xcode. Since the owner works on Windows, use a macOS cloud build service or a trusted Mac build machine for the iOS release.

## Important

- Keep the production website and Supabase database as the source of truth.
- Do not add Supabase service-role keys or Meta app secrets to this folder.
- Configure OAuth callback URLs for the native app separately when the mobile app's final URL scheme and hosting are confirmed.
- Test sign-in, uploads, video playback, voting, and deep links on real devices before store submission.
- This scaffold is not yet a store-ready release.
