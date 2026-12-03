// Walk 20, part 1: a new owner with a fresh key looks for "Make a new vault". Made-up names only; no token entered.
const { chromium, devices } = require('playwright'); const fs=require('fs'); const B='https://crm.tool.sovereignweb.site/app/'; const R={};
(async()=>{ const b=await chromium.launch();
 for (const [tag,opt,who] of [['a390',{...devices['iPhone 13']},'Alex Example'],['b1440',{viewport:{width:1440,height:900}},'Bea Example']]) {
  const c=await b.newContext({...opt,deviceScaleFactor:1}); const p=await c.newPage(); const errs=[], out=[];
  p.on('pageerror',e=>errs.push('js '+e.message)); p.on('response',r=>{if(r.status()>=400) errs.push(r.status()+' '+r.url())});
  const log=async(l)=>{ await p.waitForTimeout(1300); const s=await p.evaluate(()=>({url:location.hash,h1:document.querySelector('h1')?.innerText,
     make:[...document.querySelectorAll('a,button')].filter(e=>/make a (new )?vault/i.test(e.textContent)&&e.offsetParent).map(e=>e.textContent.trim()),
     top:[...document.querySelectorAll('main h1,main h2,main p,main label,main button,main a')].filter(e=>{const r=e.getBoundingClientRect();return r.top<innerHeight&&r.bottom>0&&e.innerText.trim()}).map(e=>e.innerText.trim().replace(/\s+/g,' ').slice(0,90)).slice(0,14),
     sw:document.documentElement.scrollWidth, iw:innerWidth}));
   out.push({step:out.length+1,label:l,at:new Date().toISOString().slice(11,19)+'Z',...s}); await p.screenshot({path:`shots/${tag}-${String(out.length).padStart(2,'0')}.png`,fullPage:true}); };
  await p.goto(B+'#/me',{waitUntil:'networkidle'}); await log('You, fresh');
  await p.fill('#li-name',who); await p.locator('main button',{hasText:'Make my key'}).click(); await log('made a key');
  await p.goto(B+'#/today',{waitUntil:'networkidle'}); await log('Today with a key and no vault');
  await p.goto(B+'#/create',{waitUntil:'networkidle'}); await log('#/create typed by hand');
  R[tag]=out; R[tag+'_errors']=errs; await c.close(); }
 fs.writeFileSync('w20a.json',JSON.stringify(R,null,1)); await b.close(); })();
