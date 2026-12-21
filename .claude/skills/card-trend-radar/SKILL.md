---
name: card-trend-radar
description: Weekly YouTube trend report for STAR Cards & More's niche (sports cards and Pokémon cards, card shows, dealer/vendor content). Finds what is going viral this week, checks hour-by-hour momentum on the best fits, and turns it into video ideas for a small Southeastern PA card-show dealer channel. Use when asked "run my card trend radar", "what's viral in my niche this week", or by the weekly scheduled task.
---

# Card Trend Radar

Weekly report: what is going viral on YouTube in the sports card and Pokémon card niche, and what
STAR Cards & More (@starcards_25, a small channel run by a Southeastern PA card-show dealer)
should make from it.

Budget: about 25 vidIQ credits per run (5 calls at 5 credits). Do not exceed 30 credits without
asking. The owner is on the free plan (150 credits a month), so keep runs lean. When the user starts the run by hand, saying the skill's name counts as approval for this
budget. A scheduled run is already approved for it.

## 0. Setup

1. Load the vidIQ tools with ToolSearch (`vidiq_user_channels`, `vidiq_trending_videos`,
   `vidiq_outliers`, `vidiq_video_stats`). If vidIQ is not connected, stop and say so.
2. Call `vidiq_daily_credits_claim` (free) to add today's daily credits before spending any.
   If it says today's credits were already claimed, carry on.
3. Call `vidiq_user_channels` (free). Expect channel "STAR Cards & More". If no channel is listed,
   say the YouTube connection needs to be redone with `vidiq_connect_youtube_channel`.
   Do not stop the run: the discovery tools below work without a channel.
4. Work out the window: today and the date 7 days ago (YYYY-MM-DD).

## 1. Discovery (3 calls, 15 credits)

Run all three together:

- `vidiq_trending_videos` ×2 (Shorts): `titleQuery` "sports cards" and "pokemon cards";
  `videoFormat: short`, `sortBy: recentVph`, `videoTitleLanguage: en`,
  `videoPublishedAfter` = 7 days ago, `limit: 15`.
- `vidiq_outliers` ×1 (long-form breakouts): `keyword` "sports cards pokemon card show vendor";
  `publishedWithin: thisWeek`, `language: en`, `contentType: long`, `limit: 25`.

Long-form trending searches were dropped to save credits: in testing they returned few videos,
and some were off-topic. The outliers search covers long-form.

Drop results that are off-niche. The title search gives false matches, such as FIFA/EA FC game
cards, horror stories, VTuber clips and Minecraft. Keep physical trading cards only.

## 2. Momentum check (2 calls, 10 credits)

Pick the 2 finalists that best fit a card-show dealer. Prefer, in this order: small channels
with big numbers, vendor POV or card-show videos, and formats seen on 3 or more channels.
For each one, call `vidiq_video_stats` with `granularity: hourly`, `from` = 3 days ago at
00:00Z and `to` = now.

Read the `vph` series, not total views. For each finalist, give the peak VPH with its time and
the latest VPH. Then label it climbing, cooling, re-accelerating, or a steady long tail.

## 3. Classify

Use these labels: **Act now** (rising VPH, can be copied quickly with an original twist),
**Repeatable format** (seen on 3+ independent channels, or a steady long tail),
**Crowded** (mostly big channels, or a launch spike), and **Watch** (one example, or not
checked). A pattern needs 3 independent channels. One video is a single example.

Recurring themes worth checking each week:
- Vendor POV and "what sold at my table" videos
- The card-show health debate. Flag anything about the **Philly** show or other PA shows,
  because that is the owner's home market.
- Videos doubting the sports card and Pokémon markets (scalpers, crashes, "which is the bigger scam")
- "Ask every vendor for their most expensive item"
- Grading reveals, and Shorts warning about fakes
- New set releases (usually Crowded)

## 4. Report

Write in plain English for a small business owner. Keep it short.

1. One line: credits used (add up `_credits.used`), credits left (call `vidiq_balance`, free),
   and the date and time the data runs to.
2. **What's going viral**: 4–6 items. For each: title, channel and subscriber count, views,
   momentum, and why it matters to a dealer.
3. **Ideas for STAR Cards & More**: 3–4 original ideas. Lead with Shorts while the channel is
   small. Use the owner's real advantages: a table at Montgomery, Chester and Berks County
   shows, real sales data, and a local Philly angle. Never copy a video. Adapt the format and
   use a new angle.
4. **Limits**: what was not checked, holiday or seasonal effects, and what to look for next week.
5. **Change from last week**: if an earlier report is available in this session, say what is new,
   what faded, and which formats are now crowded.

For a scheduled run, also save the report to
`/home/user/starcards25.github.io/.claude/trend-reports/YYYY-MM-DD.md` and send it with
SendUserFile (status: proactive). Do not commit it unless the user asks.
