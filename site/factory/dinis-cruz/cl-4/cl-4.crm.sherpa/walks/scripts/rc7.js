// Recheck 07: walk 20 part 1 fixes (You, key and no vault) and recheck 06's Set the next step. Made-up names; no token entered.
const { chromium, devices } = require('playwright'); const fs=require('fs'); const B='https://crm.tool.sovereignweb.site/app/'; const R={};
(async()=>{ const b=await chromium.launch();
 for (const [tag,opt,who] of [['a390',{...devices['iPhone 13']},'Alex Example'],['se320',{...devices['iPhone SE']},'Cal Example'],['b1440',{viewport:{width:1440,height:900}},'Bea Example']]) {
  const c=await b.newContext({...opt,deviceScaleFactor:1}); const p=await c.newPage(); const errs=[]; const o={};
  p.on('pageerror',e=>errs.push('js '+e.message)); p.on('response',r=>{if(r.status()>=400) errs.push(r.status()+' '+r.url())});
  await p.goto(B+'#/me',{waitUntil:'networkidle'}); await p.waitForTimeout(1200);
  o.fresh=await p.evaluate(()=>[...document.querySelectorAll('main p, main h1')].slice(0,3).map(e=>e.innerText.trim().slice(0,80)));
  await p.fill('#li-name',who); await p.locator('main button',{hasText:'Make my key'}).click(); await p.waitForTimeout(1500);
  o.withKey=await p.evaluate(()=>{ const t=document.querySelector('main').innerText; const a=[...document.querySelectorAll('main a')].find(x=>/Make a new vault/.test(x.textContent));
    return {line:(/Starting your own team[^\n]*/.exec(t)||[null])[0], href:a?.getAttribute('href'), visible:!!a?.offsetParent, phone:/this phone/.test(t), inBrowser:(/[^\n]*in this browser[^\n]*/g.exec(t)||[null])[0], step3:(/Step 3 of 3[\s\S]{0,160}/.exec(t)||[''])[0].replace(/\s+/g,' '), sw:document.documentElement.scrollWidth, iw:innerWidth}; });
  await p.screenshot({path:`shots/rc7-${tag}-you.png`,fullPage:true});
  const a=p.locator('main a').filter({hasText:/Make a new vault/}).first(); if(await a.count()){ await a.click(); await p.waitForTimeout(1200); o.create=await p.evaluate(()=>({hash:location.hash,h1:document.querySelector('h1')?.innerText})); }
  await p.goto(B+'#/today?demo=member',{waitUntil:'networkidle'}); await p.waitForTimeout(1000);
  await p.goto(B+'#/company/o06?log=1',{waitUntil:'networkidle'}); await p.waitForTimeout(1200);
  await p.fill('#a-sum','Called (recheck 07, made-up)'); await p.locator('form').filter({has:p.locator('#a-sum')}).locator('button[type=submit]').click(); await p.waitForTimeout(900);
  await p.locator('button').filter({hasText:/^Write it/}).first().click(); await p.waitForTimeout(1300);
  await p.locator('main button, main a').filter({hasText:/^Set the next step/}).first().click(); await p.waitForTimeout(900);
  o.setNext=await p.evaluate(()=>{const a=document.activeElement; const due=document.querySelector('#l-due'); return {focus:a.tagName+'#'+a.id, value:a.value, selected:a.selectionStart===0&&a.selectionEnd===(a.value||'').length&&(a.value||'').length>0, due:due?.value};});
  await p.keyboard.type('Send the revised proposal'); o.typed=await p.evaluate(()=>document.activeElement.value);
  await p.screenshot({path:`shots/rc7-${tag}-setnext.png`});
  R[tag]=o; R[tag+'_errors']=errs; await c.close(); }
 fs.writeFileSync('rc7.json',JSON.stringify(R,null,1)); await b.close(); })();
