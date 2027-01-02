# OWL PIC Cross-Platform App Plan

## Goal
Prepare OWL PIC for Android phones/tablets, iPhone/iPad, and the web while preserving the existing OWL PIC features, Supabase backend, member accounts, and dark purple visual identity.

## Development safety
- Work on branch: `owlpic-app-development`.
- The production `main` branch and live GitHub Pages site remain untouched during app development.
- The branch was created from `pre-launch-backup-2027-01-01`.
- Keep existing working Fashion, Music, Sports, Go-Go, Pic A Play, Challenge Chain, My Closet, and Community Looks functionality intact.
- Do not expose the hidden AI Video Creator or reintroduce public AI-generated member profiles.

## Product layout direction
- Make **Trending Now** the first major destination after the OWL PIC brand/header, so members land directly in a discovery feed.
- Keep OWL PIC's own categories and identity; use familiar social-feed interaction patterns without copying Instagram's branding or proprietary interface.
- On phones, use a compact bottom navigation pattern for primary destinations; on larger screens, use a responsive top/side navigation.
- Keep creation and community features easy to reach without hiding existing destinations.
- Preserve the existing three-slot Pic A Play format: two fan choices and one sponsored slot.

## Recommended technical path
Use the existing HTML/CSS/JavaScript site as the starting point and evaluate **Capacitor** as the native app wrapper for Android and iOS. Add an installable Progressive Web App (PWA) layer for supported browsers. This avoids rewriting the working product in a different framework before launch.

Capacitor integration prerequisites to verify:
- A package manifest (`package.json`).
- A dedicated web build directory containing the app's root `index.html` and required assets.
- Correct asset paths and a repeatable build/sync process.
- Native configuration for Android and iOS.
- Safe authentication redirects and deep-link handling for Supabase and future social login.

## Delivery phases
1. **Inventory and compatibility audit:** identify all HTML pages, scripts, styles, images, video assets, Supabase dependencies, and external links.
2. **Mobile-first navigation/feed:** move Trending Now to the first major destination and introduce responsive mobile navigation without deleting or disabling existing sections.
3. **PWA foundation:** add a web app manifest, icons, install metadata, and a carefully scoped service worker. Do not cache authenticated/private member data or Supabase API responses.
4. **Capacitor foundation:** create reproducible Android/iOS projects and configure app identity, icons, splash screen, status bar, and safe external-link handling.
5. **Device features:** integrate camera/photo picker, share sheet, push notifications, and upload handling only where useful and supported.
6. **Testing and release:** test on Android devices/emulators, arrange iOS cloud build and physical-device testing, then prepare Google Play and Apple App Store submissions.

## Platform note
Android development can be performed on the owner's Windows computer with Android Studio and the Android SDK. iOS native builds require macOS/Xcode locally; a cloud build service can help create iOS builds without owning a Mac, but real iPhone/iPad testing and Apple signing/release requirements still need to be addressed.

## Current status

- App development branch created and isolated from production.
- Current comparison: `owlpic-app-development` is 12 commits ahead of `main` and 0 commits behind it.
- PWA foundation added: web manifest, theme/description metadata, and OWL PIC SVG app icon.
- Capacitor 9 scaffold added under `mobile-app/`, including app identity, web-copy script, and Android helper commands.
- Windows setup instructions aligned with the current Capacitor 9 environment requirements.
- A repository ignore file is being added for local dependencies, generated web output, build caches, environment files, and signing material.
- Android and iOS native project folders have not yet been generated.
- No Android build, emulator run, iPhone/iPad build, or physical-device test has been completed.
- Authentication redirects, native photo/camera access, push notifications, deep links, store assets, and privacy disclosures still require implementation or validation.
- Do not merge to `main` until the owner reviews the branch and approves release.