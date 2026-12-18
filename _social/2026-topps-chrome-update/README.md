# 2026 Topps Chrome Update: social post

17 slides in STAR Cards colors:
- `out/carousel/`: 1080x1350 PNGs for an Instagram or Facebook carousel
- `out/story/` and `out/chrome-update-reel.mp4`: 1080x1920 versions and a ~50 second video for TikTok and Reels

Slides (18): cover · what's in each box · base parallel rainbow · box-exclusive parallels · our retail insert pulls · our retail parallel and auto pulls · Chromatic Cornerstones (retail-only insert) · 6 case hits, one slide each · hobby-side case hits · retail-only case hits · base short prints (All-Star Game and Rookie SSPs) · biggest hits (Debut Patch autos, dual autos) · our chase / call to action.

Photos of our own pulls come from `images/pulls/` on the website.

## Adding the Topps photos

Every slide with a Topps image shows a credit line (set `credit` in `data.js`).
Topps' images are not committed: this repository is public. Keep your own copies.
Save each image into `photos/` under the name below. `.jpg`, `.png` and `.webp` all work.
Cards without a photo show a labeled dashed box. All 12 case hits now have photos (Topps on X, swishbreaks on Instagram).

| Slide | File name |
|---|---|
| Alter Ego (two photos) | `alter-ego-harper`, `alter-ego-anthony` |
| Chromatic Cornerstones | `cc-misiorowski`, `cc-mcgonigle`, `cc-wetherholt` |
| Short prints | `ssp-asg-harper`, `ssp-rookie-mcgonigle` |
| Biggest hits | `debut-patch-murakami`, `dual-auto-alonso-ripken` |
| Topps Chrome Expose | `topps-chrome-expose` |
| Helix | `helix` |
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
> Our chase? Bryce Harper's "Bam Bam" Alter Ego and any 1/1 MLB Debut Patch Auto. What's yours? Drop it below 👇 and save this for your next rip.
>
> ⚠️ Odds are estimates from published checklists and are not guaranteed. Please verify with Topps before buying.
>
> 📸 Card images courtesy of @Topps on X and @swishbreaks on Instagram. Mickey SuperFractor photo from an eBay listing, shared by @Topps.
>
> #ToppsChrome #ChromeUpdate #BaseballCards #TheHobby #CaseHit #SportsCards #Refractor #CardBreaks

Every slide carries a disclaimer: odds are estimates from published checklists, not guarantees, and should be verified with Topps.
