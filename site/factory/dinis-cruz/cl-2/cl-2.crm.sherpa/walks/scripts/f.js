const { chromium, devices } = require('playwright');
(async()=>{ const b=await chromium.launch(); const c=await b.newContext({...devices['iPhone SE']}); const p=await c.newPage();
await p.goto('https://crm.tool.sovereignweb.site/app/#/company/o06?log=1',{waitUntil:'networkidle'}); await p.waitForTimeout(1500);
await p.fill('#a-sum','Called about the proposal questions');
const btns=p.getByRole('button',{name:'Show what will be written'}); console.log('count',await btns.count());
for (let i=0;i<await btns.count();i++){ if(await btns.nth(i).isVisible()){ await btns.nth(i).click(); break; } }
await p.waitForTimeout(1200); await p.screenshot({path:'s-f-confirm.png'});
console.log((await p.evaluate(()=>document.body.innerText)).slice(0,900));
const w=p.getByRole('button',{name:/Write it/}); if(await w.count()){ await w.first().click(); await p.waitForTimeout(1200);
 const t=await p.evaluate(()=>document.body.innerText); const i=t.indexOf('Next step'); console.log('AFTER:',t.slice(i,i+200)); const j=t.indexOf('Called about'); console.log('ACT:',t.slice(j-80,j+60)); }
await b.close();})();
