# OWL PIC App Roadmap

## Product direction

Build OWL PIC for Android, iPhone, iPad, and web while preserving the existing OWL PIC brand, Supabase backend, and working website features.

## Navigation and discovery

The first discovery destination is **Trending Now**, followed by the community feed and existing feature areas. The feed should feel familiar to users of modern social apps without copying Instagram's branding or interface.

## Shared feature set

- Trending Now: Fashion, Music, Sports and culture discovery
- Community feed: real member looks and posts, with existing privacy settings
- Build the Look and winning outfit
- Winners
- Music and Go-Go
- Pic A Play, including its two fan-choice slots and third sponsored slot
- Challenge Chain
- Member profiles, follows, and account settings

Keep AI Video Creator hidden from public users until the owner explicitly approves its launch. Keep AI-generated public profiles paused; community profiles and looks should represent real members.

## Technical approach

Use the existing HTML/CSS/JavaScript site as the shared web layer and Capacitor as the native Android/iOS container. This minimizes disruption and reuses the existing Supabase integration. The app wrapper is isolated in `mobile-app/`.

## Delivery stages

1. Reorder the discovery experience around Trending Now — started on the app-development branch.
2. Prepare and validate the shared web bundle.
3. Install Android tooling on Windows and create/test the Android project.
4. Create the iOS project and run its build/signing process on macOS or a macOS cloud runner.
5. Add and test native capabilities only where needed (push notifications, camera/photo picker, share sheet, deep links).
6. Test authentication, media uploads, playback, privacy, voting, accessibility, and responsive layouts on actual devices.
7. Prepare store assets, privacy disclosures, support links, and store submissions.

## Release safety

All app work stays on the `owlpic-app-development` branch until reviewed. Do not merge to `main` or change the production website as part of app scaffolding.
