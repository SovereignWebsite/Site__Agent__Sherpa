// Walk 19 recheck: pending line away from its page, focus on the panel heading, Set the next step after Write it. Made-up data.
const { chromium, devices } = require('playwright'); const fs=require('fs'); const B='https://crm.tool.sovereignweb.site/app/'; const R={};
(async()=>{ const b=await chromium.launch();
 for (const [tag,opt] of [['phone',{...devices['iPhone 13']}],['se',{...devices['iPhone SE']}],['desk',{viewport:{width:1440,height:900}}]]) {
  const c=await b.newContext({...opt,deviceScaleFactor:1}); const p=await c.newPage(); const errs=[]; const o={};
  p.on('pageerror',e=>errs.push('js '+e.message)); p.on('response',r=>{if(r.status()>=400) errs.push(r.status()+' '+r.url())});
  const nav=async(h)=>{ const m=p.locator('#menu-toggle'); if(await m.isVisible()){await m.click(); await p.waitForTimeout(300);} await p.locator(`header nav a[href="${h}"]`).first().click(); await p.waitForTimeout(1300); };
  const pend=()=>p.evaluate(()=>{ const s=document.querySelector('#pending'); const vis=s&&!s.hidden&&s.offsetParent?s.innerText.replace(/\s+/g,' ').slice(0,120):null;
    const line=[...document.querySelectorAll('main p, main div, main a')].find(e=>/Not written yet/.test(e.innerText)&&e.children.length<4); const h1=document.querySelector('main h1');
    return {hash:location.hash, panel:vis, line:line?line.innerText.replace(/\s+/g,' ').slice(0,140):null, lineBelowTitle: line&&h1? !!(h1.compareDocumentPosition(line)&Node.DOCUMENT_POSITION_FOLLOWING):null, sw:document.documentElement.scrollWidth, iw:innerWidth}; });
  await p.goto(B+'#/today?demo=member',{waitUntil:'networkidle'}); await p.waitForTimeout(1200);
  await p.goto(B+'#/company/o06?log=1',{waitUntil:'networkidle'}); await p.waitForTimeout(1300);
  await p.fill('#a-sum','Called about their questions (recheck, made-up)'); await p.locator('form').filter({has:p.locator('#a-sum')}).locator('button[type=submit]').click(); await p.waitForTimeout(900);
  o.focus=await p.evaluate(()=>{const a=document.activeElement; return a.tagName+' '+(a.innerText||'').trim().slice(0,40)+' in#'+(a.closest('section')?.id||'');});
  await p.screenshot({path:`rc-${tag}-1-preview.png`});
  await nav('#/today'); o.today=await pend(); await p.screenshot({path:`rc-${tag}-2-today-pending.png`});
  await nav('#/board'); o.board=await pend();
  const back=p.locator('main a').filter({hasText:/Back to it/}).first(); o.backCount=await back.count();
  if (o.backCount) { await back.click(); await p.waitForTimeout(1300); o.back=await pend(); o.backBtn=await p.locator('button').filter({hasText:/^Write it/}).count(); }
  const w=p.locator('button').filter({hasText:/^Write it/}).first(); if(await w.count()){ await w.click(); await p.waitForTimeout(1300);
   o.after=(await p.locator('main').innerText()).split('\n').filter(Boolean).slice(0,10).join(' / ');
   o.afterBtns=await p.locator('main button:visible, main a.button:visible').evaluateAll(es=>es.map(e=>e.innerText.trim()).filter(Boolean).slice(0,8));
   await p.screenshot({path:`rc-${tag}-3-done.png`});
   const s=p.locator('main button, main a').filter({hasText:/^Set the next step/}).first(); o.setCount=await s.count();
   if(o.setCount){ await s.click(); await p.waitForTimeout(900); o.setForm=await p.evaluate(()=>{const a=document.activeElement; return {focus:a.tagName+'#'+a.id+' '+(a.type||''), value:a.value||'', near:(a.closest('form')?.innerText||'').replace(/\s+/g,' ').slice(0,200)};}); await p.screenshot({path:`rc-${tag}-4-set-next.png`}); } }
  await nav('#/today'); o.todayAfter=await pend();
  R[tag]=o; R[tag+'_errors']=errs; await c.close(); }
 fs.writeFileSync('rc.json',JSON.stringify(R,null,1)); await b.close(); })();
