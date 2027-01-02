# OWL PIC Community Outfit Feed — Approved App Experience

**Status:** Product decision approved; implementation and acceptance testing are still pending.
**Target branch:** `owlpic-app-development`
**Production:** No production files or branch are changed by this document.

## Home experience

The app opens to a vertically scrolling Community feed. Each post is presented in this order:

1. Member identity (profile photo and username).
2. The member's outfit/photo.
3. A horizontal four-slot visual row directly beneath the member's picture: the first three slots show picture thumbnails of the specific items/content the member chose to share (for example, a shirt, shoes, or selected Music/Sports content); the fourth slot is reserved for a clearly labelled advertisement/sponsored placement.
4. The post caption and existing social actions (like, comment, share, report).
5. The next member's post, following the same order.

This repeats as the member scrolls. Feed loading should be paginated and media should load lazily.

## Outfit item rules

- Only show items the post owner deliberately selected/attached to that specific shared look.
- Do not expose the member's complete My Closet in a public post.
- My Closet remains private to its owner by default.
- A member may share a look without attaching any closet items. In that case, show the photo and caption normally; omit the item row entirely and continue to the next post.
- An empty My Closet must never block the Community feed or create a blank feed state.
- Tapping an attached item opens its details. Any purchase/discovery link must be based on actual item data, not invented product availability.
- The first three visual slots use real pictures/thumbnails for the owner's selected shared items/content (for example, a shirt picture, shoes picture, and another selected item/category). Tapping a shared-content slot opens that specific shared content and its supported Like/Vote action. Closing it returns the viewer to the Community feed at the same place.
- The fourth slot is reserved for advertising/sponsored content, visually labelled as Ad or Sponsored and kept separate from organic member content and voting.
- Respect post visibility and existing moderation/RLS rules for both the post and attached item records.
- Preserve existing category-specific like/vote rules; do not silently change vote limits, round rules, or eligibility.

## Member-selected post categories and privacy

- The post owner may choose one or more categories to attach to an individual post, such as Fashion, Music, Sports, Lifestyle, or GoGo.
- Show picture thumbnails for the specific items/content the owner selected directly beneath the post picture, using the first three slots. Examples include a shirt image, shoe image, or another selected Fashion, Music, Sports, Lifestyle, or GoGo item/content.
- The fourth slot in this row is reserved for advertising/sponsored content; it is not a member closet item, category, or fan-voting choice.
- A viewer may tap one of the first three shared-content pictures to open and explore only the specific item or content the owner deliberately attached under that category.
- The category content opens as a temporary expanded view/panel within the Community experience. When the viewer closes it, return to the Community feed at the same post and scroll position; do not send them to a separate home screen or restart the feed.
- From the selected category, viewers can like or vote on the shared content where that category supports the relevant interaction. Make the available action clear (Like, Vote, or both) and connect it to the correct existing backend rules.
- Likes and votes must be recorded against the specific shared post/item/content and authenticated member, with server-side duplicate-vote limits, eligibility checks, and confirmed counts. Do not treat opening a category as a vote.
- Do not create a generic vote action for categories that do not have a defined voting feature; use Like where appropriate and preserve existing category-specific voting behavior.
- The owner chooses the individual items/content for each category. Selecting a category does not grant access to the member's complete closet, music activity, sports interests, or other private account data.
- If the owner selects multiple categories, show the corresponding selected content pictures within the first three slots; if they select none, do not show empty organic-content slots. Keep the fourth advertising slot reserved according to ad-placement rules.
- Never automatically populate a post from the member's full My Closet or other private collections.
- Enforce these limits in database queries and row-level security, not only by hiding content in the interface.
- Category interactions must support likes or votes as defined for the selected content, with real server-confirmed totals and no fabricated counts.

## Navigation

- Community feed is the default home browsing destination.
- Trending Now remains easy to reach from the home screen and app navigation.
- Trending Now continues to open the existing Fashion, Music, and Sports categories and real vote/like-based results.
- Do not remove or repurpose existing app sections.

## Data and security implementation notes

The current shared-look upload flow writes a `look_posts` row with `closet_id: null`. The current gallery reads the post and its image, but does not fetch a post-to-closet-item relationship. Therefore the item strip cannot safely be implemented by simply reading all rows from `closet_items`.

Before enabling item strips, inspect the actual Supabase schema and RLS policies, then add a dedicated relationship between a shared look and the selected closet items (for example, a join table keyed by `look_post_id` and `closet_item_id`, with ownership validation). Do not assume column names or deploy SQL until the live schema and existing policies have been inspected.

The server/database must enforce:
- A member can attach only their own closet items to their own post.
- A viewer can read attached item metadata/images only when allowed to view the parent post and the shared item.
- Private closet records remain private; attaching selected items to a public look is an intentional, limited share of those selected items only.
- Deleting a post or closet item handles relationship cleanup safely.
- Existing post visibility, one-person sharing, follower visibility, and moderation rules remain authoritative.

## Acceptance checks

- Home opens on the Community feed and scrolls vertically on phone and tablet.
- Each post shows its owner photo followed by up to three picture-based shared-content slots and a fourth reserved advertising slot.
- Item thumbnails belong only to that post's explicit selections.
- A post with no selected items displays normally without an empty item strip.
- An owner with an empty closet can still browse all eligible community posts.
- A member cannot attach another member's closet item.
- A viewer cannot retrieve private posts or their attached items through direct requests.
- Trending Now is reachable without leaving or losing the feed experience.
- Existing likes, comments, sharing, reporting, moderation, and privacy behavior still work.
- Tapping one of the first three shared-content pictures opens only the attached content; supported Like/Vote actions apply to the correct content and obey existing backend rules.
- The fourth slot displays only clearly labelled advertising/sponsored content and is not counted as an organic member item or fan vote.
- Closing the category returns to the Community feed at the same post and scroll position, without losing the viewer's place.
- Repeated taps cannot create duplicate likes/votes beyond the existing allowed behavior; displayed totals update only after server confirmation.

## Current implementation boundary

This document records the approved experience and required safeguards. It does not claim that the UI, database relationship, RLS policies, or device behavior have already been implemented or tested.
