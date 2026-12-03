// Walk 19: member path, second clean walk, follow-up logged for real. Made-up demo data only.
const { chromium, devices } = require('playwright'); const fs=require('fs'); const B='https://crm.tool.sovereignweb.site/app/';
const SIZES=[['phone',{...devices['iPhone 13']}],['se',{...devices['iPhone SE']}],['desk',{viewport:{width:1440,height:900}}]];
const R={};
(async()=>{ const b=await chromium.launch();
 for (const [tag,opt] of SIZES) { const c=await b.newContext({...opt,deviceScaleFactor:1}); const p=await c.newPage(); const errs=[], out=[];
  p.on('pageerror',e=>errs.push('js '+e.message)); p.on('response',r=>{if(r.status()>=400) errs.push(r.status()+' '+r.url())});
  const st=()=>p.evaluate(()=>{const t=document.querySelector('main').innerText; return {url:location.hash,h1:document.querySelector('h1')?.innerText,
    focus:document.activeElement?.tagName+' '+(document.activeElement?.id||''), next:(/NEXT FOR YOU[\s\S]{0,200}/.exec(t)||['(none)'])[0].replace(/\s+/g,' '),
    needs:(/Needs you[^\n]*\n[\s\S]{0,140}/.exec(t)||['(none)'])[0].replace(/\s+/g,' '), sw:document.documentElement.scrollWidth, iw:innerWidth};});
  const log=async(l)=>{ await p.waitForTimeout(1200); const s={step:out.length+1,label:l,at:new Date().toISOString().slice(11,19)+'Z',...(await st())}; out.push(s); await p.screenshot({path:`shots/${tag}-${String(s.step).padStart(2,'0')}.png`}); };
  const today=async()=>{ const m=p.locator('#menu-toggle'); if(await m.isVisible()){await m.click(); await p.waitForTimeout(300);} await p.locator('header nav a[href="#/today"]').first().click(); };
  const nextBtn=()=>p.locator('main section, main div').filter({hasText:/NEXT FOR YOU/i}).first().locator('a,button').first();
  await p.goto(B+'#/today?demo=member',{waitUntil:'networkidle'}); await log('Today, fresh');
  await nextBtn().click(); await log('tapped Next: Read the welcome');
  await p.locator('main a, main button').filter({hasText:/Open the Lead board/}).first().click(); await log('tapped Open the Lead board');
  await today(); await log('menu: Today');
  await nextBtn().click(); await log('tapped Next: Log the follow-up (form open, nothing written)');
  await today(); await log('menu: Today, before logging');
  await nextBtn().click(); await log('tapped Next again: form');
  await p.selectOption('#a-kind','call'); await p.selectOption('#a-dir',{index:0}); 
  await p.fill('#a-sum','Called about their questions on the proposal (walk 19, made-up)');
  const fm=p.locator('form').filter({has:p.locator('#a-sum')}); await fm.locator('button[type=submit]').click(); await log('tapped Show what will be written');
  R[tag+'_preview']=(await fm.innerText()).slice(0,900);
  R[tag+'_buttons']=await fm.locator('button').evaluateAll(es=>es.map(e=>e.innerText.trim()).filter(Boolean));
  R[tag+'_confirm']=await p.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(x=>/^Write it/.test(x.innerText.trim())); if(!b) return null; const r=b.getBoundingClientRect(); return {top:Math.round(r.top),vh:innerHeight,inForm:!!b.closest('form'),focus:document.activeElement.tagName+' '+document.activeElement.innerText?.slice(0,30)};}); const w=p.locator('button').filter({hasText:/^Write it/}).first();
  if (await w.count()) { const lb=(await w.innerText()).trim(); await w.click(); await log('tapped '+lb); R[tag+'_after']=(await p.locator('main').innerText()).slice(0,500); }
  await today(); await log('menu: Today, after logging');
  R[tag+'_owner']=(/By owner[\s\S]{0,80}/.exec(await p.locator('main').innerText())||[''])[0].replace(/\s+/g,' ');
  await p.goto(B+'#/board?owner=Sam%20Example',{waitUntil:'networkidle'}); await log('Lead board, owner Sam Example');
  R[tag+'_samboard']=(await p.locator('main').innerText()).slice(0,700);
  R[tag]=out; R[tag+'_errors']=errs; await c.close(); }
 fs.writeFileSync('results.json',JSON.stringify(R,null,1)); await b.close(); })();
