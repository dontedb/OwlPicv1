# OWL PIC Master App Implementation Checklist

**Repository:** `dontedb/OwlPicv1`  
**Development branch:** `owlpic-app-development`  
**Product direction:** One OWL PIC experience for Android and iPhone, built from the existing website foundation while protecting working features.

> This is the master implementation and release checklist. A checkbox is completed only after the work is implemented and the stated acceptance checks pass. A visual mockup, code committed, or a successful build alone does not mean a feature is fully tested.

## 1. Product principles and release safeguards

- [ ] Preserve the OWL PIC identity: dark background, purple glow, crowned owl, and “FASHION • MUSIC • SPORTS • CULTURE.”
- [ ] Keep existing working Fashion, Music, Sports, GoGo, Pic A Play, Challenge Chain, My Closet, Community Looks, Winners, profiles, and admin functionality intact.
- [ ] Keep all app work on `owlpic-app-development` until reviewed and explicitly approved.
- [ ] Do not merge to `main` or change the live website during app development without owner approval.
- [ ] Do not expose AI Video Creator to public members until the owner approves it.
- [ ] Do not reintroduce AI-generated public member profiles; public profiles and community content represent real members.
- [ ] Keep the third Pic A Play slot reserved for advertising/sponsorship.
- [ ] Do not show fabricated vote totals, likes, rankings, weather, prices, reservations, or other live data.
- [ ] Maintain responsive phone, tablet, and desktop layouts.
- [ ] Keep private member data out of public bundles, logs, analytics payloads, and shared caches.

## 2. Phase 1 — App launch and welcome

### Member journey
A person installs OWL PIC, opens it, sees the branded launch experience, and reaches the welcome/sign-in screen.

### Implementation checklist
- [ ] Configure the app name as **OWL PIC** and app identifier as `com.drivenbyx.owlpic`.
- [ ] Prepare approved app icon, splash screen, and store artwork.
- [ ] Apply the OWL PIC purple/black visual system consistently.
- [ ] Create a first-launch welcome screen.
- [ ] Add clear routes to Sign Up, Log In, and Facebook sign-in.
- [ ] Handle slow connections, offline state, and startup errors without a blank screen.
- [ ] Ensure the app opens the correct screen after a fresh install and after an update.

### Acceptance checks
- [ ] Cold launch succeeds on a supported Android device.
- [ ] Cold launch succeeds on a supported iPhone.
- [ ] Logo, text, buttons, and loading states fit small screens and accessibility text sizes.
- [ ] No links unexpectedly send members to the production website when an app route is intended.

## 3. Phase 2 — Registration, login, and account recovery

### Member journey
A new member creates an account; an existing member signs in; a member who forgets a password can recover access.

### Implementation checklist
- [ ] Reuse the existing Supabase authentication system and member accounts.
- [ ] Support email/password registration and login.
- [ ] Support Facebook as the only planned social sign-in provider for now.
- [ ] Configure and test native OAuth callback/deep-link handling.
- [ ] Keep redirect destinations allowlisted and prevent open redirects.
- [ ] Add email verification and resend-verification handling.
- [ ] Add forgot-password and reset-password flows that work inside the app.
- [ ] Handle expired sessions, sign-out, and session refresh.
- [ ] Show useful error messages without exposing sensitive backend details.
- [ ] Ensure the authenticated member's identity is used for all protected data requests.

### Acceptance checks
- [ ] New account can register and verify.
- [ ] Existing account can sign in and sign out.
- [ ] Facebook sign-in returns to the correct app screen after provider configuration.
- [ ] Password recovery completes on a real test account.
- [ ] A member cannot view another member's private data by changing a URL or request parameter.

## 4. Phase 3 — Home dashboard and navigation

### Member journey
After login, the member lands on the OWL PIC home dashboard and can reach every major feature.

### Primary destinations
- [ ] Home
- [ ] Trending Now
- [ ] Winners
- [ ] Music
- [ ] Community
- [ ] Profile

### Home feature shortcuts
- [ ] Fashion
- [ ] Music
- [ ] Sports
- [ ] Pic A Play
- [ ] Winning Look
- [ ] GoGo
- [ ] The Challenge / Challenge Chain
- [ ] My Closet
- [ ] Community
- [ ] Hey Owl

### Implementation checklist
- [ ] Create a responsive mobile navigation pattern.
- [ ] Keep the primary destinations visible and predictable.
- [ ] Provide a responsive tablet/desktop navigation layout.
- [ ] Make every shortcut navigate to its correct feature.
- [ ] Show loading, empty, and error states where data is unavailable.
- [ ] Preserve browser/app back behavior and deep links.
- [ ] Ensure navigation does not reset an in-progress action unexpectedly.

### Acceptance checks
- [ ] Every navigation item opens the correct destination.
- [ ] Back navigation works across common member journeys.
- [ ] No existing feature is hidden or removed by the new navigation.
- [ ] Layout works on narrow phones and larger screens.

## 5. Phase 4 — Trending Now and discovery

### Member journey
A member explores what is receiving genuine attention across Fashion, Music, and Sports.

### Implementation checklist
- [ ] Provide Fashion, Music, and Sports category filters.
- [ ] Display real eligible content and actual vote/like data.
- [ ] Use “Most Liked” or “Most Votes” where that is the actual metric; do not substitute views.
- [ ] Preserve category-specific content rules and moderation status.
- [ ] Provide pagination or incremental loading for larger feeds.
- [ ] Add clear empty states when a category has no eligible content.
- [ ] Keep sponsored placements visibly labelled and separate from organic rankings.
- [ ] Ensure vote and like counts update consistently after server confirmation.

### Acceptance checks
- [ ] Category switching shows the correct content.
- [ ] Ranking order matches the real metric and source data.
- [ ] Repeated taps cannot create duplicate votes where only one vote is allowed.
- [ ] Empty and network-failure states are understandable.

## 6. Phase 5 — Fashion and Build the Look

### Member journey
A member explores fashion items, selects pieces, assembles an outfit, and saves or shares it.

### Implementation checklist
- [ ] Preserve existing fashion categories: shirts, hats, jackets, pants, gloves, cleats, socks, shoes, and purses/bags where supported.
- [ ] Display real catalog items and approved images.
- [ ] Preserve existing voting rules and login requirements.
- [ ] Keep footwear winner logic correct: show the winning footwear result rather than incorrectly presenting shoes and cleats as separate winners when the existing rule compares them.
- [ ] Build the outfit composition with hat at top, shirt/jacket upper body, pants, gloves beside, socks below pants, and shoes at bottom.
- [ ] Preserve the crown glow and purple smoke visual treatment.
- [ ] Generate the winning outfit from the actual selected/winning clothing items, not a generic mannequin image.
- [ ] Allow members to save, remix, and share looks where the existing feature supports it.
- [ ] Make the outfit view fit phone screens without clipping.

### Acceptance checks
- [ ] Each category loads the correct items.
- [ ] Voting persists and displays confirmed results.
- [ ] Outfit pieces appear in the intended positions.
- [ ] Saved looks can be reopened by their owner.
- [ ] A missing image or item does not break the entire outfit view.

## 7. Phase 6 — Winning Look and Winners

### Member journey
Members vote on looks, view the winning combination, and explore previous winners.

### Implementation checklist
- [ ] Preserve the existing Winning Look experience.
- [ ] Show the current winning outfit using real voting results.
- [ ] Provide Vote, Remix, and Share actions where supported.
- [ ] Prevent duplicate or unauthorized voting according to the existing rules.
- [ ] Show the winner and vote totals only when backed by server data.
- [ ] Provide a Winners destination/history if supported by the existing product.
- [ ] Define and display competition closing times and tie handling clearly.

### Acceptance checks
- [ ] A valid vote is recorded once and reflected correctly.
- [ ] A member cannot vote after a closed round unless the rules permit it.
- [ ] Winner calculation matches the backend result.
- [ ] Remix/share actions use the correct look and attribution.

## 8. Phase 7 — GoGo

### Member journey
Members explore and participate in DC GoGo music and culture.

### Implementation checklist
- [ ] Give GoGo a distinct destination and visual identity.
- [ ] Display approved GoGo-related content and submissions.
- [ ] Support relevant music, artist, band, dance, and culture discussions as existing product rules allow.
- [ ] Reuse existing moderation, voting, and community safety rules where appropriate.
- [ ] Keep GoGo distinct from the general Music section while allowing relevant cross-discovery.
- [ ] Do not invent artist content or popularity figures.

### Acceptance checks
- [ ] GoGo opens from the home screen and navigation.
- [ ] Only eligible/approved content appears.
- [ ] GoGo content actions behave correctly on mobile.

## 9. Phase 8 — The Challenge / Challenge Chain

### Member journey
A member discovers a challenge, reviews its rules and deadline, participates, and sees the outcome.

### Implementation checklist
- [ ] Keep individual member challenges separate from Pic A Play.
- [ ] Display challenge title, description, category, rules, start/end dates, and status.
- [ ] Support participation/submission using the approved content types.
- [ ] Validate submissions and enforce challenge eligibility.
- [ ] Provide likes/votes or judging only according to each challenge's defined rules.
- [ ] Prevent submissions after closing unless explicitly allowed.
- [ ] Provide moderation/reporting for challenge submissions.
- [ ] Display winners/results only after the defined process completes.
- [ ] Preserve Challenge Chain behavior and any existing progression rules.

### Acceptance checks
- [ ] A member can understand the challenge before joining.
- [ ] Eligible submissions are stored and displayed.
- [ ] Ineligible or late submissions are rejected with a clear message.
- [ ] Challenge results match the configured rules.

## 10. Phase 9 — Pic A Play

### Member journey
A member chooses a sport, selects a position/category where applicable, compares two plays, and votes.

### Sports order
1. Basketball
2. Football
3. Baseball
4. Soccer
5. Tennis
6. Hockey
7. Rugby
8. Boxing
9. MMA

### Implementation checklist
- [ ] Preserve the nine sports and their intended display order.
- [ ] Keep tennis, boxing, and MMA category selection simple; do not introduce unnecessary weight-class complexity.
- [ ] Load positions/categories appropriate to the selected sport.
- [ ] Load eligible plays through the correct sports-play-position relationship.
- [ ] Ensure play category foreign-key values match valid catalog records.
- [ ] Preserve the three-slot layout.
- [ ] Slot 1 is a fan play choice.
- [ ] Slot 2 is a fan play choice.
- [ ] Slot 3 is reserved for a clearly labelled advertising/sponsored placement.
- [ ] Do not repurpose slot 3 as a third fan choice.
- [ ] Record votes against the correct round, sport, category, play, and authenticated member.
- [ ] Enforce one-vote/choice rules as defined by the round.
- [ ] Provide an empty state if there are not two eligible plays.
- [ ] Support community play submissions with review/moderation before publication.

### Acceptance checks
- [ ] Each sport loads the correct categories/positions.
- [ ] Each category loads only its eligible plays.
- [ ] Two fan-choice slots work independently.
- [ ] Sponsored slot remains separate from fan voting.
- [ ] Vote changes and round results match backend records.
- [ ] Invalid category references are rejected before insert with a useful message.

## 11. Phase 10 — Music

### Member journey
A member discovers clean/eligible tracks, explores genres, votes for a favourite, and visits the external music provider to listen.

### Implementation checklist
- [ ] Preserve the existing music submission and admin approval workflow.
- [ ] Keep OWL PIC from hosting or directly uploading/playing copyrighted songs.
- [ ] Use approved external provider search and outbound links.
- [ ] Filter for clean/non-explicit tracks using the existing provider metadata rules.
- [ ] Display track title, artist, genre, artwork, and provider where available.
- [ ] Preserve genre-specific voting and vote-switch/remove behavior.
- [ ] Use actual votes for “Most Liked Song.”
- [ ] Preserve daily trending snapshot behavior if enabled.
- [ ] Preserve Featured 10 sponsored artist/label/company placements.
- [ ] Clearly label paid/sponsored music placements.
- [ ] Keep moderator, music admin, and analytics permissions distinct.

### Acceptance checks
- [ ] Only eligible/approved tracks appear in public voting.
- [ ] External listening links open the correct provider destination.
- [ ] Vote changes follow the existing one-active-vote-per-genre rules.
- [ ] Admin approval/rejection and moderator flagging remain protected.
- [ ] Sponsored placements are clearly distinguished.

## 12. Phase 11 — Community

### Member journey
A member creates a post, browses the feed, reacts, comments, shares, follows other members, and discovers community highlights.

### Community filters
- [ ] All Activity
- [ ] Fashion
- [ ] Music
- [ ] Sports
- [ ] Lifestyle
- [ ] GoGo

### Community feed presentation — approved owner decision
- [ ] Make the member Community feed the first/home browsing experience in the app, with continuous vertical scrolling.
- [ ] Render each post as the member's outfit photo first, followed by a four-slot visual row: slots 1–3 show picture thumbnails of only the specific items/content the member selected (for example, a shirt, shoes, or selected Music/Sports content); slot 4 is reserved for a clearly labelled advertisement/sponsored placement.
- [ ] Show outfit item thumbnails with item names/categories where available; allow a tap to open the item's details.
- [ ] Keep My Closet private by default. Never display a member's entire closet in the public feed; only show items explicitly attached to that specific shared look and permitted by post visibility.
- [ ] If a post has no attached closet items, show the photo and caption normally, omit the item strip, and continue the feed without an empty placeholder.
- [ ] If a member's closet is empty, do not block or replace the Community feed; show the normal feed and offer an optional prompt to add items to My Closet.
- [ ] Keep Trending Now easy to reach from the home screen/navigation; selecting it opens the existing Fashion, Music, and Sports trending experience.
- [ ] Use real approved member posts only; do not insert sample/fake member identities or generated public activity.
- [ ] Load feed images lazily and paginate/infinite-scroll so the app remains responsive on phones and tablets.
- [ ] Preserve likes, comments, sharing, reporting, moderation, and each post's existing visibility rules.

### Member-selected categories and privacy
- [ ] Let a post owner select one or more categories for each post (for example Fashion, Music, Sports, Lifestyle, or GoGo).
- [ ] Use picture-based thumbnails for the owner's selected shared items/content in the first three slots beneath the post image (for example, shirt picture, shoes picture, and another selected item/content picture), rather than replacing these with text-only category buttons.
- [ ] Reserve the fourth slot for a clearly labelled advertisement/sponsored placement; it is not an organic member item or a fan-voting choice.
- [ ] Tapping one of the first three shared-content pictures reveals only the specific item/content the owner chose to attach under that category.
- [ ] Closing the expanded category returns the viewer to the Community feed at the same post and scroll position, without restarting the feed.
- [ ] Allow members to Like or Vote on the shared content where supported by that category; make the action clear and apply it to the correct post/item/content.
- [ ] Preserve existing category-specific vote eligibility, round rules, and one-vote limits; do not invent voting for categories without a defined voting feature.
- [ ] Record interactions for the authenticated member and show only real server-confirmed like/vote totals; repeated taps must not create unauthorized duplicates.
- [ ] Never expose the member's full My Closet or automatically pull unselected items/content into a post.
- [ ] If no categories/content are selected, do not show empty organic-content slots; handle the reserved advertising slot according to ad-placement rules without affecting the post.
- [ ] Enforce post-specific selection and visibility in database queries and RLS, not just the UI.

### Implementation checklist
- [ ] Preserve existing Community and Community Looks functionality.
- [ ] Build a combined All Activity feed from eligible real member posts.
- [ ] Add category filtering.
- [ ] Add Create Post for supported text, photo, and video content.
- [ ] Support camera/photo picker as appropriate on each platform.
- [ ] Support likes, comments, and sharing with server-confirmed results.
- [ ] Support member profiles and follow/unfollow where already supported.
- [ ] Add post and account reporting.
- [ ] Add block/mute controls where supported by product policy.
- [ ] Apply moderation and visibility rules before displaying content.
- [ ] Keep Community Highlights focused on authentic member contributions.
- [ ] Never insert AI-generated public people or fake member activity.
- [ ] Label sponsored content separately from organic community posts.
- [ ] Protect private posts and media from unauthorized access.

### Acceptance checks
- [ ] A member can create an eligible post and see it in the correct feed.
- [ ] Category filters show matching posts.
- [ ] Likes/comments persist and are not duplicated by repeated taps.
- [ ] Tapping any of the first three picture-based shared-content slots reveals only explicitly shared content, and supported likes/votes persist against the correct content under existing backend rules.
- [ ] The fourth slot is reserved for clearly labelled advertising/sponsored content and is excluded from organic member likes/votes.
- [ ] Closing a category returns to the same place in the Community feed.
- [ ] Sharing respects the post's visibility and privacy.
- [ ] Reports reach the moderation workflow.
- [ ] Blocked/private content is not exposed through direct links or API calls.

## 13. Phase 12 — My Closet

### Member journey
A member saves real wardrobe items and uses them in outfit building and Hey Owl recommendations.

### Implementation checklist
- [ ] Preserve the existing My Closet data model and upload flow.
- [ ] Support wardrobe categories and item images.
- [ ] Allow the member to add, view, edit, and remove their own saved items according to current functionality.
- [ ] Make closet content private to the authenticated member by default.
- [ ] Ensure image upload, storage, and access rules are secure.
- [ ] Allow wardrobe items to be reused in Build the Look.
- [ ] Make closet data available to Hey Owl only for the authenticated member and only for the requested task.

### Acceptance checks
- [ ] A member can manage their own closet.
- [ ] Another member cannot read or alter private closet data.
- [ ] Uploaded images display correctly after app restart.
- [ ] Deleting an item follows the intended storage/database behavior.

## 14. Phase 13 — Hey Owl AI assistant

### Member journey
A member opens Hey Owl, asks a question in natural language, and receives a useful answer based on authorized data and connected services.

### Assistant foundation
- [ ] Add a Hey Owl entry point on the home screen and a dedicated assistant screen.
- [ ] Create a conversation interface with clear loading, error, and retry states.
- [ ] Connect through a secure server-side endpoint; never put model/provider secrets in public JavaScript or the mobile bundle.
- [ ] Authenticate requests and enforce member-specific data access.
- [ ] Explain when the assistant lacks data or a provider is unavailable.
- [ ] Clearly distinguish estimates, suggestions, provider results, and confirmed actions.
- [ ] Provide a way to clear conversation history according to the chosen retention policy.
- [ ] Do not claim that an external action (booking, purchase, or message) happened unless confirmed by its provider.

### Weather + wardrobe
- [ ] Ask for device location permission only when needed.
- [ ] Offer manual location selection/entry.
- [ ] Connect a weather provider after its terms, cost, and data freshness are reviewed.
- [ ] Display the forecast's location and last-updated time.
- [ ] Query only the authenticated member's authorized My Closet items.
- [ ] Prioritize items the member actually saved.
- [ ] Label any suggested item not found in My Closet as an alternative, not owned.
- [ ] Handle missing, stale, or unavailable weather data.

### Food, dining, and date-night planning
- [ ] Offer permission-based or manually selected location.
- [ ] Connect a venue/restaurant discovery provider after its terms and cost are reviewed.
- [ ] Show relevant venue details, cuisine/type, distance, and provider source where available.
- [ ] Accept total budget, party size, and optional drink preference.
- [ ] Estimate food, optional drinks, tax, and tip where data supports it.
- [ ] Label estimates and assumptions clearly.
- [ ] Indicate whether an estimated total appears to fit the budget.
- [ ] Never claim real-time reservation availability without a booking provider confirmation.
- [ ] Never claim a reservation is booked without a confirmed booking response.

### Privacy and trust
- [ ] Provide location permission explanation and manual fallback.
- [ ] Provide controls to revoke/change location permission.
- [ ] Minimize data sent to assistant/provider services.
- [ ] Keep location, closet, and personal preferences private to the authenticated member.
- [ ] Document retention and deletion behavior for assistant conversations.
- [ ] Add clear privacy disclosures before launch.

### Acceptance checks
- [ ] Assistant replies only after the secure endpoint responds.
- [ ] Unauthorized requests cannot retrieve another member's closet.
- [ ] Location is not accessed without the member's permission.
- [ ] Manual location works without device location permission.
- [ ] Weather answers identify stale/missing data.
- [ ] Outfit suggestions prioritize actual saved items.
- [ ] Date-night totals identify estimates and assumptions.
- [ ] No unsupported booking or availability claims are shown.

## 15. Phase 14 — Profiles, follows, and member settings

### Member journey
A member edits their profile, controls visibility, follows others, and manages account preferences.

### Implementation checklist
- [ ] Preserve existing profile functionality and data.
- [ ] Support profile photo, username, bio, and approved profile details.
- [ ] Show followers/following and public activity according to privacy settings.
- [ ] Provide edit profile and account settings.
- [ ] Provide notification preferences.
- [ ] Provide privacy and visibility controls.
- [ ] Provide password/security and sign-out options.
- [ ] Provide blocked-account management where supported.
- [ ] Ensure member data is scoped to the signed-in account.

### Acceptance checks
- [ ] Profile updates persist.
- [ ] Public/private visibility rules work.
- [ ] Following and unfollowing update consistently.
- [ ] Account settings cannot be changed by another member.

## 16. Phase 15 — Notifications and messaging of activity

### Member journey
A member receives relevant updates about their OWL PIC activity.

### Implementation checklist
- [ ] Define supported notification events: likes, comments, follows, challenge activity, winning results, music activity, and other approved events.
- [ ] Add in-app notification list and unread/read states.
- [ ] Add push notifications only after native permissions and provider configuration are complete.
- [ ] Let members control notification categories.
- [ ] Avoid exposing private post content in lock-screen notifications.
- [ ] Ensure tapping a notification opens the correct authorized app destination.
- [ ] Prevent duplicate or excessive notifications.

### Acceptance checks
- [ ] Notification appears only for a real event.
- [ ] Read/unread state persists.
- [ ] Push permission is requested contextually and can be declined.
- [ ] Deep links respect authentication and content privacy.

## 17. Phase 16 — Administration, moderation, advertising, and analytics

### Implementation checklist
- [ ] Preserve the existing admin portal and role model.
- [ ] Keep owner-only financial and advertising controls restricted.
- [ ] Preserve Music Management, Music Voting, Featured 10, Photo Moderation, Analytics, Advertising, Reports, and Live areas.
- [ ] Verify all admin permissions server-side; hiding a button is not authorization.
- [ ] Review whether admin pages/assets should be included in the member app bundle, without removing or weakening working admin functionality.
- [ ] Keep moderation queues and decisions auditable.
- [ ] Clearly label ads and sponsored placements.
- [ ] Ensure analytics do not expose private member data unnecessarily.
- [ ] Test admin access separately from ordinary member access.

### Acceptance checks
- [ ] Ordinary members cannot access admin data or actions.
- [ ] Each admin role can perform only its permitted tasks.
- [ ] Owner-only controls reject unauthorized requests server-side.
- [ ] Moderation and advertising changes are reflected consistently.

## 18. Phase 17 — Native Android/iOS capabilities

### Implementation checklist
- [ ] Generate and configure the Android project.
- [ ] Generate and configure the iOS project.
- [ ] Configure app icons, splash screens, status/navigation bars, and safe areas.
- [ ] Configure camera/photo picker permissions and explanations.
- [ ] Test media uploads on real devices.
- [ ] Configure share sheet behavior.
- [ ] Configure app links/deep links and OAuth redirects.
- [ ] Configure push notifications if included in the launch scope.
- [ ] Handle offline and interrupted upload behavior.
- [ ] Ensure private data is not cached in shared web caches.
- [ ] Review external links and decide which open in-app versus system browser.
- [ ] Check accessibility, screen readers, contrast, and dynamic text.

### Acceptance checks
- [ ] Android build installs and launches on supported Android versions.
- [ ] iOS build installs and launches on supported iOS versions.
- [ ] Camera/photo picker works on physical devices.
- [ ] Uploads recover or fail safely when network connectivity changes.
- [ ] OAuth and app links return to the correct screen.
- [ ] No private member information is exposed through app cache or logs.

## 19. Phase 18 — Full quality assurance and security testing

### Functional test pass
- [ ] New account registration and verification.
- [ ] Login, Facebook OAuth, logout, and password recovery.
- [ ] Home and every navigation destination.
- [ ] Trending category filters and real rankings.
- [ ] Fashion catalog and voting.
- [ ] Build the Look composition and save/share.
- [ ] Winning Look and winner history.
- [ ] GoGo content and actions.
- [ ] Challenge/Challenge Chain participation and outcomes.
- [ ] Pic A Play for all nine sports, including the two fan slots and sponsored third slot.
- [ ] Music discovery, clean-track filtering, external links, voting, and admin approval.
- [ ] Community post creation, feed filters, likes, comments, sharing, reporting, and moderation.
- [ ] My Closet create/view/edit/delete and private access.
- [ ] Hey Owl chat, weather, closet recommendations, dining estimates, and privacy controls.
- [ ] Profile, follows, settings, and notifications.
- [ ] Admin permissions and moderation.

### Device and non-functional test pass
- [ ] Small Android phone.
- [ ] Larger Android phone.
- [ ] Android tablet where supported.
- [ ] Small iPhone.
- [ ] Larger iPhone.
- [ ] iPad where supported.
- [ ] Slow network and offline behavior.
- [ ] Interrupted upload and app resume.
- [ ] App update and session persistence.
- [ ] Accessibility and dynamic text.
- [ ] Performance and battery impact.
- [ ] Security and Supabase row-level security review.
- [ ] Privacy disclosures and data retention review.

## 20. Phase 19 — Store preparation and public release

### Google Play
- [ ] Prepare Android release build and signing.
- [ ] Prepare store listing, screenshots, feature graphic, description, and support links.
- [ ] Complete privacy/data safety disclosures accurately.
- [ ] Complete internal/closed testing requirements.
- [ ] Resolve store review issues.
- [ ] Confirm public availability before announcing the app.

### Apple App Store
- [ ] Build and sign the iOS release using macOS/Xcode or a suitable macOS build service.
- [ ] Prepare App Store listing, screenshots, description, and support links.
- [ ] Complete privacy disclosures and required review information accurately.
- [ ] Test with TestFlight.
- [ ] Resolve store review issues.
- [ ] Confirm public availability before announcing the app.

### Release acceptance
- [ ] Android app is publicly available and installable from Google Play.
- [ ] iOS app is publicly available and installable from the Apple App Store.
- [ ] Store links are verified on actual devices.
- [ ] Support and privacy links are live.
- [ ] Monitoring, crash reporting, and support process are ready.

## 21. Phase 20 — Website-to-app transition

**This phase happens only after both apps are approved and publicly available.**

### Website transition checklist
- [ ] Keep the current website and production branch unchanged until release readiness is confirmed.
- [ ] Create a branded OWL PIC download landing page.
- [ ] Display the OWL PIC logo and “FASHION • MUSIC • SPORTS • CULTURE.”
- [ ] Add verified Google Play and Apple App Store download links.
- [ ] Add QR codes that resolve to the correct official store listings.
- [ ] Include app screenshots, feature highlights, support, and privacy links.
- [ ] Keep a fallback web experience or essential account/support route available where needed during rollout.
- [ ] Test the landing page on mobile and desktop.
- [ ] Announce the transition only after both stores are live.
- [ ] Obtain explicit owner approval before changing the production website or merging app work into `main`.

### Final acceptance
- [ ] Website visitors can identify and download the correct app for their device.
- [ ] Both store links and QR codes work.
- [ ] Members can still reach support and privacy information.
- [ ] The live website was not switched prematurely.

---

## Definition of done

A phase is complete only when:
1. Its implementation is committed to `owlpic-app-development`.
2. The relevant acceptance checks have been run.
3. Results and known limitations are documented.
4. Existing working features have not regressed.
5. The owner has reviewed the result before any production change.

## Current project status at checklist creation

- [x] App plan and roadmap exist.
- [x] Compatibility audit document exists.
- [x] Capacitor wrapper scaffold and web preparation script exist.
- [x] App development branch is separate from production.
- [ ] Android native project generated and tested.
- [ ] iOS native project generated and tested.
- [ ] Full app feature test pass completed.
- [ ] Store releases approved.
- [ ] Website download landing page launched.

**Next execution step:** validate the local Windows development environment, then generate and run the Android project without changing the production website.
