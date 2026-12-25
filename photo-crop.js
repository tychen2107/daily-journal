"use strict";
const DiaryPhotoCrop=(()=>{
 const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
 const square=["instant","circle","heart","puzzle"];
 // Same floating-point source rectangle drives the canvas preview and the blob saved.
 function crop(iw,ih,ratio,zoom,cx,cy){
  const z=clamp(zoom,1,4),w=Math.min(iw,ih*ratio)/z,h=w/ratio;
  return {x:clamp(cx-w/2,0,Math.max(0,iw-w)),y:clamp(cy-h/2,0,Math.max(0,ih-h)),w,h};
 }
 // A rotated output rectangle must remain covered by source pixels at every angle.
 function rotatedCrop(iw,ih,ratio,zoom,cx,cy,angle){
  const r=angle*Math.PI/180,cos=Math.abs(Math.cos(r)),sin=Math.abs(Math.sin(r));
  const w=Math.min(iw/(cos+sin/ratio),ih/(sin+cos/ratio))/clamp(zoom,1,4),h=w/ratio;
  const ex=(cos*w+sin*h)/2,ey=(sin*w+cos*h)/2;
  return {cx:clamp(cx,ex,Math.max(ex,iw-ex)),cy:clamp(cy,ey,Math.max(ey,ih-ey)),w,h,angle};
 }
 const wrapAngle=a=>((a+180)%360+360)%360-180;
 const inverse=(x,y,a)=>{const r=a*Math.PI/180,c=Math.cos(r),s=Math.sin(r);return{x:c*x+s*y,y:-s*x+c*y};};
 const fresh=(iw,ih)=>({cx:iw/2,cy:ih/2,z:1,angle:0});
 let dialog,abortCurrent=null;
 function ensure(){
  if(dialog)return dialog;
  dialog=document.createElement("dialog");dialog.className="diary-photo-crop";dialog.id="photoCrop";dialog.setAttribute("aria-labelledby","photoCropHeading");
  // Static UI only; selected files and errors are never interpolated as HTML.
  dialog.innerHTML=`<h2 id="photoCropHeading">調整照片裁切</h2>
   <p id="photoCropHelp">單指移動取景，雙指自由旋轉或縮放。也可以用滑桿微調。</p>
   <div class="diary-photo-crop-options"><label>比例 <select id="photoCropAspect"><option value="original">原照片比例</option><option value="square">正方形</option></select></label></div>
   <div id="photoCropViewport" tabindex="0" aria-label="照片裁切預覽，可拖曳" aria-describedby="photoCropHelp"><canvas id="photoCropCanvas" aria-hidden="true"></canvas></div>
   <label class="diary-photo-crop-zoom">放大 <input id="photoCropZoom" type="range" min="1" max="4" step=".05" value="1" aria-label="放大照片"></label>
   <label class="diary-photo-crop-zoom crop-angle">旋轉 <input id="photoCropAngle" type="range" min="-180" max="180" step="1" value="0" aria-label="旋轉照片"><output id="photoCropDegrees">0°</output></label>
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
  const area=$("photoCropViewport"),canvas=$("photoCropCanvas"),zoom=$("photoCropZoom"),angleInput=$("photoCropAngle"),angleText=$("photoCropDegrees"),select=$("photoCropAspect"),reset=$("photoCropReset"),cancel=$("photoCropCancel"),use=$("photoCropUse"),status=$("photoCropStatus");
  const ctx=canvas.getContext("2d"),iw=source.image.naturalWidth,ih=source.image.naturalHeight,fixed=square.includes(frame)||frame==="tv-retro"||frame==="tv-modern";
  if(!ctx){source.dispose();throw Error("canvas unavailable");}
  const memories=Object.create(null);
  let aspect=frame==="tv-retro"?"retro":frame==="tv-modern"?"wide":fixed?"square":"original",ratio,focus=fresh(iw,ih),rect,points=new Map(),phase=null,busy=false,live=true;
  select.value=aspect==="retro"||aspect==="wide"?"original":aspect;select.parentElement.parentElement.hidden=fixed;
  area.dataset.mask=["circle","heart","puzzle","arched","tv-retro","tv-modern"].includes(frame)?frame:"";
  status.textContent="";for(const n of [zoom,angleInput,select,reset,cancel,use])n.disabled=false;
  const ac=new AbortController(),listen=(e,t,cb)=>e.addEventListener(t,cb,{signal:ac.signal});
  function draw(){
   ratio=aspect==="retro"?4/3:aspect==="wide"?16/9:aspect==="square"?1:iw/ih;
   // For exceptional panoramic photos, preview a true-ratio canvas in a bounded area.
   area.style.setProperty("--photo-ratio",String(ratio));
   const cw=Math.max(1,Math.round(800*Math.min(1,ratio))),ch=Math.max(1,Math.round(800*Math.min(1,1/ratio)));
   if(canvas.width!==cw||canvas.height!==ch){canvas.width=cw;canvas.height=ch;}
   rect=rotatedCrop(iw,ih,ratio,focus.z,focus.cx,focus.cy,focus.angle);
   focus.cx=rect.cx;focus.cy=rect.cy;zoom.value=String(focus.z);angleInput.value=String(Math.round(focus.angle));angleText.value=Math.round(focus.angle)+"°";
   diaryExtras.drawPhotoCrop(ctx,source.image,rect);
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
   listen(reset,"click",()=>{focus=fresh(iw,ih);draw();});
   listen(zoom,"input",()=>{focus.z=Number(zoom.value);draw();});
   listen(angleInput,"input",()=>{focus.angle=Number(angleInput.value);draw();});
   listen(select,"change",()=>{memories[aspect]={...focus};aspect=select.value;focus=memories[aspect]||{...focus};draw();});
   const xy=e=>({x:e.clientX,y:e.clientY});
   const startPhase=()=>{phase={points:[...points.values()].map(p=>({...p})),focus:{...focus},rect:{...rect}};};
   listen(area,"pointerdown",e=>{
    if(busy||points.size>=2||e.button!==0)return;
    points.set(e.pointerId,xy(e));try{area.setPointerCapture(e.pointerId);}catch{}
    startPhase();area.classList.add("dragging");e.preventDefault();e.stopPropagation();
   });
   listen(area,"pointermove",e=>{
    if(!points.has(e.pointerId)||busy||!phase)return;
    const box=area.getBoundingClientRect();if(!box.width||!box.height)return;
    points.set(e.pointerId,xy(e));const [a,b]=phase.points,[c,d]=[...points.values()];
    let edit={dx:c.x-a.x,dy:c.y-a.y,ratio:1,turn:0};
    if(b&&d)edit=TapeGeometry.pinch(a,b,c,d);
    const move=inverse(edit.dx*phase.rect.w/box.width,edit.dy*phase.rect.h/box.height,phase.focus.angle);
    focus={cx:phase.focus.cx-move.x,cy:phase.focus.cy-move.y,z:clamp(phase.focus.z*edit.ratio,1,4),angle:wrapAngle(phase.focus.angle+edit.turn)};draw();
   });
   const release=e=>{if(!points.has(e.pointerId))return;points.delete(e.pointerId);if(points.size)startPhase();else{phase=null;area.classList.remove("dragging");}};
   for(const ev of ["pointerup","pointercancel","lostpointercapture"])listen(area,ev,release);
   listen(area,"keydown",e=>{
    const moves={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]},m=moves[e.key];if(!m||busy)return;
    e.preventDefault();const mv=inverse(m[0]*rect.w*.05,m[1]*rect.h*.05,focus.angle);focus.cx-=mv.x;focus.cy-=mv.y;draw();
   });
   listen(use,"click",async()=>{
    if(busy)return;
    if(!canSave()){end(null);return;}
    busy=true;for(const n of [zoom,angleInput,select,reset,cancel,use])n.disabled=true;status.textContent="正在儲存已裁切的照片…";
    try{end(await source.save(rect));}
    catch(e){busy=false;for(const n of [zoom,angleInput,select,reset,cancel,use])n.disabled=false;status.textContent=e?.userPhoto||"暫時無法儲存照片，請再試一次。";}
   });
   try{d.showModal();area.focus({preventScroll:true});}
   catch(err){end(null,err);}
  });
 }
 return {crop,rotatedCrop,open};
})();
