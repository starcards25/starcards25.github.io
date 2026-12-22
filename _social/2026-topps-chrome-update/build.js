// Builds the carousel slides (1080x1350) and the vertical video (1080x1920).
// Usage: node build.js            -> slides + video
//        node build.js --no-video -> slides only
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const { chromium } = require('playwright');
const D = require('./data');

const ROOT = __dirname;
const OUT = path.join(ROOT, 'out');
const PHOTOS = path.join(ROOT, 'photos');
const PULLS = path.join(ROOT, '..', '..', 'images', 'pulls');
const SIZES = { carousel: [1080, 1350], story: [1080, 1920] };

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function photoSet(list) {
  const hasSub = list.some((p) => p.sub);
  return list.map((p) => {
    const f = ['png', 'jpg', 'jpeg', 'webp'].map((e) => path.join(PHOTOS, `${p.file}.${e}`)).find((x) => fs.existsSync(x));
    return `<figure class="pf"><img class="card-img" src="file://${f}"><figcaption>${p.badge ? `<span class="badge">${esc(p.badge)}</span>` : ''}${esc(p.cap)}${hasSub ? `<span class="sub">${p.sub ? esc(p.sub) : '&nbsp;'}</span>` : ''}</figcaption></figure>`;
  }).join('');
}

function photo(slug, label) {
  for (const ext of ['png', 'jpg', 'jpeg', 'webp']) {
    const f = path.join(PHOTOS, `${slug}.${ext}`);
    if (fs.existsSync(f)) return `<img class="card-img" src="file://${f}" alt="">`;
  }
  return `<div class="ph"><div>PHOTO</div><b>${esc(label)}</b><code>photos/${slug}.jpg</code></div>`;
}

const css = `
@font-face{font-family:X;src:local('Inter Display Black')}
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:var(--w);height:var(--h);overflow:hidden}
body{font-family:'Inter Display','Inter',sans-serif;color:#fff;background:#070b18;
  background-image:radial-gradient(900px 600px at -10% -5%,rgba(30,120,255,.35),transparent 60%),
  radial-gradient(900px 600px at 110% 105%,rgba(230,20,50,.32),transparent 60%),
  linear-gradient(180deg,#0a1230,#070b18 55%,#0d0a1a);}
.frame{position:absolute;inset:22px;border-radius:28px;border:3px solid transparent;
  background:radial-gradient(700px 500px at 0% 0%,rgba(30,120,255,.22),transparent 60%) padding-box,
  radial-gradient(700px 500px at 100% 100%,rgba(230,20,50,.2),transparent 60%) padding-box,
  linear-gradient(180deg,#0a1230,#070b18 55%,#0d0a1a) padding-box,
  linear-gradient(120deg,#2b8cff,#7a5cff 50%,#ff2a48) border-box;
  box-shadow:0 0 28px rgba(43,140,255,.35),0 0 28px rgba(255,42,72,.25) inset;pointer-events:none}
.slide{position:absolute;inset:22px;padding:44px 52px 40px;display:flex;flex-direction:column;gap:26px}
.top{display:flex;align-items:center;justify-content:space-between}
.top img{height:62px}
.tag{font-weight:800;font-size:22px;letter-spacing:.14em;text-transform:uppercase;color:#9fc4ff}
.kicker{font-weight:800;font-size:26px;letter-spacing:.16em;text-transform:uppercase;color:#ff4d63}
h1{font-weight:900;font-size:84px;line-height:.95;letter-spacing:-.01em;
  background:linear-gradient(180deg,#fff 30%,#bcd8ff 60%,#fff 75%);-webkit-background-clip:text;color:transparent;
  filter:drop-shadow(0 3px 0 #b0102a)}
h1.md{font-size:68px}
.blurb{font-size:30px;line-height:1.3;color:#d7e2f7;font-weight:500}
.chase{font-size:24px;color:#9fb0cf;font-weight:600}
.chase b{color:#ffcf5a;letter-spacing:.1em;text-transform:uppercase;font-size:20px;margin-right:10px}
.media{flex:1;min-height:0;display:flex;align-items:center;justify-content:center;gap:24px}
.card-img{max-height:100%;max-width:100%;object-fit:contain;border-radius:14px;
  box-shadow:0 0 40px rgba(43,140,255,.45),0 0 60px rgba(255,42,72,.25)}
.ph{height:100%;aspect-ratio:5/7;max-width:100%;border:3px dashed #4a6aa8;border-radius:16px;display:flex;flex-direction:column;
  align-items:center;justify-content:center;gap:10px;color:#7f95c2;background:rgba(255,255,255,.03);text-align:center;padding:16px}
.ph div{font-weight:900;letter-spacing:.2em;font-size:22px}.ph b{color:#cfe0ff;font-size:24px}.ph code{font-size:16px;color:#6c80aa}
.odds{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
.cell{border-radius:14px;padding:14px 16px;background:rgba(20,40,90,.55);border:1px solid rgba(120,170,255,.35)}
.cell .b{font-size:18px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:#9fc4ff}
.cell .o{font-size:28px;font-weight:800;margin-top:4px}
.cell.off{background:rgba(255,255,255,.03);border-color:rgba(255,255,255,.08)}
.cell.off .b{color:#56607a}.cell.off .o{color:#56607a;font-size:20px;font-weight:600}
.chips{display:flex;flex-wrap:wrap;gap:10px}
.chip{font-size:22px;font-weight:700;padding:8px 16px;border-radius:999px;background:rgba(255,42,72,.16);border:1px solid rgba(255,80,100,.5)}
.foot{display:flex;justify-content:space-between;font-size:20px;color:#7f95c2;font-weight:600;letter-spacing:.06em}
.rows{display:flex;flex-direction:column;gap:7px}
.row{display:grid;grid-template-columns:56px 1fr 120px 270px;align-items:center;gap:16px;padding:7px 14px;border-radius:12px;background:rgba(255,255,255,.04)}
.sw{width:56px;height:36px;border-radius:8px;border:2px solid rgba(255,255,255,.35)}
.row .n{font-size:28px;font-weight:800}.row .n small{font-size:16px;color:#ffcf5a;margin-left:8px;letter-spacing:.1em}
.row .r{font-size:28px;font-weight:900;color:#9fc4ff;text-align:right}.row .q{font-size:24px;color:#d7e2f7;text-align:right;font-weight:600}
.note{font-size:22px;color:#9fb0cf;line-height:1.35}
.tiles{display:grid;grid-template-columns:1fr 1fr;gap:16px;flex:1;align-content:stretch}
.tile{display:flex;flex-direction:column;justify-content:center;border-radius:18px;padding:20px 24px;background:rgba(20,40,90,.5);border:1px solid rgba(120,170,255,.35)}
.tile h3{font-size:30px;font-weight:900;margin-bottom:8px}.tile h3 span{color:#ff4d63}
.tile p{font-size:23px;color:#d7e2f7;line-height:1.4;font-weight:500}
.trio{flex:1;min-height:0;display:flex;flex-direction:column;gap:16px}
.ti{flex:1;min-height:0;display:grid;grid-template-columns:auto 1fr;gap:22px;align-items:center;padding:14px;border-radius:18px;background:rgba(255,255,255,.04)}
.ti .pm{height:100%;min-height:0;display:flex;align-items:center}
.ti .pm .ph{padding:6px;gap:4px}.ti .pm .ph div{font-size:14px}.ti .pm .ph b{font-size:15px}.ti .pm .ph code{font-size:11px}
.ti h3{font-size:40px;font-weight:900}.ti .nt{font-size:21px;color:#ffcf5a;font-weight:700;margin:4px 0 10px}
.ti .ol{display:grid;grid-template-columns:1fr 1fr;gap:6px 18px;font-size:22px}.ti .ol span{color:#9fc4ff;font-weight:800;letter-spacing:.06em;text-transform:uppercase;font-size:17px;display:block}
.ti .ol div{font-weight:700}
.pgrid{flex:1;min-height:0;display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr;gap:18px}
.pgrid figure{min-height:0;display:flex;flex-direction:column;gap:8px}
.pimg{flex:1;min-height:0;display:flex;align-items:center;justify-content:center}
.pimg img{max-height:100%;max-width:100%;object-fit:contain;border-radius:10px;box-shadow:0 0 30px rgba(43,140,255,.4)}
.pgrid figcaption{text-align:center;display:flex;flex-direction:column;gap:2px}
.pgrid b{font-size:26px;font-weight:900}.pgrid span{font-size:20px;color:#d7e2f7}.pgrid em{font-style:normal;font-size:19px;color:#ffcf5a;font-weight:700}
.ti .pm img.card-img{max-height:100%;border-radius:8px}
.ti h3.sm{font-size:34px}
.pf{position:relative;height:100%;min-width:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;flex:1}
.pf img{flex:none;width:auto;height:auto;min-height:0;max-height:calc(100% - 40px);max-width:100%}
.pf figcaption{font-size:22px;font-weight:700;color:#d7e2f7;text-align:center}
.pf figcaption:empty{display:none}
.pf figcaption .sub{display:block;color:#ffcf5a;font-size:.9em;font-weight:800;margin-top:2px}
.story .sp{flex-direction:column;gap:16px}.story .sp .pf{height:auto;flex:1;min-height:0;width:100%}.story .sp .pf img{max-height:calc(100% - 40px)}
.badge{display:inline-block;margin-right:10px;vertical-align:middle;background:#ff2a48;color:#fff;font-weight:900;font-size:20px;letter-spacing:.14em;padding:6px 14px;border-radius:999px;box-shadow:0 0 20px rgba(255,42,72,.7);white-space:nowrap}
.big2{grid-template-columns:300px 1fr}.big2 .pm{width:300px}.big2 .odds{grid-template-columns:repeat(3,1fr);gap:8px}.big2 .cell{padding:8px 10px}.big2 .cell .o{font-size:20px}.big2 .cell .b{font-size:14px}.big2 h3{font-size:34px}
.credit{font-size:18px;color:#8fa3c9;font-style:italic;margin-top:-10px}
.disclaimer{font-size:17px;color:#8fa3c9;margin-top:-14px;margin-bottom:-14px}
.ti{grid-template-columns:34% 1fr}.ti .pm{width:100%;height:100%;justify-content:center}.ti .pm img.card-img{max-width:100%;max-height:100%}
.pc{font-size:20px;color:#d7e2f7;font-weight:600;margin-top:2px}
.center{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:30px}
.center img.logo{width:78%}
.big{font-size:40px;font-weight:800;color:#d7e2f7;line-height:1.3}
.carousel .pause-tag,.carousel .swipe-s,.story .swipe-c{display:none}
.pause-tag{color:#ffcf5a;font-size:24px;font-weight:800;letter-spacing:.04em;border:2px solid #ffcf5a;border-radius:999px;padding:4px 16px;margin-top:-6px}
.pz{display:inline-block;width:.62em;height:.8em;margin-right:.45em;vertical-align:-.05em;border-left:.2em solid currentColor;border-right:.2em solid currentColor;box-sizing:border-box}
.swipe{font-size:30px;font-weight:900;letter-spacing:.2em;color:#ff4d63}
.story .rows{flex:1;justify-content:space-evenly;gap:0}.story .row{padding:14px 14px}.story .row .n,.story .row .r{font-size:32px}.story .row .q{font-size:27px}
.story .tile p{font-size:26px}.story .tile h3{font-size:34px}
`;

const creditLine = (c) => (c ? `<div class="credit">${esc(c)}</div>` : '');

function shell(inner, i, n, sizeName) {
  const [w, h] = SIZES[sizeName];
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>:root{--w:${w}px;--h:${h}px}${css}</style></head>
<body class="${sizeName}"><div class="frame"></div><div class="slide">${inner}
<div class="disclaimer">Odds are estimates from published checklists, not guarantees. Verify with Topps.</div>
<div class="foot"><span>starcardspa.com</span>${i > 1 && i < n ? '<span class="pause-tag"><i class="pz"></i>Pause anytime</span>' : ''}<span>${i} / ${n}</span></div></div></body></html>`;
}

const top = `<div class="top"><img src="file://${ROOT}/star-logo-wide.webp"><span class="tag">2026 Chrome Update</span></div>`;

function oddsGrid(odds) {
  return `<div class="odds">${D.boxOrder.map((k) => {
    const v = odds[k];
    return `<div class="cell${v ? '' : ' off'}"><div class="b">${D.boxNames[k]}</div><div class="o">${v ? esc(v) : 'Not in this box'}</div></div>`;
  }).join('')}</div>`;
}

function slides() {
  const s = [];
  s.push(() => `<div class="center"><img class="logo" src="file://${ROOT}/star-logo-stacked.webp">
    <div class="kicker">New release · ${esc(D.set.release)}</div>
    <h1>${esc(D.set.name)} ${esc(D.set.sport)}</h1>
    <div class="big">Case hits, parallels &amp; odds:<br>what to chase and where to find it</div>
    <div class="swipe swipe-c">SWIPE →</div><div class="swipe swipe-s"><i class="pz"></i>PAUSE TO READ THE ODDS</div>
    <div class="note">All odds are estimates, not guarantees.<br>Always verify with Topps before you buy.</div></div>`);

  s.push(() => `${top}<div class="kicker">Know your boxes</div><h1 class="md">What's in each box</h1>
    <div class="tiles">${D.boxOrder.map((k) => {
      const b = D.boxes[k];
      return `<div class="tile"><h3>${D.boxNames[k]}</h3><p>${esc(b.packs)}<br>${esc(b.autos)}<br>${esc(b.numbered)} · ${esc(b.inserts)}</p></div>`;
    }).join('')}</div><div class="note">Per-box averages from published odds. Every box is different.</div>`);

  s.push(() => `${top}<div class="kicker">The base rainbow · every format</div><h1 class="md">Parallels &amp; Hobby odds</h1>
    <div class="rows">${D.rainbow.map((r) => `<div class="row"><div class="sw" style="background:${r.color}"></div>
      <div class="n">${esc(r.name)}${r.isNew ? '<small>NEW</small>' : ''}${r.lava ? '<small>+ LAVA</small>' : ''}</div>
      <div class="r">${esc(r.run)}</div><div class="q">${esc(r.odds)}</div></div>`).join('')}</div>
    <div class="note">"+ Lava" means a Lava Refractor version with the same numbering. Frozen Fractor isn't in Mega or Value.</div>`);

  s.push(() => `${top}<div class="kicker">Only in certain boxes</div><h1 class="md">Box-exclusive parallels</h1>
    <div class="tiles">${D.exclusives.map((e) => `<div class="tile"><h3>${esc(e.label || D.boxNames[e.box])}</h3><p>${e.items.map(esc).join('<br>')}</p></div>`).join('')}</div>`);

  const P = D.pulls;
  s.push(() => `${top}<div><div class="kicker">${esc(P.inserts.kicker)}</div><h1 class="md">${esc(P.inserts.title)}</h1></div>
    <div class="pgrid">${P.inserts.items.map((it) => `<figure><div class="pimg"><img src="file://${PULLS}/${it.img}.webp"></div>
      <figcaption><b>${esc(it.card)}</b><span>${esc(it.player)}</span><em>${esc(it.odds)}</em></figcaption></figure>`).join('')}</div>
    <div class="note">${esc(P.inserts.note)}</div>`);
  s.push(() => `${top}<div><div class="kicker">${esc(P.hits.kicker)}</div><h1 class="md">${esc(P.hits.title)}</h1></div>
    <div class="trio">${P.hits.items.map((it) => `<div class="ti"><div class="pm"><img class="card-img" src="file://${PULLS}/${it.img}.webp"></div><div>
      <h3>${esc(it.card)}</h3><div class="nt">${esc(it.player)} · ${esc(it.note)}</div>
      <div class="ol">${Object.entries(it.odds).map(([k, v]) => `<div><span>${D.boxNames[k]}</span>${esc(v)}</div>`).join('')}</div></div></div>`).join('')}</div>`);

  const R = D.retailInsert;
  s.push(() => `${top}<div><div class="kicker">${esc(R.kicker)}</div><h1 class="md">${esc(R.name)}</h1></div>
    <div class="blurb">${esc(R.blurb)}</div>
    <div class="media">${photoSet(R.photos)}</div>
    <div class="chips">${R.parallels.map((p) => `<span class="chip">${esc(p)}</span>`).join('')}</div>
    ${oddsGrid(R.odds)}${creditLine(R.credit)}`);

  D.caseHits.forEach((c, idx) => s.push(() => `${top}
    <div><div class="kicker">${esc(c.tier)} · ${c.cards} cards</div><h1 class="md">${esc(c.name)}</h1></div>
    <div class="blurb">${esc(c.blurb)}</div>
    <div class="media">${c.photos ? photoSet(c.photos) : photo(c.slug, c.name)}</div>
    <div class="chips">${c.parallels.map((p) => `<span class="chip">${esc(p)}</span>`).join('')}</div>
    ${c.chase ? `<div class="chase"><b>Chase</b>${esc(c.chase)}</div>` : ''}
    ${oddsGrid(c.odds)}${creditLine(c.credit)}`));

  D.groups.forEach((g) => s.push(() => `${top}<div><div class="kicker">${esc(g.kicker)}</div><h1 class="md">${esc(g.title)}</h1></div>
    <div class="trio">${g.items.map((it) => `<div class="ti"><div class="pm">${photo(it.slug, it.name)}</div><div>
      <h3>${esc(it.name)}</h3>${it.cap ? `<div class="pc">${esc(it.cap)}</div>` : ''}<div class="nt">${esc(it.note)}</div>
      <div class="ol">${Object.entries(it.odds).map(([k, v]) => `<div><span>${D.boxNames[k]}</span>${esc(v)}</div>`).join('')}</div></div></div>`).join('')}</div>${creditLine(g.credit)}`));

  const SP = D.shortPrints;
  s.push(() => `${top}<div><div class="kicker">${esc(SP.kicker)}</div><h1 class="md">${esc(SP.title)}</h1></div>
    <div class="blurb">${esc(SP.blurb)}</div>
    <div class="media sp">${photoSet(SP.photos)}</div>
    <div class="chips">${SP.chips.map((p) => `<span class="chip">${esc(p)}</span>`).join('')}</div>
    <div class="credit" style="font-style:normal;margin-top:0">${esc(SP.note)}</div>
    ${oddsGrid(SP.odds)}${creditLine(SP.credit)}`);

  const B = D.bigHits;
  s.push(() => `${top}<div><div class="kicker">${esc(B.kicker)}</div><h1 class="md">${esc(B.title)}</h1></div>
    <div class="trio">${B.items.map((it) => `<div class="ti big2"><div class="pm">${photoSet([{ file: it.file, cap: '', badge: it.badge }])}</div><div>
      <h3>${esc(it.name)}</h3><div class="nt">${esc(it.note)}</div>${oddsGrid(it.odds)}</div></div>`).join('')}</div>${creditLine(B.credit)}`);

  s.push(() => `<div class="center"><img class="logo" src="file://${ROOT}/star-logo-stacked.webp">
    <div class="kicker">Our chase</div>
    <div class="big">Bryce Harper "Bam Bam" Alter Ego<br>+ any 1/1 MLB Debut Patch Auto</div>
    <h1 class="md">What's yours?</h1>
    <div class="big">Tell us in the comments.<br>Save this post for your next rip.</div>
    <div class="kicker">Find us at card shows across SE Pennsylvania</div></div>`);
  return s;
}

(async () => {
  const noVideo = process.argv.includes('--no-video');
  const list = slides();
  const browser = await chromium.launch();
  for (const sizeName of noVideo ? ['carousel'] : ['carousel', 'story']) {
    const [w, h] = SIZES[sizeName];
    const dir = path.join(OUT, sizeName);
    fs.rmSync(dir, { recursive: true, force: true });
    fs.mkdirSync(dir, { recursive: true });
    const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
    for (let i = 0; i < list.length; i++) {
      const file = path.join(dir, `slide-${String(i + 1).padStart(2, '0')}.html`);
      fs.writeFileSync(file, shell(list[i](), i + 1, list.length, sizeName));
      await page.goto('file://' + file);
      await page.waitForLoadState('networkidle');
      await page.screenshot({ path: file.replace(/\.html$/, '.png') });
      fs.unlinkSync(file);
    }
    await page.close();
  }
  await browser.close();
  console.log(`Rendered ${list.length} slides`);

  if (!noVideo) {
    // Cover and closing slide 1.5s each; the rest share the time left so the
    // video runs TARGET seconds. 0.5s slide transition, 1080x1920 H.264.
    const dir = path.join(OUT, 'story');
    const pngs = fs.readdirSync(dir).filter((f) => f.endsWith('.png')).sort();
    const TARGET = 59.9, fade = 0.5, edge = 1.5, n = pngs.length;
    const mid = (TARGET + fade * (n - 1) - 2 * edge) / (n - 2);
    const durs = pngs.map((_, i) => (i === 0 || i === n - 1 ? edge : mid));
    const args = ['-y'];
    pngs.forEach((p, i) => args.push('-loop', '1', '-t', durs[i].toFixed(4), '-i', path.join(dir, p)));
    let filter = '', last = '[0:v]', start = 0;
    for (let i = 1; i < n; i++) {
      start += durs[i - 1] - fade;
      const out = i === n - 1 ? '[v]' : `[x${i}]`;
      filter += `${last}[${i}:v]xfade=transition=slideleft:duration=${fade}:offset=${start.toFixed(4)}${out};`;
      last = out;
    }
    // Background music (kept local, see _social/music/README.md): first TARGET seconds,
    // 3 dB quieter, 0.5s fade in, 2.5s fade out.
    const MUSIC = path.join(__dirname, '..', 'music', 'the-awakening-patrick-patrikios.mp3');
    const audio = [];
    if (fs.existsSync(MUSIC)) {
      args.push('-i', MUSIC);
      filter += `[${n}:a]atrim=0:${TARGET},asetpts=PTS-STARTPTS,volume=-3dB,afade=t=in:d=0.5,afade=t=out:st=${(TARGET - 2.5).toFixed(2)}:d=2.5[a];`;
      audio.push('-map', '[a]', '-c:a', 'aac', '-b:a', '192k');
    } else {
      console.log('No music file found, video will be silent');
    }
    args.push('-filter_complex', filter.replace(/;$/, ''), '-map', '[v]', ...audio, '-t', String(TARGET), '-r', '30', '-pix_fmt', 'yuv420p',
      '-c:v', 'libx264', '-crf', '20', path.join(OUT, 'chrome-update-reel.mp4'));
    execFileSync('ffmpeg', args, { stdio: 'ignore' });
    console.log('Video: out/chrome-update-reel.mp4');
  }
})();
