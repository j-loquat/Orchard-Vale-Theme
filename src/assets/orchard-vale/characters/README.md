# Orchard Vale Illustrated Characters

Category 7 asset pack for Orchard Vale HTML front-ends.

This pack contains transparent WebP character assets (avatars `256x256`, full-body `768x768`; file names keep their original `-512`/`-1024` suffixes) for avatars, advisors, helpers, assignees, empty states, onboarding moments, side panels, and status context.

## Outputs

### Avatars

- `avatars/avatar-badger-orchestrator-neutral-512.webp` - Badger Orchestrator Neutral
- `avatars/avatar-deer-governance-calm-512.webp` - Deer Governance Calm
- `avatars/avatar-fox-implementer-focused-512.webp` - Fox Implementer Focused
- `avatars/avatar-mole-engineer-focused-512.webp` - Mole Engineer Focused
- `avatars/avatar-mouse-clerk-cheerful-512.webp` - Mouse Clerk Cheerful
- `avatars/avatar-otter-success-warm-512.webp` - Otter Success Warm
- `avatars/avatar-owl-scholar-neutral-512.webp` - Owl Scholar Neutral
- `avatars/avatar-rabbit-planner-attentive-512.webp` - Rabbit Planner Attentive
- `avatars/avatar-robin-courier-alert-512.webp` - Robin Courier Alert
- `avatars/avatar-squirrel-resource-manager-busy-512.webp` - Squirrel Resource Manager Busy

### Full-Body Helpers

- `fullbody/character-badger-orchestrator-standing-1024.webp` - Badger Orchestrator Standing
- `fullbody/character-deer-governance-standing-1024.webp` - Deer Governance Standing
- `fullbody/character-fox-implementer-standing-1024.webp` - Fox Implementer Standing
- `fullbody/character-mole-engineer-kneeling-1024.webp` - Mole Engineer Kneeling
- `fullbody/character-mouse-clerk-seated-1024.webp` - Mouse Clerk Seated
- `fullbody/character-otter-success-standing-1024.webp` - Otter Success Standing
- `fullbody/character-owl-scholar-seated-1024.webp` - Owl Scholar Seated
- `fullbody/character-rabbit-planner-standing-1024.webp` - Rabbit Planner Standing
- `fullbody/character-robin-courier-perched-1024.webp` - Robin Courier Perched
- `fullbody/character-squirrel-resource-manager-standing-1024.webp` - Squirrel Resource Manager Standing

### Animated helpers

Each transparent GIF loops every 5.12 seconds on a 512 × 512 canvas. The framing matches the square full-body WebP. In the [Character Registry](../../../../demo/character-gallery.html), choose **Play GIF** to preview a loop over its scene or **Copy GIF Path** to reuse it.

| Asset | Action |
| --- | --- |
| [Badger Orchestrator](animated/character-badger-orchestrator.gif) | Assigns work to three helpers and ticks off their tasks. |
| [Deer Governance Steward](animated/character-deer-governance.gif) | Turns a rulebook page, highlights a clause and approves it. |
| [Fox Implementer](animated/character-fox-implementer.gif) | Builds a cottage from the foundation to the roof. |
| [Mole Engineer](animated/character-mole-engineer.gif) | Runs the machine and checks connections on a diagram. |
| [Mouse Clerk](animated/character-mouse-clerk.gif) | Writes a record in ink and lifts the quill. |
| [Otter Success Steward](animated/character-otter-success.gif) | Checks off a goal and presents a gold star medal. |
| [Owl Scholar](animated/character-owl-scholar.gif) | Examines a passage with a magnifying glass and verifies the source. |
| [Rabbit Planner](animated/character-rabbit-planner.gif) | Traces a route between pins on the planning board. |
| [Robin Courier](animated/character-robin-courier.gif) | Announces a letter and marks it delivered. |
| [Squirrel Resource Keeper](animated/character-squirrel-resource-manager.gif) | Tallies supplies and stacks coins in the chest. |

Keep the WebP as the default and offer a way to return to it. Load the GIF on request. A GIF plays as soon as its image loads, even with reduced motion enabled. Keep real task status in HTML so the animation can be turned off without losing information.

## Usage Guidance

- Use avatar portraits in rosters, comments, owner chips, assistant panels, and guild/team selectors.
- Use full-body helpers for side panels, empty states, onboarding, celebratory states, and app-specific guidance.
- Keep HTML text separate from the images; these assets intentionally avoid baked-in labels.
- Place characters on parchment or light patterned surfaces when possible; avoid dark busy backdrops behind detailed poses.
- Use one character at a time in dense product screens so the theme stays mature and readable.

## Files

- `characters-preview.html` shows the static artwork in a browser grid.
- `characters-avatar-contact-sheet.png` reviews the avatar set.
- `characters-fullbody-contact-sheet.png` reviews the full-body set.
- `characters-contact-sheet.png` combines both sheets.
- Original chroma-key generations are archived outside the runtime assets in `art-sources/characters/source-keyed/`.
