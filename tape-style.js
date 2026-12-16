"use strict";
const tapeStyle=(()=>{
const themes=[["all","全部主題"],["grid","線條格子"],["sky","天氣天空"],["fest","節慶"],["animal","動物"],["plants","花草"],["daily","日常小圖案"],["travel","旅行郵戳"]];
const styles=[["all","全部風格"],["jp","日式和風"],["kr","韓式手繪"],["us","美式塗鴉"],["eu","歐洲文藝"],["tw","台式復古"],["modern","現代簡約"]];
const oldThemes="grid plants sky grid plants animal grid plants animal grid sky animal daily sky daily daily grid daily grid grid grid grid grid sky grid grid grid grid grid sky grid sky grid grid sky sky plants animal animal plants plants daily sky sky plants daily plants plants fest sky fest fest fest fest grid grid daily sky sky grid".split(" ");
const fresh=[
 ["青海波","#e6ebeb","#4d7389","waves","grid","jp"],
 ["金線麻葉","#efe4cf","#a18555","hemp","grid","jp"],
 ["櫻吹雪","#f4e2e7","#b38894","sakura","plants","jp"],
 ["和風祭典扇","#f4e6d1","#9d5a53","fan","fest","jp"],
 ["富士山初雪","#ecede8","#73849b","mt","sky","jp"],
 ["奶油小熊","#f5e8d3","#9b7659","bear","animal","kr"],
 ["蜜桃奶油格","#f8e5df","#d2948d","check","grid","kr"],
 ["糖果愛心","#f5dce9","#bf829d","heart","daily","kr"],
 ["笑臉小棉雲","#e2ebf2","#829cb0","cloud","sky","kr"],
 ["草莓牛奶瓶","#f2e0e9","#b66e83","milk","daily","kr"],
 ["黑白棋盤街","#eeeae2","#4f4d50","check","grid","us"],
 ["薄荷滑板場","#def0e4","#507b72","skate","daily","us"],
 ["塗鴉星街","#e2dce9","#6c577d","graffiti","daily","us"],
 ["霓虹閃電","#354658","#f0d390","bolt","sky","us"],
 ["飛箭球場","#ede1d5","#a86d55","arrow","grid","us"],
 ["藍瓷花磚","#e8eef4","#5e7fa3","tile","plants","eu"],
 ["英倫電話亭","#f0dfdc","#a45053","phone","travel","eu"],
 ["巴黎航空郵件","#f2e5db","#9a655f","postmark","travel","eu"],
 ["絲帶小劇院","#f1e0e6","#aa7482","bow","daily","eu"],
 ["歐洲古書線","#f0e6d2","#9b8474","bookline","grid","eu"],
 ["茄芷袋條紋","#f2e4ce","#a87650","bag","grid","tw"],
 ["鐵窗花","#e1e9df","#648675","iron","grid","tw"],
 ["復古騎樓花磚","#eee1d2","#a97554","tile","plants","tw"],
 ["廟埕長燈","#efdbd3","#a95c4d","templelantern","fest","tw"],
 ["台灣藍白拖","#e4ebf2","#6584a0","sandal","daily","tw"],
 ["留白幾何","#e8edea","#6d8c85","geom","daily","modern"],
 ["灰藍細網格","#e7edef","#80949e","gridline","grid","modern"],
 ["日落半圓","#eee0d7","#a67b67","sunset","sky","modern"],
 ["霧白雙線","#ece7de","#8e8479","bookline","grid","modern"],
 ["點滴雨聲","#e0eaf3","#7396b2","rain","sky","modern"]
];
const natural=[
 ["靛青青海波・和紙","grid","jp"],["櫻花吹雪・和紙","plants","jp"],
 ["奶油小熊咖啡廳","animal","kr"],["紫色手帳塗鴉","daily","kr"],
 ["滑板棋盤街","grid","us"],["噴漆閃電","daily","us"],
 ["代爾夫特藍瓷","plants","eu"],["舊航空郵件","travel","eu"],
 ["台灣老宅彩花磚","plants","tw"],["磚紅鐵窗花","grid","tw"],
 ["中秋月兔","fest","jp"],["紅紗長燈串","fest","tw"]
];
const art={
 templelantern:'<path d="M15 8h12l3 6v17l-3 4H15l-3-4V14z" fill="currentColor" opacity=".68"/><path d="M15 8h12m-12 27h12m-6 1v5m-3-23h6m-6 4h6m-4-9v18m4-18v18" stroke="#edc476"/><path d="M19 5h4m-7 34h10"/>',

 waves:'<path d="M-10 31q10-16 20 0 10-16 20 0 10-16 20 0m-59-5q10-16 20 0 10-16 20 0 10-16 20 0m-58-5q10-16 20 0 10-16 20 0 10-16 20 0"/>',
 hemp:'<path d="M21 4 37 13v18L21 40 5 31V13zM21 4v36M5 13l32 18M5 31l32-18m-21 9L9 15m18 7 7-7m-13 4 9-9m-9 15 9 9m-9-9-8 9m8-15-8-9"/>',
 sakura:'<path d="M21 20Q8 10 14 7q6-4 8 7 6-10 11-5 3 4-7 10 12-1 11 6-1 6-12 1 5 11-2 12-7 1-5-11-9 8-12 2-3-5 9-9z" fill="currentColor" opacity=".68"/><circle cx="22" cy="23" r="2" fill="#fff7e9"/>',
 fan:'<path d="M21 36 5 13q16-16 32 0L21 36zm0 0L12 10m9 26V7m0 29L30 10M7 16q14-13 28 0"/>',
 mt:'<path d="M2 35 17 12l7-5 16 28z" fill="currentColor" opacity=".85"/><path d="m10 22 6 1 4-5 5 5 6-2-7-14-7 5z" fill="#fbf8ef" stroke="none"/>',
 bear:'<circle cx="11" cy="13" r="5" fill="#f7ecd7"/><circle cx="31" cy="13" r="5" fill="#f7ecd7"/><ellipse cx="21" cy="24" rx="14" ry="13" fill="#f4e4c9"/><path d="M15 22h.1m12 0h.1M18 29q3 3 6 0m-3-2v2"/>',
 check:'<path d="M2 5h12v12H2zm12 12h12v12H14zm12 12h12v12H26zm0-24h12v12H26zM2 29h12v12H2z" fill="currentColor" stroke="none"/>',
 heart:'<path d="M21 35C16 30 5 25 5 17c0-8 11-10 16-3 5-7 16-5 16 3 0 8-11 13-16 18z" fill="currentColor" opacity=".7"/><path d="M10 16q1-4 4-3" stroke="#fff3f3"/>',
 cloud:'<path d="M9 31a7 7 0 0 1-1-14 10 10 0 0 1 18-4q11-4 13 7 4 11-7 11z" fill="#fffaf1"/><path d="M15 22h.1m12 0h.1m-9 3q3 4 6 0"/>',
 milk:'<path d="M13 8h15v5l4 5v18H11V18l2-5z" fill="#fffaf2"/><path d="M12 21h19v9H12z" fill="currentColor" opacity=".45"/><path d="M13 13h15m-10 11 5 4 3-5"/>',
 skate:'<path d="M5 30q-1-5 4-6L30 13q5-4 8 0 2 4-3 7L13 33q-5 2-8-3z" fill="currentColor"/><circle cx="14" cy="34" r="3" fill="#f4efd6"/><circle cx="31" cy="24" r="3" fill="#f4efd6"/><path d="M15 26l16-10" stroke="#fff4de"/>',
 graffiti:'<path d="m19 5 4 13 12-7-7 12 11 9-14-4-5 12-3-12-13 2 9-8-5-12 10 8z"/><path d="m4 7 4 5m26 24 4 4M6 35l3 1"/>',
 bolt:'<path d="m23 4-13 21h11l-3 16 15-25H22z" fill="currentColor"/><path d="m6 10 5 4m23 15 5 4m-31 1 2 3"/>',
 arrow:'<path d="M2 13h24v-5l12 8-12 9v-5H2z" fill="currentColor"/><path d="M4 32h33m-23 0 4-4m-7 4-4 4"/>',
 tile:'<path d="M2 5h38v36H2zM21 7q1 10 10 15-9 5-10 17-1-12-10-17 9-5 10-15zM8 12l5 4m20-4-5 4M8 34l5-4m20 4-5-4"/>',
 phone:'<path d="M13 39V10Q13 5 21 4q8 1 8 6v29zm0-27h16m-14 3h12v19H15zm6 0v19m-6-13h12m-12 7h12"/>',
 postmark:'<circle cx="14" cy="21" r="10"/><circle cx="14" cy="21" r="7"/><path d="M23 15q5 3 9 0t7 0m-16 6q5 3 9 0t7 0m-16 6q5 3 9 0t7 0m-25-11v8m-3-4h6"/>',
 bow:'<path d="M20 19Q6 5 5 16q-1 10 15 5m3-2q13-14 14-3 1 10-14 5m-2-3q-4 0-3 5 2 4 6 0v-4zm-1 6-9 13 8-3m4-10 9 13-7-3"/>',
 bookline:'<path d="M2 9h37M2 12h37M2 33h37M2 36h37m-33-15 5-3 3 3-3 3zm10 1h17"/>',
 bag:'<path d="M0 6h42M0 16h42M0 26h42M0 36h42" stroke="#a16d58" stroke-width="6"/><path d="M0 11h42M0 31h42" stroke="#6e8e78" stroke-width="4"/><path d="M8 2v42m14-42v42m14-42v42" stroke="#f7e8c9" stroke-opacity=".65" stroke-width="1"/>',
 iron:'<path d="M4 6h34v34H4zm17 17c-9-18-20 1 0 0 20 1 9-18 0 0 9 18 20-1 0 0-20-1-9 18 0 0z"/>',
 lantern:'<path d="M11 13h20m-17 21h14m-7 0v8" fill="none"/><ellipse cx="21" cy="23" rx="11" ry="10" fill="currentColor" opacity=".72"/><ellipse cx="21" cy="23" rx="5" ry="10" stroke="#f3d2a8"/>',
 sandal:'<path d="M8 10q-1-5 6-6 7 0 7 6l-2 22q0 7-6 7t-6-7zm15 7q0-5 6-4 7 1 7 6l-1 15q-1 7-7 7-5-1-6-7z" fill="#f5f2e7"/><path d="m8 16 6-4 6 4m3 9 6-5 6 5" stroke-width="2.5"/>',
 geom:'<path d="M13 8a8 8 0 1 0 0 16 8 8 0 1 0 0-16zM28 9l10 16H18z" fill="currentColor" opacity=".5"/><path d="M4 34h33"/>',
 gridline:'<path d="M0 7h42M0 17h42M0 27h42M0 37h42M6 2v41M16 2v41M26 2v41M36 2v41" stroke-width="1"/>',
 sunset:'<path d="M8 27a13 13 0 0 1 26 0z" fill="currentColor" opacity=".65"/><path d="M3 27h36M8 33h26m-21 5h16"/>',
 rain:'<path d="M8 21q0-3 4-9 4 6 4 9a4 4 0 0 1-8 0zm16 13q0-3 4-9 4 6 4 9a4 4 0 1 1-8 0zm3-21q0-2 3-6 3 4 3 6a3 3 0 1 1-6 0z" fill="currentColor" opacity=".69"/>'
};
function graphic(bg,ink,motif){
 const svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 50"><defs><pattern id="a" width="42" height="44" patternUnits="userSpaceOnUse"><g fill="none" stroke-width="1.45" stroke-linejoin="round" stroke-linecap="round" stroke="'+ink+'" color="'+ink+'">'+art[motif]+'</g></pattern></defs><rect width="300" height="50" fill="'+bg+'"/><rect y="2" width="300" height="46" fill="url(#a)"/><path d="M0 1h300M0 49h300" stroke="'+ink+'" opacity=".24"/></svg>';
 return 'url("data:image/svg+xml,'+encodeURIComponent(svg)+'")';
}
const landmarks=[
 ["台北 101","#548274","TAIPEI","M14 35h20m-16 0v-5h12v5m-13-5v-5h14v5m-13-5v-5h12v5m-11-5v-5h10v5m-9-5v-4h8v4m-4-4V6"],
 ["東京鐵塔","#a96351","TOKYO","M15 35h18M17 35l3-10 4-15 4 15 3 10M24 10V6m-5 19h10m-12 5h14m-11-9h8m-8 9 7-5m-3-10 4 11m-5 0 5 4"],
 ["首爾宮門","#6a8785","SEOUL","M10 34h28M13 34v-7h22v7m-25-7q7-3 10-8h8q3 5 10 8zm8-8v-5h12v5m-15-5q6-3 8-6h2q2 4 8 6zm8 20v-5h2v5"],
 ["巴黎鐵塔","#85738c","PARIS","M12 35h24m-21 0 6-9 2-9 1-8 1 8 2 9 6 9m-15-8h12m-10-6h8m-8 14q4-9 8 0m-4-26V6"],
 ["英倫電話亭","#ae5854","LONDON","M13 35h22m-18 0V12q0-4 7-5 7 1 7 5v23zm0-21h14m-12 2h10v16H19zm5 0v16m-5-11h10m-10 5h10"],
 ["紐約自由女神","#5a827d","NEW YORK","M15 35h20m-17 0 2-14-3-6-3-7m10 12 1-9m2 7 7 7-3 4-5-4-2 10m-1-24 1-3 2 2 1-3 2 4m-16-4V7l-2-2h4L14 7v2"],
 ["阿姆斯特丹山牆屋","#a17b60","AMSTERDAM","M8 35h32M10 35V16h2v-3h3v-3h3v3h3v3h2v19m2 0V21l6-8 6 8v14m-23-15h4m-4 6h4m-4 6h4m11-7h4m-4 5h4"],
 ["雪梨歌劇院","#6788a3","SYDNEY","M8 35h32m-30-4q10-3 14-15 4 9 0 15 7-5 9-12 5 7 3 12H10zm4-5q-2-6-5-7 8 0 12 4m3 8q7-11 6-20 5 3 6 8"]
];
return {themes,styles,oldThemes,fresh,natural,graphic,landmarks};
})();
