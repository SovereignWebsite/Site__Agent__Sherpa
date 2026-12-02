// org-task0064 first-visit fix: cold walk on iPad (Dinis) and iPhone. Controls found by visible text.
const { chromium, devices } = require('playwright'); const fs=require('fs');
const B='https://crm.tool.sovereignweb.site'; const R={};
const IDS=/\b(org|demo)-(dec|task|acc)\d+|\bo\d{2}\b|\bp\d{2}\b|sha256:|cl-\d\.|r-\d{3}\b|[a-z0-9]{8}\b(?=\))/;
(async()=>{ const b=await chromium.launch();
 for (const [tag,opt] of [['ipad',{...devices['iPad (gen 7)'],deviceScaleFactor:2}],['phone',{...devices['iPhone 13'],deviceScaleFactor:2}],['se',devices['iPhone SE']]]) {
  const c=await b.newContext(opt); const p=await c.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(e.message)); p.on('response',r=>{if(r.status()>=400) errs.push(r.status()+' '+r.url())});
  for (const pg of ['welcome','today','decisions','board','people','me']) {
   await p.goto(B+'/app/#/'+pg,{waitUntil:'networkidle'}); await p.waitForTimeout(1500);
   const m=await p.evaluate((idsrc)=>{ const IDS=new RegExp(idsrc); const main=document.querySelector('main')||document.body;
     const text=main.innerText; const lines=text.split('\n').map(s=>s.trim()).filter(Boolean);
     const crumb=document.querySelector('nav.crumbs,.crumbs,[aria-label*=readcrumb]'); 
     const hdr=document.querySelector('header')?.innerText.replace(/\s+/g,' ').slice(0,300);
     const vaultHead=[...document.querySelectorAll('.vault-head,.vaulthead,#vault-head,header + * h1, .masthead')].map(e=>e.innerText.replace(/\s+/g,' ')).slice(0,2);
     const menu=[...document.querySelectorAll('header nav a, nav#menu a, header.bar nav a')].map(a=>a.textContent.trim()).filter(Boolean);
     const first=[...main.querySelectorAll('h1,h2,h3,p,li,a,button')].filter(e=>{const r=e.getBoundingClientRect();return r.top<innerHeight&&r.bottom>0&&e.innerText.trim()}).map(e=>e.innerText.trim().replace(/\s+/g,' ').slice(0,80)).slice(0,14);
     return { url:location.hash, h1:[...document.querySelectorAll('h1')].map(h=>h.innerText.trim()), crumb:crumb?crumb.innerText.replace(/\s+/g,' '):null, hdr, vaultHead, menu,
       idlines:lines.filter(l=>IDS.test(l)).slice(0,8), decisionsLines:lines.filter(l=>/decision/i.test(l)).slice(0,6), first, height:document.documentElement.scrollHeight, sw:document.documentElement.scrollWidth, iw:innerWidth, text:text.slice(0,1800) }; }, IDS.source);
   R[tag+'_'+pg]=m; await p.screenshot({path:`r15/${pg}-${tag}.png`});
  }
  R[tag+'_errors']=errs; await c.close(); }
 fs.writeFileSync('r15/results.json',JSON.stringify(R,null,1)); await b.close(); })();
