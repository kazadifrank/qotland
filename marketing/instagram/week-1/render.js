const { chromium } = require('playwright');
const plan=require('./plan.json');
const head=`<link href="https://fonts.googleapis.com/css2?family=Inter:wght@500;600;800&display=swap" rel="stylesheet"><style>*{margin:0;box-sizing:border-box}body{font-family:Inter,sans-serif}</style>`;
const box=(bg,inner)=>`<body style="width:1080px;height:1350px;background:${bg};display:flex;align-items:center;justify-content:center"><div style="width:820px">${inner}</div></body>`;
const q=(fg,sub,t,a)=>`<div style="font-size:78px;font-weight:600;line-height:1.22;letter-spacing:-1.5px;color:${fg}">${t}</div>${a?`<div style="margin-top:48px;font-size:34px;font-weight:500;color:${sub}">— ${a}</div>`:''}`;
function html(p){const [bg,fg,sub]=p.colors;
 if(p.type==='white'||p.type==='black')return box(bg,q(fg,sub,p.text,p.author));
 if(p.type==='note')return box(bg,`<div style="font-size:34px;font-weight:600;color:${sub};margin-bottom:40px">${p.label||'a reminder,'}</div><div style="font-size:64px;font-weight:500;line-height:1.3;letter-spacing:-1px;color:${fg}">${p.text}</div>`);
 const dot=bg==='#C8502A'?'#F6E7A8':'#C8502A';
 return box(bg,`<div style="font-size:170px;font-weight:800;letter-spacing:-6px;color:${fg}">${p.text}<span style="color:${dot}">.</span></div><div style="margin-top:24px;font-size:44px;font-weight:500;color:${sub}">${p.sub}</div>`);
}
(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:1080,height:1350}});
for(const p of plan.instagram){await pg.setContent(head+html(p),{waitUntil:'networkidle'});await pg.evaluate(()=>document.fonts.ready);await pg.screenshot({path:`img/${p.id}.jpg`,type:'jpeg',quality:92});}
await b.close();})();
