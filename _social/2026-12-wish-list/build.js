// Renders wish-list-4x5.png (1080x1350 at 2x). Run: node build.js
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const logo = fs.readFileSync(path.join(__dirname, '../../images/star-logo-stacked.webp')).toString('base64');
const html = `<!doctype html><meta charset=utf-8><style>
*{box-sizing:border-box;margin:0}body{width:1080px;height:1350px;background:#0F1B2D;color:#fff;font-family:"Liberation Sans",Arial,sans-serif;text-align:center;padding:80px 80px 72px;display:flex;flex-direction:column;align-items:center;justify-content:space-between}
img{width:500px}h1{font-size:122px;line-height:1.04;font-weight:700;letter-spacing:-3px}h1 span{color:#7CC4FF}
.s{font-size:42px;line-height:1.35;color:#DCE6F2}.c{font-size:36px;line-height:1.55;font-weight:700}
.b{background:#D9232E;font-size:42px;font-weight:700;padding:26px 48px;border-radius:14px}
</style><img src="data:image/webp;base64,${logo}"><h1>What’s on your<br><span>card wish list?</span></h1>
<p class=s>Fresh cards are coming soon,<br>and we’d love to help you find yours.</p>
<p class=c>Baseball &nbsp;•&nbsp; Football &nbsp;•&nbsp; Basketball<br>Pokémon &nbsp;•&nbsp; Star Wars: Unlimited</p>
<p class=b>Comment or send us a message</p>`;
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 2 });
await p.setContent(html); await p.waitForTimeout(300);
console.log(await p.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.scrollHeight]));
await p.screenshot({ path: path.join(__dirname, 'wish-list-4x5.png') }); await b.close(); })();
