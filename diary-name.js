"use strict";
(()=>{
 const key="ting-tape-diary-title-v1",defaultName="貼貼日曆",get=id=>document.getElementById(id);
 const normalize=value=>Array.from(String(value??"").replace(/[\p{Cc}\u202A-\u202E\u2066-\u2069]/gu,"").replace(/\s+/gu," ").trim()).slice(0,18).join("").trim();
 const title=get("diaryTitle"),form=get("diaryNameForm"),field=get("diaryNameInput"),status=get("diaryNameStatus");
 if(!title||!form||!field||!status)return;
 function render(custom){
  title.textContent=custom||defaultName;
  document.title=custom&&custom!==defaultName?custom+"｜"+defaultName:defaultName;
  field.value=custom;
 }
 let init="";
 try{init=normalize(localStorage.getItem(key));}catch{}
 render(init);
 function save(value){
  const custom=normalize(value);
  try{
   if(custom){localStorage.setItem(key,custom);status.textContent="已改名為「"+custom+"」。";}
   else{localStorage.removeItem(key);status.textContent="已恢復預設名稱「"+defaultName+"」。";}
   render(custom);
  }catch{status.textContent="這個瀏覽器無法儲存名稱，原本的手帳沒有變更。";}
 }
 form.onsubmit=e=>{e.preventDefault();save(field.value);};
 get("diaryNameReset").onclick=()=>save("");
 window.addEventListener("storage",e=>{if(e.key===key)render(normalize(e.newValue));});
})();
