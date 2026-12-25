"use strict";
const DiaryBackup=(()=>{
 const format="tape-diary-backup",version=1,max=128*1024*1024;
 const own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
 const keyOK=k=>/^(?:m:\d{4}-(?:0[1-9]|1[0-2])|d:\d{4}-(?:0[1-9]|1[0-2])-(?:0[1-9]|[12]\d|3[01]))$/.test(k);
 const idOK=s=>typeof s==="string"&&(/^[a-z0-9-]{1,100}$/i.test(s)||/^\d{10,16}-0\.\d{1,24}$/.test(s));
 const record=o=>o!==null&&typeof o==="object"&&!Array.isArray(o);
 const groups=new Set(["mini","stickers","season","tape","stamps","notes","labels","photos","postal","punch","numbers","pikmin","sweet","packs"]);
 const collections=new Set(["collection-cheers","collection-diving","collection-fairy","collection-fairy49","collection-hiking","collection-loaf","collection-overtime","collection-shopping","collection-stroll","collection-princess"]);
 const groupOK=g=>groups.has(g)||collections.has(g)||(typeof g==="string"&&(/^pack-[a-z][a-z-]{0,40}$/.test(g)||/^collection-[a-z][a-z0-9-]{0,40}$/.test(g)&&typeof words!=="undefined"&&Object.hasOwn(words,g)));
 const finite=(x,min,max)=>typeof x==="number"&&Number.isFinite(x)&&x>=min&&x<=max;
 const photoRE=/^data:(image\/(?:png|jpeg|webp));base64,([A-Za-z0-9+/]+={0,2})$/;
 const videoRE=/^data:(video\/(?:mp4|webm|quicktime));base64,([A-Za-z0-9+/]+={0,2})$/;
 const videoRefs=p=>{const refs=new Map();for(const doc of Object.values(p))for(const x of doc.pieces||[])if(x.g==="photos"&&x.videoId){if(refs.has(x.videoId)&&refs.get(x.videoId)!==x.photoId)throw invalid();refs.set(x.videoId,x.photoId);}return refs;};
 const invalid=(where="檔案格式")=>Object.assign(new Error("備份檢查： "+where+"；原本的內容沒有變更。"),{backupDiagnostic:true});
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
  const packet={format,version,exportedAt:new Date().toISOString(),pages:copy,photos,missingPhotos};
  // Only explicit manual exports read the local video store. Cloud snapshots never include video bytes.
  if(selection.includeVideos){const videos=Object.create(null),missingVideos=[];for(const [id,photoId] of videoRefs(copy)){const blob=await DiaryVideo.read(id,photoId);if(blob)videos[id]={photoId,data:await dataURL(blob)};else missingVideos.push(id);}packet.videos=videos;packet.missingVideos=missingVideos;}
  return packet;
 }
 function journalSettings(input){
  if(!record(input)||!Array.isArray(input.habits)||input.habits.length>40||!record(input.retired))return null;
  const seen=new Set(),habits=[];
  for(const h of input.habits){if(!record(h)||typeof h.id!=="string"||!/^(water|stretch|h_[a-z0-9]{1,80})$/.test(h.id)||seen.has(h.id)||typeof h.label!=="string"||!h.label.trim()||h.label.length>48||typeof h.active!=="boolean")return null;seen.add(h.id);habits.push({id:h.id,label:h.label,active:h.active});}
  const retired={};for(const k of ["water","stretch"])if(own(input.retired,k)){if(typeof input.retired[k]!=="string"||input.retired[k].length>48)return null;retired[k]=input.retired[k];}
  const cup=input.cup,goal=input.goal;if(cup!==null&&(!Number.isInteger(cup)||cup<50||cup>3000)||goal!==null&&(!Number.isInteger(goal)||goal<200||goal>6000))return null;
  return {habits,retired,cup,goal};
 }
 function legacyHabits(pages){
  const marks=new Map();for(const key of Object.keys(pages).sort())for(const [id,label] of Object.entries(pages[key].journal?.habitMarks||{}))if(/^h_[a-z0-9]{1,80}$/.test(id)&&typeof label==="string"&&label.trim()&&label.length<=48)marks.set(id,label);
  return [...marks].slice(0,40).map(([id,label])=>({id,label,active:true}));
 }
 function read(raw,{manual=false}={}){
  let input;try{input=JSON.parse(String(raw).replace(/^\uFEFF/,""));}catch{throw invalid("JSON 不完整或不是 JSON 檔");}
  if(!record(input)||input.format!==format||input.version!==version||!record(input.pages)||!record(input.photos)||Object.keys(input.pages).length>18000)throw invalid("不是貼貼日曆備份（需要含 pages、photos 的 JSON）");
  const pages={};
  for(const [key,doc] of Object.entries(input.pages)){
   if(!keyOK(key)||!record(doc)||!Array.isArray(doc.ink)||!Array.isArray(doc.pieces)||typeof doc.note!=="string"||doc.note.length>1500)throw invalid(key.slice(2)+" 的頁面或日記長度");
   const ids=new Set();
   for(const [n,item] of doc.pieces.entries()){
    const where=key.slice(2)+" 第 "+(n+1)+" 個素材";
    if(!record(item)||!idOK(item.id))throw invalid(where+"：素材識別碼");
    if(ids.has(item.id))throw invalid(where+"：重複識別碼");
    if(!groupOK(item.g)||!Number.isInteger(item.i)||!finite(item.i,0,10000))throw invalid(where+"：素材分類或編號");
    if(!finite(item.x,0,1000)||!finite(item.y,0,1000)||!finite(item.w,0.2,100)||!finite(item.spin,-1e6,1e6))throw invalid(where+"：位置、大小或角度");
    for(const field of ["text","font","fit"])if(own(item,field)&&(typeof item[field]!=="string"||item[field].length>300))throw invalid(where+"：文字樣式");
    if(own(item,"color")&&!finite(item.color,0,100))throw invalid(where+"：顏色");
    if(own(item,"mirrorX")&&typeof item.mirrorX!=="boolean")throw invalid(where+"：左右翻轉格式");
    if(item.g==="photos"&&!idOK(item.photoId))throw invalid(where+"：照片識別碼");
    if(own(item,"videoId")&&(item.g!=="photos"||!idOK(item.videoId)||!finite(item.videoLength,.01,30)))throw invalid(where+"：短片識別或長度");
    if(Object.keys(item).some(k=>/^video/i.test(k)&&!["videoId","videoLength"].includes(k)))throw invalid(where+"：短片欄位");
    ids.add(item.id);
   }
   for(const [n,stroke] of doc.ink.entries())if(!record(stroke)||!["marker","pen"].includes(stroke.kind)||typeof stroke.color!=="string"||!/^#[a-f0-9]{6}$/i.test(stroke.color)||!finite(stroke.width,.1,150)||!Array.isArray(stroke.points)||!stroke.points.length||stroke.points.length>2000||stroke.points.some(p=>!Array.isArray(p)||p.length!==2||p.some(x=>!finite(x,-100,1100))))throw invalid(key.slice(2)+" 第 "+(n+1)+" 筆手寫");
   if(own(doc,"journal"))doc.journal=LittleJournal.normalize(doc.journal);
   if(hasContent(doc))pages[key]=doc;
  }
  const photos=Object.create(null);
  for(const id of new Set(used(pages))){
   if(!idOK(id))throw invalid("照片識別碼");
   if(!own(input.photos,id))continue;  // An already missing photo stays blank, never replaced silently.
   const value=input.photos[id];
   if(typeof value!=="string"||value.length>6*1024*1024||!photoRE.test(value))throw invalid("照片檔案格式或大小");
   photos[id]=value;
  }
  const refs=videoRefs(pages),videos=Object.create(null);
  if(manual&&own(input,"videos")){
   if(!record(input.videos)||Object.keys(input.videos).length>1000)throw invalid("短片清單");
   for(const [id,entry] of Object.entries(input.videos)){
    if(!refs.has(id)||!record(entry)||entry.photoId!==refs.get(id)||typeof entry.data!=="string"||entry.data.length>16*1024*1024+64||!videoRE.test(entry.data))throw invalid("短片檔案格式或大小");
    videos[id]={photoId:entry.photoId,data:entry.data};
   }
  }
  return {pages,photos,missingPhotos:[...new Set(used(pages))].filter(id=>!own(photos,id)),...(manual&&own(input,"videos")?{videos}:{}),missingVideos:[...refs.keys()].filter(id=>!own(videos,id)),...(manual&&own(input,"deviceGroups")?{deviceGroups:input.deviceGroups}:{}),...(manual&&own(input,"journalSettings")?{journalSettings:journalSettings(input.journalSettings)}:{})};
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
 async function merge(pages,backup,replace,readPhoto,verifyPhoto,{recheckSame=false,includeVideos=false}={}){
  const p=plan(pages,backup),keys=[...p.fresh,...(replace?p.conflicts:[]),...(recheckSame?p.same:[])],next={...pages},writes=[],remap=new Map(),videoWrites=[],videoRemap=new Map();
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
  // Manual restoration may also restore a missing clip on an otherwise identical cloud-restored page.
  if(includeVideos&&backup.videos){
   const refs=videoRefs({...needed,...unchanged});
   for(const [id,cover] of refs){
    const entry=backup.videos[id];if(!entry)continue;
    const old=await DiaryVideo.readRecord(id),targetCover=remap.get(cover)||cover;
    const match=videoRE.exec(entry.data),bytes=Uint8Array.from(atob(match[2]),c=>c.charCodeAt(0)),blob=new Blob([bytes],{type:match[1]});
    await DiaryVideo.verify(blob);
    if(old&&old.cover===targetCover&&old.blob instanceof Blob&&await dataURL(old.blob)===entry.data)continue;
    const target=old?(globalThis.crypto?.randomUUID?.()||Date.now()+"-"+Math.random().toString(16).slice(2)):id;
    videoRemap.set(id,target);videoWrites.push([target,targetCover,blob]);
   }
  }
  for(const [id,cover] of videoRefs(needed))if(remap.has(cover)&&!videoRemap.has(id))videoRemap.set(id,globalThis.crypto?.randomUUID?.()||Date.now()+"-"+Math.random().toString(16).slice(2));
  const remapPiece=o=>o.g==="photos"?{...o,...(remap.has(o.photoId)?{photoId:remap.get(o.photoId)}:{}),...(videoRemap.has(o.videoId)?{videoId:videoRemap.get(o.videoId)}:{})}:o;
  for(const key of keys){const doc=needed[key];next[key]={...doc,pieces:doc.pieces.map(remapPiece)};}
  return {next,writes,videoWrites,changed:keys.length,skipped:replace?0:p.conflicts.length};
 }
 return {snapshot,read,plan,merge,max,index,periods,journalSettings,legacyHabits};
})();
