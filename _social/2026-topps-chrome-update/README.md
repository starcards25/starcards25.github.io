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

> 2026 Topps Chrome Update is out. Here's every case hit, short print and big auto, and which boxes they come in 🔥
>
> Swipe through 18 slides 👉
> 📦 What's in each box: Hobby, Jumbo, First Day Issue, Delight, Mega and Value
> 🌈 The full parallel rainbow, plus box exclusives
> 🃏 Inserts, parallels and autos we pulled from retail
> 💎 All 6 case hits, with odds by box type
> 👀 Short prints hiding in the base set. Check the code on the back: All-Star Game SSPs end in 338, Rookie SSPs end in 340
> ✍️ The biggest hits: MLB Debut Patch Autos (every one a 1/1) and Dual Autos
>
> Toughest pull in the set? Topps Chrome Expose: every copy is numbered /10 or less, about 1 per 62 Hobby cases. Retail fans get their own exclusives too: Celebracion, Paradox and Glass Canvas only come in Mega and Value boxes.
>
> 🏆 Congrats to Kevin McGonigle, 2026 AL Rookie of the Year with 28 of 30 first-place votes. Look for him in Chromatic Cornerstones and the Rookie SSPs.
>
> Our chase: Bryce Harper's "Bam Bam" Alter Ego and any 1/1 MLB Debut Patch Auto. What's yours? Drop it below 👇 and save this for your next rip.
>
> Come see us at card shows across Southeastern PA. See where to find us at starcardspa.com.
>
> ⚠️ Odds are estimates from published checklists and are not guaranteed. Please verify with Topps before buying.
>
> 📸 Card images courtesy of @Topps on X and @swishbreaks on Instagram. Mickey SuperFractor photo from an eBay listing, shared by @Topps.
>
> #ToppsChrome #ChromeUpdate #2026ToppsChrome #BaseballCards #TheHobby #CaseHit #ShortPrint #Refractor #SportsCards #CardCollecting #RetailRips #PhilliesCards #PACardShow

## TikTok caption

> Every case hit in 2026 Topps Chrome Update, and which boxes you can pull them from 🔥 Pause on any slide for the odds.
>
> Hidden short prints: check the code on the back. All-Star Game SSPs end in 338, Rookie SSPs end in 340 👀
>
> 🏆 AL Rookie of the Year Kevin McGonigle is in Chromatic Cornerstones and the Rookie SSPs.
>
> Our chase is the Bryce Harper "Bam Bam" Alter Ego. What's yours? 👇
>
> ⚠️ Odds are estimates from published checklists, not guarantees. Verify with Topps.
> 📸 Card images: @Topps (X), @swishbreaks (Instagram), Mickey SuperFractor photo from an eBay listing shared by Topps.
>
> #toppschrome #baseballcards #sportscards #cardtok #thehobby

## Facebook caption

> 2026 Topps Chrome Update is here! We put together a full breakdown of the set: every case hit, the hidden short prints, the big autos, and which boxes you can actually pull them from. 🔥
>
> What's inside:
> 📦 What comes in each box: Hobby, Jumbo, First Day Issue, Delight, Mega and Value
> 🌈 The full parallel rainbow and the box exclusives
> 🃏 Inserts, parallels and autos we've pulled from retail so far
> 💎 All 6 case hits, with odds for each box type
> 👀 Short prints that look like base. Flip the card over and check the code at the bottom: All-Star Game SSPs end in 338, Rookie SSPs end in 340
> ✍️ The biggest hits: MLB Debut Patch Autos (every one a 1/1) and Dual Autos
>
> The toughest pull is Topps Chrome Expose. Every copy is numbered /10 or less, about 1 per 62 Hobby cases. If you mostly buy retail, Celebracion, Paradox and Glass Canvas are only in Mega and Value boxes.
>
> 🏆 Congrats to Kevin McGonigle, 2026 AL Rookie of the Year with 28 of 30 first-place votes! You can find him in Chromatic Cornerstones and the Rookie SSPs.
>
> Our chase: Bryce Harper's "Bam Bam" Alter Ego (had to be a Phillie) and any 1/1 MLB Debut Patch Auto. What are you chasing? Let us know in the comments, and share this with whoever you rip packs with.
>
> Find us at card shows across Southeastern PA: https://starcardspa.com
>
> ⚠️ Odds are estimates from published checklists and are not guaranteed. Please verify with Topps before buying.
>
> 📸 Card images courtesy of Topps (from their X account) and Swish Breaks (@swishbreaks on Instagram). Mickey SuperFractor photo from an eBay listing, shared by Topps.
>
> #ToppsChrome #BaseballCards #TheHobby

Every slide carries a disclaimer: odds are estimates from published checklists, not guarantees, and should be verified with Topps.
