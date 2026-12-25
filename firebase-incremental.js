"use strict";
const DiaryCloud2=(()=>{
 const MiB=1048576, PAGE=700*1024, PHOTO=4*MiB, CHUNK=512*1024, CHUNKS=Math.ceil(PHOTO/CHUNK);
 const cfgKey="ting-tape-firebase-web-v1", keepLogin=cfgKey+":signed-in", root="tapeDiaryCloud";
 // Client web identifiers only; authentication and Firestore Rules enforce access.
 const builtInWeb={projectId:"daily-journal-6d340",apiKey:"AIzaSyC8IE8Scup_1OOTNld7Myu-sg7dGqA6Td0",appId:"1:616182195471:web:be9b0b4e975e7579de0a7a"};
 const keyOK=k=>/^(m:\d{4}-(0[1-9]|1[0-2])|d:\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2]\d|3[01]))$/.test(k);
 const hashOK=h=>typeof h==="string"&&/^[a-f0-9]{64}$/.test(h), idOK=h=>typeof h==="string"&&(/^[a-z0-9-]{1,100}$/i.test(h)||/^\d{10,16}-0\.\d{1,24}$/.test(h));
 const check=(ok,m)=>{if(!ok)throw new Error(m);};
 const mimeOK=m=>["image/jpeg","image/png","image/webp"].includes(m);
 const str=new TextEncoder();
 const decode=b=>new TextDecoder("utf-8",{fatal:true}).decode(b);
 const own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
 const hash=async bytes=>Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",bytes)),n=>n.toString(16).padStart(2,"0")).join("");
 const fp=async j=>hash(str.encode(j));
 const canon=o=>JSON.stringify(o,function(key,val){
  return val&&typeof val==="object"&&!Array.isArray(val)?Object.fromEntries(Object.keys(val).sort().map(k=>[k,val[k]])):val;
 });
 const pageId=k=>k.replace(":","_");
 const photoKeys=page=>[...new Set((page.pieces||[]).filter(x=>x.g==="photos").map(x=>x.photoId))].sort();
 const used=doc=>!!(doc.ink?.length||doc.pieces?.length||String(doc.note||"").trim()||doc.journal&&["mood","weather","checks","extra","todos","water","cups"].some(k=>{const v=doc.journal[k];return Array.isArray(v)?v.length:typeof v==="string"?v.trim():typeof v==="number"?v>0:!!v;})||Object.keys(doc.journal?.habitMarks||{}).length);
 const choice=(remote,base,candidate)=>(remote||null)===candidate?"same":(remote||null)===(base||null)?"promote":"conflict";
 const receiveChoice=({hasPage,hasContent,local,base,remote})=>{
  if(base?.remote===remote)return "same";
  if(base&&(!hasPage||!hasContent))return "cleared";
  if(!base)return hasContent?"conflict":"apply";
  return base.local===local?"apply":"conflict";
 };
 const accountScope=(project,uid)=>JSON.stringify([project,uid]);
 function cfg(v){
  const projectId=String(v?.projectId||"").trim(),apiKey=String(v?.apiKey||"").trim(),appId=String(v?.appId||"").trim();
  check(/^[a-z][a-z0-9-]{4,28}[a-z0-9]$/.test(projectId)&&/^AIza[A-Za-z0-9_-]{25,50}$/.test(apiKey)&&/^1:\d+:web:[a-f0-9]+$/i.test(appId),"請檢查 Firebase 的 projectId、apiKey 和 appId。不要貼私密金鑰。");
  return {projectId,apiKey,appId,authDomain:projectId+".firebaseapp.com"};
 }
 async function consume(stream,max){
  const reader=stream.getReader(),buf=[];let length=0;
  try{while(true){const {value,done}=await reader.read();if(done)break;length+=value.byteLength;check(length<=max,"單頁內容過大，請先用檔案備份保存。");buf.push(value);}}
  catch(e){try{await reader.cancel();}catch{}throw e;}finally{reader.releaseLock();}
  const bytes=new Uint8Array(length);let i=0;for(const c of buf){bytes.set(c,i);i+=c.length;}return bytes;
 }
 async function packPage(key,doc,readPhoto){
  check(keyOK(key)&&doc&&Array.isArray(doc.ink)&&Array.isArray(doc.pieces),"頁面格式不完整。");
  const index=Object.create(null), assets=new Map();
  for(const id of photoKeys(doc)){
   check(idOK(id),"照片識別碼有誤，這一頁沒有上傳。");
   const blob=await readPhoto(id);
   check(blob instanceof Blob&&mimeOK(blob.type)&&blob.size>0&&blob.size<=PHOTO,"這一頁有照片讀不到或照片大於 4 MiB，雲端原有版本會保留。");
   const bytes=new Uint8Array(await blob.arrayBuffer()),sha=await hash(bytes);
   assets.set(sha,{mime:blob.type,bytes});index[id]=sha;
  }
  const j=canon({doc,photos:index}),version=await fp(j),gz=typeof CompressionStream==="function";
  const source=new Blob([j]);
  check(source.size<=8*MiB,"單頁內容過大，請先用檔案備份保存。");
  const bytes=await consume(gz?source.stream().pipeThrough(new CompressionStream("gzip")):source.stream(),PAGE);
  return {assets, head:{key,revision:version,codec:gz?"gzip":"identity",data:bytes,active:used(doc)}};
 }
 async function unpackPage(h){
  check(keyOK(h?.key)&&hashOK(h.revision)&&h.data instanceof Uint8Array&&h.data.length>0&&h.data.length<=PAGE,"雲端頁面格式不完整。");
  check(h.codec==="identity"||h.codec==="gzip"&&typeof DecompressionStream==="function","請用更新的瀏覽器還原雲端資料。");
  const j=decode(h.codec==="gzip"?await consume(new Blob([h.data]).stream().pipeThrough(new DecompressionStream("gzip")),8*MiB):h.data);
  check(await fp(j)===h.revision,"雲端頁面完整性檢查未通過。");
  const o=JSON.parse(j),ids=photoKeys(o?.doc||{});
  check(Array.isArray(o.doc?.ink)&&Array.isArray(o.doc?.pieces)&&o.photos&&ids.length===Object.keys(o.photos).length&&ids.every(id=>idOK(id)&&own(o.photos,id)&&hashOK(o.photos[id])),"雲端頁面或照片索引有誤。");
  return o;
 }
 async function restorePacket(entries,readAsset){
  const pages={},photos=Object.create(null),cloudBases={},cache=new Map();let total=0;
  for(const h of entries){
   const v=await unpackPage(h);pages[h.key]=v.doc;cloudBases[h.key]=h.revision;
   for(const [id,sha] of Object.entries(v.photos)){
    if(own(photos,id)){check(photos[id].sha===sha,"不同照片沿用了相同識別碼，請分開匯入這些頁面。");continue;}
    if(!cache.has(sha))cache.set(sha,await readAsset(sha));
    const a=cache.get(sha);check(mimeOK(a.mime)&&a.bytes.length>0&&a.bytes.length<=PHOTO&&await hash(a.bytes)===sha,"雲端照片不完整，這一批尚未匯入。");
    total+=a.bytes.length;check(total<=25*MiB,"這批照片較多，請少選幾頁再還原。");
    let binary="";for(let i=0;i<a.bytes.length;i+=4096)binary+=String.fromCharCode(...a.bytes.subarray(i,i+4096));
    photos[id]={sha, data:"data:"+a.mime+";base64,"+btoa(binary)};
   }
  }
  return {cloudBases,text:JSON.stringify({format:"tape-diary-backup",version:1,exportedAt:new Date().toISOString(),pages,
   photos:Object.fromEntries(Object.entries(photos).map(([id,entry])=>[id,entry.data]))})};
 }
 function prefsDecision({configured,local,remote,base,receive}){
  if(!remote)return configured?"push":"skip";
  if(local===remote)return "same";
  if(!configured&&receive)return "pull";
  if(base&&base.remote===remote&&base.local!==local)return "push";
  if(base&&base.local===local&&base.remote!==remote&&receive)return "pull";
  return "conflict";
 }
 function repo(api,db,u,guard){
  const ref=(...args)=>api.doc(db,root,u.uid,...args), collection=(...args)=>api.collection(db,root,u.uid,...args);
  async function putAsset(sha,a){
   check(hashOK(sha)&&mimeOK(a.mime)&&a.bytes.length<=PHOTO&&a.bytes.length>0,"照片資料不完整。");
   const path=ref("photos",sha);
   const existing=await api.getDocFromServer(path);
   function verify(s){const m=s.data();check(m.size===a.bytes.length&&m.mime===a.mime&&m.chunks===Math.ceil(a.bytes.length/CHUNK),"雲端照片長度有誤，這一頁未取代舊版。");}
   if(existing.exists()){verify(existing);return;}
   try{
    await api.runTransaction(db,async tx=>{
     const current=await tx.get(path);guard();
     if(current.exists()){verify(current);return;}
     tx.set(path,{mime:a.mime,size:a.bytes.length,chunks:Math.ceil(a.bytes.length/CHUNK),createdAt:api.serverTimestamp()});
     for(let i=0;i<a.bytes.length;i+=CHUNK)tx.set(ref("photos",sha,"chunks",String(i/CHUNK)),{bytes:api.Bytes.fromUint8Array(a.bytes.slice(i,i+CHUNK))});
    });
   }catch(e){const existingAfter=await api.getDocFromServer(path);if(!existingAfter.exists())throw e;verify(existingAfter);}
  }
  async function getAsset(sha){
   check(hashOK(sha),"照片識別碼不正確。");
   const [head,parts]=await Promise.all([api.getDocFromServer(ref("photos",sha)),api.getDocsFromServer(collection("photos",sha,"chunks"))]);
   const m=head.data();
   check(head.exists()&&mimeOK(m.mime)&&Number.isSafeInteger(m.size)&&m.size>0&&m.size<=PHOTO&&m.chunks===Math.ceil(m.size/CHUNK)&&parts.size===m.chunks,"雲端照片分片不完整。");
   const buf=new Uint8Array(m.size),byId=new Map(parts.docs.map(s=>[s.id,s.data().bytes?.toUint8Array?.()]));
   for(let i=0;i<m.chunks;i++){const p=byId.get(String(i));check(p?.length===Math.min(CHUNK,m.size-i*CHUNK),"雲端照片分片長度有誤。");buf.set(p,i*CHUNK);}
   return {mime:m.mime,bytes:buf};
  }
  async function push(key,page,base){
   const path=ref("pages",pageId(key));
   const before=await api.getDocFromServer(path);
   let decision=choice(before.data()?.revision,base,page.head.revision);
   if(decision!=="promote")return decision;
   for(const [sha,a] of page.assets)await putAsset(sha,a);
   return api.runTransaction(db,async tx=>{
    const before=await tx.get(path);guard();
    decision=choice(before.data()?.revision,base,page.head.revision);
    if(decision!=="promote")return decision;
    tx.set(path,{...page.head,data:api.Bytes.fromUint8Array(page.head.data),updatedAt:api.serverTimestamp()});
    return decision;
   });
  }
  async function list(after){
   const filters=[api.orderBy(api.documentId(),"desc"),...(after?[api.startAfter(after)]:[]),api.limit(30)];
   return api.getDocsFromServer(api.query(collection("pages"),...filters));
  }
  async function month(period){
   check(/^[0-9]{4}-(0[1-9]|1[0-2])$/.test(period),"請選要還原的月份。");
   const pages=collection("pages");
   const [m,daily]=await Promise.all([
    api.getDocFromServer(ref("pages","m_"+period)),
    api.getDocsFromServer(api.query(pages,api.orderBy(api.documentId()),api.startAt("d_"+period+"-01"),api.endAt("d_"+period+"-31"),api.limit(31)))
   ]);
   return [...(m.exists()?[m]:[]),...daily.docs].map(s=>s.data()).filter(h=>h?.active===true&&h.data?.toUint8Array).map(h=>({...h,data:h.data.toUint8Array()}));
  }
  async function changes(after){
   const filters=[api.orderBy("updatedAt"),api.orderBy(api.documentId()),...(after?[api.startAfter(new api.Timestamp(after.seconds,after.nanoseconds),after.id)]:[]),api.limit(25)];
   const batch=await api.getDocsFromServer(api.query(collection("pages"),...filters));
   return batch.docs.map(s=>{
    const h=s.data(),t=h.updatedAt;
    check(pageId(h.key)===s.id&&keyOK(h.key)&&hashOK(h.revision)&&Number.isInteger(t?.seconds)&&Number.isInteger(t?.nanoseconds),"雲端頁面索引有誤。");
    return {head:{...h,data:h.data?.toUint8Array?.()},cursor:{seconds:t.seconds,nanoseconds:t.nanoseconds,id:s.id}};
   });
  }
  async function inspect(key){return (await api.getDocFromServer(ref("pages",pageId(key)))).data()?.revision||null;}
  async function pull(id){
   const q=await api.getDocFromServer(ref("pages",id)), h=q.data();
   check(q.exists()&&h.active===true&&h.data?.toUint8Array,"這頁目前無法還原。");
   return {...h,data:h.data.toUint8Array()};
  }
  async function getJournalSettings(){
   guard();const snap=await api.getDocFromServer(ref("settings","journal"));guard();
   if(!snap.exists())return null;
   const x=snap.data();check(x.schema===1&&hashOK(x.revision)&&typeof x.json==="string"&&x.json.length<=8192&&await fp(x.json)===x.revision,"雲端打卡設定格式不完整。");
   const prefs=DiaryBackup.journalSettings(JSON.parse(x.json));check(prefs,"雲端打卡設定格式不完整。");return {prefs,revision:x.revision};
  }
  async function putJournalSettings(prefs,base){
   const clean=DiaryBackup.journalSettings(prefs);check(clean,"打卡設定格式不完整。");const json=canon(clean),revision=await fp(json);check(json.length<=8192,"打卡設定超過容量。");
   const path=ref("settings","journal");
   return api.runTransaction(db,async tx=>{const before=await tx.get(path);guard();const remote=before.data()?.revision||null;
    if(remote===revision)return "same";
    if(remote!==(base||null))return "conflict";
    tx.set(path,{schema:1,json,revision,updatedAt:api.serverTimestamp()});return "saved";
   });
  }
  return {push,pull,list,month,getAsset,changes,inspect,getJournalSettings,putJournalSettings};
 }
 const CDN="./firebase-sdk/firebase-";
 const mod=async()=>Object.assign({},...await Promise.all([import(CDN+"app.js"),import(CDN+"auth.js"),import(CDN+"firestore.js")]));
 const explain=e=>({"android/cancelled":"已取消 Google 登入，沒有變更手帳。","android/no-account":"這支手機沒有可用的 Google 帳號。請先到 Android 設定加入帳號。","android/provider":"無法開啟 Google 帳號選擇器。請更新 Google Play 服務後再試。","android/credential":"Google 登入尚未完成，請檢查 Android Firebase 簽章設定再試。","android/webview":"請更新 Android System WebView 或 Chrome。檔案備份仍可用。","android/timeout":"Google 登入已逾時，請再試。","auth/unauthorized-domain":"請先把本網站加進 Firebase Authentication 的授權網域。","auth/operation-not-allowed":"這個 Firebase 專案還沒啟用 Google 登入。","auth/popup-blocked":"請在 Chrome 或 Safari 直接打開網站，允許登入視窗。","auth/popup-closed-by-user":"已取消登入。","permission-denied":"Firebase 權限還沒開放，請確認規則與登入帳號。","resource-exhausted":"Firebase 用量已到上限，這次未能完成同步。手機上的內容仍保留，可從「手動備份與換機」匯出含照片的備份。","unavailable":"暫時連不上 Firebase；本機內容仍保留。"})[e?.code]||e?.message||"無法完成雲端操作。";
 function mount(target){
  if(!target||target.dataset.ready)return;target.dataset.ready="1";
  const e=(tag,s)=>{const n=document.createElement(tag);if(s)n.textContent=s;return n;}, b=s=>Object.assign(e("button",s),{type:"button"});
  const box=e("details");box.className="google-calendar backup-panel";box.setAttribute("name","settings-options");
  const setup=e("details"),form=e("form"),fields={};setup.append(e("summary","首次設定 Firebase"));
  for(const key of ["projectId","apiKey","appId"]){const label=e("label",key),f=e("input");Object.assign(f,{required:true,autocomplete:"off",autocapitalize:"none",spellcheck:false,maxLength:160});fields[key]=f;label.append(f);form.append(label);}
  form.append(e("button","儲存 Firebase 網頁設定"));setup.append(form,e("p","授權網域："+location.hostname+"。只填網頁設定，不要貼私密金鑰。"));
  const login=b("Google 登入"), logout=b("登出"), first=b("備份變更"), turnOn=b("開啟雙向自動同步"), turnOff=b("暫停自動同步"), show=b("查看雲端手帳"),
   bar=e("div"), account=e("p"), status=e("p"), results=e("div"), grid=e("ul"), next=b("再載入 30 頁"), restore=b("預覽選取的雲端頁面"),
   pickMonth=Object.assign(e("input"),{type:"month"}), monthLabel=e("label","還原整個月份 "), monthBar=e("div"), restoreMonth=b("預覽這個月");
  const now=new Date();
  pickMonth.value=now.getFullYear()+"-"+String(now.getMonth()+1).padStart(2,"0");
  monthLabel.append(pickMonth);monthBar.className="bar backup-buttons";monthBar.append(monthLabel,restoreMonth);
  bar.className="bar backup-buttons";bar.append(login,logout,first,turnOn,turnOff,show);results.hidden=true;
  results.append(monthBar,e("p","可一次預覽整個月，或自己勾選最多 45 頁。確認前不會改動本機。照片較多時可分批。"),grid,restore,next);
  const prefsBox=e("details"),prefsBar=e("div"),savePrefs=b("備份打卡設定"),restorePrefs=b("還原打卡設定");
  prefsBar.className="bar backup-buttons";prefsBar.append(savePrefs,restorePrefs);prefsBox.append(e("summary","打卡設定備份"),e("p","同帳號雙向同步打卡項目、排序與喝水設定。兩台設定不同時先保留兩份，可在此手動選擇；不會改動紙頁。"),prefsBar);
  const conflictBox=e("section"),conflictTitle=e("strong"),conflictList=e("ul");
  conflictBox.hidden=true;conflictBox.append(conflictTitle,e("p","原本的兩份都保留。請逐頁決定；清空整頁不會自動刪除雲端備份。"),conflictList);
  status.setAttribute("role","status");box.append(e("summary","雲端備份（影片僅保留封面照片）"),e("p","登入並開啟雙向同步後，只傳有變更的手帳頁和新照片。同一天兩台都改過，會先讓你選。雲端滿了仍可在本機寫，並從「手動備份與換機」匯出。"),setup,bar,prefsBox,account,status,conflictBox,results);target.append(box);
  const msg=s=>status.textContent=s;
  const load=(k,f)=>{try{return JSON.parse(localStorage.getItem(k))??f;}catch{return f;}};
  const save=(k,v)=>{try{if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,JSON.stringify(v));}catch{}};
  let config,api,app,auth,db,init,busy=false,active=false,timer,last,issued=null,edits=0,draining=false;
  try{config=cfg(builtInWeb||load(cfgKey,null));for(const k in fields)fields[k].value=config[k];}catch{}
  const who=()=>{check(auth?.currentUser,"先登入 Google 才能使用雲端備份。");return auth.currentUser;};
  const guard=u=>check(who().uid===u.uid,"登入帳號已變更，操作中止。");
  const storage=(u,k)=>"ting-tape-cloud-v2:"+config.projectId+":"+u.uid+":"+k;
  const ownerKey="ting-diary-cloud-book-owner-v1";
  const scope=u=>accountScope(config.projectId,u.uid);
  const ownerOK=u=>{const saved=load(ownerKey,null);return !saved||saved===scope(u);};
  function bindBook(u){guard(u);check(ownerOK(u),"這本本機手帳已連到另一個 Google 帳號。請切回原帳號，不能把日記傳到這個帳號。");localStorage.setItem(ownerKey,JSON.stringify(scope(u)));check(load(ownerKey,null)===scope(u),"無法儲存這台裝置的同步帳號。");}
  const localIndex=async opts=>{check(typeof window.todayBackupIndex==="function","這個版本尚未提供手帳索引。");const raw=await window.todayBackupIndex(opts);const pages=typeof raw==="string"?JSON.parse(raw):raw;return pages?.pages||pages||{};};
  const at=async key=>(await localIndex({includeEmpty:true,keys:[key]}))[key]??null;
  const scoped=(u,k,f)=>load(storage(u,k),f);
  function update(u,name,key,val){
   guard(u);const map=scoped(u,name,{});
   if(val===null)delete map[key];else map[key]=val;
   save(storage(u,name),map);
   const stored=scoped(u,name,{});
   check(val===null?!own(stored,key):JSON.stringify(stored[key])===JSON.stringify(val),"裝置空間不足，還沒能保存同步狀態。");
  }
  const setBase=(u,k,r,v)=>update(u,"bases",k,{remote:r,local:v});
  const flag=(u,k,r,kind)=>update(u,"conflicts",k,{remote:r,kind});
  function draw(){
   const u=auth?.currentUser;
   account.textContent=u?"登入帳號："+(u.email||u.displayName||"Google 帳號"):config?"已帶入貼貼日曆的 Firebase 設定，尚未登入。":"還沒設定 Firebase。仍可使用檔案備份。";
   setup.hidden=!!builtInWeb||!!u;login.hidden=!config||!!u;logout.hidden=first.hidden=show.hidden=!u;turnOn.hidden=!u||active;turnOff.hidden=!u||!active;
   const wrong=u&&!ownerOK(u);if(wrong)account.textContent+="（與這本手帳連結的帳號不同）";
   renderConflicts(u&&!wrong?u:null);
   for(const k of box.querySelectorAll("button"))k.disabled=busy;
   prefsBox.hidden=!u||!!wrong;
   if(wrong){first.disabled=true;turnOn.disabled=true;show.disabled=true;}
  }
  const work=async fn=>{if(busy)return;busy=true;draw();try{return await fn();}catch(x){msg(explain(x));}finally{busy=false;draw();}};
  async function connect(){
   check(!!config,"請先填寫網頁設定。");
   return init??=(async()=>{api=await mod();app=api.initializeApp(config,"ting-diary-cloud");auth=api.initializeAuth(app,{persistence:api.browserLocalPersistence});db=api.initializeFirestore(app,{experimentalForceLongPolling:true});await auth.authStateReady();})().catch(x=>{init=null;throw x;});
  }
  const client=u=>repo(api,db,u,()=>{guard(u);check(ownerOK(u),"帳號不符，操作中止。");});
  async function rememberApplied(u,key,head,doc){
   setBase(u,key,head.revision,await fp(canon(doc)));
   update(u,"conflicts",key,null);update(u,"pending",key,null);
  }
  async function receiveOne(u,c,h){
   guard(u);check(ownerOK(u)&&active,"自動同步已暫停。");
   if(!h.active)return "ignored"; // Existing rules do not permit tombstones.
   const raw=await at(h.key), local=await fp(canon(raw)),base=scoped(u,"bases",{})[h.key];
   const decision=receiveChoice({hasPage:!!raw,hasContent:!!raw&&used(raw),local,base,remote:h.revision});
   if(decision==="same"){update(u,"pending",h.key,null);return "same";}
   if(decision==="conflict"&&raw&&used(raw)){
    try{
     const common=await packPage(h.key,raw,id=>window.todayBackupPhoto(id));
     if(common.head.revision===h.revision){await rememberApplied(u,h.key,h,raw);return "same";}
    }catch{} // Incomplete local photos must not turn a conflict into a replacement.
   }
   if(decision!=="apply"){
    const existing=scoped(u,"conflicts",{})[h.key];
    if(!existing||existing.remote!==h.revision||existing.kind!==decision)flag(u,h.key,h.revision,decision);
    update(u,"pending",h.key,null);return "conflict";
   }
   const {text}=await restorePacket([h],c.getAsset);
   const applied=await window.todayCloudApply(text,h.key,raw,()=>{guard(u);check(active&&ownerOK(u),"自動同步已暫停。");});
   if(applied.status==="retry"){update(u,"pending",h.key,h.revision);return "retry";}
   if(applied.status==="changed"){
    const latest=await at(h.key);
    if(!base&&(!latest||!used(latest))){update(u,"pending",h.key,h.revision);return "retry";}
    flag(u,h.key,h.revision,latest&&!used(latest)?"cleared":"conflict");update(u,"pending",h.key,null);return "conflict";
   }
   await rememberApplied(u,h.key,h,applied.doc);return "applied";
  }
  async function handleIncoming(u,c,h){
   try{return await receiveOne(u,c,h);}
   catch(x){
    if(x?.code||!active||!ownerOK(u))throw x;
    // Remember malformed or temporarily unreadable dates but allow other days to sync.
    update(u,"pending",h.key,h.revision);return "retry";
   }
  }
  async function download(u){
   const c=client(u);let count=0,retry=0;
   // Recover one interrupted page per poll. Fair rotation keeps a damaged photo
   // from delaying every other pending date.
   const waiting=Object.keys(scoped(u,"pending",{})).sort(),pick=scoped(u,"pendingIndex",0);
   if(waiting.length){
    const key=waiting[pick%waiting.length];save(storage(u,"pendingIndex"),pick+1);
    let h;try{h=await c.pull(pageId(key));}catch(x){if(x?.code)throw x;retry++;}
    if(h){const state=await handleIncoming(u,c,h);if(state==="applied")count++;if(state==="retry")retry++;}
   }
   const batch=await c.changes(scoped(u,"cursor",null));
   for(const {head,cursor} of batch){
    const state=await handleIncoming(u,c,head);if(state==="applied")count++;if(state==="retry")retry++;
    guard(u);save(storage(u,"cursor"),cursor);
   }
   draining=batch.length===25;
   return {count,retry};
  }
  async function syncJournalPrefs(u,receive){
   const c=client(u),local=window.todayJournalPrefs(),configured=window.todayJournalPrefsConfigured();
   check(local,"本機打卡設定格式不完整。");const digest=await fp(canon(local)),remote=await c.getJournalSettings(),base=scoped(u,"journalPrefsBase",null);
   guard(u);check(ownerOK(u),"帳號不符。");
   const latest=window.todayJournalPrefs();
   if(await fp(canon(latest))!==digest||window.todayJournalPrefsConfigured()!==configured)return "";
   const decision=prefsDecision({configured,local:digest,remote:remote?.revision,base,receive});
   if(decision==="same"){save(storage(u,"journalPrefsBase"),{remote:digest,local:digest});return "";}
   if(decision==="push"){
    const outcome=await c.putJournalSettings(local,remote?.revision);guard(u);
    if(outcome==="conflict")return " 打卡設定有兩份，請在打卡設定備份區選擇。";
    save(storage(u,"journalPrefsBase"),{remote:digest,local:digest});return " 打卡設定已備份。";
   }
   if(decision==="pull"){
    if(!window.todayApplyJournalPrefs(remote.prefs))return " 本機打卡設定未能還原。";
    guard(u);save(storage(u,"journalPrefsBase"),{remote:remote.revision,local:remote.revision});return " 打卡設定已還原。";
   }
   if(decision==="conflict")return " 打卡設定有兩份，請在打卡設定備份區選擇。";
   return "";
  }
  async function sync(u,{receive=false}={}){
   bindBook(u);
   const state=receive?await download(u):{count:0,retry:0};
   const mark=scoped(u,"dirty",null),before=edits,scopeChanged=!scoped(u,"scan",false),c=client(u);
   const bases=scoped(u,"bases",{}),blocked=scoped(u,"conflicts",{}),changed=[];
   if(!receive||mark||scopeChanged){
    const pages=await localIndex({includeEmpty:true});
    for(const [key,p] of Object.entries(pages)){
     if(!keyOK(key)||!p||!Array.isArray(p.ink)||!Array.isArray(p.pieces))continue;
     const local=await fp(canon(p)),base=bases[key];
     if(!used(p)){
      if(base&&base.local!==local&&(!blocked[key]||blocked[key].kind!=="cleared"))flag(u,key,base.remote,"cleared");
      continue;
     }
     if(base?.local!==local&&!blocked[key])changed.push([key,p,local]);
    }
   }
   let completed=0,skipped=0;
   for(const [i,[key,p,local]] of changed.entries()){
    guard(u);msg("正在比對第 "+(i+1)+" / "+changed.length+" 頁…");
    try{
     const v=await packPage(key,p,id=>window.todayBackupPhoto(id));
     const latest=await at(key);
     if(await fp(canon(latest))!==local)continue; // User edited during a photo upload.
     const outcome=await c.push(key,v,scoped(u,"bases",{})[key]?.remote||null);
     if(outcome==="conflict"){const latestRemote=await c.inspect(key);flag(u,key,latestRemote,"conflict");continue;}
     setBase(u,key,v.head.revision,local);completed++;
    }catch(x){if(x?.code)throw x;skipped++;}
   }
   guard(u);
   if(receive){save(storage(u,"scan"),true);if(before===edits&&scoped(u,"dirty",null)===mark)save(storage(u,"dirty"),null);}
   const conflicts=Object.keys(scoped(u,"conflicts",{})).length;
   let prefStatus="";try{prefStatus=await syncJournalPrefs(u,receive);}catch(x){prefStatus=" 打卡設定尚未同步，請確認新版規則。";}
   guard(u);
   msg((receive?"已接收 "+state.count+" 頁，":"")+"已備份 "+completed+" 頁。"+(conflicts?" "+conflicts+" 頁等你選版本。":"")+(state.retry?" 有雲端頁面正在編輯或暫時讀不到，會再試。":"")+(skipped?" "+skipped+" 頁的照片讀不到或單頁過大，舊版仍安全。":"")+prefStatus);
  }
  async function resolve(u,key,cloud){
   bindBook(u);const c=client(u),display=scoped(u,"conflicts",{})[key],raw=await at(key);check(!!display,"這一頁已不需要決定版本。");
   const head=await c.pull(pageId(key));guard(u);
   if(display.remote!==head.revision&&display.remote){flag(u,key,head.revision,display.kind);msg("雲端剛剛更新了。兩份都保留，請再選一次。");return;}
   if(cloud){
    if(!confirm("用雲端版本取代這台裝置的 "+key.slice(2)+"？如果想保留兩份，可以先下載本機備份。"))return;
    const {text}=await restorePacket([head],c.getAsset);
    const applied=await window.todayCloudApply(text,key,raw,()=>guard(u));
    if(applied.status!=="applied"){msg("這頁正在編輯或剛有變更，兩份都保留，請稍後再選。");return;}
    await rememberApplied(u,key,head,applied.doc);msg("已採用 "+key.slice(2)+" 的雲端版本。");return;
   }
   if(!raw||!used(raw)){
    if(!confirm("讓這台裝置維持空白？雲端原版不會刪除；未來你可以手動還原。"))return;
    guard(u);setBase(u,key,head.revision,await fp(canon(raw)));update(u,"conflicts",key,null);msg("本機維持空白，已保留雲端原版。");return;
   }
   if(!confirm("用這台裝置的 "+key.slice(2)+" 取代目前雲端版？如果想保留兩份，可以先還原或匯出備份再處理。"))return;
   const packed=await packPage(key,raw,id=>window.todayBackupPhoto(id)),printed=await fp(canon(raw));
   if(await fp(canon(await at(key)))!==printed){msg("本機這頁剛改過。兩份都保留，請再選一次。");return;}
   const out=await c.push(key,packed,head.revision);
   if(out==="conflict"){flag(u,key,await c.inspect(key),"conflict");msg("雲端這頁剛改過。兩份都保留，請再選一次。");return;}
   await rememberApplied(u,key,packed.head,raw);msg("已採用這台裝置的版本。");
  }
  function renderConflicts(u){
   const records=u?Object.entries(scoped(u,"conflicts",{})).sort((a,b)=>b[0].localeCompare(a[0])):[];
   conflictTitle.textContent="待處理的同步衝突："+records.length;
   box.querySelector("summary").textContent="雲端備份（影片僅保留封面照片）"+(records.length?"（"+records.length+" 頁待處理）":"");
   conflictBox.hidden=!records.length;conflictList.replaceChildren();
   for(const [key,r] of records.slice(0,50)){
    const row=e("li",key.slice(2)+"・"+(key.startsWith("m:")?"月曆":"每日手帳")+" "),cloud=b("用雲端版本"),device=b(r.kind==="cleared"?"這台先留空白":"用這台裝置的版本");
    cloud.onclick=()=>work(()=>resolve(u,key,true));device.onclick=()=>work(()=>resolve(u,key,false));
    row.append(cloud,device);conflictList.append(row);
   }
  }
  function schedule(delay=15000){
   clearTimeout(timer);
   const go=async()=>{
    if(!active||!auth?.currentUser||document.visibilityState==="hidden"||!ownerOK(auth.currentUser))return;
    if(busy){timer=setTimeout(go,1000);return;}
    const u=who();draining=false;await work(()=>sync(u,{receive:true}));
    if(active&&auth?.currentUser?.uid===u.uid)schedule(draining?1500:scoped(u,"dirty",null)?15000:65000);
   };
   timer=setTimeout(go,delay);
  }
  function connected(){
   const u=who();active=!!scoped(u,"auto",false)&&ownerOK(u);
   if(active)schedule(0);
   msg(active?"這台裝置已開啟雙向自動同步。":"已登入。你可以備份本機變更、查看雲端手帳，或選擇開啟同步。");
  }
  form.onsubmit=event=>{event.preventDefault();work(async()=>{
   config=cfg(Object.fromEntries(Object.entries(fields).map(([k,f])=>[k,f.value])));
   if(app){await api.deleteApp(app);app=auth=db=init=null;}
   save(cfgKey,config);save(keepLogin+":"+config.projectId,null);setup.open=false;msg("網頁設定已儲存。請確認 Firebase 後台有開啟 Google 登入並加好授權網域。");
  });};
  login.onclick=()=>work(async()=>{
   check(typeof window.DiaryCloudAndroid?.credential==="function","這個 Android 版本無法開啟 Google 登入。檔案備份仍可用。");
   if(!auth){msg("準備 Google 登入…");await connect();}
   if(!auth.currentUser){
    const idToken=await window.DiaryCloudAndroid.credential();
    await api.signInWithCredential(auth,api.GoogleAuthProvider.credential(idToken));
   }
   save(keepLogin+":"+config.projectId,true);connected();
  });
  savePrefs.onclick=()=>work(async()=>{
   const u=who();bindBook(u);const c=client(u),local=window.todayJournalPrefs(),remote=await c.getJournalSettings();check(local,"本機打卡設定無法讀取。");
   if(!confirm(remote?"將這台裝置的打卡設定取代雲端設定？每日打卡紀錄不會改動。":"備份這台裝置的打卡設定到原 Google 帳號？"))return;
   guard(u);const result=await c.putJournalSettings(local,remote?.revision);guard(u);if(result!=="conflict"){const digest=await fp(canon(local));save(storage(u,"journalPrefsBase"),{remote:digest,local:digest});}msg(result==="conflict"?"雲端設定剛有變動，請重新核對。":"打卡設定已備份。");
  });
  restorePrefs.onclick=()=>work(async()=>{
   const u=who();check(ownerOK(u),"請切回這本手帳的 Google 帳號。");const remote=await client(u).getJournalSettings();check(remote,"雲端尚無打卡設定備份。");
   if(!confirm("還原雲端 "+remote.prefs.habits.length+" 個打卡項目及喝水設定？這台裝置的打卡設定會被取代；日期紀錄不變。"))return;
   bindBook(u);check(window.todayApplyJournalPrefs(remote.prefs),"無法還原打卡設定。");guard(u);save(storage(u,"journalPrefsBase"),{remote:remote.revision,local:remote.revision});msg("打卡設定已還原。");
  });
  logout.onclick=()=>work(async()=>{active=false;clearTimeout(timer);await api.signOut(auth);window.DiaryCloudAndroid?.signOut();save(keepLogin+":"+config.projectId,null);issued=null;results.hidden=true;msg("已登出，手機手帳仍保留。");});
  first.onclick=()=>work(async()=>{const u=who();if(confirm("把有變更的頁面與新照片備份到 "+(u.email||"登入的 Google 帳號")+"？同日期如果雲端另有版本，不會蓋掉。"))await sync(u);});
  turnOn.onclick=()=>work(async()=>{
   const u=who();if(!confirm("開啟這台裝置與 "+(u.email||"登入的 Google 帳號")+" 的雙向同步？只會自動套用你沒修改的頁面，有衝突會請你選。"))return;
   bindBook(u);active=true;save(storage(u,"auto"),true);save(storage(u,"dirty"),crypto.randomUUID());schedule(0);
  });
  turnOff.onclick=()=>{const u=who();active=false;clearTimeout(timer);save(storage(u,"auto"),false);draw();msg("這台裝置已暫停同步。");};
  for(const event of ["online","today-backup-foreground"])window.addEventListener(event,()=>{if(active)schedule(0);});
  document.addEventListener("visibilitychange",()=>{if(active&&document.visibilityState!=="hidden")schedule(0);});
  async function list(reset){
   const u=who();check(ownerOK(u),"請切回這本手帳的 Google 帳號。");if(reset){last=null;grid.replaceChildren();}
   const found=await client(u).list(last);guard(u);
   for(const d of found.docs){
    const p=d.data();if(!keyOK(p.key))continue;
    const row=e("li"), label=e("label"), checkBox=e("input");checkBox.type="checkbox";checkBox.value=d.id;label.append(checkBox,document.createTextNode(" "+p.key.slice(2)+"・"+(p.key.startsWith("m:")?"月曆":"每日手帳")));row.append(label);grid.append(row);
   }
   if(found.docs.length)last=found.docs.at(-1);next.hidden=found.size<30;results.hidden=false;msg(grid.children.length?"挑選要還原的日期。":"雲端沒有已備份的頁面。");
  }
  show.onclick=()=>work(()=>list(true));next.onclick=()=>work(()=>list(false));
  async function preview(u,c,entries){
   check(entries.length>0,"雲端沒有這個月的備份頁面。");check(ownerOK(u),"請切回這本手帳的 Google 帳號。");
   const {cloudBases,text}=await restorePacket(entries,c.getAsset);guard(u);
   issued={uid:u.uid,cloudBases};
   if(await window.todayBackupRestore(text,{cloudBases,guard:(hasAccepted=false)=>{guard(u);check(ownerOK(u),"請切回這本手帳的 Google 帳號。");if(hasAccepted)bindBook(u);}})!==true){issued=null;throw new Error("無法開啟還原預覽。");}
   msg("已開啟還原預覽。確認前不會改動本機內容。");
  }
  restore.onclick=()=>work(async()=>{
   const ids=Array.from(grid.querySelectorAll("input:checked"),x=>x.value);check(ids.length>0&&ids.length<=45,"請選 1 到 45 頁預覽。");
   const u=who(), c=client(u),entries=[];msg("正在讀取選取的雲端頁面…");
   for(const id of ids)entries.push(await c.pull(id));
   await preview(u,c,entries);
  });
  restoreMonth.onclick=()=>work(async()=>{
   const u=who(),c=client(u);msg("正在讀取這個月的雲端頁面…");
   await preview(u,c,await c.month(pickMonth.value));
  });
  window.addEventListener("today-journal-prefs-changed",()=>{const u=auth?.currentUser;if(u&&active&&ownerOK(u))schedule(1500);});
  window.addEventListener("today-backup-changed",event=>{
   const d=event.detail, u=auth?.currentUser;if(!u||d?.source==="cloud-sync")return;
   if(d?.source==="import"&&d.cloudBases&&Array.isArray(d.acceptedKeys)&&issued?.uid===u.uid){
    const receipt=issued;issued=null;
    void (async()=>{
     const index=await localIndex(),pairs=[];
     for(const k of d.acceptedKeys){const h=receipt.cloudBases[k];if(keyOK(k)&&hashOK(h)&&h===d.cloudBases[k]&&index[k])pairs.push([k,{remote:h,local:await fp(canon(index[k]))}]);}
     guard(u);for(const [key,value] of pairs){setBase(u,key,value.remote,value.local);update(u,"conflicts",key,null);}draw();
    })().catch(()=>{});
    return;
   }
   // A file import is a local edit; fresh or previously edited pages still use CAS.
   if(active){edits++;save(storage(u,"dirty"),crypto.randomUUID());schedule();}
  });
  if(config&&load(keepLogin+":"+config.projectId,false))work(async()=>{await connect();if(auth.currentUser)connected();});
  draw();
 }
 return {cfg,packPage,unpackPage,restorePacket,choice,receiveChoice,prefsDecision,accountScope,repo,mount};
})();
if(typeof document!=="undefined"){
 const start=()=>{if(new URL(location.href).searchParams.has("native"))DiaryCloud2.mount(document.getElementById("firebaseBackupMount"));};
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start,{once:true});else start();
}

