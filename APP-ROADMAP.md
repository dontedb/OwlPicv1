# OWL PIC App Roadmap

## Product direction
Build OWL PIC for Android, iPhone, iPad, and web while preserving the existing OWL PIC brand, Supabase backend, member accounts, and working website features.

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
- My Closet
- Member profiles, follows, and account settings

Keep AI Video Creator hidden from public users until the owner explicitly approves its launch. Keep AI-generated public profiles paused; community profiles and looks should represent real members.

## New feature: Hey Owl AI assistant

Hey Owl will help members with practical, personalized requests while connecting to OWL PIC's fashion and culture experience.

### Weather + wardrobe
- Answer requests such as “What's the weather and what should I wear?”
- Use current local weather only after location permission, or use a manually selected location.
- Check the signed-in member's saved My Closet items and prioritize clothing and shoes they actually own.
- Recommend weather-appropriate combinations, such as saved rain boots for rainy conditions.
- Suggest alternatives only as alternatives, never as items already in the member's closet.

### Food, dining + date nights
- Find nearby restaurants and venues using permission-based location or a manually selected location.
- Help plan within a total budget, including food and optional drinks for the people attending.
- Estimate tax and tip where possible and show whether the estimated total fits the budget.
- Explain that menu prices, tax, tip, and availability may change.
- Never represent a reservation as confirmed unless a connected booking provider confirms it.

### Privacy and trust
- Ask before accessing location and offer manual location entry.
- Keep closet and location data private to the authenticated member.
- Request only the information needed to answer.
- Make estimates and recommendations clearly distinguishable from confirmed facts.

## Technical approach
Use the existing HTML/CSS/JavaScript site as the shared web layer and Capacitor as the native Android/iOS container. This minimizes disruption and reuses the existing Supabase integration. The app wrapper is isolated in `mobile-app/`.

Hey Owl should use secure server-side integrations for provider credentials. Before live implementation, select and validate a weather provider and restaurant/place discovery provider. Add reservation functionality only if a supported booking provider is integrated and can confirm availability.

## Delivery stages
1. Inventory the current website and audit compatibility without changing working feature code.
2. Prepare and validate the shared web bundle.
3. Build responsive mobile navigation and discovery around Trending Now.
4. Install Android tooling on Windows and create/test the Android project.
5. Create the iOS project and run its build/signing process on macOS or a macOS cloud runner.
6. Build the Hey Owl assistant experience and privacy/permission controls.
7. Integrate weather and My Closet recommendations.
8. Integrate food, dining, date-night discovery, and budget estimates.
9. Add and test native capabilities only where needed (push notifications, camera/photo picker, share sheet, deep links).
10. Test authentication, media uploads, playback, privacy, voting, Hey Owl permissions and data access, accessibility, and responsive layouts on actual devices.
11. Prepare store assets, privacy disclosures, support links, and store submissions.

## Release safety
All app work stays on the `owlpic-app-development` branch until reviewed. Do not merge to `main` or change the production website as part of app scaffolding.
