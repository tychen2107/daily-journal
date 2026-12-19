"use strict";
const DiaryPhotoCrop=(()=>{
 const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
 const square=["instant","circle","heart"];
 // Same floating-point source rectangle drives the canvas preview and the blob saved.
 function crop(iw,ih,ratio,zoom,cx,cy){
  const z=clamp(zoom,1,4),w=Math.min(iw,ih*ratio)/z,h=w/ratio;
  return {x:clamp(cx-w/2,0,Math.max(0,iw-w)),y:clamp(cy-h/2,0,Math.max(0,ih-h)),w,h};
 }
 let dialog,abortCurrent=null;
 function ensure(){
  if(dialog)return dialog;
  dialog=document.createElement("dialog");dialog.className="diary-photo-crop";dialog.id="photoCrop";dialog.setAttribute("aria-labelledby","photoCropHeading");
  // Static UI only; selected files and errors are never interpolated as HTML.
  dialog.innerHTML=`<h2 id="photoCropHeading">調整照片裁切</h2>
   <p id="photoCropHelp">拖曳照片可移動取景。需要時先放大，也可用方向鍵微調。</p>
   <div class="diary-photo-crop-options"><label>比例 <select id="photoCropAspect"><option value="original">原照片比例</option><option value="square">正方形</option></select></label></div>
   <div id="photoCropViewport" tabindex="0" aria-label="照片裁切預覽，可拖曳" aria-describedby="photoCropHelp"><canvas id="photoCropCanvas" aria-hidden="true"></canvas></div>
   <label class="diary-photo-crop-zoom">放大 <input id="photoCropZoom" type="range" min="1" max="4" step=".05" value="1" aria-label="放大照片"></label>
   <p id="photoCropStatus" aria-live="polite"></p>
   <div class="diary-photo-crop-actions"><button type="button" id="photoCropReset">置中重設</button><button type="button" id="photoCropCancel">取消</button><button type="button" id="photoCropUse">套用並貼上</button></div>`;
  document.body.append(dialog);return dialog;
 }
 async function open(file,{frame="instant",canSave=()=>true}={}){
  abortCurrent?.();
  const source=await diaryExtras.preparePhoto(file);
  if(!canSave()){source.dispose();return null;}
  abortCurrent?.();
  const d=ensure(),$=id=>document.getElementById(id);
  const area=$("photoCropViewport"),canvas=$("photoCropCanvas"),zoom=$("photoCropZoom"),select=$("photoCropAspect"),reset=$("photoCropReset"),cancel=$("photoCropCancel"),use=$("photoCropUse"),status=$("photoCropStatus");
  const ctx=canvas.getContext("2d"),iw=source.image.naturalWidth,ih=source.image.naturalHeight,fixed=square.includes(frame);
  if(!ctx){source.dispose();throw Error("canvas unavailable");}
  const memories=Object.create(null);
  let aspect=fixed?"square":"original",ratio,focus={cx:iw/2,cy:ih/2,z:1},rect,pointer=null,busy=false,live=true;
  select.value=aspect;select.parentElement.parentElement.hidden=fixed;
  area.dataset.mask=frame==="circle"||frame==="heart"?frame:"";
  status.textContent="";for(const n of [zoom,select,reset,cancel,use])n.disabled=false;
  const ac=new AbortController(),listen=(e,t,cb)=>e.addEventListener(t,cb,{signal:ac.signal});
  function draw(){
   ratio=aspect==="square"?1:iw/ih;
   // For exceptional panoramic photos, preview a true-ratio canvas in a bounded area.
   area.style.setProperty("--photo-ratio",String(ratio));
   const cw=Math.max(1,Math.round(800*Math.min(1,ratio))),ch=Math.max(1,Math.round(800*Math.min(1,1/ratio)));
   if(canvas.width!==cw||canvas.height!==ch){canvas.width=cw;canvas.height=ch;}
   rect=crop(iw,ih,ratio,focus.z,focus.cx,focus.cy);
   focus.cx=rect.x+rect.w/2;focus.cy=rect.y+rect.h/2;
   ctx.clearRect(0,0,cw,ch);ctx.imageSmoothingQuality="high";
   ctx.drawImage(source.image,rect.x,rect.y,rect.w,rect.h,0,0,cw,ch);
  }
  draw();zoom.value="1";
  return new Promise((resolve,reject)=>{
   function end(result,error){
    if(!live)return;
    live=false;ac.abort();abortCurrent=null;source.dispose();
    if(d.open)d.close();
    if(error)reject(error);else resolve(result);
   }
   abortCurrent=()=>{if(!busy)end(null);};
   listen(d,"cancel",e=>{e.preventDefault();if(!busy)end(null);});
   listen(d,"close",()=>{if(!d.open&&!busy)end(null);});
   listen(cancel,"click",()=>end(null));
   listen(reset,"click",()=>{focus={cx:iw/2,cy:ih/2,z:1};zoom.value="1";draw();});
   listen(zoom,"input",()=>{focus.z=Number(zoom.value);draw();});
   listen(select,"change",()=>{memories[aspect]={...focus};aspect=select.value;focus=memories[aspect]||{cx:iw/2,cy:ih/2,z:1};zoom.value=String(focus.z);draw();});
   listen(area,"pointerdown",e=>{
    if(busy||pointer||e.button!==0)return;
    pointer={id:e.pointerId,x:e.clientX,y:e.clientY};try{area.setPointerCapture(e.pointerId);}catch{}
    area.classList.add("dragging");e.preventDefault();
   });
   listen(area,"pointermove",e=>{
    if(!pointer||pointer.id!==e.pointerId||busy)return;
    const box=area.getBoundingClientRect();
    if(!box.width||!box.height)return;
    focus.cx-=(e.clientX-pointer.x)*rect.w/box.width;focus.cy-=(e.clientY-pointer.y)*rect.h/box.height;
    pointer.x=e.clientX;pointer.y=e.clientY;draw();
   });
   const release=e=>{if(pointer?.id===e.pointerId){pointer=null;area.classList.remove("dragging");}};
   for(const ev of ["pointerup","pointercancel","lostpointercapture"])listen(area,ev,release);
   listen(area,"keydown",e=>{
    const moves={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]},m=moves[e.key];if(!m||busy)return;
    e.preventDefault();focus.cx-=m[0]*rect.w*.05;focus.cy-=m[1]*rect.h*.05;draw();
   });
   listen(use,"click",async()=>{
    if(busy)return;
    if(!canSave()){end(null);return;}
    busy=true;for(const n of [zoom,select,reset,cancel,use])n.disabled=true;status.textContent="正在儲存已裁切的照片…";
    try{end(await source.save(rect));}
    catch(e){busy=false;for(const n of [zoom,select,reset,cancel,use])n.disabled=false;status.textContent=e?.userPhoto||"暫時無法儲存照片，請再試一次。";}
   });
   try{d.showModal();area.focus({preventScroll:true});}
   catch(err){end(null,err);}
  });
 }
 return {crop,open};
})();
