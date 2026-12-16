"use strict";
(() => {
 const HOME = "https://tychen2107.github.io/daily-journal/";
 let requestInstall = null;
 const install = document.getElementById("installDiary"), showShare = document.getElementById("shareDiary");
 const status = document.getElementById("pwaStatus"), installState = document.getElementById("pwaInstallState");
 window.addEventListener("beforeinstallprompt", e => {e.preventDefault();requestInstall=e;if(install)install.hidden=false;});
 window.addEventListener("appinstalled", () => {requestInstall=null;if(install)install.hidden=true;if(status)status.textContent="已加入主畫面。";});
 if (window.matchMedia("(display-mode: standalone)").matches || navigator.standalone === true) {
   if (installState) installState.textContent="目前正在使用已加入主畫面的網頁版。";
 }
 if (install) install.onclick = async () => {
   const prompt=requestInstall;if(!prompt)return;
   requestInstall=null;install.hidden=true;
   try{await prompt.prompt();const r=await prompt.userChoice;if(status)status.textContent=r.outcome==="accepted"?"已送出安裝。":"已取消安裝。你仍可從瀏覽器選單加入主畫面。";}
   catch{if(status)status.textContent="請從瀏覽器選單加入主畫面。";}
 };
 if (showShare) showShare.onclick = async () => {
   try {
    if(navigator.share){await navigator.share({title:"貼貼日曆",url:HOME});return;}
    if(navigator.clipboard){await navigator.clipboard.writeText(HOME);if(status)status.textContent="已複製網站網址，不會分享手帳內容。";return;}
   } catch(e) {if(e.name==="AbortError")return;}
   if(status)status.textContent="可以長按「貼貼日曆網址」複製連結。";
 };
 if (window.isSecureContext && "serviceWorker" in navigator) {
  navigator.serviceWorker.register("./sw.js",{scope:"./",updateViaCache:"none"})
   .catch(()=>{if(installState)installState.textContent="離線檔案尚未準備好，可以先使用網頁版。";});
 }
})();
