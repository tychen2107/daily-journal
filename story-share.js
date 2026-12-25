/* Local, explicit 9:16 story export. Never captures the whole app or syncs data. */
(()=>{
"use strict";
const get=id=>document.getElementById(id), NS="http://www.w3.org/2000/svg", XHTML="http://www.w3.org/1999/xhtml";
const W=1080,H=1920,params=new URLSearchParams(location.search);
const el=(tag,text)=>{const node=document.createElement(tag);if(text!=null)node.textContent=text;return node;};
const style=(node,css)=>{Object.assign(node.style,css);return node;};
const svg=(tag)=>document.createElementNS(NS,tag);
const allowedTags=new Set(["div","span","b","small","strong","i","em","img","p","br","button","h2","h3","textarea","a","ul","li"]);
const svgTags=new Set(["svg","path","g","defs","mask","rect","ellipse","circle","polyline","polygon","line","clipPath","linearGradient","radialGradient","stop","pattern","text","tspan"]);
const cssProps=("display position box-sizing width height min-width min-height max-width max-height top right bottom left inset margin margin-top margin-right margin-bottom margin-left padding padding-top padding-right padding-bottom padding-left border border-top border-right border-bottom border-left border-radius border-top-left-radius border-top-right-radius border-bottom-left-radius border-bottom-right-radius overflow overflow-x overflow-y flex-direction flex-wrap flex-grow flex-shrink flex-basis align-content align-items align-self justify-content justify-items justify-self grid-template-columns grid-template-rows grid-auto-rows grid-column grid-row column-gap row-gap gap aspect-ratio box-shadow background-color background-image background-size background-position background-repeat color opacity font-family font-size font-weight font-style line-height letter-spacing word-spacing text-transform text-align text-decoration text-shadow text-overflow white-space word-break overflow-wrap -webkit-line-clamp -webkit-box-orient vertical-align transform transform-origin clip-path mask-image mask-size mask-repeat mask-position -webkit-mask-image -webkit-mask-size -webkit-mask-repeat -webkit-mask-position mix-blend-mode filter object-fit object-position").split(" ");
const fontFiles={TingHand:"font/hand.woff2",DiaryMing:"font/ming-tc.woff",DiaryKaiMain:"font/kai-main.woff2",DiaryKaiExtra:"font/kai-ext.woff2",DiaryDoll:"font/doll-core.woff2",DiaryDollExtra:"font/doll-extra.woff2",DiaryFlow:"font/flow-core.woff2",DiaryFlowExtra:"font/flow-extra.woff2",DiaryGirl:"font-girl.woff2",DiaryThin:"font-thin.woff2",DiaryCasual:"font-casual.woff2",DiaryLiterary:"font-literary.woff2",DiaryMarker:"font-marker.woff2"};
const readBlob=blob=>new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=()=>reject(reader.error||Error("read"));reader.readAsDataURL(blob);});
function localAsset(src){
 if(/^data:image\/(?:svg\+xml(?:;charset=[a-z0-9-]+)?|(?:png|webp|jpeg);base64),/i.test(src))return src;
 const base=new URL(".",document.baseURI),u=new URL(src,base);
 if(u.origin!==base.origin||!u.pathname.startsWith(base.pathname)||u.search||u.hash)return null;
 const path=u.pathname.slice(base.pathname.length);
 return /^(?:(?:art\/(?:packs\/)?)?[a-z0-9][a-z0-9_.-]*\.(?:svg|png|webp|jpg|jpeg)|(?:font\/)?[a-z0-9_-]+\.(?:woff|woff2))$/i.test(path)?u.href:null;
}
function isPrivateText(p){return p?.g==="notes"||p?.g==="labels"||p?.g==="postal"||p?.g==="numbers"||p?.g===alphabetGroup||!!p?.text;}
function isPhoto(p){return p?.g==="photos"||!!p?.photoId||!!p?.videoId;}
function safeBuiltIn(p){return p&&Object.hasOwn(words,p.g)&&!isPrivateText(p)&&!isPhoto(p)&&Number.isInteger(p.i)&&p.i>=0&&p.i<words[p.g].length;}
function allowedPiece(p,o){
 if(!p||![p.x,p.y,p.w,p.spin].every(Number.isFinite)||p.x<0||p.x>1000||p.y<0||p.y>1000||p.w<=0||p.w>100)return false;
 if(isPhoto(p))return !!o.photos&&!!p.photoId;
 if(isPrivateText(p))return !!o.text;
 return safeBuiltIn(p);
}
function snapshotModel(key,kind,prefs){
 // Read only the chosen page; default paths never read private note, events,
 // photos/video blobs, ink, account names, todos, or adjacent pages.
 const doc=state(key),opts={text:!!prefs.text,events:!!prefs.events,ink:!!prefs.ink,photos:!!prefs.photos};
 const pieces=doc.pieces.filter(p=>allowedPiece(p,opts));
 const ink=opts.ink?doc.ink:[];
 return {doc,pieces,ink,opts,kind};
}
function exporter(serial){
 const memo=new Map(),fonts=new Set();
 let missing=0,totalEmbedded=0;
 const check=()=>{if(serial!==generation)throw Error("stale");};
 async function embedded(src,forFont=false){
  check();const local=localAsset(src);
  if(!local)throw Error("external");
  if(local.startsWith("data:"))return local;
  if(!memo.has(local))memo.set(local,(async()=>{
   const response=await fetch(local,{credentials:"omit",cache:"force-cache"});
   if(!response.ok)throw Error("asset");
   const blob=await response.blob();
   if(blob.size>12*1024*1024||totalEmbedded+blob.size>48*1024*1024)throw Error("too many assets");
   totalEmbedded+=blob.size;
   if(forFont){
    const type=local.endsWith(".woff2")?"font/woff2":"font/woff";
    return readBlob(new Blob([blob],{type}));
   }
   if(!["image/png","image/webp","image/svg+xml","image/jpeg",""].includes(blob.type))throw Error("mime");
   return readBlob(blob.type?blob:new Blob([blob],{type:local.endsWith(".svg")?"image/svg+xml":local.endsWith(".png")?"image/png":"image/webp"}));
  })());
  return memo.get(local);
 }
 async function replaceUrls(value){
  let output="",last=0;const regex=/url\(\s*(?:"([^"]*)"|'([^']*)'|([^)]*?))\s*\)/gi;
  for(const m of value.matchAll(regex)){
   output+=value.slice(last,m.index);let u=m[1]??m[2]??m[3];
   if(u.startsWith("#"))output+='url("'+u.replaceAll('"','')+'")';
   else output+='url("'+await embedded(u)+'")';
   last=m.index+m[0].length;
  }
  return output+value.slice(last);
 }
 function useFont(v){
  // Embed primary bundled font and its paired CJK coverage font. This avoids
  // downloading every fallback face when exporting a mainly pictorial page.
  const a=v.split(",").map(x=>x.trim().replace(/^["']|["']$/g,""));
  if(Object.hasOwn(fontFiles,a[0])){
   fonts.add(a[0]);
   if(a[0]==="DiaryKaiMain")fonts.add("DiaryKaiExtra");
   if(a[0]==="DiaryDoll")fonts.add("DiaryDollExtra");
   if(a[0]==="DiaryFlow")fonts.add("DiaryFlowExtra");
  }
 }
 async function copyStyle(src,dst,props=cssProps){
  const cs=getComputedStyle(src);
  for(const prop of props){
   let val=cs.getPropertyValue(prop);
   if(!val)continue;
   if(prop==="font-family")useFont(val);
   if(val.includes("url(")){
    try{val=await replaceUrls(val);}
    catch{if(prop==="background-image"){missing++;val="none";}else val="none";}
   }
   try{dst.style.setProperty(prop,val);}catch{}
  }
  return dst;
 }
 async function cloneSafe(src,settings={}){
  check();
  if(src.nodeType===Node.TEXT_NODE)return document.createTextNode(src.nodeValue);
  if(src.nodeType!==Node.ELEMENT_NODE)return null;
  const tag=src.localName,isSvg=src.namespaceURI===NS;
  if(isSvg?!svgTags.has(tag):!allowedTags.has(tag))return null;
  if(src.hidden||src.getAttribute("aria-hidden")==="true"&&src.classList.contains("spin-grip"))return null;
  if(settings.filter&&!settings.filter(src))return null;
  let out=isSvg?svg(tag):el(tag==="button"||tag==="a"||tag==="textarea"?"div":tag);
  if(isSvg){
   // Only locally rendered, built-in vector geometry. Never executable SVG,
   // external references, source data attributes, IDs from private records.
   for(const {name,value} of src.attributes){
    if(name==="class"||name==="style"||name.startsWith("aria-")||name.startsWith("data-")||/^on/i.test(name))continue;
    if(/(?:href|src)/i.test(name)&&!value.startsWith("#"))continue;
    if(/url\(/i.test(value)&&!/url\(#[\w-]+\)/.test(value))continue;
    out.setAttribute(name,value);
   }
   if(tag==="svg")await copyStyle(src,out,["display","position","width","height","left","top","overflow","color","opacity","transform","transform-origin","aspect-ratio"]);
  }else await copyStyle(src,out);
  if(tag==="img"){
   if(!settings.cover)return null; // only explicitly selected cover, not live media
   out.src=settings.cover;out.alt="";return out;
  }
  if(settings.overrideText!==undefined){out.textContent=settings.overrideText;return out;}
  for(const child of src.childNodes){const o=await cloneSafe(child,settings);if(o)out.append(o);}
  return out;
 }
 async function fontCss(){
  const results=[];
  for(const f of fonts){
   try{
    const original=fontFiles[f],path=document.querySelector('link[href*="android.css"]')?original:original.replace(/^font\//,"font-"),data=await embedded(path,true);
    results.push('@font-face{font-family:"'+f+'";src:url("'+data+'") format("'+(path.endsWith(".woff2")?"woff2":"woff")+'");font-weight:400;font-style:normal;}');
   }catch{/* installed/system fallback remains available */}
  }
  return results.join("");
 }
 return {check,copyStyle,cloneSafe,fontCss,addMissing:()=>missing++,get missing(){return missing;}};
}
async function buildStory(key,kind,prefs,serial){
 const model=snapshotModel(key,kind,prefs),io=exporter(serial),doc=model.doc,opts=model.opts;
 const sourceW=page.clientWidth,sourceH=page.clientHeight;
 if(!sourceW||!sourceH)throw Error("empty");
 await document.fonts?.ready;io.check();
 // Construct an isolated, fresh card at precisely the same paper dimensions;
 // no app-wide screenshot, form values, editor overlays, or account data.
 const root=style(el("div"),{width:W+"px",height:H+"px",position:"relative",overflow:"hidden",boxSizing:"border-box",fontFamily:"system-ui, sans-serif",backgroundColor:"#eceff1"});
 await io.copyStyle(document.body,root,["background-color","background-image","background-size","background-position","background-repeat"]);
 root.style.width=W+"px";root.style.height=H+"px";
 const folio=get("diaryFolio"),frameCS=getComputedStyle(folio),yearCS=getComputedStyle(get("period")),bodyCS=getComputedStyle(document.documentElement);
 const frame=frameCS.backgroundColor,edge=frameCS.borderTopColor,ink=yearCS.color;
 const banner=style(el("div","貼貼日曆"),{position:"absolute",left:"0",top:"64px",width:"100%",fontSize:"38px",fontWeight:"650",textAlign:"center",letterSpacing:"5px",color:ink,opacity:".93"});
 banner.style.color=document.documentElement.hasAttribute("data-dark-outer")?bodyCS.getPropertyValue("--outer-text").trim()||"#f2e9df":"#4d6a7b";
 root.append(banner);
 const card=style(el("div"),{width:sourceW+"px",boxSizing:"border-box",position:"absolute",backgroundColor:frame,border:"1px solid "+edge,borderRadius:"14px",overflow:"hidden",boxShadow:"0 9px 32px rgba(37,51,60,.21)",transformOrigin:"top left"});
 const head=style(el("div"),{padding:"10px 12px",display:"flex",alignItems:"center",justifyContent:"space-between",gap:"8px",color:ink,boxSizing:"border-box",height:"48px"});
 // The name is a constant; the public date is derived from the selected key.
 const dateLabel=kind==="month"?key.slice(2,6)+" 年 "+Number(key.slice(7,9))+" 月":key.slice(2,6)+" 年 "+Number(key.slice(7,9))+" 月 "+Number(key.slice(10,12))+" 日";
 const title=style(el("div",dateLabel),{fontWeight:"700",fontSize:sourceW<350?"17px":"19px",letterSpacing:"1px",whiteSpace:"nowrap"});
 head.append(title,style(el("span",kind==="month"?"月曆":"小日記"),{fontSize:"11px",opacity:".8",border:"1px solid "+edge,borderRadius:"8px",padding:"3px 7px",whiteSpace:"nowrap"}));card.append(head);
 let staticH=48;
 if(kind==="month"){
  const week=await io.cloneSafe(get("weekdays"));if(week){week.style.width=sourceW+"px";card.append(week);staticH+=get("weekdays").getBoundingClientRect().height;}
 }
 const paper=style(el("div"),{width:sourceW+"px",height:sourceH+"px",position:"relative",overflow:"hidden",isolation:"isolate"});
 await io.copyStyle(page,paper,["background-color","background-image","background-size","background-position","background-repeat"]);
 paper.style.height=sourceH+"px";paper.style.width=sourceW+"px";
 card.append(paper);staticH+=sourceH;
 if(kind==="month"){
  const grid=get("dategrid"),gridOut=style(el("div"),{position:"absolute",top:"0",left:"0",width:sourceW+"px",height:sourceH+"px",zIndex:"2"});
  await io.copyStyle(grid,gridOut,["display","grid-template-columns","grid-template-rows","column-gap","row-gap","box-sizing"]);
  for(const cell of grid.children){
   const cellOut=el("div");await io.copyStyle(cell,cellOut);
   // A calendar cell may contain Google title attributes or private snippets.
   // Only public date/lunar/holiday nodes are eligible until opted in.
   const pub=[...cell.children].filter(n=>n.classList.contains("date-line")||n.classList.contains("holiday-name"));
   if(opts.events)pub.push(...[...cell.children].filter(n=>n.classList.contains("google-day-snippet")));
   for(const n of pub){const copy=await io.cloneSafe(n);if(copy)cellOut.append(copy);}
   gridOut.append(cellOut);
  }
  paper.append(gridOut);
 }
 const showPieces=new Set(model.pieces),showInk=new Set(model.ink);
 const mixed=kind==="day"||isMixed(doc);
 const layers=kind==="day"?layerRows(doc):stackRows(doc);
 let layerDepth=10;
 for(const row of layers){
  io.check();
  if(row===textLayer||row.type==="text"){
   if(!opts.text||kind!=="day"||!doc.note)continue;
   const note=await io.cloneSafe(get("daynote"),{overrideText:String(doc.note).slice(0,1500)});
   if(note){style(note,{position:"absolute",inset:"0",width:"100%",height:"100%",overflow:"hidden",margin:"0",boxSizing:"border-box",zIndex:String(layerDepth++)});paper.append(note);}
   continue;
  }
  const p=row.o;
  if(row.type==="piece"){
   if(!showPieces.has(p))continue;
   try{
    const holder=[...decor.children].find(n=>n.dataset.piece===String(p.id));
    const art=holder?.querySelector(".piece-core>.chip-art");
    if(!holder||!art){io.addMissing();continue;}
    let cover;
    if(isPhoto(p)){
     // Never look up video data. Read only the pre-existing photo-cover blob.
     const blob=await diaryExtras.readBackupPhoto(p.photoId);
     if(!blob||blob.size>12*1024*1024||!/^image\/(png|jpeg|webp)$/i.test(blob.type)){io.addMissing();continue;}
     cover=await readBlob(blob);
    }
    const outer=el("div");await io.copyStyle(holder,outer);
    style(outer,{position:"absolute",left:p.x/10+"%",top:p.y/10+"%",width:p.w+"%",transform:"translate(-50%,-50%) rotate("+Number(p.spin)%360+"deg)",transformOrigin:"center center",zIndex:String(layerDepth++),border:"0",outline:"none",boxShadow:"none",overflow:"visible",pointerEvents:"none"});
    const core=el("div"),sourceCore=holder.querySelector(".piece-core");if(sourceCore)await io.copyStyle(sourceCore,core);
    style(core,{margin:"0",padding:"0",border:"0",width:"100%",height:"auto",background:"none",display:"block",position:"relative",transform:pieceMirrored(p)?"scaleX(-1)":"none",transformOrigin:"center center"});
    const clone=await io.cloneSafe(art,{cover,filter:n=>n.localName!=="button"&&!["video","audio"].includes(n.localName)&&!n.classList.contains("video-play")&&!n.classList.contains("video-cover-badge")&&!n.classList.contains("video-badge")});
    if(!clone){io.addMissing();continue;}core.append(clone);outer.append(core);paper.append(outer);
   }catch{io.addMissing();}
   continue;
  }
  if(!opts.ink||!showInk.has(p))continue;
  try{
   const layer=svg("svg");layer.setAttribute("xmlns",NS);layer.setAttribute("viewBox","0 0 1000 1000");layer.setAttribute("preserveAspectRatio","none");
   style(layer,{position:"absolute",inset:"0",width:"100%",height:"100%",zIndex:(!mixed&&row.type==="marker")?"1":String(layerDepth++)});
   // drawLine works from the committed record: no selection halos or edit
   // guides, and existing local erasure masks remain intact.
   layer.append(drawLine(p));paper.append(layer);
  }catch{io.addMissing();}
 }
 if(kind==="day"&&opts.events){
  const titles=[...get("googleEntries").children].map(n=>{
   const title=n.querySelector(".native-event-title,.google-agenda-title")?.textContent?.trim();
   const when=n.querySelector(".google-event-time")?.textContent?.trim()||"";
   return title?(when+" "+title).trim():null;
  }).filter(Boolean);
  if(titles.length){
   const agenda=style(el("div"),{padding:"7px 12px 8px",fontSize:"11px",lineHeight:"1.5",color:ink,borderTop:"1px solid "+edge});
   agenda.append(style(el("strong","行程"),{display:"block",fontSize:"12px",marginBottom:"3px"}));
   for(const title of titles.slice(0,5)){agenda.append(style(el("div",title.slice(0,100)),{height:"16px",overflow:"hidden",whiteSpace:"nowrap",textOverflow:"ellipsis"}));}
   if(titles.length>5)agenda.append(el("div","另有 "+(titles.length-5)+" 項"));
   staticH+=32+Math.min(titles.length,6)*16;card.append(agenda);
  }
 }
 const scale=Math.min(968/sourceW,1580/staticH);
 style(card,{transform:"scale("+scale+")",left:(W-sourceW*scale)/2+"px",top:(H-staticH*scale)/2+"px"});
 root.append(card);
 const foot=style(el("div","把今天貼成喜歡的模樣"),{position:"absolute",left:"0",bottom:"62px",width:"100%",textAlign:"center",fontSize:"28px",letterSpacing:"3px",color:banner.style.color,opacity:".82"});root.append(foot);
 io.check();await document.fonts?.ready;
 const fontStyle=el("style",await io.fontCss());root.prepend(fontStyle);
 // All local raster/SVG resources are embedded data URLs, so the SVG image
 // has no external fetches and the canvas remains origin-clean.
 const markup='<svg xmlns="'+NS+'" width="'+W+'" height="'+H+'" viewBox="0 0 '+W+' '+H+'"><foreignObject width="'+W+'" height="'+H+'">'+new XMLSerializer().serializeToString(root)+'</foreignObject></svg>';
 io.check();const img=new Image();img.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(markup);await img.decode();io.check();
 const canvas=document.createElement("canvas");canvas.width=W;canvas.height=H;const ctx=canvas.getContext("2d",{alpha:false});
 ctx.fillStyle="#f1efea";ctx.fillRect(0,0,W,H);ctx.drawImage(img,0,0,W,H);
 const blob=await new Promise((r,j)=>canvas.toBlob(v=>v?r(v):j(Error("png")),"image/png"));io.check();
 return {blob,missing:io.missing,width:W,height:H,key};
}
let generation=0,ready=null,opened=null,busy=false,timer=null;
const openBtn=get("storyShareOpen");
if(!openBtn||params.has("widget"))return;
const dialog=el("dialog");dialog.id="storyShareDialog";dialog.className="diary-settings story-share-dialog";dialog.setAttribute("aria-labelledby","storyShareTitle");
dialog.innerHTML='<div class="story-share-head"><h2 id="storyShareTitle">限動圖片</h2><button id="storyShareClose" class="soft" type="button">關閉</button></div><p id="storySharePage"></p><p class="story-share-quiet">9:16 直式 PNG。預設只有日期與內建裝飾；想公開的內容再勾選。</p><fieldset id="storyShareOptions"><legend>想一起分享的內容</legend><label><input type="checkbox" data-story-opt="text"> 日記文字、自訂便條／標籤、字母數字</label><label><input type="checkbox" data-story-opt="events"> 行程名稱與時間</label><label><input type="checkbox" data-story-opt="ink"> 手寫、塗鴉</label><label><input type="checkbox" data-story-opt="photos"> 照片、影片封面</label></fieldset><p id="storyShareStatus" role="status">正在準備預覽…</p><div class="story-preview-shell"><img id="storySharePreview" alt="限動分享預覽" hidden></div><p class="story-share-quiet">先檢查預覽再儲存或分享到 Instagram 等 App。影片只會顯示封面，不會分享影片或聲音。</p><div class="story-share-actions"><button id="storyShareSave" class="soft" type="button" disabled>儲存限動圖片</button><button id="storyShareSend" class="soft" type="button" disabled hidden>分享圖片</button></div>';
document.body.append(dialog);
const status=get("storyShareStatus"),preview=get("storySharePreview"),save=get("storyShareSave"),send=get("storyShareSend");
function revoke(){if(ready?.url)URL.revokeObjectURL(ready.url);ready=null;preview.hidden=true;preview.removeAttribute("src");save.disabled=send.disabled=true;send.hidden=true;}
function valid(){return !!ready&&opened?.key===current&&dialog.open&&!busy;}
function chooseOpts(){return Object.fromEntries([...dialog.querySelectorAll("[data-story-opt]")].map(x=>[x.dataset.storyOpt,x.checked]));}
function filename(){return "貼貼限動-"+opened.key.slice(2)+".png";}
function shareFile(blob){return new File([blob],filename(),{type:"image/png"});}
function canShare(blob){try{return typeof navigator.share==="function"&&typeof navigator.canShare==="function"&&navigator.canShare({files:[shareFile(blob)]});}catch{return false;}}
async function refresh(){
 clearTimeout(timer);const serial=++generation;revoke();status.textContent="正在製作本機預覽…";
 try{
  if(!opened||current!==opened.key)throw Error("page changed");
  const contents=await buildStory(opened.key,opened.kind,chooseOpts(),serial);
  if(serial!==generation||!dialog.open||current!==opened.key)return;
  const url=URL.createObjectURL(contents.blob);
  ready={...contents,url};preview.src=url;preview.hidden=false;save.disabled=false;
  if(canShare(contents.blob)){send.hidden=false;send.disabled=false;}
  status.textContent=contents.missing?"有 "+contents.missing+" 個素材無法讀取，預覽已略過。請檢查圖片。":"預覽完成，1080 × 1920；尚未儲存或分享。";
 }catch(e){if(serial===generation&&dialog.open){status.textContent="暫時無法產生限動圖片。請關閉後再試；沒有儲存或分享任何內容。";console.warn("Story preview:",e);}}
}
openBtn.addEventListener("click",()=>{
 if(dialog.open||journalOnly)return;
 opened={key:current,kind:view};get("storySharePage").textContent=opened.key.slice(2);
 dialog.querySelectorAll("[data-story-opt]").forEach(n=>n.checked=false);
 dialog.showModal();refresh();
});
dialog.querySelectorAll("[data-story-opt]").forEach(n=>n.addEventListener("change",()=>{generation++;revoke();status.textContent="正在更新預覽…";clearTimeout(timer);timer=setTimeout(refresh,90);}));
get("storyShareClose").onclick=()=>dialog.close();
dialog.addEventListener("close",()=>{clearTimeout(timer);generation++;revoke();opened=null;busy=false;});
save.onclick=async()=>{
 if(!valid())return;
 const content=ready,file=filename(),serial=generation;busy=true;save.disabled=send.disabled=true;
 try{
  if(params.has("native")){
   if(typeof window.DiaryPng?.save!=="function")throw Error("native save unavailable");
   status.textContent="請在手機選擇儲存位置…";
   const data=await readBlob(content.blob);
   // Native picker currently deliberately accepts only this filename.
   // The system document picker allows renaming before saving.
   const ok=await window.DiaryPng.save(data.split(",")[1],"tape-diary-"+content.key.slice(2,9)+".png");
   if(generation===serial)status.textContent=ok?"圖片已儲存，請在 Instagram 選取它。":"已取消儲存，沒有分享。";
  }else{
   const a=el("a");a.download=file;a.href=content.url;document.body.append(a);a.click();a.remove();
   status.textContent="已送到下載，可在 Instagram 選取圖片。沒有自動分享。";
  }
 }catch{if(generation===serial)status.textContent="沒能儲存圖片，請再試一次。";}
 finally{busy=false;if(generation===serial&&dialog.open&&ready){save.disabled=false;send.disabled=send.hidden;}}
};
send.onclick=async()=>{
 if(!valid())return;
 const content=ready,serial=generation;busy=true;save.disabled=send.disabled=true;
 try{
  // A fresh user gesture is the only code path that invokes platform share.
  await navigator.share({files:[shareFile(content.blob)]});
  if(serial===generation)status.textContent="已交給手機的分享選單。發佈與否由你確認。";
 }catch(err){if(serial===generation)status.textContent=err?.name==="AbortError"?"已取消分享。":"這個裝置無法分享檔案，請先儲存圖片再到 Instagram 選取。";}
 finally{busy=false;if(serial===generation&&dialog.open&&ready){save.disabled=false;send.disabled=send.hidden;}}
};
// Internal read-only model/render hooks also support fixture QA; nothing is
// persisted or sent, and calling them does not open the platform share sheet.
window.DiaryStory=Object.freeze({preview:async(prefs={})=>{const serial=generation;return buildStory(current,view,prefs,serial);}});
})();
