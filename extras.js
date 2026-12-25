"use strict";
const diaryExtras=(()=>{
 const papers=[["便利貼","butter"],["方格紙","squared"],["橫線紙","ruled"],["票根","ticket"],["明信片","postcard"],["純文字","bare"]];
 const frames=[["拍立得","instant"],["圓形","circle"],["愛心","heart"],["無邊框","edge"],["底片","film"],["郵票","postage"],["拼圖","puzzle"],["手撕相紙","torn"],["旅行票券","ticket-photo"],["拱形小窗","arched"],["復古相簿角","album"],["復古電視機","tv-retro"],["現代電視","tv-modern"]];
 const labelColors=[["午夜藍","#304766","#ffffff"],["磚紅","#954d44","#ffffff"],["森林綠","#47725e","#ffffff"],["莓果粉","#a35472","#ffffff"],["葡萄紫","#6f5887","#ffffff"],["奶油黃","#f4d580","#493a38"],["薄荷青","#bce0ce","#284a46"],["杏奶","#efd8bd","#553d34"]];
 const presets="值班 休假 發薪日 生日 紀念日 旅行 演唱會 聚餐 約會 預約 截止 完成 重要 運動 讀書 買東西".split(" ");
 const faces=[["超開心","#b25971","M13 22q3-5 6 0m10 0q3-5 6 0m-18 5h14q-2 9-7 9t-7-9"],["微微笑","#b98244","M17 20h.1m14 0h.1M17 28q7 8 14 0"],["普通","#a38339","M17 20h.1m14 0h.1M18 29h12"],["有點難過","#647998","M17 20h.1m14 0h.1M17 33q7-8 14 0"],["快哭了","#79698d","M15 23l6-3m6 0 6 3M18 33q6-8 12 0m4-7q4 3 0 5"],["生氣","#a35a4f","M14 18l7 5m13-5-7 5M18 32q6-6 12 0"],["累累","#6b7872","M14 23q3 2 6 0m8 0q3 2 6 0m-13 6a3 3 0 1 0 6 0a3 3 0 1 0-6 0"],["害羞","#bd7b82","M14 21q3 5 6 0m8 0q3 5 6 0M20 30q4 3 8 0m-13-4v2m18-2v2"]];
 const tapes=[
 ["櫻桃牛奶","#f6dfe0","#be6d79","cherry"],["山雀信紙","#e2eaf0","#657c8a","bird"],["小貓散步","#e9dfd1","#a78366","paw"],["鎏金銀杏","#f3e7c9","#b4914c","leaf"],["春粉花環","#f2e3e7","#b77c94","flower"],["海鹽貝殼","#e7eeec","#78a5a8","shell"],
 ["月光星群","#6a7797","#f7dfa5","stars"],["靛藍奶油點","#e3e7ef","#798aab","starrow"],["草莓果醬","#f2dfe1","#b97486","berry"],["肉桂烘焙","#f4e4d3","#aa805f","lace"],["藍莓枝條","#dde6f4","#7889af","branch"],["抹茶小葉","#e0e9db","#78917a","leaf"],
 ["雪花針織","#ad7478","#fff2db","snow"],["白晝雪花","#dae9ee","#799db7","snow"],["新春剪紙窗花","#f2dcd7","#ae5a50","papercut"],["金色月兔","#eee2ce","#a68461","rabbit"],["元宵兔子燈","#ddd7e8","#8a73a4","rabbitlight"],["南瓜派對","#f1e0d3","#c48762","pumpkin"],
 ["曬衣小格","#dce8e4","#86a7a0","stitch"],["縫線緞帶","#e7dfea","#a985aa","stitch"],["奶油郵票","#eee4d2","#af9370","perforation"],["天空泡泡","#ddeaf2","#91b0c5","bubble"],["潮汐細浪","#d8e7eb","#759aa8","waves"],["蜂蜜菱格","#f1e8d1","#bea04f","diamond"]
 ];
 function tapeSvg(kind,bg,ink){
  const art={
    cherry:'<path d="M10 18Q15 12 19 7m7 12Q25 11 19 7q5-3 9 0" fill="none"/><circle cx="10" cy="23" r="5"/><circle cx="26" cy="23" r="5"/>',
    bird:'<path d="m6 21 8-6q2-9 12-7q9 1 8 10l5 1-5 2q-4 8-18 4z" fill="#fffaf0"/><circle cx="29" cy="15" r="1.4"/><path d="M16 23q5-8 9-3" fill="none"/>',
    paw:'<ellipse cx="19" cy="23" rx="8" ry="6"/><ellipse cx="10" cy="15" rx="3" ry="4"/><ellipse cx="17" cy="11" rx="3" ry="4"/><ellipse cx="25" cy="12" rx="3" ry="4"/><ellipse cx="31" cy="17" rx="3" ry="4"/>',
    leaf:'<path d="M7 29q10-2 23-20M13 26Q8 9 22 12q2 8-9 14m9-9Q24 5 35 8q0 8-13 9"/>',
    flower:'<path d="M19 7c6-5 11 3 7 7 7-1 12 7 4 10-5 1-6-3-7-3 3 9-7 12-10 5q-1-3 2-6c-9 5-13-5-7-8q4-2 8 2c-2-4-1-6 3-7z"/><circle cx="20" cy="18" r="2.5" fill="#fff4cf" stroke="none"/>',
    shell:'<path d="M13 28 5 17q-2-6 5-7 0-6 8-4 5-4 9 1 7-1 9 5 7 2 2 8L27 28z" fill="none"/><path d="m16 25-6-12m10 12-2-16m6 16 4-14m0 13 7-8" fill="none"/>',
    stars:'<path d="m12 8 2 6 6 2-6 2-2 6-2-6-6-2 6-2zm16 9 2 5 5 2-5 1-2 5-2-5-5-1 5-2z"/><circle cx="33" cy="7" r="1.2"/>',
    starrow:'<path d="m20 8 3 7 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1z" fill="none"/><circle cx="6" cy="26" r="1"/><circle cx="35" cy="10" r="1"/>',
    berry:'<path d="M9 14q5-6 10 0 7-6 12 0 3 6-8 16-4 3-8-1-9-8-6-15z"/><path d="M20 15q-3-7-10-6m10 6q3-8 10-7" stroke="#6d8d70" fill="none"/><path d="m15 18 .2 0m9 0 .2 0m-6 5 .2 0m6 1 .2 0" stroke="#fff0d1" stroke-width="2.2"/>',
    lace:'<path d="M0 19h40M0 21Q10 4 20 21q10-17 20 0M0 22q10 17 20 0 10 17 20 0" fill="none"/><circle cx="10" cy="18" r="1.5"/><circle cx="30" cy="26" r="1.5"/>',
    branch:'<path d="M1 28q19-1 37-18M12 25l-2-8m13 4 4 6m0-10 0-6m4 4 6 2" fill="none"/><circle cx="10" cy="14" r="4"/><circle cx="29" cy="28" r="3"/><circle cx="27" cy="7" r="3.5"/>',
    snow:'<path d="M20 7v25M9 13l22 13M9 26l22-13m-14-3 3 4 3-4m-9 5-1 4-5-1m1 8 5 0 2 3m7 1-3-4-3 4m9-1 1-4 5 1m-1-8-5 0-2-3" fill="none"/>',
    lantern:'<path d="M12 9h16m-15 21h14m-7 1v5" fill="none"/><ellipse cx="20" cy="19" rx="12" ry="10"/><ellipse cx="20" cy="19" rx="6" ry="10" fill="none" stroke="#f1cca2"/>',
    rabbit:'<path d="M10 22q0-5 6-7Q11 4 16 3q5-1 5 11Q23 2 28 4q3 2-2 12 6 2 6 7 0 8-11 8t-11-9z" fill="#fffbeb"/><path d="M17 22h.1m8 0h.1"/>',
    papercut:'<path d="M21 3 38 21 21 39 4 21z" fill="none"/><path d="M21 17q-4-8-7-4-3 3 2 7-8 0-7 4 1 4 9 1-4 8 1 9 5 1 4-8 6 6 9 2 3-4-6-6 8-4 5-8-4-3-8 5z"/><circle cx="21" cy="22" r="2.2" fill="#ffede2" stroke="none"/>',
    rabbitlight:'<path d="M8 22q0-5 8-8-3-9 0-10 4 0 6 10 2-9 6-9 4 1-1 10 8 2 8 7 0 9-13 10T8 22z" fill="#fff6eb"/><path d="M17 23h.1m10 0h.1m-10 7h10m-5 2v7m-4-4h8"/><path d="M3 13h5m-2-2v4m29 22h4m-2-2v4"/>',
    pumpkin:' <path d="M19 12q-1-5 4-7" fill="none"/><path d="M20 14q13-8 16 3 3 12-15 13-14 0-16-8-3-11 9-10z"/><path d="m13 20 3-3 2 3zm10 0 2-3 3 3zM16 24q5 5 10 0z" fill="#fff0cc" stroke="none"/>',
    stitch:'<path d="M0 7h40M0 33h40" stroke-dasharray="3 3" fill="none"/><path d="m0 19 10-7 10 7-10 7zm20 0 10-7 10 7-10 7z" fill="none"/>',
    perforation:'<path d="M3 5h34v30H3z" stroke-dasharray="2 2" fill="none"/><path d="M13 15h14m-14 5h14m-14 5h9" opacity=".75" fill="none"/>',
    bubble:'<circle cx="11" cy="19" r="7" fill="none"/><circle cx="27" cy="10" r="4" fill="none"/><circle cx="30" cy="27" r="8" fill="none"/>',
    waves:'<path d="M-5 16Q5 5 15 16t20 0 20 0M-5 26Q5 15 15 26t20 0 20 0" fill="none"/>',
    diamond:'<path d="m0 20 10-15 10 15-10 15zm20 0 10-15 10 15-10 15z" fill="none"/><circle cx="10" cy="20" r="2"/><circle cx="30" cy="20" r="2"/>'
   };
  const svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 50"><defs><pattern id="p" width="43" height="42" patternUnits="userSpaceOnUse"><g transform="translate(2 2)" stroke="'+ink+'" fill="'+ink+'" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">'+art[kind]+'</g></pattern></defs><path fill="'+bg+'" d="M0 0H300V50H0z"/><path fill="url(#p)" d="M0 4H300V46H0z"/><path stroke="'+ink+'" stroke-opacity=".22" stroke-width=".8" d="M0 3h300M0 47h300"/></svg>';
  return 'url("data:image/svg+xml,'+encodeURIComponent(svg)+'")';
 }
 const photoURLs=new Map();
 function photos(){return new Promise((res,rej)=>{const req=indexedDB.open("ting-diary-photos",1);req.onupgradeneeded=()=>req.result.createObjectStore("photos");req.onsuccess=()=>res(req.result);req.onerror=()=>rej(req.error);});}
 async function photoAccess(mode,fn){const db=await photos();return new Promise((res,rej)=>{const tx=db.transaction("photos",mode);let r;try{r=fn(tx.objectStore("photos"));}catch(err){db.close();rej(err);return;}tx.oncomplete=()=>{db.close();res(r?.result);};tx.onabort=tx.onerror=()=>{db.close();rej(tx.error);};});}
 function photoUrl(id){if(!photoURLs.has(id))photoURLs.set(id,photoAccess("readonly",s=>s.get(id)).then(b=>b?URL.createObjectURL(b):null).catch(()=>null));return photoURLs.get(id);}
 function drawPhotoCrop(ctx,image,area){
  const {cx,cy,w,h,angle=0}=area;
  ctx.save();ctx.clearRect(0,0,ctx.canvas.width,ctx.canvas.height);ctx.imageSmoothingQuality="high";
  ctx.translate(ctx.canvas.width/2,ctx.canvas.height/2);ctx.scale(ctx.canvas.width/w,ctx.canvas.height/h);
  ctx.rotate(angle*Math.PI/180);ctx.translate(-cx,-cy);ctx.drawImage(image,0,0);ctx.restore();
 }
 async function preparePhoto(file){
  const issue=message=>Object.assign(new Error(message),{userPhoto:message});
  if(!file||file.size<=0)throw issue("沒有讀到照片內容，請從相簿重新選一張。");
  if(file.size>32*1024*1024)throw issue("照片超過 32 MB，請先縮小或選另一張。");
  if(/image\/svg/i.test(file.type)||/\.svgz?$/i.test(file.name))throw issue("請選 JPG、PNG 或 WebP 照片，不支援 SVG。");
  const src=URL.createObjectURL(file),image=new Image();
  const dispose=()=>{image.removeAttribute("src");URL.revokeObjectURL(src);};
  try{image.src=src;await image.decode();if(!image.naturalWidth||!image.naturalHeight)throw Error("size");}
  catch{dispose();throw issue("這個瀏覽器讀不開這張照片。若是 HEIC，請改傳 JPG 或 PNG。");}
  async function save(area){
   const iw=image.naturalWidth,ih=image.naturalHeight;
   const {x=0,y=0,w=iw,h=ih}=area||{},rotated=area&&Number.isFinite(area.angle);
   if(rotated){
    const {cx,cy,angle}=area,r=angle*Math.PI/180,ex=(Math.abs(Math.cos(r))*w+Math.abs(Math.sin(r))*h)/2,ey=(Math.abs(Math.sin(r))*w+Math.abs(Math.cos(r))*h)/2;
    if(![cx,cy,w,h,angle].every(Number.isFinite)||w<=0||h<=0||cx-ex<-.01||cy-ey<-.01||cx+ex>iw+.01||cy+ey>ih+.01)throw issue("裁切範圍不正確，請重新調整後再試。");
   }else if(![x,y,w,h].every(Number.isFinite)||x<0||y<0||w<=0||h<=0||x+w>iw+.01||y+h>ih+.01)throw issue("裁切範圍不正確，請重新調整後再試。");
   const scale=Math.min(1,960/Math.max(w,h)),c=document.createElement("canvas");
   c.width=Math.max(1,Math.round(w*scale));c.height=Math.max(1,Math.round(h*scale));
   const ctx=c.getContext("2d");if(!ctx)throw issue("這個瀏覽器無法裁切照片。");
   ctx.imageSmoothingQuality="high";if(rotated)drawPhotoCrop(ctx,image,area);else ctx.drawImage(image,x,y,w,h,0,0,c.width,c.height);
   const out=await new Promise((resolve,reject)=>c.toBlob(blob=>blob?resolve(blob):reject(issue("照片無法讀取。")),"image/webp",.84));
   const photoId=typeof crypto.randomUUID==="function"?crypto.randomUUID():Date.now()+"-"+Math.random();
   try{await photoAccess("readwrite",store=>store.put(out,photoId));}
   catch{throw issue("照片讀到了，但這個瀏覽器不能儲存；可能是無痕模式或空間不足。");}
   return {photoId,ratio:Math.max(.2,Math.min(5,c.width/c.height))};
  }
  return {image,save,dispose};
 }
 async function makePhoto(file){const editor=await preparePhoto(file);try{return await editor.save();}finally{editor.dispose();}}
 const readBackupPhoto=id=>photoAccess("readonly",s=>s.get(id));
 const writeBackupPhotos=entries=>photoAccess("readwrite",s=>{let r;for(const [id,blob] of entries)r=s.add(blob,id);return r;});
 return {papers,frames,labelColors,presets,faces,tapes,tapeSvg,photoUrl,makePhoto,preparePhoto,drawPhotoCrop,readBackupPhoto,writeBackupPhotos};
})();
