const T={
"Pearl Blossom":["coquette stickers","pearl stickers","polka dot stickers"],
"Oxblood & Zebra":["zebra print stickers","burgundy stickers","french tip stickers"],
"Emerald & Swirl":["emerald stickers","green aesthetic","swirl stickers"],
"Baroque Wine":["baroque stickers","wine aesthetic","vintage stickers"],
"Plum Orchid":["orchid stickers","plum aesthetic","floral stickers"],
"Harlequin Circus":["harlequin stickers","circus aesthetic","retro stickers"],
"Jewel Box":["sticker bundle","coquette stickers","glam stickers"]};
const base=["digital stickers","planner stickers","goodnotes stickers","washi tape png"];
const name=document.querySelector('#p_name').value;
const key=Object.keys(T).find(k=>name.startsWith(k));
if(!key) return ['no key',name];
const tags=[...T[key],...base];
if(tags.some(t=>t.length>20)) return ['too long'];
const sel=jQuery('select[name="marketplaceData[tags][]"]');
const have=sel.val()||[];
for(const t of tags) if(!have.includes(t)) sel.tagsinput('add',{tagName:t});
const safe=document.querySelector('input[name=safeToMakeChangesToMarketplaceTags]'); if(safe) safe.value=1;
const cat=document.querySelector('select[name="marketplaceData[category]"]'); cat.value='Ox2GZgVWpl'; cat.dispatchEvent(new Event('change',{bubbles:true}));
const size=window.pageData.productMetaRows.map(r=>r.fileNameWithExtension+':'+r.size);
window.confirm=()=>true; setTimeout(()=>document.querySelector('#addsubmit').click(),50);
return [key,sel.val(),cat.value,size];
