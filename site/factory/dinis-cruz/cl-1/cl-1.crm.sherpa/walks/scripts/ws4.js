const { chromium, devices } = require('playwright'); const fs=require('fs'); const R={}; const B='https://crm.tool.sovereignweb.site/workshop/';
const ftext=(f)=>f.evaluate(()=>{ const vis=[...document.querySelectorAll('h1,h2,h3,p,li,a,button,summary,th,td,span')].filter(e=>{const r=e.getBoundingClientRect();return r.width>0&&r.top<innerHeight*3&&e.innerText.trim()&&!e.closest('details:not([open]) > :not(summary)')}).map(e=>e.tagName+':'+e.innerText.trim().replace(/\s+/g,' ').slice(0,120));
  return {first:[...new Set(vis)].slice(0,45), sw:document.documentElement.scrollWidth, iw:innerWidth, h:document.documentElement.scrollHeight, text:document.body.innerText}; });
(async()=>{ const b=await chromium.launch(); R.version=null;
 for (const [tag,opt] of [['phone',{...devices['iPhone 13'],deviceScaleFactor:2}],['desk',{viewport:{width:1440,height:900}}]]) {
  const c=await b.newContext(opt); const p=await c.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(e.message)); p.on('response',r=>{if(r.status()>=400) errs.push(r.status()+' '+r.url())});
  for (const pc of ['decisions','welcome-next','the-board']) {
   await p.goto(B+pc+'/',{waitUntil:'networkidle'}); await p.waitForTimeout(1000); if(!R.version) R.version=await p.evaluate(()=>document.body.innerText.match(/v0\.1\.\d+ · \w+/)?.[0]);
   const fe=await p.$('iframe'); const f=await fe.contentFrame(); const box=await fe.boundingBox();
   const par=await fe.evaluate(e=>{const r=e.parentElement.getBoundingClientRect(); return {pl:Math.round(r.left),pr:Math.round(r.right),sw:e.parentElement.scrollWidth,cw:e.parentElement.clientWidth};});
   R[tag+'_'+pc]={at:new Date().toISOString(), src:await fe.getAttribute('src'), frame:{x:Math.round(box.x),r:Math.round(box.x+box.width),w:Math.round(box.width)}, parent:par, outer_sw:await p.evaluate(()=>document.documentElement.scrollWidth), vw:await p.evaluate(()=>innerWidth), widths:await p.evaluate(()=>[...document.querySelectorAll('input[type=radio]')].map(i=>(i.labels?.[0]?.innerText||i.value).trim()+(i.checked?'*':''))), ...(await ftext(f))};
   await fe.screenshot({path:`r29/frame-${pc}-${tag}.png`});
   // other theme: Board (theme) on phone, Night on desk
   const th= tag==='phone' ? 'Board' : 'Night'; await p.selectOption('select >> nth=1',{label:th}).catch(()=>{}); await p.waitForTimeout(1000);
   const fe2=await p.$('iframe'); const f2=await fe2.contentFrame(); R[tag+'_'+pc+'_theme']={theme:th, src:await fe2.getAttribute('src'), sw:await f2.evaluate(()=>document.documentElement.scrollWidth), iw:await f2.evaluate(()=>innerWidth)}; await fe2.screenshot({path:`r29/frame-${pc}-${tag}-${th}.png`});
   if (pc==='decisions' && tag==='desk') { const rv=f2.locator('button').filter({hasText:/Review/}).first(); if(await rv.count()){ const y0=await f2.evaluate(()=>scrollY); await rv.click(); await p.waitForTimeout(700); R.review={y0, y1:await f2.evaluate(()=>scrollY), focus:await f2.evaluate(()=>document.activeElement?.tagName+' '+(document.activeElement?.innerText||'').slice(0,40))}; }
     const rev=f2.locator('button').filter({hasText:/Reverse this/}).first(); if(await rev.count()){ await rev.click(); await p.waitForTimeout(600); const ok=f2.locator('button').filter({hasText:/Reverse it/}).first(); R.reverse_confirm=await ok.count(); if(R.reverse_confirm){ await ok.click(); await p.waitForTimeout(700); R.reverse_after=(await f2.evaluate(()=>document.body.innerText)).split('\n').filter(l=>/revers|cancel/i.test(l)).slice(0,4);} } }
  }
  R[tag+'_errors']=errs; await c.close(); }
 fs.writeFileSync('r29/results.json',JSON.stringify(R,null,1)); await b.close(); })();
