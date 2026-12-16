"use strict";
const DiaryGoogle=(()=>{
 const scope="https://www.googleapis.com/auth/calendar.events.readonly";
 const idRE=/^\d+-[\w-]+\.apps\.googleusercontent\.com$/u, key="ting-google-calendar-client";
 const pad=n=>String(n).padStart(2,"0"),shift=(d,n)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+n);
 const ymd=d=>d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate());
 const hm=d=>pad(d.getHours())+":"+pad(d.getMinutes());
 const toIso=d=>d.toISOString().replace(/[-:]/gu,"").replace(/\.\d{3}Z$/u,"Z");
 function makeUrl(day,{title,allDay,start,end}){
  const url=new URL("https://calendar.google.com/calendar/render");
  const a=new Date(day.getFullYear(),day.getMonth(),day.getDate(),0,0);
  let dates;
  if(allDay)dates=ymd(a).replace(/-/gu,"")+"/"+ymd(shift(a,1)).replace(/-/gu,"");
  else {
   const [sh,sm]=start.split(":").map(Number),[eh,em]=end.split(":").map(Number);
   const f=new Date(a),t=new Date(a);f.setHours(sh,sm);t.setHours(eh,em);
   if(!Number.isFinite(+f)||!Number.isFinite(+t)||t<=f)throw Error("結束時間要晚於開始時間。跨夜的行程可以在 Google 那一頁調整。");
   dates=toIso(f)+"/"+toIso(t);
  }
  url.search=new URLSearchParams({action:"TEMPLATE",dates,text:title.trim(),ctz:Intl.DateTimeFormat().resolvedOptions().timeZone}).toString();
  return url;
 }
 function index(items,from,until){
  const out=new Map();
  for(const raw of items){
   if(raw.status==="cancelled")continue;
   const all=typeof raw.start?.date==="string",a=raw.start?.dateTime?new Date(raw.start.dateTime):null,b=raw.end?.dateTime?new Date(raw.end.dateTime):null;
   if(!all&&(!a||!b||!Number.isFinite(+a)||!Number.isFinite(+b)))continue;
   const title=(typeof raw.summary==="string"&&raw.summary.trim())||"未命名行程";
   let link="";try{const u=new URL(raw.htmlLink);if(u.origin==="https://calendar.google.com"||u.origin==="https://www.google.com"&&u.pathname.startsWith("/calendar/"))link=u.href;}catch{}
   for(let day=new Date(from);day<until;day=shift(day,1)){
    const dayKey=ymd(day),next=shift(day,1);
    const match=all?(dayKey>=raw.start.date&&dayKey<(raw.end?.date||ymd(next))):(a<next&&(b>day||(+b===+a&&a>=day)));
    if(!match)continue;
    const entry={title,link,time:all?"全天":a<day?"延續":hm(a),all};
    if(!out.has(dayKey))out.set(dayKey,[]);
    out.get(dayKey).push(entry);
   }
  }
  for(const v of out.values())v.sort((a,b)=>Number(b.all)-Number(a.all)||a.time.localeCompare(b.time));
  return out;
 }
 function bind({onChange}){
  const $=id=>document.getElementById(id),panel=$("googleCalendar"),status=$("googleStatus"),client=$("googleClient"),connect=$("googleConnect"),refresh=$("googleRefresh"),disconnect=$("googleDisconnect"),editor=$("googleEditor"),form=$("googleEventForm");
  let ready=null,token="",expires=0,expiryCheck=0,request=null,display=new Map(),last=0,page=null,isMonth=true,awaitingGoogle=false;
  try{client.value=localStorage.getItem(key)||"";}catch{}
  $("googleOrigin").textContent=location.origin;
  const set=s=>{status.textContent=s;};
  const drop=(message)=>{clearTimeout(expiryCheck);token="";expires=0;awaitingGoogle=false;request?.abort();display=new Map();refresh.hidden=true;disconnect.hidden=true;connect.textContent="連接 Google 行事曆";onChange();set(message);};
  const gis=()=>{
   if(window.google?.accounts?.oauth2)return Promise.resolve(window.google.accounts.oauth2);
   if(ready)return ready;
   ready=new Promise((resolve,reject)=>{
    const tag=document.createElement("script");tag.src="https://accounts.google.com/gsi/client";tag.async=true;
    tag.onload=()=>window.google?.accounts?.oauth2?resolve(window.google.accounts.oauth2):reject(Error("Google 連線元件未就緒"));
    tag.onerror=()=>reject(Error("無法載入 Google 連線元件"));document.head.append(tag);
   }).catch(e=>{ready=null;throw e;});
   return ready;
  };
  panel.addEventListener("toggle",()=>{if(panel.open&&idRE.test(client.value.trim()))gis().catch(()=>{});});
  $("googleSetupForm").addEventListener("submit",e=>{
   e.preventDefault();const id=client.value.trim();
   if(!idRE.test(id)){set("請填 Google Cloud 的網頁版用戶端 ID，不是密碼或密鑰。");return;}
   try{localStorage.setItem(key,id);}catch{}
   drop("設定已儲存。請按「連接 Google 行事曆」。");
   gis().catch(()=>{set("這個瀏覽器目前無法載入 Google 登入。");});
  });
  async function load({force=false}={}){
   if(!page||!token)return;
   if(Date.now()>expires){drop("Google 的唯讀授權已過期。重新連接即可更新。");return;}
   if(!force&&Date.now()-last<2500)return;
   last=Date.now();request?.abort();const ctl=new AbortController();request=ctl;
   const first=new Date(page.getFullYear(),page.getMonth(),1),from=isMonth?shift(first,-first.getDay()):new Date(page.getFullYear(),page.getMonth(),page.getDate());
   const until=shift(from,isMonth?42:1),items=[];refresh.disabled=true;set("正在讀取 Google 行程…");
   try{
    let next="";
    do{
     const url=new URL("https://www.googleapis.com/calendar/v3/calendars/primary/events");
     url.search=new URLSearchParams({timeMin:from.toISOString(),timeMax:until.toISOString(),singleEvents:"true",orderBy:"startTime",maxResults:"2500",fields:"nextPageToken,items(summary,start,end,status,htmlLink)",...(next?{pageToken:next}:{})}).toString();
     const r=await fetch(url,{headers:{Authorization:"Bearer "+token},signal:ctl.signal,cache:"no-store"});
     if(r.status===401){drop("Google 的唯讀授權已過期。請重新連接。");return;}
     if(r.status===403)throw Error("Google 暫未開放讀取。請確認 Calendar API 已啟用，並允許行程唯讀權限。");
     if(!r.ok)throw Error("目前讀不到 Google 行程。稍後可以再試。");
     const data=await r.json();items.push(...(data.items||[]));next=data.nextPageToken||"";
    }while(next);
    if(ctl.signal.aborted)return;
    display=index(items,from,until);onChange();
    set(items.length?"已更新 Google 主要行事曆。":"已更新 Google 主要行事曆，這段期間沒有行程。");
   }catch(e){if(!ctl.signal.aborted)set(e instanceof TypeError?"網路連不上。現有畫面未更新。":e.message);}
   finally{if(request===ctl)refresh.disabled=false;}
  }
  function launch(){
   const id=client.value.trim();
   if(!idRE.test(id)){$("googleSetup").open=true;set("還沒設定 Google 用戶端 ID。可先用「＋行程」在 Google 建立。");return;}
   const oauth=window.google?.accounts?.oauth2;
   if(!oauth){set("正在載入 Google 登入。");gis().then(()=>set("Google 登入已就緒，請再按一次「連接」。")).catch(()=>set("這個瀏覽器目前無法載入 Google 登入。"));return;}
   try{
    oauth.initTokenClient({client_id:id,scope,include_granted_scopes:false,prompt:"select_account",callback:r=>{
     if(r.error||!r.access_token||!oauth.hasGrantedAllScopes(r,scope)){set("沒有取得行程唯讀授權，尚未連接。");return;}
     token=r.access_token;const ttl=Math.max(0,Number(r.expires_in||3600)*1000-15000);expires=Date.now()+ttl;
     clearTimeout(expiryCheck);expiryCheck=setTimeout(()=>drop("Google 的唯讀授權已過期。重新連接即可更新。"),ttl);
     refresh.hidden=false;refresh.disabled=false;disconnect.hidden=false;connect.textContent="更換 Google 帳號";load({force:true});
    },error_callback:()=>set("Google 登入未完成。若是 App 內的瀏覽器，請改用手機原本的 Chrome 或 Safari。")}).requestAccessToken();
   }catch{set("Google 登入沒有成功開啟，請檢查瀏覽器是否封鎖彈出視窗。");}
  }
  connect.addEventListener("click",launch);refresh.addEventListener("click",()=>load({force:true}));
  disconnect.addEventListener("click",()=>{const prior=token;drop("已中斷，這裡不再顯示 Google 行程。");if(prior)window.google?.accounts?.oauth2?.revoke(prior,()=>{});});
  const fromGoogle=()=>{
   if(document.visibilityState!=="visible")return;
   const force=awaitingGoogle;awaitingGoogle=false;load({force});
  };
  for(const ev of ["focus","pageshow"])window.addEventListener(ev,fromGoogle);
  document.addEventListener("visibilitychange",fromGoogle);
  setInterval(()=>{if(document.visibilityState==="visible")load();},90000);
  const toggleTimes=()=>{const all=$("googleAllDay").checked;for(const id of ["googleStart","googleEnd"]){$(id).disabled=all;$(id).parentElement.hidden=all;}};
  $("googleNew").addEventListener("click",()=>{if(!page)return;form.reset();toggleTimes();$("googleDraftError").textContent="";$("googleDraftDate").textContent=ymd(page);editor.showModal();});
  $("googleCancel").addEventListener("click",()=>editor.close());
  $("googleAllDay").addEventListener("change",toggleTimes);
  form.addEventListener("submit",e=>{
   e.preventDefault();const values={title:$("googleTitle").value,allDay:$("googleAllDay").checked,start:$("googleStart").value,end:$("googleEnd").value};
   if(!values.title.trim()){ $("googleDraftError").textContent="請輸入行程標題。";return; }
   try{
    const href=makeUrl(page,values).href;
    const link=$("googleOpen");link.href=href;link.click();editor.close();
    if(token){awaitingGoogle=true;last=0;set("在 Google 按儲存後，切回這一頁即可更新。");}
    else set("已開啟 Google 行程編輯。貼貼日曆要連接後才會讀回行程。");
   }catch(err){$("googleDraftError").textContent=err.message;}
  });
  return {entries:key=>display.get(key)||[],page(d,month){
   const changed=!page||ymd(page)!==ymd(d)||month!==isMonth;
   page=d;isMonth=month;$("dayGoogle").hidden=month;
   if(changed&&token)load({force:true});
  }};
 }
 return {bind,index,makeUrl,ymd};
})();
