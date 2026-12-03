const { chromium, devices } = require('playwright'); const B='https://crm.tool.sovereignweb.site/app/';
(async()=>{ const b=await chromium.launch(); for (const [tag,opt] of [['a390',{...devices['iPhone 13']}],['b1440',{viewport:{width:1440,height:900}}]]) {
 const c=await b.newContext({...opt,deviceScaleFactor:1}); const p=await c.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(e.message));
 await p.goto(B+'#/me',{waitUntil:'networkidle'}); await p.waitForTimeout(1500);
 const t1=await p.locator('main').innerText(); await p.fill('#li-name','Dee Example'); await p.locator('main button',{hasText:'Make my key'}).click(); await p.waitForTimeout(2500);
 const t2=await p.locator('main').innerText();
 console.log(tag, JSON.stringify({intro:(/Three steps[^\n]*/.exec(t1)||[null])[0], step2:(/Do this[^\n]*/.exec(t2)||[null])[0], device:/device/.test(t1+t2), phone:/this phone/.test(t1+t2), errs})); await c.close(); }
 await b.close(); })();
