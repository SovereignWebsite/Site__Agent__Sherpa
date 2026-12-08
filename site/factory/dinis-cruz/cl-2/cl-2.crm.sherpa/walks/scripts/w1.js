const { chromium, devices } = require('playwright'); const fs=require('fs');
const B='https://crm.tool.sovereignweb.site'; const dev=process.argv[2]||'iPhone 13';
const dump=async(p,tag)=>{ await p.waitForTimeout(1200); await p.screenshot({path:`s-${tag}.png`}); if(process.env.FULL) await p.screenshot({path:`f-${tag}.png`,fullPage:true});
 const t=await p.evaluate(()=>({url:location.href,sw:document.documentElement.scrollWidth,iw:innerWidth,h:document.documentElement.scrollHeight,
  text:document.body.innerText.slice(0,1800),
  ctrls:[...document.querySelectorAll('a,button,input,select,textarea')].filter(e=>e.offsetParent).map(e=>{const r=e.getBoundingClientRect();return `${e.tagName}[${(e.innerText||e.value||e.placeholder||e.getAttribute('aria-label')||'').trim().replace(/\s+/g,' ').slice(0,40)}] ${Math.round(r.width)}x${Math.round(r.height)} y${Math.round(r.top+scrollY)}`}).slice(0,50)}));
 console.log('=====',tag,JSON.stringify(t,null,1)); };
(async()=>{ const b=await chromium.launch(); const c=await b.newContext({...devices[dev]}); const p=await c.newPage();
 const errs=[]; p.on('pageerror',e=>errs.push(e.message)); p.on('console',m=>{if(m.type()==='error')errs.push('console '+m.text())});
 const steps=JSON.parse(fs.readFileSync(process.argv[3]));
 for (const s of steps){ try{ if(s.go) await p.goto(B+s.go,{waitUntil:'networkidle'}); if(s.click) await p.locator(s.click).first().click({timeout:5000}); if(s.fill) await p.locator(s.fill[0]).first().fill(s.fill[1]); if(s.press) await p.keyboard.press(s.press); }catch(e){console.log('STEP FAIL',s.tag,String(e).slice(0,200))} await dump(p,s.tag); }
 console.log('ERR',errs); await b.close(); })();
