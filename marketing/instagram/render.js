const { chromium } = require('playwright');
const fs = require('fs');
const posts = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const outDir = process.argv[3];

const hl = s => s.replace(/\*(.+?)\*/g, '<span class="hl">$1</span>');

function html(p) {
  const navy = p.theme === 'navy';
  const bg = navy ? '#0d1730' : '#f6f1ea';
  const card = navy ? '#111d3b' : '#ffffff';
  const fg = navy ? '#ffffff' : '#1c1c1c';
  const acc = navy ? '#e0b45a' : '#d2473f';
  return `<!DOCTYPE html><html><head>
<link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@500;600;700;800&family=Playfair+Display:ital,wght@1,700&display=swap" rel="stylesheet">
<style>
*{margin:0;padding:0;box-sizing:border-box}
body{width:1080px;height:1350px;background:${bg};font-family:Montserrat,sans-serif;position:relative;overflow:hidden}
.glow{position:absolute;border-radius:50%;filter:blur(90px);opacity:${navy ? .55 : .35}}
.g1{width:520px;height:520px;background:${acc};top:-260px;left:-200px}
.g2{width:460px;height:460px;background:${acc};bottom:-260px;right:-180px}
.card{position:absolute;inset:90px 80px;background:${card};border-radius:36px;
  border:2px solid ${navy ? 'rgba(224,180,90,.45)' : 'rgba(210,71,63,.18)'};
  box-shadow:0 30px 80px rgba(0,0,0,${navy ? .45 : .12});padding:90px 84px;display:flex;flex-direction:column}
.top{display:flex;justify-content:space-between;align-items:flex-start}
.brand{font-family:'Playfair Display',serif;font-style:italic;font-size:46px;color:${acc}}
.mark{font-family:'Playfair Display',serif;font-size:190px;line-height:.8;color:${acc};height:110px}
.q{flex:1;display:flex;align-items:center;font-weight:700;font-size:${p.size || 66}px;line-height:1.28;color:${fg};letter-spacing:-.5px}
.hl{color:${acc}}
.rule{width:90px;height:4px;background:${acc};border-radius:2px;margin-bottom:26px}
.by{font-weight:600;font-size:34px;color:${navy ? 'rgba(255,255,255,.75)' : '#6b6b6b'}}
.handle{position:absolute;bottom:34px;width:100%;text-align:center;font-weight:600;font-size:28px;letter-spacing:3px;color:${navy ? 'rgba(255,255,255,.55)' : '#9a8f86'}}
</style></head><body>
<div class="glow g1"></div><div class="glow g2"></div>
<div class="card">
 <div class="top"><div class="brand">Qotland</div><div class="mark">&ldquo;</div></div>
 <div class="q"><div>${hl(p.quote)}</div></div>
 ${p.author ? `<div class="rule"></div><div class="by">${p.author}</div>` : ''}
</div>
<div class="handle">@QOTLAND</div>
</body></html>`;
}

(async () => {
  const b = await chromium.launch();
  const pg = await b.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 1 });
  for (const p of posts) {
    await pg.setContent(html(p), { waitUntil: 'networkidle' });
    await pg.evaluate(() => document.fonts.ready);
    await pg.screenshot({ path: `${outDir}/${p.id}.jpg`, type: 'jpeg', quality: 92 });
  }
  await b.close();
})();
