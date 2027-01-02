# OWL PIC App Compatibility Audit

Audit target: `owlpic-app-development` branch. This document records observations from the current repository files; it is not a device-test report.

## Existing app structure observed

- The main experience is currently a static HTML/CSS/JavaScript site: `index.html`, `styles.css`, and `script.js`.
- Separate pages include `auth.html`, `profile.html`, `admin.html`, and `legal.html`.
- The main page loads Supabase JS v2 from jsDelivr and then loads `script.js`.
- The profile page also loads Supabase JS v2 from jsDelivr and contains its own Supabase client setup.
- `script.js` contains the shared Supabase client setup and existing member, voting, music, closet, and community workflows.
- The Capacitor preparation script copies repository root files and folders into `mobile-app/www`, excluding Git metadata, GitHub configuration, the mobile-app folder, node_modules, and generated web output.
- The app package currently defines a local web-bundle preparation step and Capacitor Android/iOS helper commands.

## Compatibility items to address before native release

### 1. Authentication and deep links
- Current login redirects use relative web paths such as `auth.html` and `index.html`.
- The login return destination is checked against the current web origin before navigation, which is a useful web safeguard.
- Native app OAuth and email-confirmation flows need a deliberate deep-link / app-link design. The current relative web redirect flow has not been verified in a Capacitor native runtime.
- Facebook is the planned sole social sign-in provider for now. Add it only after the Supabase provider settings, Facebook app settings, callback URLs, and native return flow have been configured and tested.
- Do not weaken the existing safe return-destination validation when adding native callbacks.

### 2. Supabase and data privacy
- The repository contains a Supabase project URL and a publishable/anon client key. These are client-side identifiers, not service-role credentials; database and storage security must continue to rely on correctly configured Supabase Row Level Security and policies.
- Never put a Supabase service-role key, Facebook app secret, AI provider secret, weather provider secret, or other privileged credential in browser code or this repository.
- Validate RLS for every new Hey Owl data access path. My Closet recommendations must query only the signed-in member's authorized wardrobe records.
- Do not cache authenticated member data or Supabase API responses in a service worker.

### 3. External dependencies and offline behavior
- The current main and authentication pages load Supabase JS from jsDelivr. Native builds will need network access for this dependency and for Supabase operations.
- Offline behavior is not yet defined. Do not show stale/private closet or account data as current while offline.
- Decide whether the Supabase library should remain CDN-loaded or be bundled locally as part of a future controlled dependency change. Do not change this during the compatibility audit.

### 4. Media and device capabilities
- Existing code uses Supabase Storage and external media destinations. Camera/photo picker, upload permissions, file handling, share sheet, and external-link behavior need testing on real Android and iOS devices.
- Do not request camera, photo, or location permissions until the member invokes a feature that needs them and the app explains why.
- Test image selection, upload progress, failures, and access rules on both platforms.

### 5. Hey Owl integrations
- Weather and local venue discovery providers have not yet been selected or integrated.
- Location must be opt-in, with manual location entry as an alternative.
- Hey Owl must use secure server-side integration for any provider credentials. Do not put paid provider secrets in `script.js`.
- Weather responses should show freshness and distinguish forecast data from AI-generated outfit advice.
- Restaurant results and date-night totals should be labeled as estimates. Tax, tip, menu prices, and venue availability can change.
- Reservation availability must not be claimed unless a connected booking provider returns a confirmed result.

### 6. App bundle and page review
- The web preparation script currently copies the root site, including the admin and profile pages, into the app web bundle. This does not itself grant admin privileges, but the admin page must continue to enforce server-side role checks and Supabase RLS.
- Review whether every copied root asset and page is intended to ship in the public app bundle. Do not remove existing pages until their role and navigation are understood.
- Confirm that image, stylesheet, script, and internal page links work from the Capacitor local app origin.

## Recommended implementation order

1. Validate the prepared web bundle and internal links without changing the production site.
2. Test existing email sign-in, sign-out, session restoration, profile, admin authorization, uploads, and voting in the Capacitor Android app.
3. Design and validate native deep links and Facebook OAuth callback handling.
4. Build the Hey Owl user interface separately from provider integrations.
5. Add secure weather and My Closet recommendations.
6. Add dining discovery and budget estimates.
7. Add camera/photo picker, share sheet, and notifications only after their use cases and permission prompts are defined.
8. Complete device, accessibility, privacy, and store-readiness testing.

## Not yet verified

- No native Android or iOS project has been built from this branch.
- No Android emulator, iPhone, or iPad test has been performed.
- No Facebook OAuth native callback has been configured or tested.
- No Hey Owl AI, weather, restaurant, or reservation provider has been connected.
- No security audit of Supabase policies has been performed as part of this repository review.
