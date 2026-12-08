const { chromium, devices } = require('playwright');
const B='https://crm.tool.sovereignweb.site'; const out={};
(async()=>{ const b=await chromium.launch(); const c=await b.newContext({...devices['iPhone 13']}); const p=await c.newPage();
 const errs=[]; p.on('pageerror',e=>errs.push(e.message)); p.on('console',m=>{if(m.type()==='error')errs.push('console '+m.text())});
 const ext=[]; await c.route(u=>!u.href.startsWith(B)&&!/sgraph|sovereignweb/.test(u.host), r=>{ext.push(r.request().url().slice(0,120)); r.abort();});
 await p.goto(B+'/app/#/me',{waitUntil:'networkidle'}); await p.waitForTimeout(1200);
 await p.locator('#main input').first().fill('Alex Example'); await p.getByRole('button',{name:'Make my key'}).click(); await p.waitForTimeout(1500);
 out.send=await p.evaluate(()=>[...document.querySelectorAll('a')].filter(a=>/WhatsApp|email/i.test(a.innerText)).map(a=>({t:a.innerText.trim(),href:decodeURIComponent(a.href).slice(0,700),target:a.target})));
 // step 3: paste a made-up link
 const sum=p.getByText('I already have it: paste the link or code'); await sum.click(); await p.waitForTimeout(500);
 const ta=p.locator('textarea:visible').last(); await ta.fill('https://crm.tool.sovereignweb.site/app/#/open?code=madeup-not-a-real-code-123');
 const btns=await p.evaluate(()=>[...document.querySelectorAll('button')].filter(b=>b.offsetParent).map(b=>b.innerText.trim()).filter(Boolean));
 out.step3_buttons=btns;
 const go=p.getByRole('button',{name:/Open|Use|Paste|Go/}).filter({hasNotText:'Open the'}); 
 const n=await go.count(); out.step3_try=[];
 for(let i=0;i<n;i++){ const bt=go.nth(i); if(await bt.isVisible()){ out.step3_try.push(await bt.innerText()); await bt.click(); break; } }
 await p.waitForTimeout(2500); await p.screenshot({path:'s-w2-step3.png'});
 const t=await p.evaluate(()=>document.body.innerText); const i=t.indexOf('Step 3'); out.step3_after=t.slice(i,i+700); out.url=p.url();
 // Ask panel on Today (demo)
 await p.goto(B+'/app/#/today',{waitUntil:'networkidle'}); await p.waitForTimeout(1200);
 await p.getByRole('button',{name:'Ask'}).click(); await p.waitForTimeout(1200); await p.screenshot({path:'s-w2-ask.png'});
 out.ask_open=(await p.evaluate(()=>{const d=[...document.querySelectorAll('dialog,aside,[role=dialog],.ask,#ask')].find(e=>e.offsetParent||e.open); return d? d.innerText.slice(0,900):'no panel found'}));
 const inp=p.locator('textarea:visible, input[type=text]:visible').last(); await inp.fill('Which decisions are waiting on me?'); await p.keyboard.press('Enter'); await p.waitForTimeout(3000);
 await p.screenshot({path:'s-w2-ask-answer.png'});
 out.ask_after=(await p.evaluate(()=>{const d=[...document.querySelectorAll('dialog,aside,[role=dialog],.ask,#ask')].find(e=>e.offsetParent||e.open); return d? d.innerText.slice(0,1500):document.body.innerText.slice(0,600)}));
 out.sw=await p.evaluate(()=>document.documentElement.scrollWidth);
 out.ext=ext; out.errs=errs; console.log(JSON.stringify(out,null,1)); await b.close(); })();
