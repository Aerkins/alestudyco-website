// usage: window.XS={trig:'Oxblood', target:'Jewel Box'} set before
const {trig,target}=window.XS;
document.querySelector('.add-new-cross-sell-btn').click();
await new Promise(r=>setTimeout(r,1200));
const btn=[...document.querySelectorAll('button.js-save-button')].find(b=>b.offsetParent);
let m=btn; while(m && !m.querySelector('select')) m=m.parentElement;
const s=m.querySelector('select');
s.value=[...s.options].find(o=>o.text.startsWith(trig)).value;
s.dispatchEvent(new Event('change',{bubbles:true})); if(window.jQuery) jQuery(s).trigger('change');
await new Promise(r=>setTimeout(r,800));
const row=[...m.querySelectorAll('input[type=checkbox]')].filter(c=>c.offsetParent).find(c=>c.closest('label,li,div').innerText.trim().startsWith(target));
row.scrollIntoView({block:'start'}); if(!row.checked) row.click();
await new Promise(r=>setTimeout(r,500));
const p=[...m.querySelectorAll('input.percent')].find(i=>i.offsetParent);
const r=p.getBoundingClientRect(), b=btn.getBoundingClientRect();
return [s.options[s.selectedIndex].text.slice(0,30), row.checked, p.value, Math.round(r.x+r.width/2), Math.round(r.y+r.height/2), Math.round(b.x+b.width/2), Math.round(b.y+b.height/2)];
