"use strict";
const DiaryVideo=(()=>{
 const MAX_SOURCE=100*1024*1024,MAX_CLIP=12*1024*1024,MAX_DURATION=30;
 const idOK=s=>typeof s==="string"&&/^[a-z0-9-]{1,100}$/i.test(s);
 const mimeOK=m=>["video/mp4","video/webm","video/quicktime"].includes(String(m).toLowerCase().split(";")[0]);
 const issue=s=>new Error(s);
 const uid=()=>typeof crypto.randomUUID==="function"?crypto.randomUUID():Date.now()+"-"+Math.random().toString(16).slice(2);
 const $=id=>document.getElementById(id);
 function openDB(){return new Promise((ok,no)=>{const r=indexedDB.open("ting-diary-local-videos",1);r.onupgradeneeded=()=>r.result.createObjectStore("videos");r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error);});}
 async function access(mode,fn){const db=await openDB();return new Promise((ok,no)=>{const tx=db.transaction("videos",mode);let r;try{r=fn(tx.objectStore("videos"));}catch(e){db.close();no(e);return;}tx.oncomplete=()=>{db.close();ok(r?.result);};tx.onabort=tx.onerror=()=>{db.close();no(tx.error);};});}
 async function read(id,cover){if(!idOK(id)||!idOK(cover))return null;const v=await access("readonly",s=>s.get(id));return v?.cover===cover&&v.blob instanceof Blob&&mimeOK(v.blob.type)&&v.blob.size>0&&v.blob.size<=MAX_CLIP?v.blob:null;}
 const readRecord=id=>idOK(id)?access("readonly",s=>s.get(id)):Promise.resolve(null);
 async function write(entries){return access("readwrite",s=>{let r;for(const [id,cover,blob] of entries){if(!idOK(id)||!idOK(cover)||!(blob instanceof Blob)||!blob.size||blob.size>MAX_CLIP||!mimeOK(blob.type))throw issue("影片格式不正確。");r=s.add({cover,blob},id);}return r;});}
 const remove=id=>idOK(id)?access("readwrite",s=>s.delete(id)):Promise.resolve();
 const fmt=n=>Number(n).toFixed(1)+" 秒";
 function waitVideo(v,event,ms=10000){
  return new Promise((ok,no)=>{const timeout=setTimeout(()=>finish(issue("影片讀取逾時。")),ms);const onError=()=>finish(issue("裝置無法讀取這個影片格式。"));const onEvent=()=>finish();function finish(err){clearTimeout(timeout);v.removeEventListener(event,onEvent);v.removeEventListener("error",onError);err?no(err):ok();}v.addEventListener(event,onEvent,{once:true});v.addEventListener("error",onError,{once:true});});
 }
 async function load(blob){
  const url=URL.createObjectURL(blob),v=document.createElement("video");v.preload="auto";v.playsInline=true;v.muted=true;
  const dispose=()=>{v.pause();v.removeAttribute("src");v.load();URL.revokeObjectURL(url);};
  try{const p=waitVideo(v,"loadedmetadata");v.src=url;await p;if(!v.videoWidth||!v.videoHeight)throw issue("找不到影片畫面。");return {v,dispose};}
  catch(e){dispose();throw e;}
 }
 async function seek(v,time){
  const target=Math.max(0,Math.min(Number.isFinite(v.duration)?Math.max(0,v.duration-.025):time,time));
  if(Math.abs(v.currentTime-target)<.025){if(v.readyState<2)await waitVideo(v,"loadeddata");return;}
  const p=waitVideo(v,"seeked");v.currentTime=target;await p;
  if(v.readyState<2)await waitVideo(v,"loadeddata");
 }
 function dimensions(v){
  // 720p/1280px bounds in either orientation, never upscale.
  const short=Math.min(v.videoWidth,v.videoHeight),long=Math.max(v.videoWidth,v.videoHeight),scale=Math.min(1,720/short,1280/long);
  return {w:Math.max(2,Math.floor(v.videoWidth*scale/2)*2),h:Math.max(2,Math.floor(v.videoHeight*scale/2)*2)};
 }
 function canvasFrom(v,w,h){const c=document.createElement("canvas");c.width=w;c.height=h;const ctx=c.getContext("2d",{alpha:false});if(!ctx)throw issue("無法處理影片畫面。");return {c,ctx};}
 const blobCanvas=c=>new Promise((ok,no)=>c.toBlob(b=>b?ok(b):no(issue("封面無法儲存。")),"image/webp",.86));
 function canKeep(file,v,a,b){
  return mimeOK(file.type)&&file.size<=MAX_CLIP&&a<=.025&&b>=v.duration-.025&&v.duration<=MAX_DURATION&&Math.min(v.videoWidth,v.videoHeight)<=720&&Math.max(v.videoWidth,v.videoHeight)<=1280;
 }
 function supportedType(mute=false){
  if(typeof MediaRecorder!=="function")return "";
  return (mute?["video/mp4;codecs=avc1.42001f","video/mp4","video/webm;codecs=vp8","video/webm;codecs=vp9","video/webm"]:["video/mp4;codecs=avc1.42001f,mp4a.40.2","video/mp4","video/webm;codecs=vp8,opus","video/webm;codecs=vp9,opus","video/webm"]).find(k=>MediaRecorder.isTypeSupported?.(k))||"";
 }
 async function transcode(v,a,b,{signal,progress,audioContext,mute=false}){
  const mime=supportedType(mute),{w,h}=dimensions(v);
  if(!mime||(!mute&&!audioContext))throw issue("這個裝置暫不支援所選的本機壓縮方式。");
  const {c,ctx}=canvasFrom(v,w,h);if(!c.captureStream)throw issue("這個裝置暫不支援本機壓縮。");
  const media=c.captureStream(24);let output=null;
  let source,rec,raf=0;
  const clean=()=>{cancelAnimationFrame(raf);v.pause();v.muted=true;try{source?.disconnect()}catch{}try{media.getTracks().forEach(t=>t.stop());output?.stream.getTracks().forEach(t=>t.stop())}catch{}};
  try{
   let audioTracks=[];
   if(!mute){
    output=audioContext.createMediaStreamDestination();source=audioContext.createMediaElementSource(v);source.connect(output);
    // Only recorder receives the source audio.
    audioTracks=output.stream.getAudioTracks();if(!audioTracks.length)throw issue("這個裝置無法保留影片聲音。");
    if(audioContext.state!=="running")await audioContext.resume();
   }
   // A muted import records canvas video tracks only, without any audio track.
   const stream=new MediaStream([...media.getVideoTracks(),...audioTracks]);
   if(signal.aborted)throw issue("已取消影片匯入。");
   await seek(v,a);
   ctx.drawImage(v,0,0,w,h);
   rec=new MediaRecorder(stream,{mimeType:mime,videoBitsPerSecond:Math.max(220000,Math.min(1500000,Math.round(w*h*1.6))),...(!mute?{audioBitsPerSecond:96000}:{})});
   return await new Promise((ok,no)=>{
    let done=false,parts=[],size=0,timeout=0;
    const fail=e=>{if(done)return;done=true;clearTimeout(timeout);signal.removeEventListener("abort",abort);document.removeEventListener("visibilitychange",hidden);if(rec.state!=="inactive")try{rec.stop()}catch{};no(e);};
    const abort=()=>fail(issue("已取消影片匯入。"));
    const hidden=()=>{if(document.hidden)fail(issue("影片壓縮需要留在這個畫面，請再試一次。"));};
    const stop=()=>{if(rec.state==="recording"){v.pause();rec.stop();}};
    const tick=()=>{if(done)return;if(signal.aborted)return abort();ctx.drawImage(v,0,0,w,h);progress(Math.max(0,Math.min(99,Math.floor((v.currentTime-a)/(b-a)*100))));if(v.currentTime>=b-.02||v.ended)stop();else raf=requestAnimationFrame(tick);};
    rec.ondataavailable=e=>{if(e.data.size){size+=e.data.size;if(size>MAX_CLIP)return fail(issue("短片壓縮後仍太大，請縮短或先用影片工具壓縮。"));parts.push(e.data);}};
    rec.onerror=()=>fail(issue("這個裝置無法完成影片壓縮。"));
    rec.onstop=()=>{if(done)return;done=true;clearTimeout(timeout);signal.removeEventListener("abort",abort);document.removeEventListener("visibilitychange",hidden);const blob=new Blob(parts,{type:(rec.mimeType||mime).split(";")[0]});if(blob.size&&blob.size<=MAX_CLIP)ok(blob);else no(issue("沒有產生可播放的短片。"));};
    signal.addEventListener("abort",abort,{once:true});document.addEventListener("visibilitychange",hidden);
    if(signal.aborted)return abort();
    timeout=setTimeout(()=>fail(issue("影片壓縮逾時，請再試一次。")),Math.ceil((b-a)*1000)+18000);
    try{rec.start(250);v.muted=mute;v.play().then(tick).catch(()=>fail(issue("無法播放影片來壓縮，請使用較短的小影片。")));}catch{fail(issue("這個裝置無法開始影片壓縮。"));}
   });
  }finally{clean();}
 }
 async function verify(blob,{allowStreaming=true}={}){
  if(!(blob instanceof Blob)||blob.size<=0||blob.size>MAX_CLIP||!mimeOK(blob.type))throw issue("短片檔案損毀或過大。");
  const {v,dispose}=await load(blob);
  try{
   if(Math.min(v.videoWidth,v.videoHeight)>720||Math.max(v.videoWidth,v.videoHeight)>1280)throw issue("影片尺寸過大。");
   if(Number.isFinite(v.duration)){if(v.duration<=0||v.duration>MAX_DURATION+.65)throw issue("影片超過 30 秒。");}
   else if(!allowStreaming||blob.type!=="video/webm")throw issue("影片長度無法確認。");
  }finally{dispose();}
 }
 let editor=null;
 function dialogMarkup(){
  if(editor)return editor;
  const d=document.createElement("dialog");d.className="diary-video-dialog";d.id="videoEdit";
  d.innerHTML='<h2>短片貼紙</h2><p class="video-small">最多 30 秒，影片留在此裝置；雲端只保留封面。</p><video id="videoPreview" playsinline muted preload="auto"></video><div class="video-trim"><label>開始（秒）<input id="videoStart" type="number" min="0" step=".1"></label><label>結束（秒）<input id="videoEnd" type="number" min="0" step=".1"></label></div><p id="videoDuration" class="video-small"></p><label class="video-cover-label">封面時間 <output id="videoCoverTime"></output><input id="videoCover" type="range" min="0" step=".05"></label><label class="video-mute-option"><input id="videoMute" type="checkbox"> 靜音（移除聲音）</label><p class="video-small">完整備份（JSON 本機檔，包含影片）才可在其他裝置恢復播放。</p><p id="videoEditStatus" role="status"></p><div class="video-actions"><button type="button" id="videoCancel">取消</button><button type="button" id="videoUse">貼上短片</button></div>';
  document.body.append(d);editor=d;return editor;
 }
 async function open(file,{canSave=()=>true}={}){
  if(!file||!file.size||file.size>MAX_SOURCE)throw issue("請選 100 MB 以下的影片。");
  const type=(file.type||(/\.mp4$/i.test(file.name)?"video/mp4":/\.webm$/i.test(file.name)?"video/webm":/\.mov$/i.test(file.name)?"video/quicktime":"")).toLowerCase();
  if(!mimeOK(type))throw issue("請選 MP4、WebM 或 MOV 影片。這裡不會讀取其他檔案。");
  if(file.type!==type)file=new Blob([file],{type});
  const d=dialogMarkup();if(d.open)throw issue("另一段影片正在處理中。");
  const preview=$("videoPreview"),start=$("videoStart"),end=$("videoEnd"),cover=$("videoCover"),caption=$("videoDuration"),status=$("videoEditStatus"),use=$("videoUse"),cancel=$("videoCancel"),muteOption=$("videoMute");
  const url=URL.createObjectURL(file);let disposed=false,processing=false,selectedDuration=0,seekSerial=Promise.resolve(),ctrl=null;
  const dispose=()=>{if(disposed)return;disposed=true;preview.pause();preview.removeAttribute("src");preview.load();URL.revokeObjectURL(url);};
  if(!canSave())return dispose(),null;
  try{
   const p=waitVideo(preview,"loadedmetadata");preview.src=url;await p;
   if(!Number.isFinite(preview.duration)||preview.duration<=.05||!preview.videoWidth||!preview.videoHeight)throw issue("無法確認原影片長度，請先另存成一般影片再試。");
   selectedDuration=preview.duration;
   start.value="0";start.max=String(Math.max(0,selectedDuration-.05));end.max=String(selectedDuration);end.value=String(Math.min(MAX_DURATION,selectedDuration));cover.value="0";muteOption.checked=false;status.textContent="";
   const valid=()=>{const a=Number(start.value),b=Number(end.value);return start.value!==""&&end.value!==""&&Number.isFinite(a)&&Number.isFinite(b)&&a>=0&&b<=selectedDuration+.001&&b>a&&b-a<=MAX_DURATION+.0001?[a,b]:null;};
   const refresh=()=>{const r=valid();use.disabled=!r||processing;if(!r){caption.textContent="請選 30 秒以內且結束晚於開始的範圍。";return;}const [a,b]=r;caption.textContent="保留 "+fmt(b-a)+"（原片 "+fmt(selectedDuration)+"）";cover.min=String(a);cover.max=String(b);if(+cover.value<a||+cover.value>b)cover.value=String(a);$("videoCoverTime").textContent=fmt(+cover.value);seekSerial=seekSerial.catch(()=>{}).then(()=>seek(preview,+cover.value)).catch(()=>{status.textContent="封面畫面暫時讀不到。";});};
   start.disabled=end.disabled=cover.disabled=muteOption.disabled=cancel.disabled=false;use.disabled=false;
   const cleanupEvents=()=>{for(const x of [start,end,cover])x.oninput=null;use.onclick=cancel.onclick=null;d.oncancel=null;d.onclose=null;};
   return await new Promise((resolve,reject)=>{
    const finish=(result,error)=>{cleanupEvents();dispose();if(d.open)d.close();if(error)reject(error);else resolve(result);};
    cancel.onclick=()=>{if(processing){ctrl?.abort();return;}finish(null);};
    d.oncancel=e=>{e.preventDefault();cancel.click();};
    d.onclose=()=>{if(!disposed){ctrl?.abort();finish(null);}};
    for(const x of [start,end,cover])x.oninput=refresh;
    use.onclick=async()=>{
     const r=valid();if(!r||processing||!canSave())return;
     const [a,b]=r,coverAt=Math.max(a,Math.min(b,+cover.value)),mute=muteOption.checked;processing=true;use.disabled=start.disabled=end.disabled=cover.disabled=muteOption.disabled=true;status.textContent="正在準備影片…";ctrl=new AbortController();let clip,kept=false,source=null,ac=null;
     let opened;
     try{const Audio=window.AudioContext||window.webkitAudioContext;if(!mute&&Audio){ac=new Audio();ac.resume().catch(()=>{});}}catch{}
     try{
      await seekSerial;await seek(preview,coverAt);const {w,h}=dimensions(preview);const {c,ctx}=canvasFrom(preview,w,h);ctx.drawImage(preview,0,0,w,h);const coverBlob=await blobCanvas(c);
      opened=await load(file);ctrl.signal.throwIfAborted?.();
      try{
       clip=await transcode(opened.v,a,b,{signal:ctrl.signal,audioContext:ac,mute,progress:n=>status.textContent="正在本機壓縮 "+n+"%（約需要所選片長）"});
       await verify(clip);
      }catch(e){
       if(ctrl.signal.aborted)throw issue("已取消影片匯入。");
       if(!mute&&canKeep(file,opened.v,a,b)){clip=new Blob([file],{type});await verify(clip);kept=true;}
       else if(mute)throw issue("這個裝置暫時無法移除音軌。請先用影片工具另存為無聲短片，再匯入（原影片未變更）。");
       else throw issue("這個裝置暫時無法壓縮或裁切影片，請先選 30 秒內、720p 以下且 12 MB 內的小影片再貼上。原影片未變更。");
      }
      if(ctrl.signal.aborted||!canSave())return finish(null);
      const photo=await diaryExtras.makePhoto(coverBlob),videoId=uid();if(ctrl.signal.aborted||!canSave())return finish(null);
      await write([[videoId,photo.photoId,clip]]);
      if(ctrl.signal.aborted||!canSave()){await remove(videoId);return finish(null);}
      finish({...photo,videoId,videoLength:Math.round((b-a)*100)/100,kept});
     }catch(e){if(ctrl.signal.aborted)return finish(null);status.textContent=e?.message||"影片無法儲存。請試較短或較小的影片。";}
     finally{opened?.dispose();if(ac)try{await ac.close()}catch{}processing=false;if(!disposed){start.disabled=end.disabled=cover.disabled=muteOption.disabled=false;refresh();}}
    };
    d.showModal();refresh();
   });
  }catch(e){dispose();throw e;}
 }
 function badge(clip,piece){
  const b=document.createElement("span");b.className="video-badge";b.textContent="▶";b.setAttribute("aria-hidden","true");clip.append(b);
  read(piece.videoId,piece.photoId).then(v=>{if(!v){b.textContent="封面";b.classList.add("video-cover-only");}}).catch(()=>{b.textContent="封面";b.classList.add("video-cover-only");});
 }
 async function play(piece){
  const prior=$("videoPlayer");if(prior?.open)return;const d=prior||document.createElement("dialog");
  if(!prior){d.id="videoPlayer";d.className="diary-video-dialog";d.innerHTML='<h2>短片貼紙</h2><div id="videoPlayerBody"></div><div class="video-actions"><button type="button" id="videoPlayerClose">關閉</button></div>';document.body.append(d);}
  const body=$("videoPlayerBody");body.textContent="正在讀取本機短片…";let src=null,v=null;
  d.onclose=()=>{if(v){v.pause();v.removeAttribute("src");v.load();}if(src)URL.revokeObjectURL(src);body.replaceChildren();};
  $("videoPlayerClose").onclick=()=>d.close();d.showModal();
  try{
   const blob=await read(piece.videoId,piece.photoId);if(!d.open)return;
   if(!blob){body.textContent="這個裝置只有封面照片。請匯入含短片的完整本機 JSON 備份，即可恢復播放。";return;}
   src=URL.createObjectURL(blob);v=document.createElement("video");v.src=src;v.controls=true;v.playsInline=true;v.preload="metadata";body.replaceChildren(v);v.play().catch(()=>{});
  }catch{if(d.open)body.textContent="無法讀取本機短片，請檢查完整備份。";}
 }
 return {MAX_CLIP,idOK,mimeOK,read,readRecord,write,verify,open,badge,play};
})();
