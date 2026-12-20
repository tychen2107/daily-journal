"use strict";
const DiaryBackup=(()=>{
 const format="tape-diary-backup",version=1,max=128*1024*1024;
 const own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
 const keyOK=k=>/^(?:m:\d{4}-(?:0[1-9]|1[0-2])|d:\d{4}-(?:0[1-9]|1[0-2])-(?:0[1-9]|[12]\d|3[01]))$/.test(k);
 const idOK=s=>typeof s==="string"&&/^[a-z0-9-]{1,100}$/i.test(s);
 const record=o=>o!==null&&typeof o==="object"&&!Array.isArray(o);
 const groups=new Set(["mini","stickers","season","tape","stamps","notes","labels","photos","postal","punch","numbers","pikmin","sweet","packs"]);
 const groupOK=g=>groups.has(g)||(typeof g==="string"&&/^pack-[a-z][a-z-]{0,40}$/.test(g));
 const finite=(x,min,max)=>typeof x==="number"&&Number.isFinite(x)&&x>=min&&x<=max;
 const photoRE=/^data:(image\/(?:png|jpeg|webp));base64,([A-Za-z0-9+/]+={0,2})$/;
 const invalid=()=>new Error("這個檔案不是可用的貼貼日曆備份，原本的內容沒有變更。");
 const used=p=>Object.values(p).flatMap(doc=>doc.pieces.filter(x=>x.g==="photos").map(x=>x.photoId));
 const hasContent=p=>!!p&&(p.ink.length>0||p.pieces.length>0||p.note.trim().length>0||LittleJournal.has(p.journal));
 const dataURL=blob=>new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(r.result);r.onerror=()=>no(r.error);r.readAsDataURL(blob);});
 function index(pages,{period="",includeEmpty=false,keys=null}={}){
  const allowed=keys?new Set(keys):null;
  return JSON.parse(JSON.stringify(Object.fromEntries(Object.entries(pages).filter(([key,p])=>
   keyOK(key)&&p&&Array.isArray(p.ink)&&Array.isArray(p.pieces)&&typeof p.note==="string"&&
   (!period||key.slice(2).startsWith(period))&&(!allowed||allowed.has(key))&&(includeEmpty||hasContent(p))))));
 }
 function periods(pages){
  const keys=Object.keys(index(pages)).map(k=>k.slice(2,9));
  return {years:[...new Set(keys.map(k=>k.slice(0,4)))].sort().reverse(),months:[...new Set(keys)].sort().reverse()};
 }
 async function snapshot(pages,readPhoto,selection={}){
  const copy=index(pages,selection);
  const photos={},missingPhotos=[];
  for(const id of new Set(used(copy))){
   const blob=await readPhoto(id);
   if(blob)photos[id]=await dataURL(blob);
   else missingPhotos.push(id);
  }
  return {format,version,exportedAt:new Date().toISOString(),pages:copy,photos,missingPhotos};
 }
 function read(raw,{manual=false}={}){
  const input=JSON.parse(raw);
  if(!record(input)||input.format!==format||input.version!==version||!record(input.pages)||!record(input.photos)||Object.keys(input.pages).length>18000)throw invalid();
  const pages={};
  for(const [key,doc] of Object.entries(input.pages)){
   if(!keyOK(key)||!record(doc)||!Array.isArray(doc.ink)||!Array.isArray(doc.pieces)||typeof doc.note!=="string"||doc.note.length>1500)throw invalid();
   const ids=new Set();
   for(const item of doc.pieces){
    if(!record(item)||!idOK(item.id)||ids.has(item.id)||!groupOK(item.g)||!Number.isInteger(item.i)||!finite(item.i,0,10000)||!finite(item.x,0,1000)||!finite(item.y,0,1000)||!finite(item.w,0.2,100)||!finite(item.spin,-1e6,1e6))throw invalid();
    for(const field of ["text","font","fit"])if(own(item,field)&&(typeof item[field]!=="string"||item[field].length>300))throw invalid();
    if(own(item,"color")&&!finite(item.color,0,100))throw invalid();
    if(item.g==="photos"&&!idOK(item.photoId))throw invalid();
    ids.add(item.id);
   }
   for(const stroke of doc.ink)if(!record(stroke)||!["marker","pen"].includes(stroke.kind)||typeof stroke.color!=="string"||!/^#[a-f0-9]{6}$/i.test(stroke.color)||!finite(stroke.width,.1,150)||!Array.isArray(stroke.points)||!stroke.points.length||stroke.points.length>2000||stroke.points.some(p=>!Array.isArray(p)||p.length!==2||p.some(x=>!finite(x,0,1000))))throw invalid();
   if(own(doc,"journal"))doc.journal=LittleJournal.normalize(doc.journal);
   if(hasContent(doc))pages[key]=doc;
  }
  const photos=Object.create(null);
  for(const id of new Set(used(pages))){
   if(!idOK(id))throw invalid();
   if(!own(input.photos,id))continue;  // An already missing photo stays blank, never replaced silently.
   const value=input.photos[id];
   if(typeof value!=="string"||value.length>6*1024*1024||!photoRE.test(value))throw invalid();
   photos[id]=value;
  }
  return {pages,photos,missingPhotos:[...new Set(used(pages))].filter(id=>!own(photos,id)),...(manual&&own(input,"deviceGroups")?{deviceGroups:input.deviceGroups}:{})};
 }
 function plan(pages,backup){
  const fresh=[],same=[],conflicts=[];
  for(const [key,doc] of Object.entries(backup.pages)){
   if(!hasContent(pages[key]))fresh.push(key);
   else if(JSON.stringify(pages[key])===JSON.stringify(doc))same.push(key);
   else conflicts.push(key);
  }
  return {fresh,same,conflicts};
 }
 async function merge(pages,backup,replace,readPhoto,verifyPhoto,{recheckSame=false}={}){
  const p=plan(pages,backup),keys=[...p.fresh,...(replace?p.conflicts:[]),...(recheckSame?p.same:[])],next={...pages},writes=[],remap=new Map();
  const needed=Object.fromEntries(keys.map(k=>[k,backup.pages[k]]));
  const unchanged=Object.fromEntries(p.same.map(k=>[k,backup.pages[k]]));
  const imported=new Set(used(needed));
  for(const id of new Set([...imported,...used(unchanged)])){
   if(!own(backup.photos,id))continue;
   const raw=backup.photos[id],old=await readPhoto(id);
   if(old&&(!imported.has(id)||await dataURL(old)===raw))continue;
   const match=photoRE.exec(raw),bytes=Uint8Array.from(atob(match[2]),c=>c.charCodeAt(0));
   const blob=new Blob([bytes],{type:match[1]});await verifyPhoto(blob);
   const target=old?(globalThis.crypto?.randomUUID?.()||Date.now()+"-"+Math.random().toString(16).slice(2)):id;
   remap.set(id,target);writes.push([target,blob]);
  }
  for(const key of keys){
   const doc=needed[key];
   next[key]={...doc,pieces:doc.pieces.map(o=>o.g==="photos"&&remap.has(o.photoId)?{...o,photoId:remap.get(o.photoId)}:o)};
  }
  return {next,writes,changed:keys.length,skipped:replace?0:p.conflicts.length};
 }
 return {snapshot,read,plan,merge,max,index,periods};
})();
