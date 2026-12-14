const { chromium } = require('playwright');
const plan=require('./plan.json');
const C={ink:'#0A0A0A',paper:'#FFFFFF',cream:'#F3EEE6',muted:'#6B6B6B',mutedDark:'#9A9A9A',ember:'#C8502A'};
const head=`<link href="https://fonts.googleapis.com/css2?family=Inter:wght@500;600;800&display=swap" rel="stylesheet"><style>*{margin:0;box-sizing:border-box}body{font-family:Inter,sans-serif}</style>`;
const box=(bg,inner)=>`<body style="width:1080px;height:1350px;background:${bg};display:flex;align-items:center;justify-content:center"><div style="width:820px">${inner}</div></body>`;
const q=(fg,sub,t,a)=>`<div style="font-size:78px;font-weight:600;line-height:1.22;letter-spacing:-1.5px;color:${fg}">${t}</div>${a?`<div style="margin-top:48px;font-size:34px;font-weight:500;color:${sub}">— ${a}</div>`:''}`;
const html=p=>{
 if(p.type==='white')return box(C.paper,q(C.ink,C.muted,p.text,p.author));
 if(p.type==='black')return box(C.ink,q('#F5F5F5',C.mutedDark,p.text,p.author));
 if(p.type==='note')return box(C.cream,`<div style="font-size:34px;font-weight:600;color:${C.muted};margin-bottom:40px">${p.label||'a reminder,'}</div><div style="font-size:64px;font-weight:500;line-height:1.3;letter-spacing:-1px;color:${C.ink}">${p.text}</div>`);
 if(p.type==='word')return box(C.paper,`<div style="font-size:170px;font-weight:800;letter-spacing:-6px;color:${C.ink}">${p.text}<span style="color:${C.ember}">.</span></div><div style="margin-top:24px;font-size:44px;font-weight:500;color:${C.muted}">${p.sub}</div>`);
};
(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:1080,height:1350}});
for(const p of plan.instagram){await pg.setContent(head+html(p),{waitUntil:'networkidle'});await pg.evaluate(()=>document.fonts.ready);await pg.screenshot({path:`img/${p.id}.jpg`,type:'jpeg',quality:92});}
await b.close();})();
