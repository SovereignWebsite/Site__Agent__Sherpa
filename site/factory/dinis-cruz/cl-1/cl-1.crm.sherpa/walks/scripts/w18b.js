const { chromium, devices } = require('playwright'); const fs=require('fs'); const B='https://crm.tool.sovereignweb.site/app/'; const out=[];
const state=(p)=>p.evaluate(()=>{const t=document.querySelector('main').innerText; return {url:location.hash, h1:document.querySelector('h1')?.innerText, scrollY:Math.round(scrollY), focus:document.activeElement?.tagName+' '+(document.activeElement?.innerText||'').slice(0,30), next:(/NEXT FOR YOU[\s\S]{0,220}/.exec(t)||[''])[0].replace(/\s+/g,' '), needs:(/Needs you[^\n]*\n[\s\S]{0,160}/.exec(t)||[''])[0].replace(/\s+/g,' '), first:t.split('\n').filter(Boolean).slice(0,6)};});
(async()=>{ const b=await chromium.launch(); const p=await (await b.newContext({...devices['iPhone 13'],deviceScaleFactor:2})).newPage(); const errs=[]; p.on('pageerror',e=>errs.push(e.message));
 const log=async(l)=>{ await p.waitForTimeout(1300); const s={step:l, at:new Date().toISOString().slice(11,19)+'Z', ...(await state(p))}; out.push(s); await p.screenshot({path:'r33/path-'+out.length+'.png'}); };
 const goToday=async()=>{ const m=p.locator('#menu-toggle'); if(await m.isVisible()) { await m.click(); await p.waitForTimeout(300);} await p.locator('header nav a[href="#/today"]').first().click(); };
 const nextBtn=()=>p.locator('main section, main div').filter({hasText:/NEXT FOR YOU/i}).first().locator('a,button').first();
 await p.goto(B+'#/today?demo=member',{waitUntil:'networkidle'}); await log('1 Today, fresh');
 await nextBtn().click(); await log('2 tapped Next (Read the welcome)');
 const wbtn=p.locator('main a, main button').filter({hasText:/Open the Lead board/}).first(); await wbtn.click(); await log('3 tapped welcome next step');
 await goToday(); await log('4 menu: Today');
 if (await nextBtn().count()) { const lbl=(await nextBtn().innerText()).trim(); await nextBtn().click(); await log('5 tapped Next ('+lbl.replace(/\s+/g,' ')+')'); }
 await goToday(); await log('6 menu: Today');
 if (await nextBtn().count()) { const lbl=(await nextBtn().innerText()).trim(); await nextBtn().click(); await log('7 tapped Next ('+lbl.replace(/\s+/g,' ')+')'); await goToday(); await log('8 menu: Today'); }
 fs.writeFileSync('r33/path.json',JSON.stringify({out,errs},null,1)); await b.close(); })();
