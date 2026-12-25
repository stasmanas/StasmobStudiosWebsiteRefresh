# Fix the white preview

## Intended outcome

The preview pane should render the StasMobStudios site instead of staying blank white, including when the preview runs in a sandboxed frame that blocks cookies or site storage.

## What is causing it

The app initializes visitor analytics before React mounts. The analytics SDK reads `document.cookie` without a guard. In a sandboxed preview frame, that access throws a `SecurityError`, so startup stops before the page is rendered and `#root` remains empty. Opening the same site directly works because cookies are available there.

## Scope

- [ ] Make analytics startup fail-safe: when cookies are unavailable, skip analytics initialization and continue rendering the site normally.
- [ ] Keep analytics behavior unchanged wherever cookies are available, including existing event names and data collection.
- [ ] Leave all page content, layout, routing, metadata, images, project galleries and fullscreen live-project previews unchanged.
- [ ] Confirm the site renders in a sandboxed preview frame with no blank root, and still loads normally outside the preview.
- [ ] Run the project's existing checks after the change.

## Explicit exclusions

- No change to the preview embedding policy or preview infrastructure.
- No new dependencies, storage fallbacks or tracking behavior.
- Analytics will simply be unavailable in cookie-blocked contexts, since the current SDK cannot establish a visitor/session identity there.
