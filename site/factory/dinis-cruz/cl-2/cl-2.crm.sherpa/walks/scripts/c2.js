const { chromium, devices } = require('playwright');
(async()=>{ const b=await chromium.launch(); const c=await b.newContext({...devices['iPhone 13']}); const p=await c.newPage();
await p.goto('https://crm.tool.sovereignweb.site/app/#/contacts',{waitUntil:'networkidle'}); await p.waitForTimeout(1500);
console.log(await p.evaluate(()=>{const td=[...document.querySelectorAll('td,th,li')].find(e=>/Rui Kowalski/.test(e.innerText)); return td? td.outerHTML.slice(0,400):'none'}));
console.log('search inputs', await p.locator('input[type=search]').count(), 'tablewrap sw', await p.evaluate(()=>{const t=document.querySelector('table'); return t? [t.scrollWidth, t.parentElement.clientWidth, getComputedStyle(t.parentElement).overflowX]:null}));
await p.screenshot({path:'s-c1b.png'});
await p.goto('https://crm.tool.sovereignweb.site/app/#/company/o06?log=1',{waitUntil:'networkidle'}); await p.waitForTimeout(1500);
console.log('scrollY',await p.evaluate(()=>scrollY), 'focus', await p.evaluate(()=>document.activeElement.tagName+' '+(document.activeElement.name||document.activeElement.id)));
await p.screenshot({path:'s-log-view.png'}); await b.close();})();
