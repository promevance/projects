# Logo

Renders the apromée wordmark (v2 custom lettering) or the open-o symbol inline, from the same outlines as the files in `assets/Logos/`.

- Use `variant="primary"` on Sunshine, cream, off-white or white; `variant="reversed"` on Deep Green; `variant="mono"` with a `color` for one-colour use (white on photography).
- Size by `height`. Under 120 px wide, pass `small` for the small wordmark (opened spacing); never go under 80 px wide. Under 48 px, use `kind="symbol"` with `small` (heavier ring, wider lid gap).
- Leave a lid's height of clear space around it. Never animate it with a loop; the logo animation is a video asset.
- Consumer provides: placement and clear space. Pass `label=""` when the name is already written next to it.
