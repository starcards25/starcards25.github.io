# 2026 Topps Chrome Update: social post

13 slides in STAR Cards colors:
- `out/carousel/`: 1080x1350 PNGs for an Instagram or Facebook carousel
- `out/story/` and `out/chrome-update-reel.mp4`: 1080x1920 versions and a ~40 second video for TikTok and Reels

Slides: cover · what's in each box · base parallel rainbow · box-exclusive parallels · 6 case hits, one slide each · hobby-side case hits · retail-only case hits · call to action.

## Adding the Topps photos

Save each image into `photos/` under the name below. `.jpg`, `.png` and `.webp` all work.
Cards without a photo show a labeled dashed box.

| Slide | File name |
|---|---|
| Topps Chrome Expose | `topps-chrome-expose` |
| Helix | `helix` |
| Alter Ego Super Heroes | `alter-ego-super-heroes` |
| Major League Minis | `major-league-minis` |
| Mickey & Friends Away Jersey | `mickey-and-friends-away-jersey` |
| Cupfractor Variation | `cupfractor` |
| Locked In | `locked-in` |
| Radiating Rookies | `radiating-rookies` |
| Shadow Etch | `shadow-etch` |
| Celebracion | `celebracion` |
| Paradox | `paradox` |
| Glass Canvas | `glass-canvas` |

Then rebuild: `node build.js` (or `node build.js --no-video` for slides only).
All the text and odds live in `data.js`. Edit them there and rebuild.

## Caption

> 2026 Topps Chrome Update is here, and these are the case hits worth chasing 🔥
>
> Topps Chrome Expose is the toughest pull in the set: every copy is numbered /10 or less, about 1 per 62 Hobby cases. Retail gets its own exclusives too: Celebracion, Paradox and Glass Canvas only come in Mega and Value boxes.
>
> Swipe for the full parallel rainbow, what's in every box and where each case hit can be pulled 👉
>
> Which one are you chasing? Drop it below 👇 and save this for your next rip.
>
> #ToppsChrome #ChromeUpdate #BaseballCards #TheHobby #CaseHit #SportsCards #Refractor #CardBreaks

Odds are Topps' published odds, rounded. Individual boxes vary.
