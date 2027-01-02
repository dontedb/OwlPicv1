# OWL PIC Cross-Platform App Plan

## Goal
Prepare OWL PIC for Android phones/tablets, iPhone/iPad, and the web while preserving the existing OWL PIC features, Supabase backend, member accounts, and dark purple visual identity.

## Development safety
- Work on branch: `owlpic-app-development`.
- The production `main` branch and live GitHub Pages site remain untouched during app development.
- Keep existing working Fashion, Music, Sports, Go-Go, Pic A Play, Challenge Chain, My Closet, and Community Looks functionality intact.
- Do not expose the hidden AI Video Creator or reintroduce public AI-generated member profiles.
- Add new capabilities in isolated, testable steps; do not destabilize existing sections.

## Product layout direction
- Make **Trending Now** the first major destination after the OWL PIC brand/header, so members land directly in a discovery feed.
- Keep OWL PIC's own categories and identity; use familiar social-feed interaction patterns without copying Instagram's branding or proprietary interface.
- On phones, use a compact bottom navigation pattern for primary destinations; on larger screens, use responsive top/side navigation.
- Keep creation and community features easy to reach without hiding existing destinations.
- Preserve the existing three-slot Pic A Play format: two fan choices and one sponsored slot.

## New member experience: Hey Owl

Hey Owl is the OWL PIC AI assistant. It should make the app more useful beyond browsing fashion, music, and sports, while keeping recommendations relevant to OWL PIC and its members.

### Weather and My Closet outfit recommendations
- Members can ask questions such as: “Hey Owl, what's the weather and what should I wear?”
- With the member's permission, use their current location for local weather; also allow a manually selected location when they do not want to share location.
- Check the member's saved wardrobe in **My Closet** and prioritize clothing and footwear they actually own and have saved.
- Recommend outfits that fit the forecast and conditions. For example, suggest the member's saved rain boots when rain is expected.
- If the member does not have a suitable saved item, optionally suggest alternatives without implying that the member owns them.
- Clearly distinguish forecast information from outfit suggestions and show when weather data was last updated.

### Food, dining, and date-night planning
- Members can ask Hey Owl for food, restaurant, dining, and date-night ideas.
- With permission, use the member's location to find nearby restaurants and venues; otherwise let the member enter or select a location.
- Respect the member's stated total budget. For example, for a $100 date-night budget, estimate food and drink costs for both people and account for tax and tip where possible.
- Include optional drink choices when requested, while making clear that prices, tax, tip, and availability are estimates and can change.
- Present nearby options with distance, cuisine or venue type, estimated total, and a clear explanation of whether each option appears to fit the budget.
- Do not claim a reservation has been made or that a venue has confirmed availability unless a supported booking service actually confirms it.

### Privacy and responsible use
- Ask for permission before accessing device location; provide manual location entry as an alternative.
- Request only the data needed for the member's question.
- Do not expose a member's saved wardrobe, location, or personal preferences to other members.
- Give members clear controls to change or revoke location permission.
- Treat AI suggestions as helpful estimates, not guarantees of weather, prices, venue availability, or reservation confirmation.

## Shared feature set
- Trending Now: Fashion, Music, Sports and culture discovery
- Community feed: real member looks and posts, with existing privacy settings
- Build the Look and winning outfit
- Winners
- Music and Go-Go
- Pic A Play, including its two fan-choice slots and third sponsored slot
- Challenge Chain
- My Closet and wardrobe-based recommendations through Hey Owl
- Hey Owl weather and outfit guidance
- Hey Owl food, dining, and date-night planning
- Member profiles, follows, and account settings

Keep AI Video Creator hidden from public users until the owner explicitly approves its launch. Keep AI-generated public profiles paused; community profiles and looks should represent real members.

## Recommended technical path
Use the existing HTML/CSS/JavaScript site as the starting point and evaluate **Capacitor** for native Android and iOS apps. Add an installable Progressive Web App (PWA) layer for supported browsers. Reuse the existing Supabase backend and accounts; do not rewrite working product features unnecessarily.

Capacitor integration prerequisites to verify:
- A package manifest (`package.json`).
- A dedicated web build directory containing the app's root `index.html` and required assets.
- Correct asset paths and a repeatable build/sync process.
- Native configuration for Android and iOS.
- Safe authentication redirects and deep-link handling for Supabase and future social login.

Hey Owl technical prerequisites:
- Confirm the weather data provider and its terms before implementation.
- Define a secure, permission-based location flow with manual location fallback.
- Connect recommendations only to the authenticated member's authorized My Closet data.
- Select a restaurant/place discovery and, if later desired, reservation provider before promising live availability or bookings.
- Keep API keys and provider secrets out of client-side code and the public repository.
- Add clear handling for missing, stale, or unavailable data.

## Delivery phases
1. **Inventory and compatibility audit:** identify all HTML pages, scripts, styles, images, video assets, Supabase dependencies, and external links.
2. **Mobile-first navigation/feed:** make Trending Now the first major destination and introduce responsive mobile navigation without deleting or disabling existing sections.
3. **PWA foundation:** add a web app manifest, icons, install metadata, and a carefully scoped service worker. Do not cache authenticated/private member data or Supabase API responses.
4. **Capacitor foundation:** create reproducible Android/iOS projects and configure app identity, icons, splash screen, status bar, and safe external-link handling.
5. **Hey Owl foundation:** define the assistant entry point, conversation experience, privacy controls, and secure service architecture.
6. **Hey Owl integrations:** implement weather plus My Closet outfit recommendations, then food/dining/date-night discovery and budget estimates after providers and permissions are confirmed.
7. **Device features:** integrate camera/photo picker, share sheet, push notifications, and upload handling only where useful and supported.
8. **Testing and release:** test authentication, privacy, wardrobe access, location permission, estimates, media uploads, voting, accessibility, and responsive layouts on Android and iOS devices; then prepare store submissions.

## Platform note
Android development can be performed on the owner's Windows computer with Android Studio and the Android SDK. iOS native builds require macOS/Xcode locally; a cloud build service can help create iOS builds without owning a Mac, but real iPhone/iPad testing and Apple signing/release requirements still need to be addressed.

## Current status
- App development branch is isolated from production; latest checked comparison: 20 commits ahead of `main` and 0 behind.
- PWA foundation added: web manifest, theme/description metadata, and OWL PIC SVG app icon.
- Capacitor 9 scaffold added under `mobile-app/`, including app identity, web-copy script, and Android helper commands.
- Windows setup instructions and a repository ignore file have been added.
- A GitHub Actions workflow was added for checking the prepared web bundle; its successful completion has not yet been verified.
- Android and iOS native project folders have not yet been generated.
- No Android build, emulator run, iPhone/iPad build, or physical-device test has been completed.
- Initial repository compatibility audit completed and recorded in `APP-COMPATIBILITY-AUDIT.md`.
- Authentication redirects, native photo/camera access, push notifications, deep links, Hey Owl integrations, store assets, and privacy disclosures still require implementation or validation.
- Do not merge to `main` until the owner reviews the branch and approves release.
