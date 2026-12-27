// Renders the feed (1080x1350) and story (1080x1920) graphics. Usage: node build.js
const path = require('path'), fs = require('fs');
const { chromium } = require('playwright');
const img = (f, t) => `data:image/${t};base64,` + fs.readFileSync(path.join(__dirname, f)).toString('base64');
const card = img('portis-auto.jpg', 'jpeg'), logo = img('../../images/star-logo-wide.webp', 'webp');

function html(w, h, story) {
  const cw = story ? 685 : 590, ch = cw * 1390 / 976, top = story ? 495 : 318;
  const cx = w / 2, cy = top + ch / 2;
  let rays = '', seed = 7;
  const r = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 110; i++) {
    const a = (i + r() * .7) / 110 * Math.PI * 2, d = .004 + r() * .013, R = 1500, s = cw * (.62 + r() * .3);
    const p = (ang, q) => `${cx + Math.cos(ang) * q},${cy + Math.sin(ang) * q}`;
    rays += `<polygon points="${p(a, s)} ${p(a - d, R)} ${p(a + d, R)}" fill="${['#fff', '#2b8cff', '#ff2a48'][i % 3]}" opacity="${.25 + r() * .45}"/>`;
  }
  return `<style>
*{box-sizing:border-box;margin:0}body{width:${w}px;height:${h}px;overflow:hidden;position:relative;color:#fff;
font-family:'Inter Display',Inter,sans-serif;background:radial-gradient(circle at 50% 52%,#2450a8,#0a1230 52%,#070b18)}
svg,.dots{position:absolute;inset:0}
.dots{background:radial-gradient(circle,rgba(255,255,255,.2) 2.6px,transparent 3px) 0 0/16px 16px;-webkit-mask:linear-gradient(135deg,#000,transparent 32%,transparent 68%,#000)}
.a{position:absolute;left:0;right:0;text-align:center}
.logo{top:${story ? 150 : 40}px}.logo img{height:${story ? 110 : 76}px}
h1{top:${story ? 285 : 132}px;font-size:${story ? 168 : 146}px;line-height:1;font-weight:900;font-style:italic;letter-spacing:-.03em;
color:#fff;-webkit-text-stroke:16px #070b18;paint-order:stroke fill;text-shadow:9px 9px 0 #ff2a48}
.card{position:absolute;left:${cx - cw / 2}px;top:${top}px;width:${cw}px;transform:rotate(-2.5deg);border:7px solid #fff;
box-shadow:14px 14px 0 #ff2a48,0 0 90px rgba(90,160,255,.75)}
.burst{position:absolute;right:${story ? 34 : 60}px;top:${top + (story ? 60 : 50)}px;width:220px;height:220px;transform:rotate(9deg)}
.burst svg{overflow:visible}.burst div{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#070b18;font-weight:900;line-height:1}
.burst b{font-size:62px;letter-spacing:-.03em}.burst i{font-size:23px;font-style:normal;margin-bottom:5px}
.bar{position:absolute;left:-20px;right:-20px;bottom:${story ? 210 : 0}px;padding:${story ? '30px 70px' : '24px 70px 30px'};background:#fff;color:#070b18;border-top:9px solid #ff2a48;text-align:center}
.bar b{display:block;font-size:${story ? 66 : 58}px;font-weight:900;font-style:italic;line-height:1.05;letter-spacing:-.02em}
.bar span{display:block;font-size:${story ? 33 : 30}px;font-weight:700;margin-top:8px;color:#27365c}
</style><body><svg width="${w}" height="${h}">${rays}</svg><div class="dots"></div>
<div class="a logo"><img src="${logo}"></div><h1 class="a">INK PULL!</h1>
<img class="card" src="${card}">
<div class="burst"><svg viewBox="-110 -110 220 220"><polygon fill="#ffcf5a" stroke="#070b18" stroke-width="7" stroke-linejoin="round" points="${
  Array.from({ length: 32 }, (_, i) => { const q = i % 2 ? 88 : 114, t = i / 32 * Math.PI * 2; return `${Math.cos(t) * q},${Math.sin(t) * q}`; }).join(' ')}"/></svg>
<div><i>NUMBERED</i><b>70/99</b></div></div>
<div class="bar"><b>Clinton Portis Red Auto</b><span>2026 Panini Mangaverse Football · Pulled from retail</span></div></body>`;
}
(async () => {
  const b = await chromium.launch(); fs.mkdirSync(path.join(__dirname, 'out'), { recursive: true });
  for (const [n, w, h] of [['feed', 1080, 1350], ['story', 1080, 1920]]) {
    const p = await b.newPage({ viewport: { width: w, height: h } });
    await p.setContent(html(w, h, n === 'story')); await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: path.join(__dirname, 'out', `portis-${n}.png`) });
  }
  await b.close();
})();
