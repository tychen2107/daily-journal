"use strict";
if(new URLSearchParams(location.search).has("native"))document.documentElement.dataset.diaryNativeApp="";
const $=id=>document.getElementById(id),page=$("page"),overlay=$("drawing"),decor=$("decor"),hi=$("highlight"),pen=$("pen");
const storeKey="ting-tape-diary-v1",svgNS="http://www.w3.org/2000/svg";
const colors={
 pen:[["墨藍","#314660"],["桂圓棕","#805848"],["苔綠","#48715b"],["莓果","#aa5367"],["紫藤","#776390"],["灰藍","#527a9d"],["炭黑","#323138"],["乾燥玫瑰","#a55772"],["磚紅","#9f4639"],["楓糖橘","#a55f36"],["芥末黃","#856722"],["深抹茶","#586638"],["孔雀綠","#267470"],["海島藍","#326c8f"],["葡萄紫","#573e76"],["冷霧灰","#696c79"]],
 marker:[["莓果粉","#ee8db0"],["奶油黃","#f4ce56"],["薄荷綠","#72c5a7"],["霧藍","#7eb8de"],["淡紫","#b69cdf"],["蜜桃","#edac77"],["珊瑚紅","#ef7e75"],["櫻花粉","#f1afc5"],["葡萄蘇打","#a18ce8"],["長春花藍","#919fef"],["冰河青","#74c9d6"],["酪梨綠","#a6bd69"],["嫩芽黃綠","#bed678"],["金盞橘","#ecad43"],["奶茶杏","#c9a985"],["丁香灰","#9c97ad"]]
};
colors.pen.push(...[["月光白","#ffffff"],["奶油米白","#fff2d5"],["霧銀藍","#d5e6fa"],["柔霧粉","#f5c8d8"],["淡薰衣紫","#e2d2f7"],["淺薄荷","#c4ebd7"],["香檳金","#f4d8a0"],["霜青","#bde8ed"]]);
colors.marker.push(...[["星光黃","#fff29a"],["晨曦粉","#ffaed3"],["冰晶藍","#b0dcff"],["薄荷亮綠","#a9efcc"],["霓霧紫","#ddc4ff"],["蜜杏橘","#ffd2a0"]]);
const words={
 mini:["晴天","晴時多雲","多雲","下雨","打雷","起風","雪花","月亮","雨傘","雨滴","粉愛心","空心愛心","雙愛心","笑臉星星","小閃光","流星","蝴蝶結","四葉草","小雛菊","氣球","完成","重要","鬧鐘","日期","音符","微笑","禮物","咖啡","信封","小葉子"],
 stickers:["歪頭山雀","三隻排排坐","飛行山雀","山雀抱小金庫","哈欠貓","圍巾柴犬","兩個腳印","賴床山雀","可頌","珍珠奶茶","飯糰","焦糖布丁","下雨的傘","紙飛機","藍行李箱","底片相機","奶油雛菊","春日櫻花","紅莓枝","笑臉雲","小金星","封蠟信","暖暖小屋","藍色手帳"],
 tape:["霧藍方格","奶油雛菊","白鴿藍天","淡紫波點","橄欖枝","山雀排排坐","抹茶格紋","春日櫻花","暖棕腳印","莓果格紋","白雲和藍天","貓掌排隊","霧藍手撕紙","小雨滴","蜜桃拱門","奶茶手撕紙","黃金小點","奶油票根"],
 stamps:["晴天章","多雲章","下雨章","起風章","晴間多雲章","雪花章","愛心章","星星章","完成章","重要章","開心章","音樂章"]
};
const {papers:originalPapers,frames,labelColors,presets,faces,tapes,tapeSvg,photoUrl}=diaryExtras;
const nextMaterials=diaryNextMaterials;
const releaseArt=typeof diaryRelease48==="object"?diaryRelease48:{tapes:[],stickers:[],notes:[]};
const next49=typeof diaryRelease49==="object"?diaryRelease49:{tapes:[],stickers:[],redraws:[]};
releaseArt.stickers.push(...next49.stickers);
releaseArt.tapes.push(...next49.tapes);
// qdaily-v1: anonymous 日常生活 category (stable pack-qdaily IDs)
releaseArt.stickers.push(...[{"group":"pack-qdaily","title":"今天很冷","category":"qdaily","series":"日常生活","file":"qdaily-01.webp","ratio":0.83633},{"group":"pack-qdaily","title":"今天很熱","category":"qdaily","series":"日常生活","file":"qdaily-02.webp","ratio":0.81475},{"group":"pack-qdaily","title":"等打卡","category":"qdaily","series":"日常生活","file":"qdaily-03.webp","ratio":0.94979},{"group":"pack-qdaily","title":"不小心買了","category":"qdaily","series":"日常生活","file":"qdaily-04.webp","ratio":0.81928},{"group":"pack-qdaily","title":"雨天回家","category":"qdaily","series":"日常生活","file":"qdaily-05.webp","ratio":0.80762},{"group":"pack-qdaily","title":"差點遲到","category":"qdaily","series":"日常生活","file":"qdaily-06.webp","ratio":0.85223},{"group":"pack-qdaily","title":"不小心熬夜","category":"qdaily","series":"日常生活","file":"qdaily-07.webp","ratio":0.96901},{"group":"pack-qdaily","title":"貼手帳","category":"qdaily","series":"日常生活","file":"qdaily-08.webp","ratio":0.91322},{"group":"pack-qdaily","title":"賴床","category":"qdaily","series":"日常生活","file":"qdaily-09.webp","ratio":1.0819},{"group":"pack-qdaily","title":"今日上山","category":"qdaily","series":"日常生活","file":"qdaily-10.webp","ratio":0.86853},{"group":"pack-qdaily","title":"今日下海","category":"qdaily","series":"日常生活","file":"qdaily-11.webp","ratio":1.1804},{"group":"pack-qdaily","title":"今晚練琴","category":"qdaily","series":"日常生活","file":"qdaily-12.webp","ratio":0.96607},{"group":"pack-qdaily","title":"下班碰杯","category":"qdaily","series":"日常生活","file":"qdaily-13.webp","ratio":1.05389},{"group":"pack-qdaily","title":"貓咪佔鍵盤","category":"qdaily","series":"日常生活","file":"qdaily-14.webp","ratio":1.079},{"group":"pack-qdaily","title":"趕著打卡","category":"qdaily","series":"日常生活","file":"qdaily-15.webp","ratio":1.10099},{"group":"pack-qdaily","title":"追垃圾車","category":"qdaily","series":"日常生活","file":"qdaily-16.webp","ratio":1.29604},{"group":"pack-qdaily","title":"按了鬧鐘還起不來","category":"qdaily","series":"日常生活","file":"qdaily-17.webp","ratio":2.04412},{"group":"pack-qdaily","title":"下班吃大餐","category":"qdaily","series":"日常生活","file":"qdaily-18.webp","ratio":0.98201},{"group":"pack-qdaily","title":"出門忘了鑰匙","category":"qdaily","series":"日常生活","file":"qdaily-19.webp","ratio":0.82374},{"group":"pack-qdaily","title":"不想吹頭髮","category":"qdaily","series":"日常生活","file":"qdaily-20.webp","ratio":0.79856},{"group":"pack-qdaily","title":"偷吃鹽酥雞","category":"qdaily","series":"日常生活","file":"qdaily-21.webp","ratio":0.82734},{"group":"pack-qdaily","title":"捷運差點睡過站","category":"qdaily","series":"日常生活","file":"qdaily-22.webp","ratio":0.79676},{"group":"pack-qdaily","title":"洗衣機吃掉一隻襪子","category":"qdaily","series":"日常生活","file":"qdaily-23.webp","ratio":0.88489},{"group":"pack-qdaily","title":"回家先攤五分鐘","category":"qdaily","series":"日常生活","file":"qdaily-24.webp","ratio":1.27231},{"group":"pack-qdaily","title":"托腮看窗外","category":"qdaily","series":"日常生活","file":"qdaily-25.webp","ratio":0.89029},{"group":"pack-qdaily","title":"咖啡廳聽歌喝奶茶","category":"qdaily","series":"日常生活","file":"qdaily-26.webp","ratio":1.04315},{"group":"pack-qdaily","title":"深夜便利商店","category":"qdaily","series":"日常生活","file":"qdaily-27.webp","ratio":0.98022},{"group":"pack-qdaily","title":"宵夜買到了","category":"qdaily","series":"日常生活","file":"qdaily-28.webp","ratio":0.97662},{"group":"pack-qdaily","title":"紙袋貓","category":"qdaily","series":"日常生活","file":"qdaily-29.webp","ratio":1.7375},{"group":"pack-qdaily","title":"橘貓伸爪","category":"qdaily","series":"日常生活","file":"qdaily-30.webp","ratio":1.02181},{"group":"pack-qdaily","title":"散步撿到的葉子","category":"qdaily","series":"日常生活","file":"qdaily-31.webp","ratio":0.82517},{"group":"pack-qdaily","title":"台式蛋餅","category":"qdaily","series":"日常生活","file":"qdaily-32.webp","ratio":1.28829},{"group":"pack-qdaily","title":"袋裝冰奶茶","category":"qdaily","series":"日常生活","file":"qdaily-33.webp","ratio":0.71205},{"group":"pack-qdaily","title":"曬太陽的柴犬","category":"qdaily","series":"日常生活","file":"qdaily-34.webp","ratio":1.41231},{"group":"pack-qdaily","title":"試筆試到手背上","category":"qdaily","series":"日常生活","file":"qdaily-35.webp","ratio":1.03154},{"group":"pack-qdaily","title":"聽演唱會","category":"qdaily","series":"日常生活","file":"qdaily-36.webp","ratio":0.84712},{"group":"pack-qdaily","title":"出國啦","category":"qdaily","series":"日常生活","file":"qdaily-37.webp","ratio":0.9946},{"group":"pack-qdaily","title":"機上看雲","category":"qdaily","series":"日常生活","file":"qdaily-38.webp","ratio":0.96583},{"group":"pack-qdaily","title":"回程行李箱關不起來","category":"qdaily","series":"日常生活","file":"qdaily-39.webp","ratio":0.84353}]);
// animal catalog v1: independent stable pack IDs
releaseArt.stickers.push(...[{"file":"sharkcat-01.webp","group":"pack-sharkcat","title":"鯊魚貓揮手","category":"cats","series":"鯊魚貓","origin":"","ratio":0.8722},{"file":"sharkcat-02.webp","group":"pack-sharkcat","title":"鯊魚貓趴趴","category":"cats","series":"鯊魚貓","origin":"","ratio":1.54795},{"file":"sharkcat-03.webp","group":"pack-sharkcat","title":"鯊魚貓趴著偷看","category":"cats","series":"鯊魚貓","origin":"","ratio":1.52288},{"file":"sharkcat-04.webp","group":"pack-sharkcat","title":"鯊魚貓抱小烏賊","category":"cats","series":"鯊魚貓","origin":"","ratio":0.87305},{"file":"sharkcat-05.webp","group":"pack-sharkcat","title":"鯨鯊貓抱小橘魚","category":"cats","series":"鯊魚貓","origin":"","ratio":0.92026},{"file":"sharkcat-06.webp","group":"pack-sharkcat","title":"虎鯨貓抱海龜","category":"cats","series":"鯊魚貓","origin":"","ratio":0.95506},{"file":"sharkcat-07.webp","group":"pack-sharkcat","title":"鯊魚貓扒邊探頭","category":"cats","series":"鯊魚貓","origin":"","ratio":1.57062},{"file":"four-eight-01.webp","group":"pack-four-eight","title":"四毛吃西瓜","category":"fairy-series","series":"四毛八毛","origin":"四毛八毛","ratio":0.86885},{"file":"four-eight-02.webp","group":"pack-four-eight","title":"八毛吃西瓜","category":"fairy-series","series":"四毛八毛","origin":"四毛八毛","ratio":0.88011},{"file":"four-eight-03.webp","group":"pack-four-eight","title":"四毛喝飲料","category":"fairy-series","series":"四毛八毛","origin":"四毛八毛","ratio":0.84658},{"file":"four-eight-04.webp","group":"pack-four-eight","title":"八毛張開手","category":"fairy-series","series":"四毛八毛","origin":"四毛八毛","ratio":0.90756},{"file":"four-eight-05.webp","group":"pack-four-eight","title":"四毛八毛一起喝","category":"fairy-series","series":"四毛八毛","origin":"四毛八毛","ratio":1.35},{"file":"four-eight-06.webp","group":"pack-four-eight","title":"四毛八毛貼貼","category":"fairy-series","series":"四毛八毛","origin":"四毛八毛","ratio":1.39198},{"file":"four-eight-07.webp","group":"pack-four-eight","title":"四毛隔格碰杯","category":"fairy-series","series":"四毛八毛","origin":"四毛八毛","ratio":1.05703},{"file":"four-eight-08.webp","group":"pack-four-eight","title":"八毛隔格碰杯","category":"fairy-series","series":"四毛八毛","origin":"四毛八毛","ratio":1.05905}]);
const release413={"stamp":[{"file":"stamp-murmur-01.webp","title":"忍不了一點","ratio":3.22581},{"file":"stamp-murmur-02.webp","title":"不小心買了","ratio":3.57143},{"file":"stamp-murmur-03.webp","title":"差點遲到","ratio":3.2967},{"file":"stamp-murmur-04.webp","title":"不小心熬夜","ratio":3.61446}],"sticker":[{"file":"bird-clockout-01.webp","title":"山雀盯時鐘","ratio":0.93165,"group":"pack-paper-night-birds","category":"birds","series":""},{"file":"bird-clockout-02.webp","title":"山雀叼包飛走","ratio":1.64985,"group":"pack-paper-night-birds","category":"birds","series":""},{"file":"bird-grid-01.webp","title":"扒格子山雀","ratio":0.6205,"group":"pack-paper-night-birds","category":"birds","series":""},{"file":"bird-grid-02.webp","title":"山雀腳印","ratio":1.16327,"group":"pack-paper-night-birds","category":"birds","series":""},{"file":"bird-grid-03.webp","title":"紅莓果","ratio":0.85135,"group":"pack-paper-night-birds","category":"birds","series":""},{"file":"bird-weather-01.webp","title":"圍巾山雀・今天很冷","ratio":1.25225,"group":"pack-paper-night-weather","category":"weather","series":""},{"file":"bird-weather-02.webp","title":"趴平山雀・今天很熱","ratio":2.19763,"group":"pack-paper-night-weather","category":"weather","series":""},{"file":"door-paw-413.webp","title":"門縫探爪","ratio":0.89568,"group":"pack-paper-night-cats","category":"cats","series":""},{"file":"slippers-413.webp","title":"奶油黃拖鞋","ratio":1.36946,"group":"pack-paper-night-daily","category":"daily","series":""},{"file":"late-bird-01.webp","title":"差點遲到・山雀穿鞋","ratio":1.48883,"group":"pack-paper-night-birds","category":"birds","series":""},{"file":"late-bird-02.webp","title":"差點遲到・灑出的咖啡","ratio":0.8128,"group":"pack-paper-night-birds","category":"birds","series":""},{"file":"late-bird-03.webp","title":"差點遲到・鑰匙","ratio":0.9419,"group":"pack-paper-night-birds","category":"birds","series":""},{"file":"laundry-01.webp","title":"洗完忘了收・曬衣繩","ratio":4.14286,"group":"pack-paper-night-daily","category":"daily","series":""},{"file":"laundry-02.webp","title":"洗完忘了收・綠條紋襪","ratio":0.65903,"group":"pack-paper-night-daily","category":"daily","series":""},{"file":"laundry-03.webp","title":"洗完忘了收・木衣夾","ratio":0.89804,"group":"pack-paper-night-daily","category":"daily","series":""},{"file":"laundry-04.webp","title":"洗完忘了收・藍格毛巾","ratio":1.1215,"group":"pack-paper-night-daily","category":"daily","series":""},{"file":"rain-home-01.webp","title":"玄關滴雨傘","ratio":0.71488,"group":"pack-paper-night-weather","category":"weather","series":""},{"file":"rain-home-02.webp","title":"雨天的小雨靴","ratio":1.20707,"group":"pack-paper-night-weather","category":"weather","series":""},{"file":"rain-home-03.webp","title":"雨窗指尖愛心","ratio":1.09204,"group":"pack-paper-night-weather","category":"weather","series":""},{"file":"rain-home-04.webp","title":"雨夜暖燈","ratio":0.91644,"group":"pack-paper-night-weather","category":"weather","series":""},{"file":"rain-home-05.webp","title":"回家門口墊","ratio":1.78033,"group":"pack-paper-night-weather","category":"weather","series":""},{"file":"rain-home-06.webp","title":"雨後水窪","ratio":1.82946,"group":"pack-paper-night-weather","category":"weather","series":""},{"file":"magnet-fridge-01.webp","title":"草莓磁鐵","ratio":0.8125,"group":"pack-paper-night-daily","category":"daily","series":""},{"file":"magnet-fridge-02.webp","title":"橙片磁鐵","ratio":1.0,"group":"pack-paper-night-daily","category":"daily","series":""},{"file":"magnet-fridge-03.webp","title":"貓掌磁鐵","ratio":0.91941,"group":"pack-paper-night-daily","category":"daily","series":""},{"file":"magnet-fridge-04.webp","title":"藍陶雛菊磁鐵","ratio":1.04943,"group":"pack-paper-night-daily","category":"daily","series":""}],"tape":[{"file":"washi-rain-413.webp","title":"雨天的濕腳印紙膠帶","ratio":9.09091,"theme":"sky","style":"kr","form":"standard","width":28},{"file":"washi-flower-413.webp","title":"雛菊兩端霧藍紙膠帶","ratio":7.18072,"theme":"plants","style":"kr","form":"standard","width":28}],"note":[{"file":"note-fridge-01.webp","title":"蜂蜜撕邊紙","ratio":0.89423,"id":"note-fridge-01","template":true},{"file":"note-fridge-02.webp","title":"霧藍格紋紙","ratio":0.90347,"id":"note-fridge-02","template":true},{"file":"note-fridge-03.webp","title":"蜜桃清單紙","ratio":0.87711,"id":"note-fridge-03","template":true},{"file":"note-fridge-04.webp","title":"燕麥捲角紙","ratio":0.86988,"id":"note-fridge-04","template":true},{"file":"cotton-emboss-01.webp","title":"淺茶棉紙","ratio":3.20652,"id":"cotton-emboss-01","template":true},{"file":"cotton-emboss-02.webp","title":"霧藍棉紙","ratio":3.29609,"id":"cotton-emboss-02","template":true},{"file":"cotton-emboss-03.webp","title":"鼠尾草棉紙","ratio":3.31461,"id":"cotton-emboss-03","template":true}]};
releaseArt.stickers.push(...release413.sticker);
releaseArt.notes.push(...release413.note);
// v0.82: append new stickers with immutable IDs and atlas crops.
releaseArt.stickers.push(...[{"group":"pack-ahua","title":"今天很冷","category":"qdaily","series":"日常生活","file":"art-v82-sticker-sheet-02.webp","ratio":0.81428571,"region":[1672,447,342,420,2048,2045]},{"group":"pack-ahua","title":"今天很熱","category":"qdaily","series":"日常生活","file":"art-v82-sticker-sheet-02.webp","ratio":1.05700713,"region":[1217,447,445,421,2048,2045]},{"group":"pack-ahua","title":"等打卡","category":"qdaily","series":"日常生活","file":"art-v82-sticker-sheet-04.webp","ratio":0.87989556,"region":[1227,405,337,383,2048,1996]},{"group":"pack-ahua","title":"不小心買了","category":"qdaily","series":"日常生活","file":"art-v82-sticker-sheet-03.webp","ratio":0.8510101,"region":[5,1256,337,396,2048,2048]},{"group":"pack-ahua","title":"雨天回家","category":"qdaily","series":"日常生活","file":"art-v82-sticker-sheet-03.webp","ratio":0.8725,"region":[1640,426,349,400,2048,2048]},{"group":"pack-ahua","title":"差點遲到","category":"qdaily","series":"日常生活","file":"art-v82-sticker-sheet-03.webp","ratio":0.91842105,"region":[380,1662,349,380,2048,2048]},{"group":"pack-ahua","title":"不小心熬夜","category":"qdaily","series":"日常生活","file":"art-v82-sticker-sheet-04.webp","ratio":0.93005181,"region":[1191,5,359,386,2048,1996]},{"group":"pack-ahua","title":"貼手帳","category":"qdaily","series":"日常生活","file":"art-v82-sticker-sheet-04.webp","ratio":0.87080103,"region":[844,5,337,387,2048,1996]},{"group":"pack-ahua","title":"賴床","category":"qdaily","series":"日常生活","file":"art-v82-sticker-sheet-04.webp","ratio":1.02617801,"region":[5,801,392,382,2048,1996]},{"group":"pack-ahua","title":"今日上山","category":"qdaily","series":"日常生活","file":"art-v82-sticker-sheet-02.webp","ratio":0.87228916,"region":[414,1312,362,415,2048,2045]},{"group":"pack-ahua","title":"今日下海","category":"qdaily","series":"日常生活","file":"art-v82-sticker-sheet-03.webp","ratio":1.06716418,"region":[5,844,429,402,2048,2048]},{"group":"pack-ahua","title":"認真打電腦","category":"qdaily","series":"日常生活","file":"art-v82-sticker-sheet-01.webp","ratio":1.06430155,"region":[5,973,480,451,2048,2033]},{"group":"pack-ahua","title":"下班喝一杯","category":"qdaily","series":"日常生活","file":"art-v82-sticker-sheet-02.webp","ratio":0.98806683,"region":[797,882,414,419,2048,2045]},{"group":"pack-ahua","title":"貓咪佔鍵盤","category":"qdaily","series":"日常生活","file":"art-v82-sticker-sheet-02.webp","ratio":1.05811138,"region":[1173,1312,437,413,2048,2045]},{"group":"pack-ahua","title":"趕著打卡","category":"qdaily","series":"日常生活","file":"art-v82-sticker-sheet-03.webp","ratio":1.043257,"region":[352,1256,410,393,2048,2048]},{"group":"pack-ahua","title":"追垃圾車","category":"qdaily","series":"日常生活","file":"art-v82-sticker-sheet-04.webp","ratio":1.05483029,"region":[1574,405,404,383,2048,1996]},{"group":"pack-ahua","title":"按了鬧鐘還起不來","category":"qdaily","series":"日常生活","file":"art-v82-sticker-sheet-03.webp","ratio":1.04146341,"region":[420,5,427,410,2048,2048]},{"group":"pack-ahua","title":"下班吃火鍋","category":"qdaily","series":"日常生活","file":"art-v82-sticker-sheet-02.webp","ratio":0.95913462,"region":[5,1312,399,416,2048,2045]},{"group":"pack-ahua","title":"出門忘了鑰匙","category":"qdaily","series":"日常生活","file":"art-v82-sticker-sheet-04.webp","ratio":0.87798408,"region":[407,801,331,377,2048,1996]},{"group":"pack-ahua","title":"吹頭髮","category":"qdaily","series":"日常生活","file":"art-v82-sticker-sheet-03.webp","ratio":0.95800525,"region":[5,1662,365,381,2048,2048]},{"group":"pack-ahua","title":"偷吃鹽酥雞","category":"qdaily","series":"日常生活","file":"art-v82-sticker-sheet-03.webp","ratio":0.76861702,"region":[1728,5,289,376,2048,2048]},{"group":"pack-ahua","title":"捷運差點睡過站","category":"qdaily","series":"日常生活","file":"art-v82-sticker-sheet-04.webp","ratio":0.89037433,"region":[1113,801,333,374,2048,1996]},{"group":"pack-ahua","title":"陽台曬衣服","category":"qdaily","series":"日常生活","file":"art-v82-sticker-sheet-01.webp","ratio":1.03004292,"region":[495,495,480,466,2048,2033]},{"group":"pack-ahua","title":"回家先攤五分鐘","category":"qdaily","series":"日常生活","file":"art-v82-sticker-sheet-01.webp","ratio":1.00680272,"region":[5,1434,444,441,2048,2033]},{"group":"pack-ahua","title":"托腮看窗外","category":"qdaily","series":"日常生活","file":"art-v82-sticker-sheet-04.webp","ratio":0.94818653,"region":[1560,5,366,386,2048,1996]},{"group":"pack-ahua","title":"咖啡廳聽歌喝奶茶","category":"qdaily","series":"日常生活","file":"art-v82-sticker-sheet-04.webp","ratio":0.98704663,"region":[5,405,381,386,2048,1996]},{"group":"pack-ahua","title":"宵夜買到了","category":"qdaily","series":"日常生活","file":"art-v82-sticker-sheet-03.webp","ratio":1.00995025,"region":[444,844,406,402,2048,2048]},{"group":"pack-ahua","title":"試筆試到手背上","category":"qdaily","series":"日常生活","file":"art-v82-sticker-sheet-04.webp","ratio":0.99152542,"region":[1520,1576,351,354,2048,1996]},{"group":"pack-ahua","title":"聽演唱會","category":"qdaily","series":"日常生活","file":"art-v82-sticker-sheet-04.webp","ratio":1.01960784,"region":[785,1576,364,357,2048,1996]},{"group":"pack-ahua","title":"出國啦","category":"qdaily","series":"日常生活","file":"art-v82-sticker-sheet-01.webp","ratio":1.00208768,"region":[901,5,480,479,2048,2033]},{"group":"pack-ahua","title":"機上看日出","category":"qdaily","series":"日常生活","file":"art-v82-sticker-sheet-01.webp","ratio":1.03448276,"region":[985,495,480,464,2048,2033]},{"group":"pack-ahua","title":"行李箱塞爆","category":"qdaily","series":"日常生活","file":"art-v82-sticker-sheet-03.webp","ratio":0.85,"region":[739,1662,323,380,2048,2048]},{"group":"pack-ahua","title":"旅行留影","category":"qdaily","series":"日常生活","file":"art-v82-sticker-sheet-01.webp","ratio":0.51145038,"region":[1765,5,201,393,2048,2033]},{"group":"pack-ahua","title":"今天吃冰淇淋","category":"qdaily","series":"日常生活","file":"art-v82-sticker-sheet-03.webp","ratio":0.93846154,"region":[1122,1256,366,390,2048,2048]},{"group":"pack-ahua","title":"旅行拍照","category":"qdaily","series":"日常生活","file":"art-v82-sticker-sheet-04.webp","ratio":1.07377049,"region":[1111,1193,393,366,2048,1996]},{"group":"pack-ahua","title":"睡衣喝熱飲","category":"qdaily","series":"日常生活","file":"art-v82-sticker-sheet-04.webp","ratio":1.04032258,"region":[364,1193,387,372,2048,1996]},{"group":"pack-ahua","title":"行李箱拉不上","category":"qdaily","series":"日常生活","file":"art-v82-sticker-sheet-02.webp","ratio":1.12412178,"region":[924,5,480,427,2048,2045]},{"group":"pack-daily-duo","title":"咖啡聊是非","category":"qdaily","series":"日常生活","file":"art-v82-sticker-sheet-01.webp","ratio":1.10599078,"region":[877,1434,480,434,2048,2033]},{"group":"pack-daily-duo","title":"開心喝飲料","category":"qdaily","series":"日常生活","file":"art-v82-sticker-sheet-02.webp","ratio":1.11111111,"region":[5,5,480,432,2048,2045]},{"group":"pack-daily-new","title":"今天吃冰淇淋","category":"qdaily","series":"日常生活","file":"art-v82-sticker-sheet-01.webp","ratio":0.875,"region":[5,5,420,480,2048,2033]},{"group":"pack-daily-new","title":"今天吃刨冰","category":"qdaily","series":"日常生活","file":"art-v82-sticker-sheet-01.webp","ratio":0.95,"region":[435,5,456,480,2048,2033]},{"group":"pack-daily-new","title":"戰利品怎麼塞","category":"qdaily","series":"日常生活","file":"art-v82-sticker-sheet-05.webp","ratio":1.42433234,"region":[391,5,480,337,2048,1619]},{"group":"pack-sanrio-winter","title":"KT・麵包紙袋","category":"fairy-series","series":"三麗鷗","file":"art-v82-sticker-sheet-04.webp","ratio":0.83646113,"origin":"三麗鷗","region":[1456,801,312,373,2048,1996]},{"group":"pack-sanrio-winter","title":"KT・插花","category":"fairy-series","series":"三麗鷗","file":"art-v82-sticker-sheet-04.webp","ratio":0.91891892,"origin":"三麗鷗","region":[761,1193,340,370,2048,1996]},{"group":"pack-sanrio-winter","title":"KT・草莓腳踏車","category":"fairy-series","series":"三麗鷗","file":"art-v82-sticker-sheet-03.webp","ratio":0.89182058,"origin":"三麗鷗","region":[1414,1662,338,379,2048,2048]},{"group":"pack-sanrio-winter","title":"美樂蒂・寫信","category":"fairy-series","series":"三麗鷗","file":"art-v82-sticker-sheet-04.webp","ratio":0.94414894,"origin":"三麗鷗","region":[748,801,355,376,2048,1996]},{"group":"pack-sanrio-winter","title":"美樂蒂・草莓椅喝茶","category":"fairy-series","series":"三麗鷗","file":"art-v82-sticker-sheet-04.webp","ratio":0.93565684,"origin":"三麗鷗","region":[5,1193,349,373,2048,1996]},{"group":"pack-sanrio-winter","title":"美樂蒂・蕾絲傘","category":"fairy-series","series":"三麗鷗","file":"art-v82-sticker-sheet-03.webp","ratio":0.87368421,"origin":"三麗鷗","region":[1072,1662,332,380,2048,2048]},{"group":"pack-sanrio-winter","title":"庫洛米・月亮抱熊","category":"fairy-series","series":"三麗鷗","file":"art-v82-sticker-sheet-04.webp","ratio":0.98319328,"origin":"三麗鷗","region":[1159,1576,351,357,2048,1996]},{"group":"pack-sanrio-winter","title":"庫洛米・閱讀","category":"fairy-series","series":"三麗鷗","file":"art-v82-sticker-sheet-04.webp","ratio":1.00554017,"origin":"三麗鷗","region":[5,1576,363,361,2048,1996]},{"group":"pack-sanrio-winter","title":"庫洛米・遊戲手把","category":"fairy-series","series":"三麗鷗","file":"art-v82-sticker-sheet-05.webp","ratio":1.11246201,"origin":"三麗鷗","region":[1281,5,366,329,2048,1619]},{"group":"pack-sanrio-winter","title":"大耳狗・雲端飛行","category":"fairy-series","series":"三麗鷗","file":"art-v82-sticker-sheet-05.webp","ratio":1.13707165,"origin":"三麗鷗","region":[5,359,365,321,2048,1619]},{"group":"pack-sanrio-winter","title":"大耳狗・抱枕午睡","category":"fairy-series","series":"三麗鷗","file":"art-v82-sticker-sheet-05.webp","ratio":1.53284672,"origin":"三麗鷗","region":[1048,1333,420,274,2048,1619]},{"group":"pack-sanrio-winter","title":"大耳狗・藍色茶杯","category":"fairy-series","series":"三麗鷗","file":"art-v82-sticker-sheet-05.webp","ratio":1.1588785,"origin":"三麗鷗","region":[380,359,372,321,2048,1619]},{"group":"pack-dimoo-winter","title":"DIMOO・金黃星燈","category":"fairy-series","series":"泡泡瑪特","file":"art-v82-sticker-sheet-03.webp","ratio":0.86956522,"origin":"泡泡瑪特","region":[772,1256,340,391,2048,2048]},{"group":"pack-dimoo-winter","title":"DIMOO・月亮睡夢","category":"fairy-series","series":"泡泡瑪特","file":"art-v82-sticker-sheet-04.webp","ratio":1.17142857,"origin":"泡泡瑪特","region":[396,405,451,385,2048,1996]},{"group":"pack-dimoo-winter","title":"DIMOO・小旅行","category":"fairy-series","series":"泡泡瑪特","file":"art-v82-sticker-sheet-03.webp","ratio":0.86138614,"origin":"泡泡瑪特","region":[856,426,348,404,2048,2048]},{"group":"pack-dimoo-winter","title":"DIMOO・薰衣草星毯","category":"fairy-series","series":"泡泡瑪特","file":"art-v82-sticker-sheet-03.webp","ratio":1.02970297,"origin":"泡泡瑪特","region":[1214,426,416,404,2048,2048]},{"group":"pack-dimoo-winter","title":"DIMOO・薄荷雨傘","category":"fairy-series","series":"泡泡瑪特","file":"art-v82-sticker-sheet-02.webp","ratio":0.94562648,"origin":"泡泡瑪特","region":[807,447,400,423,2048,2045]},{"group":"pack-dimoo-winter","title":"DIMOO・粉紅蘑菇","category":"fairy-series","series":"泡泡瑪特","file":"art-v82-sticker-sheet-03.webp","ratio":1.00985222,"origin":"泡泡瑪特","region":[436,426,410,406,2048,2048]},{"group":"pack-dimoo-winter","title":"DIMOO・小飛機","category":"fairy-series","series":"泡泡瑪特","file":"art-v82-sticker-sheet-02.webp","ratio":0.9744186,"origin":"泡泡瑪特","region":[495,5,419,430,2048,2045]},{"group":"pack-dimoo-winter","title":"DIMOO・熱可可","category":"fairy-series","series":"泡泡瑪特","file":"art-v82-sticker-sheet-02.webp","ratio":0.89761905,"origin":"泡泡瑪特","region":[5,882,377,420,2048,2045]},{"group":"pack-dimoo-winter","title":"DIMOO・冬夜燈","category":"fairy-series","series":"泡泡瑪特","file":"art-v82-sticker-sheet-02.webp","ratio":0.93647059,"origin":"泡泡瑪特","region":[5,447,398,425,2048,2045]},{"group":"pack-skullpanda-winter","title":"SKULLPANDA・月亮收藏","category":"fairy-series","series":"泡泡瑪特","file":"art-v82-sticker-sheet-02.webp","ratio":0.86091127,"origin":"泡泡瑪特","region":[1647,882,359,417,2048,2045]},{"group":"pack-skullpanda-winter","title":"SKULLPANDA・暗紅玫瑰","category":"fairy-series","series":"泡泡瑪特","file":"art-v82-sticker-sheet-02.webp","ratio":0.94047619,"origin":"泡泡瑪特","region":[392,882,395,420,2048,2045]},{"group":"pack-skullpanda-winter","title":"SKULLPANDA・午夜茶會","category":"fairy-series","series":"泡泡瑪特","file":"art-v82-sticker-sheet-02.webp","ratio":0.91062802,"origin":"泡泡瑪特","region":[786,1312,377,414,2048,2045]},{"group":"pack-skullpanda-winter","title":"SKULLPANDA・冰晶","category":"fairy-series","series":"泡泡瑪特","file":"art-v82-sticker-sheet-01.webp","ratio":0.81081081,"origin":"泡泡瑪特","region":[1300,973,360,444,2048,2033]},{"group":"pack-skullpanda-winter","title":"SKULLPANDA・假面舞會","category":"fairy-series","series":"泡泡瑪特","file":"art-v82-sticker-sheet-01.webp","ratio":0.93363844,"origin":"泡泡瑪特","region":[459,1434,408,437,2048,2033]},{"group":"pack-skullpanda-winter","title":"SKULLPANDA・珍珠貝殼","category":"fairy-series","series":"泡泡瑪特","file":"art-v82-sticker-sheet-02.webp","ratio":0.90566038,"origin":"泡泡瑪特","region":[413,447,384,424,2048,2045]},{"group":"pack-skullpanda-winter","title":"SKULLPANDA・紫霧夢境","category":"fairy-series","series":"泡泡瑪特","file":"art-v82-sticker-sheet-01.webp","ratio":0.94407159,"origin":"泡泡瑪特","region":[495,973,422,447,2048,2033]},{"group":"pack-skullpanda-winter","title":"SKULLPANDA・黑白琴鍵","category":"fairy-series","series":"泡泡瑪特","file":"art-v82-sticker-sheet-01.webp","ratio":0.76631579,"origin":"泡泡瑪特","region":[1391,5,364,475,2048,2033]},{"group":"pack-skullpanda-winter","title":"SKULLPANDA・森林飛蛾","category":"fairy-series","series":"泡泡瑪特","file":"art-v82-sticker-sheet-01.webp","ratio":0.91594828,"origin":"泡泡瑪特","region":[1475,495,425,464,2048,2033]},{"group":"pack-dimoo-faces","title":"DIMOO・開心","category":"fairy-series","series":"泡泡瑪特","file":"art-v82-sticker-sheet-05.webp","ratio":1.18794326,"origin":"泡泡瑪特","region":[1706,1014,335,282,2048,1619]},{"group":"pack-dimoo-faces","title":"DIMOO・眨眼","category":"fairy-series","series":"泡泡瑪特","file":"art-v82-sticker-sheet-05.webp","ratio":1.19572954,"origin":"泡泡瑪特","region":[5,1333,336,281,2048,1619]},{"group":"pack-dimoo-faces","title":"DIMOO・驚訝","category":"fairy-series","series":"泡泡瑪特","file":"art-v82-sticker-sheet-05.webp","ratio":1.19928826,"origin":"泡泡瑪特","region":[351,1333,337,281,2048,1619]},{"group":"pack-dimoo-faces","title":"DIMOO・委屈","category":"fairy-series","series":"泡泡瑪特","file":"art-v82-sticker-sheet-05.webp","ratio":1.21863799,"origin":"泡泡瑪特","region":[698,1333,340,279,2048,1619]},{"group":"pack-dimoo-faces","title":"DIMOO・生氣","category":"fairy-series","series":"泡泡瑪特","file":"art-v82-sticker-sheet-02.webp","ratio":1.18815331,"origin":"泡泡瑪特","region":[976,1738,341,287,2048,2045]},{"group":"pack-dimoo-faces","title":"DIMOO・睡著","category":"fairy-series","series":"泡泡瑪特","file":"art-v82-sticker-sheet-03.webp","ratio":1.20906801,"origin":"泡泡瑪特","region":[1350,844,480,397,2048,2048]},{"group":"pack-dimoo-faces","title":"DIMOO・紫色微笑","category":"fairy-series","series":"泡泡瑪特","file":"art-v82-sticker-sheet-03.webp","ratio":1.20300752,"origin":"泡泡瑪特","region":[860,844,480,399,2048,2048]},{"group":"pack-skullpanda-faces","title":"SKULLPANDA・眨眼","category":"fairy-series","series":"泡泡瑪特","file":"art-v82-sticker-sheet-05.webp","ratio":1.16451613,"origin":"泡泡瑪特","region":[748,690,361,310,2048,1619]},{"group":"pack-skullpanda-faces","title":"SKULLPANDA・微笑","category":"fairy-series","series":"泡泡瑪特","file":"art-v82-sticker-sheet-05.webp","ratio":1.17096774,"origin":"泡泡瑪特","region":[1119,690,363,310,2048,1619]},{"group":"pack-skullpanda-faces","title":"SKULLPANDA・驚訝","category":"fairy-series","series":"泡泡瑪特","file":"art-v82-sticker-sheet-05.webp","ratio":1.16129032,"origin":"泡泡瑪特","region":[1492,690,360,310,2048,1619]},{"group":"pack-skullpanda-faces","title":"SKULLPANDA・傲嬌","category":"fairy-series","series":"泡泡瑪特","file":"art-v82-sticker-sheet-05.webp","ratio":1.1474359,"origin":"泡泡瑪特","region":[380,690,358,312,2048,1619]},{"group":"pack-skullpanda-faces","title":"SKULLPANDA・害羞","category":"fairy-series","series":"泡泡瑪特","file":"art-v82-sticker-sheet-05.webp","ratio":1.13015873,"origin":"泡泡瑪特","region":[1464,359,356,315,2048,1619]},{"group":"pack-skullpanda-faces","title":"SKULLPANDA・閉眼","category":"fairy-series","series":"泡泡瑪特","file":"art-v82-sticker-sheet-05.webp","ratio":1.16242038,"origin":"泡泡瑪特","region":[5,690,365,314,2048,1619]},{"group":"pack-cats-extra","title":"橘貓翻肚肚","category":"cats","series":"貓咪","file":"art-v82-sticker-sheet-02.webp","ratio":0.96357616,"region":[5,1738,291,302,2048,2045]},{"group":"pack-cats-extra","title":"賓士貓門後偷看","category":"cats","series":"貓咪","file":"art-v82-sticker-sheet-01.webp","ratio":0.86868687,"region":[1777,1434,258,297,2048,2033]},{"group":"pack-cats-extra","title":"布偶貓抓鞋帶","category":"cats","series":"貓咪","file":"art-v82-sticker-sheet-05.webp","ratio":1.07142857,"region":[346,1014,330,308,2048,1619]},{"group":"pack-cats-extra","title":"三花貓小窩","category":"cats","series":"貓咪","file":"art-v82-sticker-sheet-05.webp","ratio":0.99691358,"region":[1657,5,323,324,2048,1619]},{"group":"pack-cats-extra","title":"虎斑貓舔爪","category":"cats","series":"貓咪","file":"art-v82-sticker-sheet-05.webp","ratio":0.97507788,"region":[762,359,313,321,2048,1619]},{"group":"pack-cats-extra","title":"黑貓嚇到泡泡","category":"cats","series":"貓咪","file":"art-v82-sticker-sheet-02.webp","ratio":1.03010033,"region":[306,1738,308,299,2048,2045]},{"group":"pack-cats-extra","title":"摺耳貓抱小鳥玩偶","category":"cats","series":"貓咪","file":"art-v82-sticker-sheet-02.webp","ratio":1.07394366,"region":[1666,1738,305,284,2048,2045]},{"group":"pack-cats-extra","title":"橘貓賓士碰額頭","category":"cats","series":"貓咪","file":"art-v82-sticker-sheet-02.webp","ratio":1.17525773,"region":[624,1738,342,291,2048,2045]},{"group":"pack-dogs-extra","title":"柴犬翻肚討摸","category":"dogs","series":"狗狗腳印","file":"art-v82-sticker-sheet-05.webp","ratio":1.00653595,"region":[1388,1014,308,306,2048,1619]},{"group":"pack-dogs-extra","title":"赤柴摸摸頭","category":"dogs","series":"狗狗腳印","file":"art-v82-sticker-sheet-05.webp","ratio":1.153125,"region":[1085,359,369,320,2048,1619]},{"group":"pack-dogs-extra","title":"臘腸套襪子","category":"dogs","series":"狗狗腳印","file":"art-v82-sticker-sheet-02.webp","ratio":1.14634146,"region":[1327,1738,329,287,2048,2045]},{"group":"pack-dogs-extra","title":"瑪爾濟斯窗邊吹風","category":"dogs","series":"狗狗腳印","file":"art-v82-sticker-sheet-05.webp","ratio":1.07119741,"region":[5,1014,331,309,2048,1619]},{"group":"pack-dogs-extra","title":"柯基落葉鼻尖","category":"dogs","series":"狗狗腳印","file":"art-v82-sticker-sheet-03.webp","ratio":0.89576547,"region":[1762,1662,275,307,2048,2048]},{"group":"pack-dogs-extra","title":"黃金獵犬踩水","category":"dogs","series":"狗狗腳印","file":"art-v82-sticker-sheet-05.webp","ratio":1.13355049,"region":[686,1014,348,307,2048,1619]},{"group":"pack-dogs-extra","title":"黑柴邀請玩耍","category":"dogs","series":"狗狗腳印","file":"art-v82-sticker-sheet-05.webp","ratio":1.08794788,"region":[1044,1014,334,307,2048,1619]},{"group":"pack-dogs-extra","title":"博美聞花","category":"dogs","series":"狗狗腳印","file":"art-v82-sticker-sheet-05.webp","ratio":1.20437956,"region":[1478,1333,330,274,2048,1619]},{"group":"pack-birds-extra","title":"山雀望遠鏡","category":"birds","series":"山雀","file":"art-v82-sticker-sheet-04.webp","ratio":0.9375,"region":[857,405,360,384,2048,1996]},{"group":"pack-birds-extra","title":"雙雀共用圍巾","category":"birds","series":"山雀","file":"art-v82-sticker-sheet-03.webp","ratio":1.03333333,"region":[1498,1256,403,390,2048,2048]},{"group":"pack-birds-extra","title":"背包山雀小旅行","category":"birds","series":"山雀","file":"art-v82-sticker-sheet-04.webp","ratio":1.10277778,"region":[378,1576,397,360,2048,1996]},{"group":"pack-travel-extra","title":"黃昏車站","category":"travel","series":"交通旅行","file":"art-v82-sticker-sheet-03.webp","ratio":1.02205882,"region":[1301,5,417,408,2048,2048]},{"group":"pack-travel-extra","title":"草地海岸燈塔","category":"travel","series":"交通旅行","file":"art-v82-sticker-sheet-03.webp","ratio":1.03186275,"region":[5,426,421,408,2048,2048]},{"group":"pack-travel-extra","title":"春櫻紅橋","category":"travel","series":"交通旅行","file":"art-v82-sticker-sheet-03.webp","ratio":1.06112469,"region":[857,5,434,409,2048,2048]},{"group":"pack-travel-extra","title":"櫻花富士山人孔蓋","category":"travel","series":"交通旅行","file":"art-v82-sticker-sheet-02.webp","ratio":0.99756691,"region":[1620,1312,410,411,2048,2045]},{"group":"pack-travel-extra","title":"旅行護照收納夾","category":"travel","series":"交通旅行","file":"art-v82-sticker-sheet-04.webp","ratio":1.00257069,"region":[444,5,390,389,2048,1996]},{"group":"pack-daily-extra","title":"紫藤藍窗","category":"daily","series":"手帳日常","file":"art-v82-sticker-sheet-02.webp","ratio":0.9928401,"region":[1221,882,416,419,2048,2045]},{"group":"pack-daily-extra","title":"山雀刺繡框","category":"daily","series":"手帳日常","file":"art-v82-sticker-sheet-02.webp","ratio":0.91784038,"region":[1414,5,391,426,2048,2045]},{"group":"pack-daily-extra","title":"復古風景底片","category":"daily","series":"手帳日常","file":"art-v82-sticker-sheet-05.webp","ratio":1.15727003,"region":[881,5,390,337,2048,1619]},{"group":"pack-daily-extra","title":"古董香水噴瓶","category":"daily","series":"手帳日常","file":"art-v82-sticker-sheet-03.webp","ratio":0.98540146,"region":[5,5,405,411,2048,2048]},{"group":"pack-food-extra","title":"紅豆鯛魚燒","category":"food","series":"食物飲料","file":"art-v82-sticker-sheet-05.webp","ratio":1.09302326,"region":[5,5,376,344,2048,1619]},{"group":"pack-food-extra","title":"水果三明治","category":"food","series":"食物飲料","file":"art-v82-sticker-sheet-04.webp","ratio":1.1,"region":[5,5,429,390,2048,1996]},{"group":"pack-food-extra","title":"紅豆車輪餅","category":"food","series":"食物飲料","file":"art-v82-sticker-sheet-04.webp","ratio":1.12295082,"region":[1514,1193,411,366,2048,1996]},{"group":"pack-plants-extra","title":"金色含羞草花束","category":"plants","series":"花草四季","file":"art-v82-sticker-sheet-01.webp","ratio":0.92378753,"region":[1367,1434,400,433,2048,2033]},{"group":"pack-plants-extra","title":"鈴蘭","category":"plants","series":"花草四季","file":"art-v82-sticker-sheet-01.webp","ratio":0.8261851,"region":[1670,973,366,443,2048,2033]},{"group":"pack-plants-extra","title":"玻璃罩小多肉","category":"plants","series":"花草四季","file":"art-v82-sticker-sheet-01.webp","ratio":0.81573034,"region":[927,973,363,445,2048,2033]},{"group":"pack-onsen-extra","title":"楓葉露天溫泉","category":"travel","series":"交通旅行","file":"art-v82-sticker-sheet-01.webp","ratio":1.02564103,"region":[5,495,480,468,2048,2033]},{"group":"pack-marks-cute","title":"玫瑰細絲帶","category":"marks","series":"可愛符號","file":"art-v82-sticker-sheet-01.webp","ratio":1.19008264,"region":[1545,1885,144,121,2048,2033]},{"group":"pack-marks-cute","title":"紫格蝴蝶結","category":"marks","series":"可愛符號","file":"art-v82-sticker-sheet-01.webp","ratio":1.19008264,"region":[1699,1885,144,121,2048,2033]},{"group":"pack-marks-cute","title":"蜂蜜細蝴蝶結","category":"marks","series":"可愛符號","file":"art-v82-sticker-sheet-02.webp","ratio":1.53191489,"region":[1815,5,144,94,2048,2045]},{"group":"pack-marks-cute","title":"雙心星芒","category":"marks","series":"可愛符號","file":"art-v82-sticker-sheet-01.webp","ratio":1.18032787,"region":[1391,1885,144,122,2048,2033]},{"group":"pack-marks-cute","title":"奶油點點心","category":"marks","series":"可愛符號","file":"art-v82-sticker-sheet-01.webp","ratio":1.16129032,"region":[1237,1885,144,124,2048,2033]},{"group":"pack-marks-cute","title":"金藍閃閃","category":"marks","series":"可愛符號","file":"art-v82-sticker-sheet-01.webp","ratio":1.02857143,"region":[159,1885,144,140,2048,2033]},{"group":"pack-marks-cute","title":"三色小星","category":"marks","series":"可愛符號","file":"art-v82-sticker-sheet-01.webp","ratio":1.07462687,"region":[621,1885,144,134,2048,2033]},{"group":"pack-marks-cute","title":"月亮星光","category":"marks","series":"可愛符號","file":"art-v82-sticker-sheet-01.webp","ratio":0.92361111,"region":[1910,495,133,144,2048,2033]},{"group":"pack-marks-cute","title":"粉色小花","category":"marks","series":"可愛符號","file":"art-v82-sticker-sheet-01.webp","ratio":1.125,"region":[929,1885,144,128,2048,2033]},{"group":"pack-marks-cute","title":"藍紫雙花","category":"marks","series":"可愛符號","file":"art-v82-sticker-sheet-01.webp","ratio":1.00699301,"region":[5,1885,144,143,2048,2033]},{"group":"pack-marks-cute","title":"小花勾勾","category":"marks","series":"可愛符號","file":"art-v82-sticker-sheet-01.webp","ratio":1.09923664,"region":[775,1885,144,131,2048,2033]},{"group":"pack-marks-cute","title":"粉紅圈勾","category":"marks","series":"可愛符號","file":"art-v82-sticker-sheet-01.webp","ratio":1.06666667,"region":[467,1885,144,135,2048,2033]},{"group":"pack-marks-cute","title":"藍色捲捲箭頭","category":"marks","series":"可愛符號","file":"art-v82-sticker-sheet-03.webp","ratio":1.92,"region":[1840,844,144,75,2048,2048]},{"group":"pack-marks-cute","title":"蜜桃點點箭頭","category":"marks","series":"可愛符號","file":"art-v82-sticker-sheet-01.webp","ratio":1.30909091,"region":[1853,1885,144,110,2048,2033]},{"group":"pack-marks-cute","title":"紫色雙向箭頭","category":"marks","series":"可愛符號","file":"art-v82-sticker-sheet-04.webp","ratio":3.06382979,"region":[1778,801,144,47,2048,1996]},{"group":"pack-marks-cute","title":"三色小圓點","category":"marks","series":"可愛符號","file":"art-v82-sticker-sheet-04.webp","ratio":3.27272727,"region":[1881,1576,144,44,2048,1996]},{"group":"pack-marks-cute","title":"愛心點點串","category":"marks","series":"可愛符號","file":"art-v82-sticker-sheet-04.webp","ratio":3.27272727,"region":[5,1947,144,44,2048,1996]},{"group":"pack-marks-cute","title":"藍色波浪底線","category":"marks","series":"可愛符號","file":"art-v82-sticker-sheet-04.webp","ratio":4.64516129,"region":[159,1947,144,31,2048,1996]},{"group":"pack-marks-cute","title":"星星驚嘆號","category":"marks","series":"可愛符號","file":"art-v82-sticker-sheet-01.webp","ratio":1.14285714,"region":[1083,1885,144,126,2048,2033]},{"group":"pack-marks-cute","title":"花花問號","category":"marks","series":"可愛符號","file":"art-v82-sticker-sheet-01.webp","ratio":1.05109489,"region":[313,1885,144,137,2048,2033]}]);
const releaseStickerSets=Object.fromEntries([...new Set(releaseArt.stickers.map(x=>x.group))].map(g=>[g,releaseArt.stickers.filter(x=>x.group===g)]));
for(const [g,items] of Object.entries(releaseStickerSets))words[g]=items.map(x=>x.title);
const bubbleStart=originalPapers.length;
const releaseNoteStart=originalPapers.length+diarySpeech.length;
const papers=[...originalPapers,...diarySpeech.map((b,j)=>[b[0],"bubble"+j]),...releaseArt.notes.map(a=>[a.title,a.id])];
const bubbleStyle=(g,i)=>g==="notes"?diarySpeech[i-bubbleStart]:null;
const isTemplatePaper=(g,i)=>g==="notes"&&releaseArt.notes[i-releaseNoteStart]?.template===true;
const fixedPaper=(g,i)=>bubbleStyle(g,i)||isTemplatePaper(g,i);
const extraStickers=["圍巾山雀","雨傘山雀","山雀貼貼","喝茶山雀","鯛魚燒","紅蘋果","奶油鬆餅","草莓蛋糕","花燈","圍巾雪人","薑餅星星","小桌曆","藍色小火車","粉色耳機","秋天楓葉","棉花糖可可","打盹橘貓","散步小狗","開花仙人掌","草莓果醬","藍色愛書","生日蠟燭","山景底片","奶油蝴蝶結禮物"];
const extraTape=[
 ["晨霧薄藍","#cbdbe9","#7facc7","grid"],["薰衣草方格","#e1d5eb","#b898cb","plaid"],["杏奶斜紋","#f3e2ca","#dfa476","stripe"],["抹茶小點","#e1e9cf","#899c70","dots"],["草莓奶油","#f5dce2","#d68797","plaid"],["靛藍夜星","#8a9cbd","#fbebbd","dots"],
 ["藍莓直紋","#cad6e5","#8c9db8","straight"],["奶茶格紙","#eee0c7","#c9ac86","grid"],["灰綠枝影","#d5e3db","#88a895","stripe"],["玫瑰小雨","#f0d8e1","#c58da5","dots"],["淺粉雙格","#f4dce5","#e3a8be","grid"],["水藍海浪","#ccdedc","#92b7be","scallop"],
 ["蜜橘小圓","#f4ddc7","#d9a16c","dots"],["銀紫月弧","#e2d9e9","#a995b9","scallop"],["晚霞棉布","#eac9c8","#cda0a5","plaid"],["微風短紋","#dae7ed","#9dbbc8","straight"],["鼠尾草波紋","#dfe6d3","#9fb291","scallop"],["雲白杏金","#f2e9d5","#cbb37a","dots"]
];
words.season=extraStickers;
words.tape.push(...extraTape.map(v=>v[0]),...tapes.map(v=>v[0]));
const classicTapeCount=words.tape.length,birdTape=words.tape.indexOf("山雀信紙");
words.tape.push(...tapeStyle.fresh.map(v=>v[0]));
const paintedTapeStart=words.tape.length;words.tape.push(...tapeStyle.natural.map(v=>v[0]));
// Append only: all previously placed materials keep their original IDs.
const punchTape=words.tape.push("胖奇表情日記")-1;
const craftTapeStart=words.tape.length;
const craftTape=[
 ["山雀紅莓信紙","animal","jp"],["雨藍織格","grid","modern"],["奶油洋甘菊","plants","jp"],["蜜桃小櫻桃","plants","kr"],
 ["霧海浪花","travel","jp"],["台味釉彩花磚","daily","tw"],["紫霧郵票","travel","eu"],["焦糖燕麥格","grid","modern"]
];
words.tape.push(...craftTape.map(v=>v[0]));
const miniTapeStart=words.tape.length, miniTapes=[["月下桔梗","short","plants","jp"],["深海小鯨","short","animal","jp"],["杏紅達摩","short","daily","jp"],["梅雨小傘","short","sky","jp"],["蜜糖吐司","short","daily","kr"],["抹茶兔耳","short","animal","kr"],["莓果小罐","short","daily","kr"],["淡粉小蘑菇","short","plants","kr"],["果汁派對","short","fest","us"],["深夜黑膠","short","daily","us"],["小飛船塗鴉","short","travel","us"],["汽水瓶蓋","short","daily","us"],["古書羽毛筆","short","daily","eu"],["旅行信封角","short","travel","eu"],["雛菊搪瓷","short","plants","eu"],["橄欖枝信紙","short","plants","eu"],["港口藍白帆","short","travel","tw"],["玻璃汽水","short","daily","tw"],["巷口琥珀窗","short","grid","tw"],["窗邊小燕","short","animal","tw"],["沙丘日出","short","sky","modern"],["鉛灰小月相","short","sky","modern"],["留白小豆豆","short","daily","modern"],["薄霧拱形","short","grid","modern"],["靛藍刺子細線","thin","grid","jp"],["杏茶和紙長線","thin","grid","jp"],["藤紫水引細紋","thin","fest","jp"],["淺藍砂雪","thin","sky","jp"],["草莓奶霜細線","thin","daily","kr"],["芝麻奶茶點點","thin","daily","kr"],["淡雅花苞","thin","plants","kr"],["奶油兔腳印","thin","animal","kr"],["葡萄汽水節拍","thin","daily","us"],["可樂波點細帶","thin","grid","us"],["薄荷色塗鴉細線","thin","daily","us"],["杏橘小旗串","thin","fest","us"],["小葉子書籤細帶","thin","plants","eu"],["褪色航空斜紋","thin","travel","eu"],["復古金粉點","thin","daily","eu"],["玫瑰蕾絲細條","thin","plants","eu"],["老窗框細綠格","thin","grid","tw"],["紅磚細條","thin","grid","tw"],["芒果冰糖線","thin","daily","tw"],["海線車票點線","thin","travel","tw"],["石墨手帳底線","thin","grid","modern"],["羽藍漸層細帶","thin","sky","modern"],["柔杏單線","thin","grid","modern"],["薄暮細金線","thin","grid","modern"]];
miniTapes.push(...[["蜜桃野餐格","short","grid","kr"],["霧藍晨窗格","short","grid","modern"],["抹茶奶油格","short","grid","jp"],["紫芋小方格","short","grid","kr"],["燕麥咖啡格","short","grid","eu"],["海鹽雙細條","short","grid","modern"],["蜜橘斜斜紋","short","grid","kr"],["莓果學院條","short","grid","eu"],["藍灰直條布","short","grid","modern"],["森林斜線條","short","grid","jp"],["焦糖奶茶細條","short","grid","eu"],["磚紅復古窗格","short","grid","tw"]]);
words.tape.push(...miniTapes.map(t=>t[0]));
const addedTapeStart=words.tape.length;
const legacyTapeNames=words.tape.slice();
const hiddenLegacyTapes=new Set();
const renewedWashi=next49.redraws.flatMap(x=>{
 const old=legacyTapeNames.indexOf(x.oldTitle||x.title);
 if(old<0)return [];
 hiddenLegacyTapes.add(old);
 const mini=miniTapes[old-miniTapeStart],paint=tapeStyle.natural[old-paintedTapeStart],fresh=tapeStyle.fresh[old-classicTapeCount],craft=craftTape[old-craftTapeStart];
 const theme=mini?.[2]||paint?.[1]||fresh?.[4]||craft?.[1]||tapeStyle.oldThemes[old]||"daily";
 const style=mini?.[3]||paint?.[2]||fresh?.[5]||craft?.[2]||"modern";
 return [{...x,title:legacyTapeNames[old],theme,style,form:mini?.[1]||"short",width:mini?.[1]==="thin"?34:26}];
});
const addedTapes=[...nextMaterials.tapes,...nextMaterials.photo,...releaseArt.tapes,...renewedWashi,...release413.tape];
const tapeRevisions=new Map();
const tape70= [{"file":"art-v70-temple-lantern.webp","title":"廟埕長燈","ratio":5.19072,"width":26,"form":"short","theme":"fest","style":"tw","replace":"廟埕長燈"},{"file":"art-v70-mist-arches.webp","title":"薄霧拱形","ratio":7.2446,"width":26,"form":"short","theme":"grid","style":"modern","replace":"薄霧拱形"},{"file":"art-v70-amber-window.webp","title":"巷口琥珀窗","ratio":6.41401,"width":26,"form":"short","theme":"grid","style":"tw","replace":"巷口琥珀窗"},{"file":"art-v70-gold-asanoha.webp","title":"金線麻葉","ratio":7.57143,"width":26,"form":"short","theme":"grid","style":"jp","replace":"金線麻葉"},{"file":"art-v70-sunny-blue-sky.webp","title":"晴天・陽光與白雲","ratio":8.4,"width":26,"form":"short","theme":"sky","style":"kr"},{"file":"art-v70-sunny-gingham.webp","title":"晴天・奶油小太陽格紋","ratio":9.7767,"width":26,"form":"short","theme":"sky","style":"kr"},{"file":"art-v70-sea-glass.webp","title":"海玻璃拼磚","ratio":8.68966,"width":26,"form":"short","theme":"grid","style":"modern"},{"file":"art-v70-ginkgo-tea.webp","title":"銀杏午後茶","ratio":8.40833,"width":26,"form":"short","theme":"plants","style":"jp"},{"file":"art-v70-embroidered-ribbon.webp","title":"粉紫縫花絲帶","ratio":7.875,"width":26,"form":"short","theme":"daily","style":"eu"},{"file":"art-v70-tailor-fine.webp","title":"月亮裁縫・紫色縫線","replace":"月亮裁縫・紫色縫線","ratio":10.9863,"width":30,"theme":"daily","style":"eu","form":"thin","fairy":true,"series":"月亮裁縫店"}];
for(const item of tape70){
 const old=item.replace?legacyTapeNames.indexOf(item.replace):-1;
 const oldAdded=item.replace?addedTapes.findIndex(a=>a.title===item.replace):-1;
 const oldId=old>=0?old:oldAdded>=0?addedTapeStart+oldAdded:-1;
 const dest=addedTapeStart+addedTapes.length;
 if(oldId>=0){hiddenLegacyTapes.add(oldId);tapeRevisions.set(oldId,dest);}
 addedTapes.push(item);
}
const tape71=[{"file":"art-v71-plane-trail.webp","title":"紙飛機的小尾巴","ratio":12.73418,"width":36,"form":"thin","theme":"travel","style":"kr"},{"file":"art-v71-blue-music-score.webp","title":"藍墨五線譜","ratio":12.73418,"width":36,"form":"thin","theme":"daily","style":"eu"},{"file":"art-v71-linen-cross-stitches.webp","title":"燕麥十字繡","ratio":12.92308,"width":36,"form":"thin","theme":"grid","style":"eu"},{"file":"art-v71-fern-press.webp","title":"蕨葉標本細帶","ratio":12.14458,"width":36,"form":"thin","theme":"plants","style":"jp"},{"file":"art-v71-golden-crescent-trail.webp","title":"月亮撒下的金點","ratio":14.0,"width":36,"form":"thin","theme":"sky","style":"eu"},{"file":"art-v71-rose-herringbone.webp","title":"乾燥玫瑰人字織","ratio":13.25,"width":36,"form":"thin","theme":"grid","style":"kr"},{"file":"art-v71-teal-seigaiha.webp","title":"海青水紋","ratio":12.45679,"width":36,"form":"thin","theme":"grid","style":"jp"},{"file":"art-v71-lavender-stem.webp","title":"薰衣草小枝","ratio":13.41333,"width":36,"form":"thin","theme":"plants","style":"kr"},{"file":"art-v71-rain-ripples.webp","title":"雨滴的漣漪","ratio":14.1831,"width":36,"form":"thin","theme":"sky","style":"modern"},{"file":"art-v71-coral-tulips.webp","title":"蜜桃鬱金香繡花","ratio":13.09091,"width":36,"form":"thin","theme":"plants","style":"kr"},{"file":"art-v71-aero-post-envelopes.webp","title":"紅藍小信封郵票","ratio":12.6,"width":36,"form":"thin","theme":"travel","style":"eu"},{"file":"art-v71-lilac-chain-stitches.webp","title":"紫藤辮子縫線","ratio":13.98611,"width":36,"form":"thin","theme":"grid","style":"eu"},{"file":"art-v71-gingham-cherry.webp","title":"小格紋櫻桃","ratio":12.88462,"width":36,"form":"thin","theme":"daily","style":"kr"},{"file":"art-v71-sage-gold-stripes.webp","title":"鼠尾草金箔細紋","ratio":12.28049,"width":36,"form":"thin","theme":"grid","style":"modern"},{"file":"art-v71-shiba-gingham.webp","title":"柴柴探頭格紋","ratio":5.39264,"width":26,"form":"short","theme":"animal","style":"kr"},{"file":"art-v71-bougainvillea-window.webp","title":"九重葛的老窗台","ratio":4.71429,"width":26,"form":"short","theme":"plants","style":"tw"},{"file":"art-v71-midnight-fireworks.webp","title":"跨年夜的煙火","ratio":6.30189,"width":26,"form":"short","theme":"fest","style":"eu"},{"file":"art-v71-mountain-cloud-trail.webp","title":"山徑與雲海","ratio":5.70286,"width":26,"form":"short","theme":"travel","style":"jp"},{"file":"art-v71-breakfast-table.webp","title":"台式早餐小時光","ratio":6.44586,"width":26,"form":"short","theme":"daily","style":"tw"},{"file":"art-v71-garden-eel-reef.webp","title":"花園鰻探頭","ratio":6.62914,"width":26,"form":"short","theme":"animal","style":"kr"}];
addedTapes.push(...tape71);
const freshTapeId=i=>tapeRevisions.get(i)??i;
// Short and fine strips describe actual geometry, not an inconsistent artwork label.
// Photo overlays retain their own sticker classification.
const tapeShape=i=>{const a=addedTapes[i-addedTapeStart];return a?(a.ratio>=9.5?"thin":"short"):(miniTapes[i-miniTapeStart]?.[1]||"short")};
const tapeAspect=i=>addedTapes[i-addedTapeStart]?.ratio||(miniTapes[i-miniTapeStart]?.[1]==="thin"?12:6);
const thinWidth=(i,w)=>tapeShape(i)==="thin"?Math.min(w,tapeAspect(i)*2.6):w;
const fairyTape=x=>!!x&&(x.fairy===true||/storybook|toy-box|pastel-sea|sanrio|frost-window|balloons-pastel|kitchen-apron|woods-|stitch-hibiscus|alice-teaparty|rapunzel-braid|three-circle-mouse|mouse-gingham-bow|toy-cowboy/.test(x.file));
words.tape.push(...addedTapes.map(x=>x.title));
let tapeForm="all";
const miniCounts={short:miniTapes.filter(t=>t[1]==="short").length,thin:miniTapes.filter(t=>t[1]==="thin").length};
const miniTapePositions=[];{const slots={short:0,thin:0};for(const tape of miniTapes)miniTapePositions.push(slots[tape[1]]++);}
const postalTones=[["磚紅印泥","#995649"],["墨藍印泥","#425c81"],["松綠印泥","#527b72"],["灰紫印泥","#76658a"],["煤灰印泥","#555455"]];
const paperFonts=[["溫柔手寫","hand"],["清楚黑體","sans"],["復古明體","ming"],["俏皮娃娃體","doll"],["清秀行楷","flow"],["少女手寫","girl"],["細筆手寫","thin"],["隨性手寫","casual"],["文青手寫","literary"],["俏皮粗筆","marker"]];
const fontIndex=s=>Math.max(0,paperFonts.findIndex(v=>v[1]===s));

const classicStampCount=words.stamps.length;
words.stamps.push(...faces.map(([label])=>label+"心情章"));
const landmarkStart=words.stamps.length;words.stamps.push(...tapeStyle.landmarks.map(v=>v[0]+"郵戳"));
const handwrittenStampStart=words.stamps.length;words.stamps.push(...["讚", "累", "開心", "加油", "辛苦了", "完成", "想放空", "慢慢來", "好幸福", "睡飽了", "不想動", "今天很棒"].map(v=>v+"手寫章"));
const dailyStampStart=words.stamps.length;words.stamps.push(...["下班了", "放假囉", "發薪日", "買到了", "吃飽飽", "喝一杯", "出門玩", "宅在家", "今天好順", "改天再說", "電量不足", "有夠可愛"].map(v=>v+"手寫章"));
const addedStampStart=words.stamps.length;
const releaseStampStart=addedStampStart+nextMaterials.stamps.length;
const appStamps=[...nextMaterials.stamps,...release413.stamp,...[{"file":"stamp-life-note-clockout.webp","title":"準時下班！","ratio":3.07576},{"file":"stamp-life-note-wrap.webp","title":"今天先這樣","ratio":3.07576},{"file":"stamp-life-note-tomorrow.webp","title":"明天的事交給明天的我","ratio":2.30392},{"file":"stamp-life-note-snooze.webp","title":"再躺五分鐘","ratio":3.07576},{"file":"stamp-life-note-empty.webp","title":"讓我發呆一下","ratio":3.56061},{"file":"stamp-life-note-doit.webp","title":"有做就很棒了","ratio":3.56061},{"file":"stamp-life-note-offbrain.webp","title":"腦袋已下班","ratio":3.07576},{"file":"stamp-life-note-nosched.webp","title":"今天不趕時間","ratio":3.56061},{"file":"stamp-life-note-comfort.webp","title":"先吃飽再說","ratio":3.07576}]];
words.stamps.push(...appStamps.map(x=>x.title));
const modeNames={notes:"便利貼",labels:"標籤",photos:"照片",postal:"地名郵戳"};
const compositionGroups=new Set(["notes","labels","photos"]);
const editableExtras=new Set(Object.keys(modeNames));
const artworkGroups=new Set(["mini","stickers","season","tape","stamps"]);
const pieceName=o=>o?.g==="postal"?"地名郵戳・"+(o.text||"未填地名"):o?.g==="notes"||o?.g==="labels"?o.text?.trim()?.slice(0,24)||modeNames[o.g]:o?.g==="photos"?(o.videoId?"短片・":"照片・")+(frames[o.i]?.[0]||"拍立得"):words[o?.g]?.[o?.i]||"舊素材";
const pickStyles=(select,values,value=0)=>{select.replaceChildren(...values.map(([label],i)=>{const o=make("option",null,label);o.value=i;return o;}));select.value=String(value);};

function tapeImage(type,bg,ink){
 const patterns={
  grid:[24,24,'<path d="M0 0H24M0 0V24" stroke-width="2.5"/>'],
  plaid:[25,25,'<path d="M0 6H25M6 0V25" stroke-width="12" opacity=".60"/>'],
  stripe:[24,24,'<path d="M-12 24 12 0M12 24 36 0" stroke-width="9" opacity=".69"/>'],
  straight:[18,18,'<path d="M6 0V18" stroke-width="6.5" opacity=".72"/>'],
  scallop:[28,24,'<path d="M0 24a14 14 0 0 1 28 0" stroke-width="2.8" fill="none"/>'],
  dots:[25,25,'<circle cx="6" cy="6" r="2.5" stroke="none"/><circle cx="18" cy="18" r="2.5" stroke="none"/>'],
 };
 const [w,h,shape]=patterns[type]||patterns.dots;
 const string='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 50"><defs><pattern id="p" width="'+w+'" height="'+h+'" patternUnits="userSpaceOnUse"><g stroke="'+ink+'" fill="'+ink+'">'+shape+'</g></pattern></defs><path d="M0 0h300v50H0z" fill="'+bg+'"/><path d="M0 0h300v50H0z" fill="url(#p)"/></svg>';
 return 'url("data:image/svg+xml,'+encodeURIComponent(string)+'")';
}
const stickerCats=[["all","全部"],["material-favorites","最愛"],["photo-decor","照片裝飾"],["qdaily","日常生活"],...diaryStickerPacks.map(([key,label])=>[key,label])];
// Preserve the old atlas IDs for stickers already placed on any page. Each
// visible design lives in one category; the classic favorites follow the new set.
const daySeries=["今日上山","今日下海","今日噴錢","今日加班","今日碰杯","今日耍廢","今日亂晃"];
const fairySeries=["迪士尼","皮克斯","三麗鷗","泡泡瑪特","原創童話","四毛八毛"];
let daySub="all",fairySub="all",fairyWashiSub="all";
stickerCats.splice(2,0,["today-series","今日系列"],["fairy-series","童話・角色"]);
function fairyOrigin(x){
 if(x.origin)return x.origin;
 const t=[x.file,x.title,x.series].join(" ").toLowerCase();
 if(/sanrio|kitty|cinnamoroll|大耳狗|美樂蒂|庫洛米|布丁狗|帕恰狗|酷企鵝|大眼蛙|雙子星|雙星仙子/.test(t))return "三麗鷗";
 if(/popmart|泡泡瑪特|skullpanda|dimoo|chaka|molly|星星人/.test(t))return "泡泡瑪特";
 if(/pixar|toy-box|toy-cowboy|pastel-sea|玩具總動員|復古玩具箱|貝殼小海洋/.test(t))return "皮克斯";
 if(/disney|woods-|mickey|mouse-|frost-window|balloons-pastel|kitchen-apron|stitch-hibiscus|alice-teaparty|rapunzel-braid|蜂蜜|玻璃鞋|米奇|米妮|艾莎|史迪奇|愛麗絲|樂佩|維尼|跳跳虎|屹耳|柴郡|黑桃/.test(t))return "迪士尼";
 return "原創童話";
}
const classic={
 birds:[["stickers",[0,1,2,3,7]],["season",[0,2,3]]],
 cats:[["stickers",[4]],["season",[16]]],
 dogs:[["stickers",[5,6]],["season",[17]]],
 plants:[["mini",[17,18,29]],["stickers",[16,18]],["season",[18]]],
 party:[["mini",[19,26]],["season",[8,23]]],
 daily:[["mini",[23]],["stickers",[23]]],
 weather:[["stickers",[19]],["season",[9]]],
 mood:[],
 travel:[["stickers",[13,14]],["season",[22]]],
 food:[["stickers",[8]],["season",[4,5,6,15,19]]],
 marks:[["mini",[13]],["season",[10]]]
};
const packIds=new Set([...diaryStickerPacks.map(([key])=>"pack-"+key),"pack-round"]);
const stickerItems=diaryStickerPacks.flatMap(([key,label,names])=>{
 const g=key==="mood"?"pack-round":("pack-"+key); words[g]=names;
 if(key==="mood")words["pack-mood"]=names;
 return [...names.map((name,i)=>({g,i,name,key,label})),
   ...(classic[key]||[]).flatMap(([atlas,indices])=>indices.map(i=>({g:atlas,i,name:words[atlas][i],key,label})))];
});
const dailyDisplayCategories={"qdaily-27.webp":"daily","qdaily-29.webp":"cats","qdaily-30.webp":"cats","qdaily-31.webp":"plants","qdaily-32.webp":"food","qdaily-33.webp":"food","qdaily-34.webp":"dogs"};
for(const [g,items] of Object.entries(releaseStickerSets)){
 stickerItems.unshift(...items.map((x,i)=>{
  const day=daySeries.includes(x.series), fairy=g==="collection-fairy"||x.category==="fairy-series";
  const sub=day?x.series:fairy?fairyOrigin(x):"";
  return {g,i,name:x.title,key:day?"today-series":fairy?"fairy-series":(g==="pack-qdaily"?dailyDisplayCategories[x.file]||x.category:x.category),sub,label:[x.series,x.keywords,sub].filter(Boolean).join(" ")};
 }));
}
words.punch=["胖奇抱布偶","岩石後偷看","縮成一團睡","捧著小葉子","躲在布偶後面","靠著朋友梳毛","木頭上平衡","坐著吃點心","神氣向右拖娃娃","大大的呵欠","抱膝歪頭","伸手碰樹枝","和朋友碰碰手","石磚裡跟娃娃對看","踮腳伸手跳舞","躺在娃娃上舉手","圓肚肚坐姿","靠牆放空","胖奇坐球球","捧著娃娃的臉","跟娃娃一起抬頭"];
stickerCats.push(["punch","胖奇"],["numbers","拼貼數字"],["pikmin","皮克敏"],["sweet","蕃薯寶寶"]);
const alphabetGroup="pack-alphabet";
const alphabetFamilies=[["jelly", "透色果凍"], ["fabric", "縫線布標"], ["collage", "彩色拼貼"], ["round", "圓筆"], ["slant", "微斜原子筆"], ["pencil", "細長鉛筆"]];
const alphabetOrder=[..."ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"];
const alphabetPalette=[["牛仔藍","#395984"],["可可棕","#744f42"],["石墨灰","#42434a"],["乾燥玫瑰","#955769"],["奶油白","#fff2d8"],["霧藍","#b9d8f2"],["蜜桃粉","#f8bdc2"],["淡薰衣草","#d7c7f2"]];
const alphabetDefaults={round:0,slant:1,pencil:2};
const alphabetStyleOf=i=>alphabetFamilies[Math.floor(i/52)]?.[0];
const alphabetToneFor=style=>letterInk??alphabetDefaults[style]??0;
let letterStyle="jelly",letterCase="upper",letterInk=null;
stickerCats.push(["alphabet","英文字母"]);
words[alphabetGroup]=alphabetFamilies.flatMap(([id,name])=>alphabetOrder.map(letter=>name+" "+letter));
words[alphabetGroup].forEach((name,i)=>stickerItems.push({g:alphabetGroup,i,name,key:"alphabet",label:"英文字母 "+(i%52<26?"大寫":"小寫")}));
const digitPatterns=["鼠尾草方格","莓果小愛心","霧藍白雲","蜂蜜格紋","淡紫條紋","復古花磚","蜜桃斑點","薄荷磨石子","奶油星星","玫瑰碎花"];
words.numbers=[...digitPatterns.map((pattern,i)=>"數字 "+i+"・"+pattern),...digitPatterns.map((_,i)=>"復古活字 "+i),...digitPatterns.map((_,i)=>"雙線蠟筆 "+i)];
words.pikmin=["紅皮克敏","黃皮克敏","藍皮克敏","紫皮克敏","白皮克敏","岩石皮克敏","羽翅皮克敏","冰皮克敏","發光皮克敏","紅黃藍皮克敏合照"];
words.sweet=["害羞微笑","笑得合不攏嘴","開心抬頭","愛心滿滿","爆哭","彩虹噗一聲","大眼睛偷瞄","天使光圈","累成一灘","冒汗尷尬","驚呆了","閃亮期待","聽歌跳舞","笑到皺臉","冷得發抖","偷偷探頭","歪頭問號","氣噗噗","睡了一下","開心蹦高"].map(name=>"蕃薯寶寶・"+name);
const numberFamilies=[["collage","彩色拼貼"],["press","復古活字"],["crayon","雙線蠟筆"],["enamel","搪瓷門牌"],["cloth","縫線布標"],["jelly","透色果凍"]];
const numberPunctuation=["/ 斜線",". 點點"];
const miniPunctuation=[["「","左引號"],["」","右引號"],["（","左括號"],["）","右括號"],["#","主題標記"],["$","金額符號"],["-","短橫線"],["_","底線"],["：","冒號"],["～","波浪號"]];
const oldPunctStart=words.numbers.length;
for(const [,name] of numberFamilies.slice(0,3))words.numbers.push(...numberPunctuation.map(x=>name+" "+x));
const freshDigitsStart=words.numbers.length;
for(const [,name] of numberFamilies.slice(3))words.numbers.push(...Array.from({length:10},(_,i)=>name+" "+i),...numberPunctuation.map(x=>name+" "+x));
const miniPunctStart=words.numbers.length;
words.numbers.push(...miniPunctuation.map(([glyph,name])=>glyph+" "+name));
const numberOrder=Array.from({length:3},(_,j)=>[...Array.from({length:10},(_,i)=>j*10+i),oldPunctStart+j*2,oldPunctStart+j*2+1]).flat().concat(Array.from({length:words.numbers.length-freshDigitsStart},(_,i)=>i+freshDigitsStart));
function numberFamily(i){
 return i<oldPunctStart?numberFamilies[Math.floor(i/10)][0]
 :i<freshDigitsStart?numberFamilies[Math.floor((i-oldPunctStart)/2)][0]
 :i<miniPunctStart?numberFamilies[3+Math.floor((i-freshDigitsStart)/12)][0]:"common";
}
words.sweet.forEach((name,i)=>stickerItems.push({g:"sweet",i,name,key:"sweet",label:"番薯 甘藷 表情 黃色 地瓜"}));
words.pikmin.forEach((name,i)=>{if(i!==8)stickerItems.push({g:"pikmin",i,name,key:"pikmin",label:"Pikmin 皮克敏 水彩"});});
numberOrder.forEach(i=>stickerItems.push({g:"numbers",i,name:words.numbers[i],key:"numbers",label:"拼貼 剪紙 數字 日期 紀念 標點"}));
words.punch.forEach((name,i)=>stickerItems.push({g:"punch",i,name,key:"punch",label:"日本獼猴 胖奇 Punchi 猴子"}));
 // Keep the original tape-group IDs so previously placed photo overlays survive upgrades.
 const photoDecorStart=addedTapeStart+nextMaterials.tapes.length;
 const photoDecorRows=nextMaterials.photo.map((asset,j)=>({
  g:"tape",i:photoDecorStart+j,name:asset.title,key:"photo-decor",label:"照片裝飾 照片邊角 紙袋 光影 相框 布標 窗框 底片"
 }));
 if(photoDecorRows.length)stickerItems.unshift(...photoDecorRows);

const craftGroup="pack-paper-goods";
words[craftGroup]=["歪頭看你山雀","雪枝午睡山雀","橘貓的午睡墊","叼小花的柴犬","焙茶格紋杯","草莓生乳捲","翻開的小手帳","莓紅封蠟信","粉色小波斯菊","藍雨傘與雨靴","復古釉彩花磚","海邊小燈塔"];
const craftCats=["birds","birds","cats","dogs","food","food","daily","daily","plants","weather","daily","travel"];
stickerItems.unshift(...words[craftGroup].map((name,i)=>({g:craftGroup,i,name,key:craftCats[i],label:"日常小紙物 水彩 手繪 "+(stickerCats.find(([key])=>key===craftCats[i])?.[1]||"")})).filter(x=>x.i!==11));
const plushGroups={
  "pack-toy-sanrio":["三麗鷗",3,3,["大耳狗","Hello Kitty","美樂蒂","庫洛米","布丁狗","帕恰狗","酷企鵝","大眼蛙","雙星仙子","大耳狗・笑眼","Hello Kitty・午睡","美樂蒂・笑眼","庫洛米・眨眼","布丁狗・午睡","帕恰狗・眨眼","酷企鵝・驚訝","大眼蛙・開懷","雙星仙子・午睡"]],
  "pack-toy-popmart":["泡泡瑪特",3,2,["SKULLPANDA","DIMOO","CHAKA","星星人","MOLLY","SKULLPANDA・眨眼","DIMOO・黑髮小雲","CHAKA・閉眼","星星人・微笑","MOLLY・皺眉"]]
};
for(const [g,[label,, ,names]] of Object.entries(plushGroups)){
  words[g]=names;
  names.forEach((name,i)=>stickerItems.push({g,i,name,key:"fairy-series",sub:label,label:label+" 趴姿 糰子 "+(name==="大耳狗"?"Cinnamoroll":name==="Hello Kitty"?"Kitty 凯蒂貓":name==="星星人"?"Twinkle Twinkle":"")}));
}
const guides={browse:"點日期翻進手帳。瀏覽時貼好的素材不會移動。",ink:"在紙上用手指寫或畫。要滑頁時，先切回「瀏覽」。",decor:"先挑一款，再點紙上要貼的位置。貼好可以拖動。"};
let numberStyle="all";
let mode="browse",brush="marker",borderId="dash",borderTintColor="",size=1,hue={pen:0,marker:0},group="sticker",cat="birds",chosen=null,selected=null,stroke=null,gesture=null,stampCat="all",configureId=null,configurePage=null,manageOpen=false,tapeTheme="all",tapeLook="all",tapeMode="theme",inkTask="draw",inkIndex=-1;
let now=new Date(),date=new Date(now.getFullYear(),now.getMonth(),now.getDate(),12),view="month",current=null,journalOnly=false;
const local=(()=>{try{const v=JSON.parse(localStorage.getItem(storeKey)||"{}");return v&&typeof v==="object"&&!Array.isArray(v)?v:{};}catch{return {};}})();
const history=new Map();
// editor48: position lock, group copies and per-device recent choices.
let manageMulti=false;
const managePicked=new Set();
const positionLocked=o=>o?.locked===true;
 // Only visual pieces mirror: never live notes, labels, numbers, letters, postmarks,
 // or stamp lettering; video playback controls and original clips stay unchanged.
 const canMirrorPiece=o=>!!o&&typeof o.g==="string"&&
  (o.g==="photos"?!o.videoId:!["notes","labels","postal","numbers",alphabetGroup,"stamps"].includes(o.g)&&
   Object.hasOwn(words,o.g)&&Number.isInteger(o.i)&&!!words[o.g][o.i]);
 const pieceMirrored=o=>canMirrorPiece(o)&&o.mirrorX===true;
const resetMulti=()=>{manageMulti=false;managePicked.clear();};
const recentKey="ting-tape-diary-recent-materials-v1";
let recentMaterials=(()=>{try{
 const items=JSON.parse(localStorage.getItem(recentKey)||"[]");
 return Array.isArray(items)?items.filter(v=>v&&typeof v.g==="string"&&Number.isInteger(v.i)).slice(0,5).map(v=>v.g==="tape"&&tapeRevisions.has(v.i)?{...v,i:freshTapeId(v.i)}:v):[];
}catch{return [];}})();
const recentSignature=o=>JSON.stringify(Object.keys(o||{}).sort().map(k=>[k,o[k]]));
const favoriteMaterialKey="ting-tape-diary-material-favorites-v1";
const favoriteMaterialID=(g,i)=>g+":"+i;

// Catalogue-only ordering: never reorder a pack's immutable numeric IDs.
const dailyActorOrder=["pack-qdaily","pack-daily-new","pack-ahua","pack-daily-duo"];
function diaryCharacterRank(item){
 if(item.key==="qdaily")return [Math.max(0,dailyActorOrder.indexOf(item.g)),item.i];
 if(item.key==="fairy-series"){
  const origin=fairySeries.indexOf(item.sub),name=item.name.toLocaleLowerCase();
  let key=99;
  if(item.sub==="三麗鷗"){
   const names=[/大耳狗|cinnamoroll/,/hello kitty|^kt(?:・|$)|凱蒂/,/美樂蒂|my melody/,/庫洛米|kuromi/,/布丁狗/,/帕恰狗/,/酷企鵝/,/大眼蛙/,/雙星仙子|雙子星/];
   key=names.findIndex(r=>r.test(name));if(key<0)key=99;
  }else if(item.sub==="泡泡瑪特"){
   const names=[/dimoo/,/skullpanda/,/chaka/,/星星人/,/molly/];
   key=names.findIndex(r=>r.test(name));if(key<0)key=99;
  }else if(item.sub==="四毛八毛"){
   key=/四毛八毛/.test(name)?2:/四毛/.test(name)?0:/八毛/.test(name)?1:99;
  }else if(item.sub==="迪士尼"){
   key=item.g==="collection-princess"?Math.floor(item.i/2):
       /蜂蜜/.test(name)?10:/柴郡|黑桃|紅心/.test(name)?11:99;
  }else if(item.sub==="原創童話"){
   key=/水晶鞋|午夜星芒/.test(name)?0:/雲朵郵票|蠟封信封/.test(name)?1:/兔子|小白兔/.test(name)?2:/森林可頌/.test(name)?3:/月亮裁縫/.test(name)?4:99;
  }
  // Old peeking heads then new emoticon variants, then full illustrated outfits.
  const format=/^pack-toy-/.test(item.g)?0:/-faces$/.test(item.g)?1:2;
  return [origin<0?99:origin,key,format];
 }
 if(item.key==="cats"){
  const name=item.name;
  if(/橘貓賓士|虎斑白貓|兩貓|雙貓/.test(name))return [97];
  if(item.g==="pack-sharkcat")return [0];
  const breeds=[/橘貓/,/賓士/,/三花/,/布偶/,/虎斑/,/黑貓/,/灰貓/,/摺耳/,/暹羅/,/白貓/];
  const i=breeds.findIndex(r=>r.test(name));return [i<0?99:i+1];
 }
 if(item.key==="dogs"){
  const breeds=[/柴犬|赤柴|黑柴/,/臘腸/,/柯基/,/黃金獵犬/,/瑪爾濟斯/,/博美/,/米格魯/,/鬥牛犬/,/貴賓/,/哈士奇/,/拉拉/,/雪納瑞/,/斑點狗/,/邊境牧羊犬/,/巴哥/,/西高地/,/薩路基/,/蝴蝶犬/];
  const i=breeds.findIndex(r=>r.test(item.name));return [i<0?99:i];
 }
 return [0];
}
const arrangedStickerCats=new Set(["qdaily","fairy-series","cats","dogs"]);
const compareCharacterRank=(a,b)=>{const aa=diaryCharacterRank(a),bb=diaryCharacterRank(b);for(let i=0;i<Math.max(aa.length,bb.length);i++){const delta=(aa[i]??0)-(bb[i]??0);if(delta)return delta;}return 0;};
const arrangedBlocks=new Map([...arrangedStickerCats].map(k=>[k,stickerItems.filter(x=>x.key===k).sort(compareCharacterRank)]));
const emittedStickerCats=new Set(),orderedStickerItems=[];
for(const item of stickerItems){
 if(!arrangedStickerCats.has(item.key)){orderedStickerItems.push(item);continue;}
 if(!emittedStickerCats.has(item.key)){emittedStickerCats.add(item.key);orderedStickerItems.push(...arrangedBlocks.get(item.key));}
}
stickerItems.splice(0,stickerItems.length,...orderedStickerItems);

const favoriteMaterialGroups=new Set(stickerItems.map(o=>favoriteMaterialID(o.g,o.i)));
const favoriteMaterialKind=(g,i)=>favoriteMaterialGroups.has(favoriteMaterialID(g,i))?"sticker":g==="tape"&&words.tape[i]&&!hiddenLegacyTapes.has(i)?"tape":null;
const favoriteMaterials=(()=>{try{
 const items=JSON.parse(localStorage.getItem(favoriteMaterialKey)||"[]");
 return new Set(Array.isArray(items)?items.filter(x=>typeof x==="string"&&/^[A-Za-z0-9_-]+:\d{1,6}$/.test(x)).slice(0,3000).map(x=>x.startsWith("tape:")?"tape:"+freshTapeId(+x.slice(5)):x):[]);
}catch{return new Set();}})();
const isFavoriteMaterial=(g,i)=>favoriteMaterials.has(favoriteMaterialID(g,i));
function repaintMaterialFavorite(){
 const b=materialPreview?.querySelector(".material-peek-favorite"),o=materialPreviewChoice?.choice;
 if(!b)return;
 b.hidden=!o||!favoriteMaterialKind(o.g,o.i);
 if(b.hidden)return;
 const on=isFavoriteMaterial(o.g,o.i),text=on?"從最愛移除":"加入最愛";
 b.textContent=on?"♥":"♡";b.title=text;setPressed(b,on);b.setAttribute("aria-label",text);
}
function toggleMaterialFavorite(){
 const o=materialPreviewChoice?.choice;
 if(!o||!favoriteMaterialKind(o.g,o.i))return;
 const id=favoriteMaterialID(o.g,o.i),had=favoriteMaterials.has(id),next=new Set(favoriteMaterials);
 if(had)next.delete(id);else{
  if(next.size>=3000){textStatus("最愛已滿，請先移除一款。");return;}
  next.add(id);
 }
 try{localStorage.setItem(favoriteMaterialKey,JSON.stringify([...next]));}catch{
  textStatus("這次沒有儲存成功，原本的最愛不受影響。");return;
 }
 if(had)favoriteMaterials.delete(id);else favoriteMaterials.add(id);
 if(had&&((group==="sticker"&&cat==="material-favorites")||(group==="tape"&&tapeMode==="material-favorites"))){
  closeMaterialPreview(false,true);renderSwatches();
  $(group==="tape"?"tapeModes":"cats").querySelector('[aria-pressed="true"]')?.focus({preventScroll:true});
 }else{repaintMaterialFavorite();positionMaterialPreview();}
 textStatus(had?"已從最愛移除。":"已加入最愛。");
}
let materialPreview=null, materialPreviewChoice=null;
const imagePreviewAllowed=g=>!["labels","notes","photos","postal"].includes(g);
function closeMaterialPreview(restore=false,disarm=false){
 if(!materialPreviewChoice)return;
 const {anchor,choice}=materialPreviewChoice;materialPreviewChoice=null;
 if(disarm&&chosen===choice){chosen=null;for(const b of document.querySelectorAll("#swatches button,#recentChoices button"))setPressed(b,false);showStampStar();textStatus(guides.decor);}
 materialPreview.hidden=true;materialPreview.querySelector(".material-peek-art").replaceChildren();
 if(restore&&anchor.isConnected)anchor.focus({preventScroll:true});
}
function positionMaterialPreview(){
 if(!materialPreviewChoice)return;
 const {anchor}=materialPreviewChoice, box=anchor.getBoundingClientRect(), v=window.visualViewport;
 const top=v?.offsetTop||0,left=v?.offsetLeft||0, viewW=v?.width||innerWidth, viewH=v?.height||innerHeight;
 const inset=10,w=materialPreview.offsetWidth,h=materialPreview.offsetHeight;
 // A phone may scroll or resize its visual viewport right after a tap.
 // Keep the selected material preview visible even if its original anchor moves.
 if(!anchor.isConnected||box.bottom<top||box.top>top+viewH||box.right<left||box.left>left+viewW){
  materialPreview.style.left=cap(left+(viewW-w)/2,left+inset,Math.max(left+inset,left+viewW-w-inset))+"px";
  materialPreview.style.top=cap(top+viewH-h-18,top+inset,Math.max(top+inset,top+viewH-h-inset))+"px";return;
 }
 const fitsAbove=box.top-h-8>=top+inset, fitsBelow=box.bottom+h+8<=top+viewH-inset;
 const y=fitsAbove?box.top-h-8:fitsBelow?box.bottom+8:box.top-h-8;
 materialPreview.style.left=cap(box.left+(box.width-w)/2,left+inset,Math.max(left+inset,left+viewW-w-inset))+"px";
 materialPreview.style.top=cap(y,top+inset,Math.max(top+inset,top+viewH-h-inset))+"px";
}
function setupMaterialPreview(){
 if(materialPreview)return;
 const style=make("style");
 style.textContent=`.material-peek[hidden]{display:none!important}.material-peek{position:fixed;z-index:1200;width:min(248px,calc(100vw - 20px));max-height:calc(100dvh - 20px);overflow:auto;box-sizing:border-box;padding:9px 11px;background:#fffaf1;color:#544741;border:1px solid #b8cdd1;border-radius:15px;box-shadow:0 5px 18px #59473732;text-align:center}.material-peek h2{margin:0 0 5px;font:700 .83rem/1.2 var(--body,system-ui);overflow-wrap:anywhere}.material-peek-art{display:grid;place-items:center;margin:0 0 6px;background:#f5eeea99;border-radius:9px;min-height:31px;padding:2px 3px}.material-peek-art .chip-art{display:block;box-sizing:border-box;width:108px;height:auto;max-height:none;margin:0;pointer-events:none}.material-peek-art[data-tape="true"] .chip-art{width:100%;background-repeat:no-repeat}.material-peek-art .chip-art.stamp:has(svg){width:87px}.material-peek-art .chip-art:not([style*="aspect-ratio"]){aspect-ratio:1}.material-peek-art[data-tape="true"] .chip-art:not([style*="aspect-ratio"]){aspect-ratio:6}.material-peek-art .chip-art[data-overlay="light"]{background-color:#949aa9}.material-peek{pointer-events:none}.material-peek h2{padding:0 34px}.material-peek-favorite{position:absolute;left:4px;top:3px;min-height:30px;min-width:30px;padding:0;font-size:1rem;pointer-events:auto}.material-peek-favorite[aria-pressed="true"]{color:#a84661}.material-peek-favorite[hidden]{display:none}.material-peek-dismiss{position:absolute;top:3px;right:4px;min-height:30px;min-width:30px;padding:0;font-size:1rem;pointer-events:auto}.material-peek-hint{font-size:.72rem;margin:0;color:#6d6058}@media(max-height:450px){.material-peek-art .chip-art:not(.tape):not(.next-tape){width:74px}}`;
 document.head.append(style);
 materialPreview=make("section","material-peek");materialPreview.hidden=true;
 materialPreview.setAttribute("role","dialog");materialPreview.setAttribute("aria-label","素材放大預覽");
 const name=make("h2"),art=make("div","material-peek-art"),help=make("p","material-peek-hint","點紙面想放的位置");
 const dismiss=make("button","soft material-peek-dismiss","×");dismiss.type="button";dismiss.setAttribute("aria-label","取消預覽及選取");
 const favorite=make("button","soft material-peek-favorite","♡");favorite.type="button";favorite.hidden=true;favorite.onclick=toggleMaterialFavorite;
 materialPreview.append(name,art,help,dismiss,favorite);document.body.append(materialPreview);
 dismiss.onclick=()=>closeMaterialPreview(true,true);
 document.addEventListener("pointerdown",e=>{if(materialPreviewChoice&&!materialPreview.contains(e.target))closeMaterialPreview();},true);
 document.addEventListener("keydown",e=>{if(e.key==="Escape"&&materialPreviewChoice){e.preventDefault();closeMaterialPreview(true,true);}});
 window.addEventListener("scroll",positionMaterialPreview,true);
 window.addEventListener("resize",positionMaterialPreview);
 window.visualViewport?.addEventListener("resize",positionMaterialPreview);
 window.visualViewport?.addEventListener("scroll",positionMaterialPreview);
}
function openMaterialPreview(choice,name,anchor){
 setupMaterialPreview();
 selected=null;
 if(choice.g==="pikmin"&&choice.i!==8&&choice.bloom==null)choice={...choice,bloom:0};
 chosen=choice;
 materialPreviewChoice={choice,anchor};repaintMaterialFavorite();
 for(const b of document.querySelectorAll("#swatches button,#recentChoices button"))setPressed(b,b===anchor);
 renderDecor();showStampStar();textStatus("已選「"+name+"」。點紙面想放的位置。");
 materialPreview.querySelector("h2").textContent=name;
 const stage=materialPreview.querySelector(".material-peek-art");
 stage.dataset.tape=String(choice.g==="tape");stage.replaceChildren(material(choice.g,choice.i,choice));
 materialPreview.hidden=false;positionMaterialPreview();

}

function showRecentMaterials(){
 const list=$("recentChoices"),section=$("recentMaterials");
 section.hidden=mode!=="decor"||!recentMaterials.length;
 if(section.hidden)return;
 list.replaceChildren(...recentMaterials.map(o=>{
  const b=make("button","recent-choice"),name=pieceName(o);
  b.type="button";b.title=name;b.setAttribute("aria-label","最近使用："+name);
  setPressed(b,recentSignature(chosen)===recentSignature(o));
  b.append(material(o.g,o.i,o));b.onclick=()=>{
   if(imagePreviewAllowed(o.g)){openMaterialPreview({...o},name,b);return;}
   chosen={...o};selected=null;renderDecor();renderSwatches();
   textStatus("已選「"+name+"」。點紙面貼上。");
  };
  return b;
 }));
}
function rememberRecent(o){
 const {id,x,y,w,spin,locked,...choice}=o;
 const key=recentSignature(choice);
 recentMaterials=[choice,...recentMaterials.filter(v=>recentSignature(v)!==key)].slice(0,5);
 try{localStorage.setItem(recentKey,JSON.stringify(recentMaterials));}catch{}
 showRecentMaterials();
}
const safe=()=>{try{localStorage.setItem(storeKey,JSON.stringify(local));window.dispatchEvent(new Event("today-backup-changed"));return true;}catch{$("status").textContent="這個瀏覽器存不下了，重新整理前請先保留畫面。";return false;}};
const t=(n)=>String(n).padStart(2,"0");
function dkey(d){return d.getFullYear()+"-"+t(d.getMonth()+1)+"-"+t(d.getDate());}
function state(k){if(!local[k]||!Array.isArray(local[k].ink)||!Array.isArray(local[k].pieces))local[k]={ink:[],pieces:[],note:""};return local[k];}
const setPressed=(b,on)=>b.setAttribute("aria-pressed",String(on));
const make=(name,cls,text)=>{const n=document.createElement(name);if(cls)n.className=cls;if(text)n.textContent=text;return n;};
const moonNames=['','正','二','三','四','五','六','七','八','九','十','十一','十二'];
const moonNumerals=['零','一','二','三','四','五','六','七','八','九','十'];
const fmtLunar=['en','zh-TW'].map(locale=>{try{const f=new Intl.DateTimeFormat(locale+'-u-ca-chinese-nu-latn',{day:'numeric',month:'numeric',timeZone:'Asia/Taipei'});return f.resolvedOptions().calendar==='chinese'&&typeof f.formatToParts==='function'?f:null;}catch{return null;}}).filter(Boolean);
function lunarParts(d){
 const civil=new Date(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate(),12));
 for(const fmt of fmtLunar){
  const p=fmt.formatToParts(civil), rawMonth=p.find(x=>x.type==='month')?.value?.trim()||'', rawDay=p.find(x=>x.type==='day')?.value?.trim()||'';
  const monthText=rawMonth.replace(/^(?:閏|闰|leap\s*)/i,'').replace(/\s*(?:bis|leap|月)$/i,'').trim();
  const month=/^\d{1,2}$/.test(monthText)?Number(monthText):monthText==='一'?1:monthText==='冬'?11:monthText==='臘'||monthText==='腊'?12:moonNames.indexOf(monthText);
  const day=/^\d{1,2}$/.test(rawDay)?Number(rawDay):0;
  if(month>=1&&month<=12&&day>=1&&day<=30)return {month,day,leap:/閏|闰|bis|leap/i.test(rawMonth)};
 }
 return null;
}
function lunar(d){const v=lunarParts(d);return !v?'':v.day===1?(v.leap?'閏':'')+v.month+'/1':String(v.day).padStart(2,'0');}
function lunarFull(d){const v=lunarParts(d);if(!v)return '';const n=v.day;const name=n<11?'初'+moonNumerals[n]:n<20?'十'+moonNumerals[n-10]:n===20?'二十':n<30?'廿'+moonNumerals[n-20]:'三十';return '農曆'+(v.leap?'閏':'')+moonNames[v.month]+'月'+name;}
function pageKey(){return (view==="month"?"m:":"d:")+dkey(date).slice(0,view==="month"?7:10);}
const cap=(n,a,b)=>Math.max(a,Math.min(b,n));
function remember(){const stack=history.get(current)||[];const doc=state(current);stack.push(JSON.stringify({ink:doc.ink,pieces:doc.pieces}));if(stack.length>28)stack.shift();history.set(current,stack);$("undo").disabled=!stack.length;}
function commit(){selected=null;clearInkSelection();renderDecor();renderInk();if(mode==="ink")renderBrush();return safe();}
function undo(){const stack=history.get(current);if(!stack?.length)return;const prev=JSON.parse(stack.pop());Object.assign(state(current),prev);$("undo").disabled=!stack.length;commit();}
function textStatus(s){$("status").textContent=s;}
const googleCal=DiaryGoogle.bind({onChange:renderGoogleEvents});
function renderGoogleEvents(){
 if(view==="month"){
  for(const item of $("dategrid").children){
   item.querySelector(".google-day-snippet")?.remove();
   const rows=googleCal.entries(item.dataset.date);
   if(rows.length){
    const chip=make("span","google-day-snippet");
    chip.title=rows.map(e=>e.title).join("、");
    chip.append(make("span","google-event-label",(rows[0].all?"":rows[0].time+" ")+rows[0].title));
    if(rows.length>1)chip.append(make("small",null,"+"+(rows.length-1)));
    item.append(chip);
   }
  }
 }else {
  const rows=googleCal.entries(dkey(date));
  $("googleEntries").replaceChildren(...rows.map(e=>{
   const li=make("li",null);li.append(make("span","google-event-time",e.time));
   const title=make(e.link?"a":"span","google-agenda-title",e.title);if(e.link){title.href=e.link;title.target="_blank";title.rel="noopener noreferrer";}li.append(title);return li;
  }));
 }
}
function paintDayHoliday(isMonth){
 const holiday=TaiwanHolidays.forDate(dkey(date),date.getDay()),holidayLine=$("dayHoliday");
 $("period").classList.toggle("is-red-date",!isMonth&&holiday.off);
 holidayLine.hidden=isMonth||!holiday.short;
 holidayLine.textContent=holiday.name;
 holidayLine.classList.toggle("is-makeup-workday",!holiday.off&&!!holiday.short);
}
function updateHolidayCoverage(){
 const note=$("holidayCoverage");
 if(note){
  const y=date.getFullYear();
  note.textContent=y>2027&&!TaiwanHolidays.hasYear(y)
   ?"（"+y+" 年尚未載入官方資料，暫以週末標示）"
   :"";
 }
}
window.addEventListener("diary-official-holidays",()=>{
 updateHolidayCoverage();
 if(view==="month"){renderGrid();renderGoogleEvents();}
 else paintDayHoliday(false);
});
// Record page transitions only, not edits or personal content.
let diaryRouteTrail=[], diaryLastRoute=null, diaryRestoringRoute=false;
function diaryRecordRoute(){
 const next={kind:view==="month"?"month":journalOnly?"journal":"day",date:+date};
 const prev=diaryLastRoute;
 if(prev&&prev.kind!==next.kind&&!diaryRestoringRoute){
  if(next.kind==="month")diaryRouteTrail=[];
  else if(diaryRouteTrail.at(-1)?.kind===next.kind)diaryRouteTrail.pop();
  else diaryRouteTrail.push(prev);
 }
 diaryLastRoute=next;
}
function diaryReturnRoute(){
 const previous=diaryRouteTrail.pop()||{kind:"month",date:+date};
 diaryRestoringRoute=true;
 try{
  setMode("browse");date=new Date(previous.date);view=previous.kind==="month"?"month":"day";
  journalOnly=previous.kind==="journal";showDate();
 }finally{diaryRestoringRoute=false;}
}
function showDate(){
 diaryRecordRoute();
 closeMaterialPreview();closeWritingZoom();
 manageOpen=false;resetMulti();clearInkSelection();if($("editMaterial").open)$("editMaterial").close();
 date=new Date(date.getFullYear(),date.getMonth(),date.getDate(),12);current=pageKey();selected=null;chosen=null;stroke=null;endGesture();
 const doc=state(current),isMonth=view==="month";
 if($("placedActions").open)$("placedActions").close();
 $("dayMetaRow").hidden=isMonth||journalOnly;
 $("copySheetBar").hidden=isMonth||journalOnly;
 $("monthPngOpen").hidden=!isMonth||new URLSearchParams(location.search).has("widget");
 clearTimeout(copySheetNoticeTimer);$("copySheetNotice").textContent="";
 $("period").textContent=isMonth?(date.getMonth()+1)+" 月":(date.getMonth()+1)+" 月 "+date.getDate()+" 日";
 paintDayHoliday(isMonth);
 const moonLine=$("dayLunar");
 moonLine.textContent=isMonth?'':lunarFull(date);moonLine.hidden=!moonLine.textContent;
 $("year").textContent=date.getFullYear();$("weekdays").hidden=!isMonth;$("dategrid").hidden=!isMonth;$("daypaper").hidden=isMonth;$("daynote").hidden=isMonth;page.dataset.view=view;
 setPressed($("month"),isMonth);setPressed($("day"),!isMonth&&!journalOnly);setPressed($("journalTab"),journalOnly);
 $("diaryFolio").hidden=journalOnly;$("diaryTools").hidden=journalOnly;
 updateHolidayCoverage();
 // December's grid can show days from the following January.
 void TaiwanHolidays.refreshFor(isMonth&&date.getMonth()===11?date.getFullYear()+1:date.getFullYear());
 if(isMonth)renderGrid();
 else {$("daynote").value=doc.note||"";applyDayNoteStyle(doc);}
 renderLittleJournal();
 googleCal.page(date,isMonth);if(journalOnly)$("dayGoogle").hidden=true;renderGoogleEvents();
 $("undo").disabled=!(history.get(current)?.length);
 renderInk();renderDecor();renderSwatches();if(mode==="ink")renderBrush();else textStatus(guides[mode]);
}

// Move only the paper. Daily check-ins, todos, and external events stay date-bound.
let copySheetNoticeTimer;
const copySheetDialog=$("copySheetDialog"),copyTarget=$("copySheetDate"),copySheetHelp=$("copySheetHelp"),copySubmit=$("copySheetSubmit");
let copySource="",copyPreview="";
const emptyDay=()=>({ink:[],pieces:[],note:"",noteStyle:null});
const validDay=p=>p&&typeof p==="object"&&!Array.isArray(p)&&typeof p.note==="string"&&Array.isArray(p.ink)&&Array.isArray(p.pieces);
const paperFields=p=>({note:p.note,ink:p.ink,pieces:p.pieces,noteStyle:p.noteStyle?normalizedDayNoteStyle(p):null});
function dayWritten(p){
 if(p===undefined)return false;
 if(!validDay(p))return true; // Fail closed on malformed data.
 return !!(p.note||p.ink.length||p.pieces.length);
}
function copyRead(){
 const disk=JSON.parse(localStorage.getItem(storeKey)||"{}");
 if(!disk||typeof disk!=="object"||Array.isArray(disk))throw new Error("invalid data");
 return disk;
}
function copyDate(value){
 if(!/^\d{4}-\d{2}-\d{2}$/.test(value)||value<"1900-01-01"||value>"2100-12-31")return null;
 const d=new Date(value+"T12:00:00");return Number.isFinite(d.getTime())&&dkey(d)===value?d:null;
}
function copyTargetCheck(){
 const dest=copyTarget.value,d=copyDate(dest);
 if(!dest)return {error:"先選要貼到哪一天。"};
 if(!d)return {error:"請選一個有效日期。"};
 if("d:"+dest===copySource)return {error:"請選跟原頁不同的日期。"};
 const disk=copyRead(),src=disk[copySource],other=disk["d:"+dest];
 if(!validDay(src)||!dayWritten(src))return {error:"原頁目前沒有已儲存的日記內容可搬。"};
 const inView=local[copySource];
 if(!validDay(inView)||JSON.stringify(paperFields(src))!==copyPreview||JSON.stringify(paperFields(inView))!==copyPreview)
  return {error:"原頁有變動，請關閉後重新開啟。"};
 if(dayWritten(other)||dayWritten(local["d:"+dest]))return {error:"這一天已經有日記、手寫或素材，不會覆蓋。請選另一個日期。"};
 return {dest,d,disk,src};
}
function copyFeedback(){
 try{
  const check=copyTargetCheck();
  copySheetHelp.textContent=check.error||"從 "+copySource.slice(2)+" 搬到 "+check.dest+"。只搬日記紙頁，兩天的打卡與待辦都會留在原日期。";
  copySubmit.disabled=!!check.error;
 }catch{copySubmit.disabled=true;copySheetHelp.textContent="目前讀不到已儲存的日記，沒有變更任何頁面。";}
}
$("copySheetOpen").onclick=()=>{
 if(view!=="day"||journalOnly)return;
 if(mode!=="browse")setMode("browse");
 copySource=current;const src=state(current);copyPreview=JSON.stringify(paperFields(src));
 const count=src.pieces.filter(o=>o.g==="photos").length;
 $("copySheetSummary").textContent="原頁："+copySource.slice(2)+"。有 "+src.pieces.length+" 個素材（含 "+count+" 張照片）、"+src.ink.length+" 筆手寫。";
 copyTarget.value="";copyTarget.setAttribute("min","1900-01-01");copyTarget.setAttribute("max","2100-12-31");
 copyFeedback();copySheetDialog.showModal();
};
for(const [id,step] of [["copySheetPrev",-1],["copySheetNext",1]]){
 $(id).onclick=()=>{const d=copyDate(copySource.slice(2));if(d){d.setDate(d.getDate()+step);copyTarget.value=dkey(d);copyFeedback();}};
}
copyTarget.oninput=copyTarget.onchange=copyFeedback;
$("copySheetCancel").onclick=()=>copySheetDialog.close();
$("copySheetForm").onsubmit=e=>{
 e.preventDefault();
 try{
  const check=copyTargetCheck();
  if(check.error){copyFeedback();return;}
  const {dest,d,disk,src}=check,k="d:"+dest;
  const next={...disk,[copySource]:{...src,...emptyDay()},[k]:{...disk[k],...paperFields(src)}};
  localStorage.setItem(storeKey,JSON.stringify(next)); // Both dates change together, or neither changes.
  Object.assign(local,next);history.delete(copySource);history.delete(k);
  copySheetDialog.close();date=d;view="day";journalOnly=false;showDate();setMode("browse");
  $("copySheetNotice").textContent="日記已搬到 "+dest+"。";
  copySheetNoticeTimer=setTimeout(()=>{$("copySheetNotice").textContent="";},3200);
  window.dispatchEvent(new Event("today-backup-changed"));
 }catch{copySubmit.disabled=true;copySheetHelp.textContent="搬移沒有完成，兩個日期都沒有變更。請確認剩餘空間後再試。";}
};


const monthPngOpen=$("monthPngOpen"),monthPngDialog=$("monthPngDialog"),monthPngSave=$("monthPngSave"),monthPngImage=$("monthPngImage");
let monthPngVersion=0,monthPng=null;
function monthPngModel(doc,year,month){
 // This is an export-only allowlist, NOT a clone of the calendar DOM or book.
 // Letters/digits assembled on the page can spell a private name or number.
 const pieces=doc.pieces.filter(p=>p&&typeof p.g==="string"&&Object.hasOwn(words,p.g)&&
  !["photos","notes","labels","postal","numbers",alphabetGroup].includes(p.g)&&!p.photoId&&!p.text&&
  Number.isInteger(p.i)&&p.i>=0&&p.i<words[p.g].length&&[p.x,p.y,p.w,p.spin].every(Number.isFinite)&&
  p.x>=0&&p.x<=1000&&p.y>=0&&p.y<=1000&&p.w>0&&p.w<=100).map((p,k)=>({
   g:p.g,i:p.i,x:p.x,y:p.y,w:p.w,spin:p.spin%360,color:Number.isInteger(p.color)?p.color:undefined,
   bloom:Number.isInteger(p.bloom)?p.bloom:undefined,
   ratio:p.g==='tape'&&Number.isFinite(p.ratio)&&p.ratio>=.15&&p.ratio<=200?p.ratio:undefined,tapeRepeat:p.g==='tape'&&p.tapeRepeat===true,mirrorX:pieceMirrored(p),k,rank:stackRank(p)
  }));
 pieces.sort((a,b)=>(a.rank??Number.MAX_SAFE_INTEGER)-(b.rank??Number.MAX_SAFE_INTEGER)||a.k-b.k);
 const start=1-new Date(year,month,1,12).getDay();
 const days=Array.from({length:42},(_,i)=>{
  const d=new Date(year,month,start+i,12),official=TaiwanHolidays.forDate(dkey(d),d.getDay());
  return {day:d.getDate(),muted:d.getMonth()!==month,red:!!official.off||(i%7===0||i%7===6)&&!official.short,lunar:lunar(d)};
 });
 return {year,month,days,pieces};
}
function pngLocalArt(src){
 if(/^data:image\/svg\+xml(?:;charset=[a-z0-9-]+)?,/i.test(src))return src;
 const base=new URL(".",document.baseURI),asset=new URL(src,base);
 return asset.origin===base.origin&&asset.pathname.startsWith(base.pathname)&&
  /^(?:art\/(?:packs\/)?)?[a-z0-9][a-z0-9_-]*\.(?:webp|svg|png)$/i.test(asset.pathname.slice(base.pathname.length))&&
  !asset.hash&&!asset.search?asset.href:null;
}
function pngDrawPieceStyle(p,stage,sourceWidth){
 const holder=make("div","piece" +(p.g==="tape"?" piece-tape":"")),core=make("div","piece-core");
 holder.style.width=p.w+"%";holder.style.setProperty("--spin","0deg");holder.style.left="50%";holder.style.top="50%";
 const el=material(p.g,p.i,{color:p.color,bloom:p.bloom});
 if(p.ratio!=null&&!p.tapeRepeat)el.style.aspectRatio=String(p.ratio);
 core.append(el);holder.append(core);stage.append(holder);
 try{
  const css=getComputedStyle(el),r=el.getBoundingClientRect();
  const w=r.width/sourceWidth,h=r.height/sourceWidth;
  if(!w||!h)return null;
  const bg=css.backgroundImage,m=bg.match(/^url\("([^"]+)"\)$/);
  let raw=m?.[1]||"";
  const svg=el.firstElementChild;
  if(!raw&&svg?.localName==="svg"){
   // Only fixed built-in stamp vectors can produce an SVG here; private postmarks never enter material().
   svg.setAttribute("width","480");svg.setAttribute("height","480");
   raw="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(new XMLSerializer().serializeToString(svg));
  }
  const src=raw?pngLocalArt(raw):null;
  if(!src)return null;
  return {src,w,h:p.tapeRepeat&&p.ratio?w/p.ratio:h,repeatRatio:p.tapeRepeat&&p.ratio?w/h:null,bg:css.backgroundColor,pos:[css.backgroundPositionX,css.backgroundPositionY],size:css.backgroundSize,
   opacity:parseFloat(css.opacity)||1,blend:css.mixBlendMode,clip:css.clipPath};
 }finally{holder.remove();}
}
function pngImageLoad(src,memo){
 if(memo.has(src)){const a=memo.get(src);memo.delete(src);memo.set(src,a);return a;}
 if(memo.size>=12)memo.delete(memo.keys().next().value);
 const p=new Promise((resolve,reject)=>{
  const image=new Image();
  const timer=setTimeout(()=>{image.onload=image.onerror=null;reject(Error("image timeout"));},6000);
  const done=()=>{clearTimeout(timer);image.onload=image.onerror=null;};
  image.onload=()=>{done();resolve(image);};
  image.onerror=()=>{done();reject(Error("image unavailable"));};
  image.src=src;
 });
 memo.set(src,p);return p;
}
function pngBgSize(s,w,h,img){
 const ratio=img.naturalWidth/img.naturalHeight;
 if(s==="contain"||s==="cover"){
  const k=(s==="contain"?Math.min:Math.max)(w/img.naturalWidth,h/img.naturalHeight);
  return [img.naturalWidth*k,img.naturalHeight*k];
 }
 const [a,b="auto"]=s.split(/\s+/);
 const dimension=(v,n)=>v.endsWith("%")?n*parseFloat(v)/100:null;
 const x=dimension(a,w),y=dimension(b,h);
 return [x??(y==null?w:y*ratio),y??(x==null?h:x/ratio)];
}
function pngCanvasSize(art,w,h,img){return pngBgSize(art.size,w,h,img);}
function pngArtCoordinate(t,gap){return t.endsWith("%")?gap*parseFloat(t)/100:t==="center"?gap/2:t==="right"||t==="bottom"?gap:0;}
function pngClip(ctx,raw,w,h){
 const match=raw.match(/^polygon\(([\d.,%\s-]+)\)$/);
 if(!match){ctx.beginPath();ctx.rect(-w/2,-h/2,w,h);ctx.clip();return;}
 const points=match[1].split(",").map(pair=>pair.trim().split(/\s+/).map(parseFloat));
 if(points.length<3||points.some(p=>p.length!==2||p.some(n=>!Number.isFinite(n)))){
  ctx.beginPath();ctx.rect(-w/2,-h/2,w,h);ctx.clip();return;
 }
 ctx.beginPath();points.forEach(([x,y],i)=>ctx[i?"lineTo":"moveTo"](x*w/100-w/2,y*h/100-h/2));ctx.closePath();ctx.clip();
}
// Capture only fixed UI appearance, never calendar content or account data.
function monthPngBackground(el){
 const cs=getComputedStyle(el),style={};
 for(const k of ["background-color","background-image","background-size","background-position","background-repeat"])style[k]=cs.getPropertyValue(k);
 // Built-in paper textures are SVG data URLs; never fetch external backgrounds.
 const urls=[...style["background-image"].matchAll(/url\(\s*["']?([^"')]+)["']?\s*\)/gi)];
 if(urls.some(m=>!m[1].startsWith("data:image/svg+xml,")&&!m[1].startsWith("data:image/svg+xml;charset=utf-8,")))style["background-image"]="none";
 return style;
}
function monthPngTheme(){
 const css=x=>getComputedStyle(x);
 const body=monthPngBackground(document.body),root=css(document.documentElement),frame=css($("diaryFolio")),week=css($("weekdays"));
 const cells=[...$("dategrid").children].map(cell=>{
  const c=css(cell),n=css(cell.querySelector(".n")),l=css(cell.querySelector(".lunar"));
  return {line:c.borderBottomColor,right:c.borderRightWidth,down:c.borderBottomWidth,ink:n.color,lunar:l.color,opacity:Number(c.opacity)||1,today:cell.classList.contains("today"),todayBg:n.backgroundColor,todayEdge:n.borderTopColor};
 });
 return {body,outerColor:root.backgroundColor,frame:frame.backgroundColor,frameEdge:frame.borderTopColor,heading:css($("period")).color,week:week.backgroundColor,weekEdge:week.borderTopColor,weekday:[...$("weekdays").children].map(x=>css(x).color),paper:monthPngBackground(page),cells};
}
async function monthPngPaintBackground(ctx,style,x,y,w,h,logicalW,logicalH){
 const color=style["background-color"];
 if(color&&color!=="rgba(0, 0, 0, 0)"&&color!=="transparent"){ctx.fillStyle=color;ctx.fillRect(x,y,w,h);}
 if(!style["background-image"]||style["background-image"]==="none")return true;
 // Rasterize only an empty, styled rectangle. No DOM screenshots or private text.
 const div=document.createElementNS("http://www.w3.org/1999/xhtml","div");
 div.style.width=logicalW+"px";div.style.height=logicalH+"px";div.style.margin="0";div.style.padding="0";
 for(const [key,val] of Object.entries(style))div.style.setProperty(key,val);
 const xml='<svg xmlns="http://www.w3.org/2000/svg" width="'+Math.round(w)+'" height="'+Math.round(h)+'" viewBox="0 0 '+logicalW+' '+logicalH+'" preserveAspectRatio="none"><foreignObject width="'+logicalW+'" height="'+logicalH+'">'+new XMLSerializer().serializeToString(div)+'</foreignObject></svg>';
 try{
  const img=await pngImageLoad("data:image/svg+xml;charset=utf-8,"+encodeURIComponent(xml),new Map());
  // A renderer that disallows SVG foreignObject must not taint the final PNG.
  const trial=document.createElement("canvas");trial.width=Math.round(w);trial.height=Math.round(h);const tc=trial.getContext("2d");
  tc.drawImage(img,0,0,trial.width,trial.height);
  if(tc.getImageData(Math.floor(trial.width/2),Math.floor(trial.height/2),1,1).data[3]===0)return false;
  ctx.drawImage(trial,x,y,w,h);return true;
 }catch{return false;}
}
async function renderMonthPng(model,sourceW,sourceH,token){
 const out=document.createElement("canvas"),W=1400,M=54,BW=W-2*M,top=207;
 const BH=Math.round(BW*cap(sourceH/sourceW,.62,1.55)),H=top+BH+M;
 out.width=W;out.height=H;
 const ctx=out.getContext("2d",{alpha:false}),memo=new Map(),theme=monthPngTheme();
 ctx.fillStyle=theme.outerColor==="rgba(0, 0, 0, 0)"?"#e6eff3":theme.outerColor;ctx.fillRect(0,0,W,H);
 const outerOK=await monthPngPaintBackground(ctx,theme.body,0,0,W,H,sourceW*W/BW,sourceH*H/BH);
 if(token!==monthPngVersion)return null;
 ctx.fillStyle=theme.frame;ctx.beginPath();ctx.roundRect(24,24,W-48,H-48,34);ctx.fill();
 ctx.strokeStyle=theme.frameEdge;ctx.lineWidth=1.5;ctx.stroke();
 ctx.fillStyle=theme.heading;ctx.font='600 55px sans-serif';ctx.textAlign="left";ctx.textBaseline="top";
 ctx.fillText(model.year+" / "+String(model.month+1).padStart(2,"0"),M+2,58);
 ctx.fillStyle=theme.week;ctx.fillRect(M,140,BW,67);
 ctx.fillStyle=theme.weekEdge;ctx.fillRect(M,140,BW,2);
 const cw=BW/7,ch=BH/6;
 for(const [i,name] of [..."日一二三四五六"].entries()){
  ctx.fillStyle=theme.weekday[i];ctx.font='600 30px sans-serif';ctx.textAlign="center";
  ctx.fillText(name,M+(i+.5)*cw,160);
 }
 const paperOK=await monthPngPaintBackground(ctx,theme.paper,M,top,BW,BH,sourceW,sourceH);
 if(token!==monthPngVersion)return null;
 ctx.textAlign="left";
 for(const [i,x] of model.days.entries()){
  const px=M+(i%7)*cw,py=top+Math.floor(i/7)*ch,c=theme.cells[i];
  ctx.save();ctx.globalAlpha=c.opacity;
  ctx.strokeStyle=c.line;ctx.lineWidth=1.75;ctx.beginPath();
  if(parseFloat(c.right)>0){ctx.moveTo(px+cw,py);ctx.lineTo(px+cw,py+ch);}
  if(parseFloat(c.down)>0){ctx.moveTo(px,py+ch);ctx.lineTo(px+cw,py+ch);}ctx.stroke();
  if(c.today&&c.todayBg!=="rgba(0, 0, 0, 0)"){ctx.fillStyle=c.todayBg;ctx.strokeStyle=c.todayEdge;ctx.beginPath();ctx.arc(px+35,py+32,27,0,Math.PI*2);ctx.fill();ctx.stroke();}
  ctx.fillStyle=c.ink;ctx.font='600 31px sans-serif';ctx.fillText(String(x.day),px+15,py+13);
  if(x.lunar){ctx.fillStyle=c.lunar;ctx.font='500 17px sans-serif';ctx.textAlign="right";ctx.fillText(x.lunar,px+cw-13,py+20);ctx.textAlign="left";}
  ctx.restore();
 }
 const host=make("div","folio"),stage=make("div","page");
 host.inert=true;host.setAttribute("aria-hidden","true");
 host.style.cssText="position:fixed;left:-13000px;top:0;visibility:hidden;pointer-events:none;padding:0;margin:0;border:0;max-width:none;width:"+sourceW+"px";
 stage.dataset.view="month";stage.dataset.mode="browse";
 stage.style.cssText="width:"+sourceW+"px;height:"+sourceH+"px;margin:0;border:0;box-sizing:border-box";
 host.append(stage);document.body.append(host);
 ctx.save();
 ctx.beginPath();ctx.rect(M,top,BW,BH);ctx.clip();
 let missing=0;
 try{
  for(const piece of model.pieces){
   if(token!==monthPngVersion)return null;
   try{
    const art=pngDrawPieceStyle(piece,stage,sourceW);if(!art){missing++;continue;}
    const img=await pngImageLoad(art.src,memo),w=art.w*BW,h=art.h*BW;
    const [iw,ih]=pngCanvasSize(art,w,h,img);
    const sx=pngArtCoordinate(art.pos[0],w-iw),sy=pngArtCoordinate(art.pos[1],h-ih);
    ctx.save();
    try{
     ctx.translate(M+piece.x*BW/1000,top+piece.y*BH/1000);ctx.rotate(piece.spin*Math.PI/180);if(piece.mirrorX===true)ctx.scale(-1,1);
     ctx.globalAlpha=art.opacity;ctx.globalCompositeOperation=art.blend==="multiply"?"multiply":"source-over";
     if(art.repeatRatio){
      const tileWidth=h*art.repeatRatio;
      ctx.beginPath();ctx.rect(-w/2,-h/2,w,h);ctx.clip();
      for(let left=-w/2,n=0;left<w/2&&n<128;left+=tileWidth,n++){
       const [tw,th]=pngCanvasSize(art,tileWidth,h,img),tx=pngArtCoordinate(art.pos[0],tileWidth-tw),ty=pngArtCoordinate(art.pos[1],h-th);
       ctx.save();ctx.translate(left+tileWidth/2,0);pngClip(ctx,art.clip,tileWidth,h);
       if(art.bg&&art.bg!=="rgba(0, 0, 0, 0)"&&art.bg!=="transparent"){ctx.fillStyle=art.bg;ctx.fillRect(-tileWidth/2,-h/2,tileWidth,h);}
       ctx.drawImage(img,-tileWidth/2+tx,-h/2+ty,tw,th);ctx.restore();
      }
     }else{
      pngClip(ctx,art.clip,w,h);
      if(art.bg&&art.bg!=="rgba(0, 0, 0, 0)"&&art.bg!=="transparent"){ctx.fillStyle=art.bg;ctx.fillRect(-w/2,-h/2,w,h);}
      ctx.drawImage(img,-w/2+sx,-h/2+sy,iw,ih);
     }
    }finally{ctx.restore();}
   }catch{missing++;}
  }
 }finally{ctx.restore();host.remove();}
 return {url:out.toDataURL("image/png"),missing,textureFallback:!paperOK||!outerOK};
}
monthPngOpen.onclick=async()=>{
 if(view!=="month"||monthPngDialog.open)return;
 const sourceW=page.clientWidth,sourceH=page.clientHeight;
 if(!sourceW||!sourceH)return;
 const key=current,token=++monthPngVersion,model=monthPngModel(state(key),date.getFullYear(),date.getMonth());
 monthPng=null;monthPngImage.hidden=true;monthPngImage.removeAttribute("src");monthPngSave.disabled=true;
 $("monthPngStatus").textContent="正在用這個月的公開素材製作預覽…";
 monthPngDialog.showModal();
 try{
  const result=await renderMonthPng(model,sourceW,sourceH,token);
  if(token!==monthPngVersion||!monthPngDialog.open||!result)return;
  if(!result.url.startsWith("data:image/png;base64,"))throw Error("not a PNG");
  monthPng={url:result.url,filename:"貼貼日曆-"+key.slice(2)+".png"};
  monthPngImage.src=result.url;monthPngImage.hidden=false;
  $("monthPngStatus").textContent=result.missing?"有 "+result.missing+" 個內建素材目前載不到，預覽沒放入這些素材。":"只有這個月的日期和內建裝飾。"+(result.textureFallback?" 這個裝置僅能繪製底色，紙紋或背景漸層無法完全顯示。":"");
  monthPngSave.disabled=false;
 }catch{if(token===monthPngVersion)$("monthPngStatus").textContent="無法製作預覽，沒有儲存或傳送任何東西。請關閉後再試。";}
};
$("monthPngClose").onclick=()=>monthPngDialog.close();
monthPngDialog.addEventListener("close",()=>{monthPngVersion++;monthPng=null;monthPngImage.hidden=true;monthPngImage.removeAttribute("src");});
monthPngSave.onclick=async()=>{
 if(!monthPng)return;
 const {url,filename}=monthPng;
 if(new URLSearchParams(location.search).has("native")){
  try{
   if(typeof window.DiaryPng?.save!=="function")throw Error("save unavailable");
   const token=monthPngVersion;
   monthPngSave.disabled=true;
   $("monthPngStatus").textContent="請在手機選擇儲存位置。沒有自動分享。";
   try{
    const saved=await window.DiaryPng.save(url.slice("data:image/png;base64,".length),filename.replace("貼貼日曆-","tape-diary-"));
    if(token===monthPngVersion)$("monthPngStatus").textContent=saved?"PNG 已儲存，沒有分享。":"已取消儲存。";
   }catch{
    if(token===monthPngVersion)$("monthPngStatus").textContent="PNG 沒有儲存成功，可以再試一次。";
   }finally{if(token===monthPngVersion)monthPngSave.disabled=false;}
  }catch{$("monthPngStatus").textContent="這個 Android 版本無法儲存這張圖。你可以在網頁版下載 PNG。";}
  return;
 }
 const a=make("a");a.download=filename;a.href=url;document.body.append(a);a.click();a.remove();
 $("monthPngStatus").textContent="已送到瀏覽器下載，沒有自動分享。";
};


function renderGrid(){
 const monthFirst=new Date(date.getFullYear(),date.getMonth(),1,12),start=1-monthFirst.getDay(), nodes=[];
 for(let i=0;i<42;i++){
  const d=new Date(date.getFullYear(),date.getMonth(),start+i,12);
  const holiday=TaiwanHolidays.forDate(dkey(d),d.getDay());
  const dateStyle=holiday.off?" is-red-date":holiday.short?" is-makeup-workday":"";
  const item=make("button","date"+dateStyle+(d.getMonth()!==date.getMonth()?" off":"")+(dkey(d)===dkey(now)?" today":""));
  item.type="button";item.tabIndex=mode==="browse"?0:-1;item.setAttribute("aria-label",(d.getMonth()+1)+"月"+d.getDate()+"日的手帳");item.dataset.date=dkey(d);
  const line=make("span","date-line");
  line.append(make("span","n",String(d.getDate())),make("span","lunar",lunar(d)));item.append(line);
  if(holiday.short){const badge=make("span","holiday-name",holiday.short);badge.id="holiday-"+dkey(d);badge.title=holiday.name;item.setAttribute("aria-describedby",badge.id);item.append(badge);}
  item.onclick=()=>{view="day";journalOnly=false;date=d;showDate();};nodes.push(item);
 }
 $("dategrid").replaceChildren(...nodes);
}
function step(n){date=view==="day"?new Date(date.getFullYear(),date.getMonth(),date.getDate()+n,12):new Date(date.getFullYear(),date.getMonth()+n,1,12);showDate();}
$("prev").onclick=()=>step(-1);$("next").onclick=()=>step(1);
$("today").onclick=()=>{now=new Date();date=new Date(now.getFullYear(),now.getMonth(),now.getDate(),12);showDate();};
$("month").onclick=()=>{if(view!=="month"){view="month";journalOnly=false;showDate();}};
function openTodayView(checklist){
 now=new Date();date=new Date(now.getFullYear(),now.getMonth(),now.getDate(),12);
 view="day";journalOnly=checklist;showDate();setMode("browse");
}
$("day").onclick=()=>openTodayView(false);
function openJournalPage(){
 if(view!=="day"||!journalOnly){journalOnly=true;view="day";showDate();}
}
$("journalTab").onclick=()=>openTodayView(true);
$("journalPrev").onclick=()=>step(-1);
$("journalNext").onclick=()=>step(1);
$("daynote").addEventListener("input",e=>{state(current).note=e.target.value;safe();if(view==="day")renderLittleJournal();});
const noteInkColors=[["自動配色","auto"],["墨藍","#314660"],["可可棕","#805848"],["灰黑","#323138"],["月光白","#ffffff"],["奶油米白","#fff2d5"],["霧銀藍","#d5e6fa"],["柔霧粉","#f5c8d8"],["淡薰衣紫","#e2d2f7"],["淺薄荷","#c4ebd7"],["香檳金","#f4d8a0"],["霜青","#bde8ed"]];
function normalizedDayNoteStyle(doc){
 const v=doc?.noteStyle;
 return {font:paperFonts.some(x=>x[1]===v?.font)?v.font:"hand",bold:v?.bold===true,color:noteInkColors.some(x=>x[1]===v?.color)?v.color:"auto"};
}
function applyDayNoteStyle(doc){
 const v=normalizedDayNoteStyle(doc);
 for(const field of [$("daynote"),$("diaryTypingInput")]){
  if(!field)continue;
  for(const [,id] of paperFonts)field.classList.toggle("type-"+id,id===v.font);
  field.style.fontWeight=v.bold?"700":"";
  if(v.color==="auto")field.style.removeProperty("--note-typed-color");else field.style.setProperty("--note-typed-color",v.color);
 }
}
// Edit in a top-anchored, separately scrollable paper panel. Android WebView may
// report no viewport resize at all while the IME overlays the lower screen.
(()=>{
 const field=$("daynote"),paper=$("daypaper");
 if(!field||!paper||document.documentElement.hasAttribute("data-widget"))return;
 const panel=document.createElement("dialog");
 panel.id="diaryTypingPanel";panel.setAttribute("aria-labelledby","diaryTypingTitle");
 const shell=document.createElement("div");shell.className="diary-typing-shell";
 const head=document.createElement("div");head.className="diary-typing-head";
 const title=document.createElement("span");title.id="diaryTypingTitle";title.textContent="小日記";title.title="自動儲存";
 const font=document.createElement("select");font.id="diaryNoteFont";font.setAttribute("aria-label","日記字體");
 for(const [label,value] of paperFonts){const opt=document.createElement("option");opt.value=value;opt.textContent=label;font.append(opt);}
 const color=document.createElement("select");color.id="diaryNoteColor";color.setAttribute("aria-label","日記文字顏色");
 for(const [label,value] of noteInkColors){const opt=document.createElement("option");opt.value=value;opt.textContent=label;color.append(opt);}
 const bold=document.createElement("button");bold.type="button";bold.id="diaryNoteBold";bold.textContent="粗體";bold.setAttribute("aria-label","整篇粗體");bold.setAttribute("aria-pressed","false");
 const done=document.createElement("button");done.type="button";done.textContent="完成";
 const editor=document.createElement("textarea");editor.id="diaryTypingInput";
 editor.maxLength=field.maxLength;editor.placeholder=field.placeholder;
 editor.setAttribute("aria-label","編輯小日記");editor.autofocus=true;
 head.append(title,font,color,bold,done);shell.append(head,editor);panel.append(shell);document.body.append(panel);
 const vv=window.visualViewport;
 let full=0,editingKey=null,frame=0,lastCommitted="",closing=false;
 field.readOnly=true;
 const screenHeight=()=>Math.min(window.innerHeight||document.documentElement.clientHeight||640,vv?.height||Infinity);
 function matchPaper(){
  const cs=getComputedStyle(field),rect=field.getBoundingClientRect();
  const width=Math.max(1,rect.width-(field.offsetWidth-field.clientWidth));
  panel.style.width=(width+2)+"px";
  editor.style.width=width+"px";
  // Font, line height and padding come from ONE shared relative-unit CSS rule.
  // Never round-trip computed px into inline styles: WebView text zoom can scale
  // those values twice, causing both larger text and earlier wrapping.

 }
 function fit(){
  frame=0;if(!panel.open)return;
  matchPaper();
  const h=screenHeight(), top=vv?.offsetTop||0;
  // Even if the keyboard produces NO resize, stay in the top third.
  // When a real resize is detected, use the full available height.
  const resized=full-h>70;
  const wanted=resized?Math.min(420,h-16):Math.min(300,Math.floor(full*.32));
  panel.style.top="calc("+Math.max(0,Math.round(top))+"px + var(--diary-safe-top, 0px) + 4px)";
  const topInset=Math.max(4,panel.getBoundingClientRect().top-top);
  panel.style.height=Math.max(72,Math.min(wanted,h-topInset-8))+"px";
  if(document.activeElement===editor){
   const caret=editor.selectionEnd;
   if(caret===editor.value.length)editor.scrollTop=editor.scrollHeight;
  }
 }
 function queue(){if(panel.open&&!frame)frame=requestAnimationFrame(fit);}
 function commit(){
  if(!editingKey||current!==editingKey||view!=="day")return;
  if(editor.value===lastCommitted)return;
  lastCommitted=editor.value;field.value=editor.value;
  field.dispatchEvent(new Event("input",{bubbles:true}));
 }
 function open(e){
  if(e?.type==="keydown"&&!["Enter"," "].includes(e.key))return;
  if(field.hidden||paper.hidden||view!=="day"||page.dataset.mode!=="browse"||panel.open||closing||document.documentElement.hasAttribute("data-widget"))return;
  e?.preventDefault();
  editingKey=current;full=screenHeight();
  const style=normalizedDayNoteStyle(state(current));font.value=style.font;color.value=style.color;
  bold.setAttribute("aria-pressed",String(style.bold));applyDayNoteStyle(state(current));
  editor.value=field.value;lastCommitted=editor.value;panel.showModal();fit();
  editor.focus({preventScroll:true});
  editor.setSelectionRange(editor.value.length,editor.value.length);editor.scrollTop=editor.scrollHeight;
  queue();
 }
 function finish(){
  if(!panel.open||closing)return;closing=true;commit();
  editor.blur();panel.close();editingKey=null;
  if(document.activeElement===field)field.blur();
  closing=false;
 }
 function changeStyle(){
  if(!panel.open||editingKey!==current)return;
  commit();const doc=state(current),v={font:font.value,bold:bold.getAttribute("aria-pressed")==="true",color:color.value};
  if(v.font==="hand"&&!v.bold&&v.color==="auto")delete doc.noteStyle;else doc.noteStyle=v;
  applyDayNoteStyle(doc);safe();fit();
 }
 font.addEventListener("change",changeStyle);color.addEventListener("change",changeStyle);
 bold.addEventListener("click",()=>{bold.setAttribute("aria-pressed",String(bold.getAttribute("aria-pressed")!=="true"));changeStyle();});
 field.addEventListener("click",open);
 field.addEventListener("keydown",open);
 field.addEventListener("diary-open-editor",open);
 editor.addEventListener("input",commit);
 editor.addEventListener("compositionend",commit);
 done.addEventListener("click",finish);
 panel.addEventListener("cancel",e=>{e.preventDefault();finish();});
 panel.addEventListener("close",()=>{if(editingKey){commit();editingKey=null;}});
 window.addEventListener("resize",queue,{passive:true});
 vv?.addEventListener("resize",queue,{passive:true});vv?.addEventListener("scroll",queue,{passive:true});
})();

function openDiarySettings(section){
 const dialog=$("diarySettings");
 if(!dialog.open)dialog.showModal();
 if(section)$(section).open=true;
}
$("openDiarySettings").onclick=()=>openDiarySettings();
const backgroundKey="ting-tape-diary-paper-v1";
const darkThemeKeys=new Set(["night-stars","black-hole","midnight-forest","deep-sea","violet-dusk"]);
const paperBackgrounds=[
 ["dot","奶油點陣"],["grid","細藍方格"],["lined","鋼筆橫線"],["rice","米白纖維紙"],
 ["kraft","淡牛皮紙"],["kraft-grid","牛皮方格"],["linen","暖燕麥棉紙"],["mist","晨霧藍紙"],
 ["white","白紙"],["ivory","象牙白"],["butter","奶油黃"],["petal","櫻花粉"],["mint","薄荷綠"],["sky","晴空藍"],["lavender","薰衣紫"],["pebble","暖石灰"],
 ...[["night-stars","夜晚星空"],["black-hole","神秘黑洞"],["midnight-forest","午夜森林"],["deep-sea","深海月光"],["violet-dusk","紫夜暮霧"]]
];
function applyDiaryPaper(value){
 const selected=paperBackgrounds.some(([id])=>id===value)?value:"dot";
 if(selected==="dot")delete document.documentElement.dataset.diaryPaper;
 else document.documentElement.dataset.diaryPaper=selected;
 document.documentElement.toggleAttribute("data-dark-paper",darkThemeKeys.has(selected));
 // Choose a readable default for new strokes; previously written stroke colours stay intact.
 if(darkThemeKeys.has(selected)&&hue.pen===0)hue.pen=16;else if(!darkThemeKeys.has(selected)&&hue.pen===16)hue.pen=0;
 for(const btn of $("paperChoices").querySelectorAll("button"))setPressed(btn,btn.dataset.paper===selected);
}
const paperTiles=$("paperChoices");
for(const [start,end,label] of [[0,8,"紙紋"],[8,16,"素色"],[16,21,"夜色紙張"]]){
 const group=make("div","paper-tiles");group.setAttribute("aria-label",label);
 paperTiles.append(make("p","paper-category",label),group);
 for(const [id,label] of paperBackgrounds.slice(start,end)){
  const button=make("button","paper-option");button.type="button";button.dataset.paper=id;
  button.append(make("span","diary-paper-sample","17"),make("span","diary-paper-caption",label));
  button.onclick=()=>{
   try{localStorage.setItem(backgroundKey,id);}catch{$("paperStatus").textContent="目前無法儲存紙張設定。";return;}
   applyDiaryPaper(id);$("paperStatus").textContent="已使用「"+label+"」。";
   try{window.DiaryNative?.changed();}catch{}
  };
  group.append(button);
 }
}
try{applyDiaryPaper(localStorage.getItem(backgroundKey));}catch{applyDiaryPaper("dot");}
window.addEventListener("storage",e=>{if(e.key===backgroundKey)applyDiaryPaper(e.newValue);});
const diaryTones=[
 ["original","原本淡藍","#e6eff3","#dbe8ef"],
 ["oat","暖燕麥","#f1e6d3","#ebe0cb"],
 ["rose","霧豆沙","#f3e2e6","#f1dce2"],
 ["mint","薄荷綠","#e0eee5","#deebe1"],
 ["blue","晴空藍","#dcebf9","#dce9f8"],
 ["iris","薰衣紫","#ebe3f3","#ebe0f5"],
 ["honey","奶油黃","#f7eac2","#f4e7be"],
 ["stone","暖石灰","#e9e5df","#e9e5df"],
 ...[["night-stars","夜晚星空","#17263d","#26364e"],["black-hole","神秘黑洞","#16161d","#292732"],["midnight-forest","午夜森林","#182c28","#253e36"],["deep-sea","深海月光","#102b39","#1e3d4c"],["violet-dusk","紫夜暮霧","#2d2339","#3c304a"]]
];
const toneAppliers={};
for(const [axis,title,listId,swatch] of [
 ["outer","最外面的背景","outerToneChoices",2],
 ["frame","介面與月曆外框","frameToneChoices",3]
]){
 const storeKey="ting-tape-diary-"+axis+"-tone-v1";
 const attr=axis==="outer"?"diaryOuterTone":"diaryFrameTone";
 const list=$(listId);
 function applyTone(value){
  const id=diaryTones.some(t=>t[0]===value)?value:"original";
  if(id==="original")delete document.documentElement.dataset[attr];
  else document.documentElement.dataset[attr]=id;
  document.documentElement.toggleAttribute(axis==="outer"?"data-dark-outer":"data-dark-frame",darkThemeKeys.has(id));
  for(const button of list.children)setPressed(button,button.dataset.tone===id);
 }
 toneAppliers[axis]=applyTone;
 for(const tone of diaryTones){
  const [id,label]=tone, button=make("button","tone-option");
  button.type="button";button.dataset.tone=id;
  const chip=make("span","tone-chip");
  chip.style.backgroundColor=tone[swatch];chip.setAttribute("aria-hidden","true");
  button.append(chip,make("span","tone-label",label));
  button.onclick=()=>{
   try{localStorage.setItem(storeKey,id);}catch{$("appearanceStatus").textContent="目前無法儲存配色。";return;}
   applyTone(id);$("appearanceStatus").textContent=title+"已換成「"+label+"」。";
   if(axis==="frame")try{window.DiaryNative?.changed();}catch{}
  };
  list.append(button);
 }
 try{applyTone(localStorage.getItem(storeKey));}catch{applyTone("original");}
 window.addEventListener("storage",e=>{if(e.key===storeKey)applyTone(e.newValue);});
}
// Matching three-part sets are optional; each original independent selector remains.
const presetHost=$("nightThemeSets");
for(const [id,label,outer,frame] of diaryTones.filter(x=>darkThemeKeys.has(x[0]))){
 const btn=make("button","night-set",label);btn.type="button";btn.style.setProperty("--night-swatch",outer);btn.style.setProperty("--night-frame",frame);
 btn.onclick=()=>{
  const keys=[["ting-tape-diary-outer-tone-v1",id],["ting-tape-diary-frame-tone-v1",id],[backgroundKey,id]], previous=keys.map(([k])=>localStorage.getItem(k));
  try{keys.forEach(([k,v])=>localStorage.setItem(k,v));}catch{keys.forEach(([k],i)=>{try{previous[i]===null?localStorage.removeItem(k):localStorage.setItem(k,previous[i]);}catch{}});$("appearanceStatus").textContent="無法儲存配色，請重試。";return;}
  toneAppliers.outer(id);toneAppliers.frame(id);applyDiaryPaper(id);$("appearanceStatus").textContent="已套用「"+label+"」三件組。";try{window.DiaryNative?.changed();}catch{}
 };
 presetHost.append(btn);
}
$("closeDiarySettings").onclick=()=>$("diarySettings").close();
function setMode(m,keepSelection=false){
 closeMaterialPreview();if(m!=="ink")closeWritingZoom();
 if(m!=="decor"&&gesture){const changed=gesture.changed;endGesture();if(changed)safe();}
 mode=m;page.dataset.mode=m;if(!keepSelection)selected=null;chosen=null;if(m!=="ink")clearInkSelection();
 $("browse").textContent=m==="browse"?"瀏覽":"完成";
 $("browse").setAttribute("aria-label",m==="browse"?"瀏覽（素材已鎖定）":"完成編輯，返回瀏覽");
 for(const [id,k] of [["browse","browse"],["inkMode","ink"],["decorate","decor"]])setPressed($(id),m===k);
 $("brushes").hidden=m!=="ink";$("drawer").hidden=m!=="decor";
 for(const b of $("dategrid").children)b.tabIndex=m==="browse"?0:-1;
 $("daynote").tabIndex=m==="browse"?0:-1;
 if(m!=="decor"){manageOpen=false;resetMulti();showRecentMaterials();}
 if(m==="ink")renderBrush();if(m==="decor")renderSwatches();
 if(m!=="ink")textStatus(guides[m]);renderDecor();renderInk();
}
$("browse").onclick=()=>setMode("browse");$("inkMode").onclick=()=>setMode("ink");$("decorate").onclick=()=>setMode("decor");$("undo").onclick=undo;
const brushPrefsKey="tape-diary-ink-prefs-v1";
let brushPrefs={smooth:false,spacing:1,alt:""},erasing=null,eraseFrame=0;
try{Object.assign(brushPrefs,JSON.parse(localStorage.getItem(brushPrefsKey)||"{}"));}catch{}
function saveBrushPrefs(){try{localStorage.setItem(brushPrefsKey,JSON.stringify(brushPrefs));}catch{}}
const spacingValue=v=>v===.76||v===1.34?v:1;
const altValue=v=>colors.pen.some(([,tone])=>tone===v)?v:"";

// Ink selection geometry uses the same 0–1000 paper coordinates as saved strokes.
function inkLassoContains(p,poly){
 let inside=false;
 for(let i=0,j=poly.length-1;i<poly.length;j=i++){
  const [ax,ay]=poly[j],[bx,by]=poly[i];
  if((ay>p[1])!==(by>p[1])&&p[0]<(bx-ax)*(p[1]-ay)/(by-ay)+ax)inside=!inside;
 }return inside;
}
function inkSegs(points){return points.slice(1).map((p,i)=>[points[i],p]).concat(points.length===1?[[points[0],points[0]]]:[]);}
function inkDist(p,a,b){
 const x=b[0]-a[0],y=b[1]-a[1],u=x*x+y*y;
 const t=u?Math.max(0,Math.min(1,((p[0]-a[0])*x+(p[1]-a[1])*y)/u)):0;
 return Math.hypot(p[0]-a[0]-x*t,p[1]-a[1]-y*t);
}
function inkNearSegs(a,b,c,d,r) {
 const cross=(p,q,s)=>(q[0]-p[0])*(s[1]-p[1])-(q[1]-p[1])*(s[0]-p[0]);
 if(cross(a,b,c)*cross(a,b,d)<0 && cross(c,d,a)*cross(c,d,b)<0)return true;
 return Math.min(inkDist(a,c,d),inkDist(b,c,d),inkDist(c,a,b),inkDist(d,a,b))<=r;
}
function inkScreenPoints(s,rect){return s.points.map(p=>[p[0]*rect.width/1000,p[1]*rect.height/1000]);}
function inkBounds(points,pad=0){
 let l=Infinity,t=Infinity,r=-Infinity,b=-Infinity;
 for(const [x,y] of points){l=Math.min(l,x);t=Math.min(t,y);r=Math.max(r,x);b=Math.max(b,y);}
 return {l:l-pad,t:t-pad,r:r+pad,b:b+pad};
}
function inkBoundsTouch(a,b){return a.l<=b.r&&a.r>=b.l&&a.t<=b.b&&a.b>=b.t;}
function inkTouchInk(a,b,rect) {
 const x=inkScreenPoints(a,rect),y=inkScreenPoints(b,rect),r=(+a.width+ +b.width)/2;
 return inkBoundsTouch(inkBounds(x,r),inkBounds(y))&&inkSegs(x).some(([p,q])=>inkSegs(y).some(([n,m])=>inkNearSegs(p,q,n,m,r)));
}
function inkTouchPoly(s,poly,rect) {
 const xy=inkScreenPoints(s,rect);
 if(!inkBoundsTouch(inkBounds(xy,+s.width/2),inkBounds(poly)))return false;
 return xy.some(p=>inkLassoContains(p,poly))||inkSegs(xy).some(([p,q])=>poly.some((n,j)=>inkNearSegs(p,q,n,poly[(j+1)%poly.length],+s.width/2)));
}
function inkLassoHit(s,poly){
 // Include strokes when most of their length is inside the loop; a nearby line just touching the loop stays unselected.
 let covered=0,len=0;
 for(const [a,b] of inkSegs(s.points)){
  const d=Math.hypot(a[0]-b[0],a[1]-b[1]),steps=Math.max(1,Math.ceil(d/12)),w=(d||1)/steps;
  for(let i=0;i<steps;i++){const u=(i+.5)/steps;len+=w;if(inkLassoContains([a[0]+u*(b[0]-a[0]),a[1]+u*(b[1]-a[1])],poly))covered+=w;}
 }return len>0&&covered/len>=.64;
}


const inkSet=new Set();
let inkPickMode="tap",inkCycle=null,inkDrag=null;
function clearInkSelection(){
 inkSet.clear();inkIndex=-1;inkCycle=null;inkDrag=null;inkPickMode="tap";
}
function selectedInk(){return [...inkSet].sort((a,b)=>a-b).map(i=>state(current).ink[i]).filter(Boolean);}
function setInkFocus(){inkIndex=Array.from(inkSet).at(-1)??-1;}
function inkDone(){renderInk();renderBrush();safe();}
function inkMode(k){inkPickMode=k;inkCycle=null;renderInk();renderBrush();}
const inkSelectionActions=make("div","ink-stack-actions");
$("inkEditPanel").prepend(inkSelectionActions);
function addInkControl(host,name,run){const b=make("button","soft",name);b.type="button";b.onclick=run;host.append(b);return b}
const inkTap=addInkControl(inkSelectionActions,"逐筆點選",()=>inkMode("tap"));
const inkLasso=addInkControl(inkSelectionActions,"圈選",()=>inkMode("lasso"));
const inkNext=addInkControl(inkSelectionActions,"換一筆",()=>{
 const g=inkCycle;if(!g||g.list.length<2)return;
 const active=g.list[g.index];if(!g.before.has(active))inkSet.delete(active);
 g.index=(g.index+1)%g.list.length;inkSet.add(g.list[g.index]);
 setInkFocus();renderInk();renderBrush();
});
const inkClear=addInkControl(inkSelectionActions,"取消選取",()=>{clearInkSelection();renderInk();renderBrush();});
const inkCount=make("span","ink-selection-count");inkCount.setAttribute("aria-live","polite");inkSelectionActions.append(inkCount);

function inkTapAt(e,r){
 const doc=state(current),hit=stackRows(doc).reverse().filter(x=>x.type!=="piece"&&TapeGeometry.hitInk([x.o],e.clientX-r.left,e.clientY-r.top,r.width,r.height,e.pointerType==="touch"?13:9)>=0).map(x=>doc.ink.indexOf(x.o));
 if(hit.length){
  const i=hit[0],before=new Set(inkSet);
  if(inkSet.has(i))inkSet.delete(i);else inkSet.add(i);
  inkCycle=hit.length>1?{list:hit,index:0,before}:null;
 }else inkCycle=null;
 setInkFocus();renderInk();renderBrush();
}
function inkShiftPatch(line,dx,dy){
 const shift=([x,y])=>[x+dx,y+dy];
 return {points:line.points.map(shift),...(line.erased?{erased:line.erased.map(e=>({...e,points:e.points.map(shift)}))}:{})};
}
function inkDragStep(e,end=false){
 const g=inkDrag;if(!g||g.pointer!==e.pointerId)return false;
 const p=point(e,g.rect),last=g.poly.at(-1);
 if(g.mode==="lasso" && ((p[0]-last[0])**2+(p[1]-last[1])**2>12||end) && g.poly.length<1000)g.poly.push(p);
 if(g.mode==="move"){
  g.dx=cap(p[0]-g.poly[0][0],-g.box.l,1000-g.box.r);g.dy=cap(p[1]-g.poly[0][1],-g.box.t,1000-g.box.b);
 }
 return true;
}
function inkDragInkOverlay(){
 if(!inkDrag)return;
 if(inkDrag.mode==="lasso"&&inkDrag.poly.length>1){
  const p=document.createElementNS(svgNS,"polygon");p.classList.add("ink-pick-lasso");p.setAttribute("points",inkDrag.poly.map(x=>x.join(",")).join(" "));
  p.setAttribute("fill","#798ded26");p.setAttribute("stroke","#405da8");p.setAttribute("stroke-width","2");p.setAttribute("stroke-dasharray","4 3");p.setAttribute("vector-effect","non-scaling-stroke");pen.append(p);
 }
}
function endInkPick(e,cancelled) {
 if(!inkDrag||inkDrag.pointer!==e.pointerId)return false;
 if(!cancelled)inkDragStep(e,true);
 const g=inkDrag;inkDrag=null;captureBounds=null;
 if(!cancelled&&g.page===current){
  if(g.mode==="lasso"&&g.poly.length>3){
   const box=inkBounds(g.poly);
   if((box.r-box.l)*g.rect.width>6500&&(box.b-box.t)*g.rect.height>6500){
    inkSet.clear();state(current).ink.forEach((s,i)=>{if(inkLassoHit(s,g.poly))inkSet.add(i)});inkCycle=null;setInkFocus();
   }
  }
  if(g.mode==="move"&&(g.dx||g.dy)){
   remember();for(const s of selectedInk())Object.assign(s,inkShiftPatch(s,g.dx,g.dy));safe();
  }
 }
 renderInk();renderBrush();return true;
}
function inkPiecePolygon(piece,rect){
 const el=elementFor(piece.id),core=el?.querySelector(".piece-core");
 if(!el||!core)return [];
 const width=core.offsetWidth*(rect.width/page.clientWidth),height=core.offsetHeight*(rect.height/page.clientHeight);
 const mid=core.getBoundingClientRect(),cx=mid.left+mid.width/2-rect.left,cy=mid.top+mid.height/2-rect.top;
 const a=(+piece.spin||0)*Math.PI/180,co=Math.cos(a),si=Math.sin(a);
 return [[-width/2,-height/2],[width/2,-height/2],[width/2,height/2],[-width/2,height/2]].map(([x,y])=>[cx+x*co-y*si,cy+x*si+y*co]);
}
function inkFindLayer(rows,wanted,delta,rect){
 const wantedPositions=rows.flatMap((r,i)=>wanted.has(r.o)?[i]:[]);
 if(!wantedPositions.length||!rect.width||!rect.height)return -1;
 // Consider only the next overlap in the current direction, even if unrelated page decorations are in between.
 const start=delta>0?Math.min(...wantedPositions)+1:Math.max(...wantedPositions)-1;
 for(let i=start;i>=0&&i<rows.length;i+=delta){
  const r=rows[i];if(r===textLayer||wanted.has(r.o))continue;
  const poly=r.type==="piece"?inkPiecePolygon(r.o,rect):null;
  if(wantedPositions.some(j=>(i-j)*delta>0&&(poly?poly.length&&inkTouchPoly(rows[j].o,poly,rect):inkTouchInk(rows[j].o,r.o,rect))))return i;
 }return -1;
}
function moveInkStack(delta){
 const wanted=new Set(selectedInk()),rows=layerRows(state(current));
 const i=inkFindLayer(rows,wanted,delta,page.getBoundingClientRect());if(i<0)return;
 const target=rows[i],moving=rows.filter((r,j)=>wanted.has(r.o)&&(i-j)*delta>0);
 const rest=rows.filter(r=>!moving.includes(r));rest.splice(rest.indexOf(target)+(delta>0?1:0),0,...moving);
 remember();saveLayerRows(rest);renderDecor();inkDone();
 textStatus(delta>0?"已移到重疊素材上方。":"已移到重疊素材下方。");
}


function steerInk(action,clear=true){
 inkTask=action;if(clear)clearInkSelection();renderBrush();renderInk();
}
$("inkDraw").onclick=()=>steerInk("draw");
$("inkSelect").onclick=()=>steerInk("select");
$("inkErase").onclick=()=>steerInk("erase");
function editInk(patch){
 const line=state(current).ink[inkIndex];if(!line)return;
 remember();Object.assign(line,patch);renderInk();renderBrush();safe();
}
function deleteInk(i){
 const arr=state(current).ink;if(i<0||i>=arr.length)return;
 remember();arr.splice(i,1);clearInkSelection();renderInk();renderBrush();
 if(safe())textStatus("擦掉這一筆了。擦錯可以按「復原」。");
}
$("inkRemove").onclick=()=>{
 const doc=state(current),old=selectedInk();if(!old.length)return;
 remember();doc.ink=doc.ink.filter(s=>!old.includes(s));clearInkSelection();inkDone();
 textStatus("已擦掉選取的筆畫，可以復原。");
};
const borderSelect=$("borderPattern");
for(const [key,title] of TapeBorder.items){const o=make("option",null,title);o.value=key;borderSelect.append(o);}
for(const [label,tone] of colors.pen){const opt=make("option",null,label);opt.value=tone;$("stitchTone").append(opt);}
$("smoothInk").onchange=e=>{brushPrefs.smooth=e.target.checked;saveBrushPrefs();};
$("borderSpacing").onchange=e=>{
 const n=spacingValue(+e.target.value);
 if(inkTask==="select"&&isBorder(state(current).ink[inkIndex]))editInk({borderSpacing:n});
 else{brushPrefs.spacing=n;saveBrushPrefs();renderBrush();}
};
$("stitchTone").onchange=e=>{
 const tone=altValue(e.target.value);
 if(inkTask==="select"&&state(current).ink[inkIndex]?.border==="stitch")editInk({borderAlt:tone});
 else{brushPrefs.alt=tone;saveBrushPrefs();renderBrush();}
};
const isBorder=line=>line?.kind==="pen"&&TapeBorder.has(line.border);
const brushWidths=(kind,pattern)=>kind==="marker"?markerWidth:TapeBorder.has(pattern)?TapeBorder.widths:penWidth;
function inkLabel(line){return line.kind==="marker"?"螢光筆":isBorder(line)?"裝飾筆・"+TapeBorder.label(line.border):"細字筆";}
const inkZoomButton=make("button","soft","放大書寫");
inkZoomButton.type="button";$("inkEditPanel").before(inkZoomButton);
let writingZoom=null;
const zoomStyle=make("style");
zoomStyle.textContent=`.writing-zoom-controls,.ink-stack-actions{display:flex;flex-wrap:wrap;gap:5px;align-items:center}.writing-zoom-controls{padding:6px;background:#f5f0e8}.writing-zoom-controls button,.ink-stack-actions button{min-height:32px;padding:3px 8px;font-size:.77rem}.writing-zoom{min-width:0;border:1px solid #b9cdd1;border-radius:12px;overflow:hidden}.writing-zoom-view{position:relative;overflow:auto;overscroll-behavior:contain}.writing-zoom-stage{position:relative}.writing-zoom-stage>.page{position:absolute;top:0;left:0;transform-origin:0 0}.writing-zoom[data-pan=true] .drawing{pointer-events:none!important}.writing-zoom[data-pan=true] .daypaper textarea{pointer-events:none}.ink-mixed-layer{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;mix-blend-mode:normal}`;
document.head.append(zoomStyle);
function closeWritingZoom(returnToTools=false){
 if(!writingZoom)return;
 const {host,oldStyle}=writingZoom;
 writingZoom=null;host.replaceWith(page);
 if(oldStyle===null)page.removeAttribute("style");else page.setAttribute("style",oldStyle);
 if(returnToTools)inkZoomButton.scrollIntoView({block:"center"});
}
function startWritingZoom(){
 if(mode!=="ink"||stroke||erasing)return;
 if(writingZoom){closeWritingZoom(true);return}
 const width=page.clientWidth,height=page.clientHeight;if(!width||!height)return;
 const oldStyle=page.getAttribute("style"),host=make("section","writing-zoom"),bar=make("div","writing-zoom-controls");
 host.setAttribute("aria-label","放大書寫");
 const viewport=make("div","writing-zoom-view"),stage=make("div","writing-zoom-stage");
 const minus=make("button","soft","縮小紙面"),plus=make("button","soft","放大紙面"),pan=make("button","soft","移動畫面"),done=make("button","soft","回原比例");
 const ratio=make("span",null,"");
 minus.type=plus.type=pan.type=done.type="button";bar.append(minus,ratio,plus,pan,done);viewport.append(stage);host.append(bar,viewport);
 page.before(host);stage.append(page);
 writingZoom={host,oldStyle};host.dataset.pan="false";setPressed(pan,false);
 let scale=1,panOn=false;
 function adjust(amount){
  if(stroke||erasing||inkDrag)return;
  const next=cap(scale+amount,1.25,3),cx=(viewport.scrollLeft+viewport.clientWidth/2)/scale,cy=(viewport.scrollTop+viewport.clientHeight/2)/scale;
  const first=scale===1;
  scale=next;page.style.width=width+"px";page.style.height=height+"px";page.style.transform="scale("+scale+")";
  stage.style.width=Math.ceil(width*scale)+"px";stage.style.height=Math.ceil(height*scale)+"px";
  viewport.style.height="min("+height+"px, 62dvh)";
  viewport.scrollLeft=(first?width/2:cx)*scale-viewport.clientWidth/2;viewport.scrollTop=first?0:cy*scale-viewport.clientHeight/2;
  ratio.textContent=Math.round(scale*100)+"%";minus.disabled=scale<=1.25;plus.disabled=scale>=3;
 }
 minus.onclick=()=>adjust(-.25);plus.onclick=()=>adjust(.25);
 pan.onclick=()=>{if(stroke||erasing||inkDrag)return;panOn=!panOn;host.dataset.pan=String(panOn);pan.textContent=panOn?"繼續寫":"移動畫面";setPressed(pan,panOn)};
 done.onclick=()=>{if(!stroke&&!erasing&&!inkDrag)closeWritingZoom(true)};
 adjust(.5);host.scrollIntoView({block:"start"});
}
inkZoomButton.onclick=startWritingZoom;
const inkStackActions=make("div","ink-stack-actions");$("inkEditPanel").append(inkStackActions);
const inkControl=(name,run)=>addInkControl(inkStackActions,name,run);
const inkMove=inkControl("移動筆畫",()=>inkMode(inkPickMode==="move"?"tap":"move"));
inkControl("筆畫縮小",()=>scaleInk(.84));
inkControl("筆畫放大",()=>scaleInk(1.19));
const inkLower=inkControl("往後一層",()=>moveInkStack(-1));
const inkRaise=inkControl("往前一層",()=>moveInkStack(1));
function scaleInk(factor){
 const lines=selectedInk();if(!lines.length)return;
 const {l:x0,t:y0,r:x1,b:y1}=inkBounds(lines.flatMap(s=>s.points));
 const dx=x1-x0,dy=y1-y0;factor=Math.min(factor,1000/Math.max(1,dx),1000/Math.max(1,dy));
 const cx=(x0+x1)/2,cy=(y0+y1)/2,w=dx*factor,h=dy*factor;
 const nx=cap(cx,w/2,1000-w/2),ny=cap(cy,h/2,1000-h/2);
 const scale=([x,y])=>[cap(Math.round(nx+(x-cx)*factor),0,1000),cap(Math.round(ny+(y-cy)*factor),0,1000)];
 remember();
 for(const line of lines)Object.assign(line,{points:line.points.map(scale),width:cap(line.width*factor,.1,150),...(line.erased?{erased:line.erased.map(e=>({...e,points:e.points.map(scale),rx:cap(e.rx*factor,.1,1000),ry:cap(e.ry*factor,.1,1000)}))}:{})});
 inkDone();
}
const textLayer={type:"text"};
const textBehind=(o,type)=>o.underText===true||(o.underText!==false&&type==="marker"&&!stackRank(o));
const stackRank=o=>Number.isSafeInteger(o?.inkStack)&&o.inkStack>0?o.inkStack:null;
const isMixed=doc=>doc.ink.some(o=>stackRank(o)!=null)||doc.pieces.some(o=>stackRank(o)!=null);
function stackRows(doc){
 const rows=[...doc.ink.filter(o=>o.kind==="marker").map(o=>({o,type:"marker"})),...doc.pieces.map(o=>({o,type:"piece"})),...doc.ink.filter(o=>o.kind!=="marker").map(o=>({o,type:"pen"}))];
 if(!isMixed(doc))return orderTextRows(rows);
 const assigned=rows.reduce((m,r)=>Math.max(m,stackRank(r.o)||0),0);
 const lastPiece=doc.pieces.reduce((m,o)=>Math.max(m,stackRank(o)||0),0);
 const rank=(r,i)=>stackRank(r.o)??(r.type==="marker"?-1+(i+1)/(rows.length+1):r.type==="piece"?lastPiece+(i+1)/(rows.length+1):assigned+1+(i+1)/(rows.length+1));
 return orderTextRows(rows.map((r,i)=>({...r,rank:rank(r,i)})).sort((a,b)=>a.rank-b.rank));
}
function orderTextRows(rows){
 if(view!=="day")return rows;
 return [...rows.filter(r=>textBehind(r.o,r.type)),...rows.filter(r=>!textBehind(r.o,r.type))];
}
function layerRows(doc){
 const rows=stackRows(doc);
 if(view==="day")rows.splice(rows.filter(r=>textBehind(r.o,r.type)).length,0,textLayer);
 return rows;
}
function saveLayerRows(rows){
 let below=view==="day",rank=0;
 for(const r of rows){
  if(r===textLayer){below=false;continue;}
  r.o.inkStack=++rank;
  if(view==="day")r.o.underText=below;
 }
}
function moveStack(item,delta){
 if(!item)return;
 const rows=layerRows(state(current)),i=rows.findIndex(r=>r.o===item),j=i+delta;
 if(i<0||j<0||j>=rows.length)return;
 remember();[rows[i],rows[j]]=[rows[j],rows[i]];
 saveLayerRows(rows);
 renderDecor();renderInk();if(mode==="ink")renderBrush();safe();
 textStatus(view==="day"&&item.underText?"已移到日記文字下方。":delta>0?"已往前一層。":"已往後一層。");
}

function renderBrush(){
 for(const [id,k] of [["inkDraw","draw"],["inkSelect","select"],["inkErase","erase"]])setPressed($(id),inkTask===k);
 const isEdit=inkTask==="select",wanted=isEdit?new Set(selectedInk()):new Set(),n=wanted.size,currentLine=n===1?state(current).ink[inkIndex]:null;
 $("inkEditPanel").hidden=!isEdit;$("inkRemove").hidden=!n;inkStackActions.hidden=!n;
 setPressed(inkTap,inkPickMode==="tap");setPressed(inkLasso,inkPickMode==="lasso");setPressed(inkMove,inkPickMode==="move");
 inkNext.hidden=inkPickMode!=="tap"||!inkCycle||inkCycle.list.length<2;inkClear.hidden=!n;
 inkCount.textContent=n?"已選 "+n+" 筆":"";
 const order=n?layerRows(state(current)):[],rect=page.getBoundingClientRect();
 inkLower.disabled=!n||inkFindLayer(order,wanted,-1,rect)<0;inkRaise.disabled=!n||inkFindLayer(order,wanted,1,rect)<0;
 $("brushOptions").hidden=inkTask==="erase"||(isEdit&&!currentLine);
 $("brushColor").hidden=$("colors").hidden=$("brushOptions").hidden;
 $("plain").disabled=$("marker").disabled=$("borderBrush").disabled=isEdit&&!currentLine;
 const kind=currentLine?.kind==="marker"?"marker":currentLine?"pen":brush==="marker"?"marker":"pen";
 const pattern=currentLine?(isBorder(currentLine)?currentLine.border:""):(brush==="border"?borderId:"");
 const widths=brushWidths(kind,pattern);
 setPressed($("plain"),kind==="pen"&&!pattern);setPressed($("marker"),kind==="marker");setPressed($("borderBrush"),!!pattern);
 $("borderBrushOptions").hidden=$("brushOptions").hidden||!pattern;
 if(pattern)borderSelect.value=pattern;
 for(const b of document.querySelectorAll("[data-size]"))setPressed(b,currentLine?widths[+b.dataset.size]===currentLine.width:+b.dataset.size===size);
 const active=pattern?(currentLine?TapeBorder.tint(currentLine):borderTintColor):currentLine?.color||colors[kind][hue[kind]][1];
 const borderSpacing=spacingValue(currentLine?currentLine.borderSpacing:brushPrefs.spacing),borderAlt=altValue(currentLine?currentLine.borderAlt:brushPrefs.alt);
 $("inkSettings").hidden=$("brushOptions").hidden||(isEdit&&!pattern);
 $("smoothInkOption").hidden=isEdit;
 $("smoothInk").checked=!!brushPrefs.smooth;
 $("borderSpacingOption").hidden=!pattern;
 $("borderSpacing").value=String(borderSpacing);
 $("stitchToneOption").hidden=pattern!=="stitch";
 $("stitchTone").value=borderAlt;
 if(pattern)$("borderBrushPreview").replaceChildren(TapeBorder.preview(document,pattern,active,currentLine?.width??widths[size],{borderSpacing,borderAlt}));
 $("brushColor").textContent="目前筆色："+(pattern&&!active?"原圖配色":colors[kind].find(([,c])=>c===active)?.[0]||"原本的顏色");
 $("colors").classList.toggle("marker",kind==="marker");
 $("colors").replaceChildren(...colors[kind].map(([label,c],i)=>{
  const b=make("button"),dot=make("i");b.type="button";b.setAttribute("aria-label",label);b.title=label;setPressed(b,c===active);dot.style.setProperty("--pen-color",c);b.append(dot);
  b.onclick=()=>{if(isEdit)editInk({color:c,...(pattern?{borderTint:c}:{})});else{if(pattern)borderTintColor=c;else hue[kind]=i;renderBrush();}};return b;
 }));
 if(pattern){
  const b=make("button","brush-natural"),dot=make("i");b.type="button";b.title="原圖配色";b.setAttribute("aria-label","原圖配色");setPressed(b,!active);b.append(dot);
  b.onclick=()=>{if(isEdit)editInk({borderTint:"natural"});else{borderTintColor="";renderBrush();}};
  $("colors").prepend(b);
 }
 textStatus(inkTask==="erase"?"沿著要擦的位置拖曳，只擦碰到的部分。點一下也能擦掉一小塊；貼紙不受影響。":isEdit?(inkPickMode==="lasso"?"用手指把整個字圈起來。":inkPickMode==="move"?"拖曳這組筆畫，放開就定位。":n?"點其他筆畫可加選，點同一筆可取消。":"直接點紙上的筆畫，或圈起想選的字。"):pattern?"沿著想裝飾的位置拖曳；圖案會跟著筆跡排出來。":guides.ink);
}
function pickBrush(k){
 const line=inkTask==="select"?state(current).ink[inkIndex]:null;
 if(line){
  const kind=k==="marker"?"marker":"pen",pattern=k==="border"?borderId:"";
  if(k==="border"&&isBorder(line))return;
  if(line.kind!==kind||(line.border||"")!==pattern)editInk({kind,border:pattern||undefined,borderTint:pattern?"natural":undefined,width:brushWidths(kind,pattern)[1]});
 }
 else{brush=k;renderBrush();}
}
$("plain").onclick=()=>pickBrush("pen");$("marker").onclick=()=>pickBrush("marker");
$("borderBrush").onclick=()=>pickBrush("border");
borderSelect.onchange=()=>{
 const pattern=borderSelect.value;if(!TapeBorder.has(pattern))return;
 borderId=pattern;
 const line=inkTask==="select"?state(current).ink[inkIndex]:null;
 if(isBorder(line)&&line.border!==pattern)editInk({border:pattern});
 else renderBrush();
};
for(const b of document.querySelectorAll("[data-size]"))b.onclick=()=>{
 const line=inkTask==="select"?state(current).ink[inkIndex]:null;
 if(line)editInk({width:brushWidths(line.kind,line.border)[+b.dataset.size]});
 else{size=+b.dataset.size;renderBrush();}
};
const markerWidth=[10,20,33],penWidth=[1.6,3.2,6.2];
let maskId=0;
function maskLine(el,s){
 const erased=s.erased?.filter?.(TapeGeometry.validErase);
 if(!erased?.length)return el;
 const id="ink-erase-"+ ++maskId,newNode=(key,attrs)=>{
  const node=document.createElementNS(svgNS,key);
  for(const [k,v] of Object.entries(attrs))node.setAttribute(k,String(v));
  return node;
 };
 const g=newNode("g",{}),m=newNode("mask",{id,maskUnits:"userSpaceOnUse",maskContentUnits:"userSpaceOnUse",x:-40,y:-40,width:1080,height:1080});
 m.append(newNode("rect",{x:-40,y:-40,width:1080,height:1080,fill:"white"}));
 for(const {points,rx,ry} of erased){
  if(points.length===1)m.append(newNode("ellipse",{cx:points[0][0],cy:points[0][1],rx,ry,fill:"black"}));
  else m.append(newNode("polyline",{points:points.map(([x,y])=>x/rx+","+y/ry).join(" "),transform:"scale("+rx+" "+ry+")",stroke:"black","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round",fill:"none"}));
 }
 const content=newNode("g",{mask:"url(#"+id+")","data-ink-local-erase":""});
 content.append(el);g.append(m,content);return g;
}
function drawLine(s,decorate=true,live=false){
 if(decorate&&isBorder(s)){
  const art=TapeBorder.draw(document,s,page.clientWidth,page.clientHeight,live?108:212);
  if(art)return maskLine(art,s);
 }
 const el=document.createElementNS(svgNS,"polyline");const points=s.points.length===1?[s.points[0],[s.points[0][0]+.15,s.points[0][1]+.15]]:s.points;
 el.setAttribute("points",points.map(p=>p.join(",")).join(" "));
 el.setAttribute("fill","none");el.setAttribute("stroke",s.color);
 el.setAttribute("stroke-width",s.width);el.setAttribute("stroke-linecap","round");el.setAttribute("stroke-linejoin","round");el.setAttribute("vector-effect","non-scaling-stroke");if(s.kind==="marker")el.setAttribute("opacity",".40");return maskLine(el,s);
}
let captureBounds=null;
function renderInk(){
 hi.replaceChildren();pen.replaceChildren();
 for(const old of decor.querySelectorAll(".ink-mixed-layer"))old.remove();
 const doc=state(current),mixed=view==="day"||isMixed(doc),ordered=mixed?layerRows(doc):null,depths=new Map(ordered?.map(({o},i)=>[o,i+1])||[]);
 if(view==="day")$("daynote").style.zIndex=String(ordered.indexOf(textLayer)+1);
 if(!mixed)for(const node of decor.children)if(node.dataset.piece)node.style.removeProperty("z-index");
 if(mixed){const depthById=new Map(doc.pieces.map(o=>[String(o.id),depths.get(o)]));for(const node of decor.children)if(node.dataset.piece)node.style.zIndex=String(depthById.get(node.dataset.piece)||0)}
 const highlights=[];
 doc.ink.forEach((stored,i)=>{
  const pick=mode==="ink"&&inkTask==="select"&&inkSet.has(i);
  const s=pick&&inkDrag?.mode==="move"?{...stored,...inkShiftPatch(stored,inkDrag.dx,inkDrag.dy)}:
   erasing?.page===current&&erasing.hit.has(i)?{...stored,erased:[...(stored.erased||[]),erasing.cut]}:stored;
  let target=s.kind==="marker"?hi:pen;
  if(mixed){
   target=document.createElementNS(svgNS,"svg");target.classList.add("ink-mixed-layer");
   target.setAttribute("viewBox","0 0 1000 1000");target.setAttribute("preserveAspectRatio","none");target.setAttribute("aria-hidden","true");
   target.style.zIndex=String(depths.get(stored)||0);decor.append(target);
  }
  if(pick){const halo=drawLine({...s,border:undefined,width:s.width+5,color:"#547ac3"},false);halo.classList.add("ink-pick-halo");halo.setAttribute("opacity",".64");halo.setAttribute("stroke-dasharray","3 3");highlights.push(halo);}
  target.append(drawLine(s));
 });
 pen.append(...highlights);inkDragInkOverlay();
 if(stroke)(stroke.kind==="marker"?hi:pen).append(drawLine(stroke,true,true));
}
function point(e,r){return [Math.round(cap((e.clientX-r.left)/r.width,0,1)*1000),Math.round(cap((e.clientY-r.top)/r.height,0,1)*1000)];}
function eraseAt(p){
 const g=erasing,rect=captureBounds,prev=g.cut.points.at(-1);
 const sx=rect.width/1000,sy=rect.height/1000;
 if(prev&&Math.hypot((p[0]-prev[0])*sx,(p[1]-prev[1])*sy)<1.6)return;
 if(g.cut.points.length>=1000)return;
 const px=p[0]*sx,py=p[1]*sy,n=prev?Math.max(1,Math.ceil(Math.hypot((p[0]-prev[0])*sx,(p[1]-prev[1])*sy)/4)):1;
 const ax=(prev?.[0]??p[0])*sx,ay=(prev?.[1]??p[1])*sy;
 g.cut.points.push(p);
 for(let i=0;i<g.ink.length;i++){
  if(g.hit.has(i))continue;
  for(let j=1;j<=n;j++){
   const t=j/n;
   if(TapeGeometry.hitInk([g.ink[i]],ax+(px-ax)*t,ay+(py-ay)*t,rect.width,rect.height,g.radius-2,false)>=0){g.hit.add(i);break;}
  }
 }
 if(g.hit.size&&!eraseFrame)eraseFrame=requestAnimationFrame(()=>{eraseFrame=0;renderInk();});
}
function endErase(e,cancelled){
 if(!erasing||e.pointerId!==erasing.pointer)return false;
 if(!cancelled)eraseAt(point(e,captureBounds));
 if(eraseFrame){cancelAnimationFrame(eraseFrame);eraseFrame=0;}
 const g=erasing;erasing=null;captureBounds=null;
 if(!cancelled&&g.page===current&&g.hit.size){
  remember();
  for(const i of g.hit){const s=g.ink[i];s.erased=[...(s.erased||[]),g.cut];}
  renderInk();
  if(safe())textStatus("擦掉碰到的筆跡了。擦錯可以按「復原」。");
 }else{renderInk();if(!cancelled)textStatus("這裡沒有筆跡，沿著要擦的位置試試。");}
 return true;
}
overlay.addEventListener("pointerdown",e=>{
 if(e.button!==0)return;
 if(mode==="decor"){if(gesture&&gesture.points.size===1){addPointer(e);return;}if(chosen)place(point(e,page.getBoundingClientRect()));else{selected=null;renderDecor();}return;}
 if(mode!=="ink"||stroke||erasing||inkDrag)return;
 e.preventDefault();captureBounds=page.getBoundingClientRect();
 if(inkTask==="erase"){
  const r=captureBounds,radius=e.pointerType==="touch"?12:9;
  overlay.setPointerCapture(e.pointerId);
  erasing={pointer:e.pointerId,page:current,ink:state(current).ink,hit:new Set(),radius,cut:{points:[],rx:radius*1000/r.width,ry:radius*1000/r.height}};
  eraseAt(point(e,r));return;
 }
 if(inkTask==="select"){
  const r=captureBounds,k=inkPickMode;
  if(k==="tap"){inkTapAt(e,r);captureBounds=null;return;}
  const selected=selectedInk(),box=k==="move"?inkBounds(selected.flatMap(s=>s.points)):null,p=point(e,r);
  if(box&&(!selected.length||p[0]<box.l-36||p[0]>box.r+36||p[1]<box.t-36||p[1]>box.b+36)){captureBounds=null;return;}
  overlay.setPointerCapture(e.pointerId);
  inkDrag={pointer:e.pointerId,page:current,mode:k,poly:[p],rect:r,box,dx:0,dy:0};
  return;
 }
 overlay.setPointerCapture(e.pointerId);
 const kind=brush==="marker"?"marker":"pen",pattern=brush==="border"?borderId:"";
 stroke={pointer:e.pointerId,kind,color:pattern?(borderTintColor||colors.pen[0][1]):colors[kind][hue[kind]][1],width:brushWidths(kind,pattern)[size],points:[point(e,captureBounds)],...(pattern?{border:pattern,borderTint:borderTintColor||"natural",...(spacingValue(brushPrefs.spacing)!==1?{borderSpacing:spacingValue(brushPrefs.spacing)}:{}),...(pattern==="stitch"&&altValue(brushPrefs.alt)?{borderAlt:altValue(brushPrefs.alt)}:{})}:{})};renderInk();
});
overlay.addEventListener("pointermove",e=>{
 if(inkDragStep(e)){renderInk();return;}
 if(erasing?.pointer===e.pointerId){
  for(const event of (e.getCoalescedEvents?.().length?e.getCoalescedEvents():[e]))eraseAt(point(event,captureBounds));
  return;
 }
 if(!stroke||stroke.pointer!==e.pointerId)return;
 for(const event of (e.getCoalescedEvents?.().length?e.getCoalescedEvents():[e])){
  const p=point(event,captureBounds),last=stroke.points.at(-1);
  if((p[0]-last[0])**2+(p[1]-last[1])**2>=2&&stroke.points.length<2000)stroke.points.push(p);
 }
 if(isBorder(stroke)){
  if(!borderLiveFrame)borderLiveFrame=requestAnimationFrame(()=>{borderLiveFrame=0;if(stroke&&pen.lastChild)pen.replaceChild(drawLine(stroke,true,true),pen.lastChild);});
 }else{
  const target=(stroke.kind==="marker"?hi:pen);if(target.lastChild)target.replaceChild(drawLine(stroke),target.lastChild);
 }
});
let borderLiveFrame=0;
function stopInk(e,cancelled){
 if(endInkPick(e,cancelled))return;
 if(endErase(e,cancelled))return;
 if(!stroke||stroke.pointer!==e.pointerId)return;
 if(borderLiveFrame){cancelAnimationFrame(borderLiveFrame);borderLiveFrame=0;}
 if(!cancelled){remember();const {pointer,...real}=stroke;if(brushPrefs.smooth)real.points=TapeGeometry.smoothInk(real.points,captureBounds.width,captureBounds.height);state(current).ink.push(real);}
 stroke=null;captureBounds=null;renderInk();if(!cancelled)safe();
}
overlay.addEventListener("pointerup",e=>stopInk(e,false));
overlay.addEventListener("pointercancel",e=>stopInk(e,true));
overlay.addEventListener("lostpointercapture",e=>stopInk(e,true));
const reflowBorders=()=>{if(state(current).ink.some(isBorder)||isBorder(stroke))renderInk();};
if("ResizeObserver" in window)new ResizeObserver(reflowBorders).observe(page);
else window.addEventListener("resize",reflowBorders);
function atlas(group,i){
 if(group==="mini"){
  const [cx,cy]=[[113,319,519,718,916][i%5],[203,442,674,910,1153,1387][Math.floor(i/5)]];
  return [Math.max(0,cx-99),cy-103,198,206];
 }
 if(group==="season"){
  const cx=[139,383,631,888][i%4],cy=[174,425,687,926,1165,1404][Math.floor(i/4)];
  return [cap(cx-124,0,776),cap(cy-118,0,1300),248,236];
 }
 if(group==="stickers"){
  const [cx,cy]=[[127,382,641,891][i%4],[193,440,687,916,1143,1382][Math.floor(i/4)]];
  return [Math.max(0,cx-127),cy-112,254,224];
 }
 const [cx,cy]=[[187,508,833][i%3],[895,963,1031,1100,1170,1248][Math.floor(i/3)]];
 return [cx-151,cy-25,302,50];
}
function material(g,i,o={}){
 const asset=g==="tape"?addedTapes[i-addedTapeStart]:g==="stamps"?appStamps[i-addedStampStart]:releaseStickerSets[g]?.[i];
 if(asset){
  const a=make("span","chip-art next-art"+(g==="tape"?" next-tape":g==="stamps"?" next-stamp":" release-sticker"));
  a.style.aspectRatio=String(asset.ratio||1);
  a.style.backgroundImage="url("+asset.file+")";
  if(asset.region){const [x,y,w,h,sw,sh]=asset.region;a.dataset.sprite="true";a.style.setProperty("--sprite-ratio",String(w/h));a.style.backgroundSize=(sw/w*100)+"% "+(sh/h*100)+"%";a.style.backgroundPosition=(sw>w?x/(sw-w)*100:0)+"% "+(sh>h?y/(sh-h)*100:0)+"%";}
  if(asset.form)a.dataset.form=g==="tape"?tapeShape(i):asset.form;
  if(asset.detail)a.dataset.detail="true";
  if(asset.file==="art-approved-washi-sanrio-blue-gingham.webp")a.dataset.previewFocus="ears";
  if(asset.train)a.dataset.train="true";
  if(asset.cutout)a.dataset.cutout="true";
  if(g==="tape"&&i>=addedTapeStart+nextMaterials.tapes.length&&i<addedTapeStart+nextMaterials.tapes.length+nextMaterials.photo.length)a.classList.add("next-photo-art");
  if(/-light-/.test(asset.file))a.dataset.overlay="light";
  return a;
 }
 const a=make("span","chip-art "+(g==="stickers"?"topic":g));
 if(Object.hasOwn(plushGroups,g)&&words[g]?.[i]){
  const [,cols,rows]=plushGroups[g];
  a.classList.add("watercolor-sticker","plush-loaf-art");
  a.style.aspectRatio="1/1";
  const base=g==="pack-toy-sanrio"?9:5, more=i>=base, tile=more?i-base:i;
  a.style.backgroundImage="url(art-toys-"+g.slice(9)+(more?"-plus":"")+".webp)";
  a.style.backgroundSize=(cols*100)+"% "+(rows*100)+"%";
  a.style.backgroundPosition=((tile%cols)*100/(cols-1))+"% "+(Math.floor(tile/cols)*100/(rows-1))+"%";
  return a;
 }
 if(g===alphabetGroup&&words[alphabetGroup][i]){
  const style=alphabetStyleOf(i),j=i%52;
  const tone=alphabetDefaults[style]!=null?("-tone"+(Number.isInteger(o.color)&&o.color>=0&&o.color<alphabetPalette.length?o.color:alphabetDefaults[style])):"";
  a.classList.add("watercolor-sticker","alphabet-art");a.style.aspectRatio="1/1";
  a.style.backgroundImage="url(art-letters-"+style+tone+".webp)";
  a.style.backgroundSize="800% 700%";a.style.backgroundPosition=(j%8)*100/7+"% "+Math.floor(j/8)*100/6+"%";
  return a;
 }
 if(g==="tape"&&miniTapes[i-miniTapeStart]){
  const form=miniTapes[i-miniTapeStart][1],pos=miniTapePositions[i-miniTapeStart],rows=miniCounts[form];
  a.classList.add("studio-washi");a.dataset.form=form;
  a.style.aspectRatio=form==="short"?"4/1":"12/1";
  a.style.backgroundImage="url(art-tapes-"+form+".webp)";
  a.style.backgroundSize="100% "+rows*100+"%";
  a.style.backgroundPosition="0% "+(rows>1?pos*100/(rows-1):0)+"%";
  return a;
 }
 if(g===craftGroup){
  a.classList.add("watercolor-sticker","craft-sticker");a.style.aspectRatio="1/1";
  a.style.backgroundImage="url(art-craft-paper-stickers.webp)";
  a.style.backgroundSize="400% 300%";a.style.backgroundPosition=(i%4)*100/3+"% "+Math.floor(i/4)*50+"%";
  return a;
 }
 if(g==="tape"&&i>=craftTapeStart&&i<craftTapeStart+craftTape.length){
  a.classList.add("craft-washi");a.style.aspectRatio="16/1";
  a.style.backgroundImage="url(art-craft-paper-tapes.webp)";
  a.style.backgroundSize="100% 800%";a.style.backgroundPosition="0% "+(i-craftTapeStart)*100/7+"%";
  return a;
 }
 if(g==="notes"||g==="labels"||g==="photos")return userMaterial(g,i,o);
 if(g==="numbers"){
  a.classList.add("watercolor-sticker","collage-number");a.style.aspectRatio="1/1";
  if(i>=oldPunctStart&&i<words.numbers.length){
   const fresh=i>=freshDigitsStart&&i<miniPunctStart;
   const tile=fresh?i-freshDigitsStart:i<freshDigitsStart?i-oldPunctStart:6+i-miniPunctStart;
   const rows=fresh?9:4;
   a.style.backgroundImage=fresh?"url(art-more-digits.webp)":"url(art-date-symbols.webp)";a.style.backgroundSize="400% "+rows*100+"%";
   a.style.backgroundPosition=(tile%4)*100/3+"% "+Math.floor(tile/4)*100/(rows-1)+"%";
   return a;
  }
  const j=i%10;
  a.style.backgroundImage=i<10?"url(art-collage-numbers.webp)":i<20?"url(art-letterpress-numbers.webp)":"url(art-crayon-numbers.webp)";a.style.backgroundSize="500% 200%";
  a.style.backgroundPosition=(j%5)*25+"% "+Math.floor(j/5)*100+"%";
  return a;
 }
 if(g==="pikmin"){
  a.classList.add("watercolor-sticker");a.style.aspectRatio="1/1";
  const bloom=[0,1,2].includes(o.bloom)?o.bloom:0;
  if(i===9){a.style.backgroundImage=`url(art-pikmin-game-trio-v19-${bloom}.svg)`;a.style.backgroundSize="contain";}
  else if(i===8){a.style.backgroundImage="url(art-pikmin-pencil-v17.svg)";a.style.backgroundSize="300% 300%";a.style.backgroundPosition="100% 100%";}
  else {a.style.backgroundImage=`url(art-pikmin-game-v19-${bloom}.svg)`;a.style.backgroundSize="400% 200%";a.style.backgroundPosition=(i%4)*100/3+"% "+Math.floor(i/4)*100+"%";}
  return a;
 }
 if(g==="sweet"){
  a.classList.add("watercolor-sticker");a.style.aspectRatio="1/1";
  a.style.backgroundImage="url(art-sweet-potato-expressions.webp)";a.style.backgroundSize="500% 400%";
  a.style.backgroundPosition=(i%5)*25+"% "+Math.floor(i/5)*100/3+"%";
  return a;
 }
 if(g==="punch"){
  a.classList.add("watercolor-sticker");a.style.aspectRatio="1/1";
  if(i===0){a.style.backgroundImage="url(art-punchi.webp)";a.style.backgroundSize="contain";}
  else if(i===18){a.style.backgroundImage="url(art-punch-orange-ball.webp)";a.style.backgroundSize="contain";}
  else if(i===8||i>=19){const j=i===8?1:i===19?0:2;a.style.backgroundImage="url(art-punch-reference.webp)";a.style.backgroundSize="300% 100%";a.style.backgroundPosition=j*50+"% 50%";}
  else if(i>=13){const j=i-12;a.style.backgroundImage="url(art-punch-v8.webp)";a.style.backgroundSize="400% 200%";a.style.backgroundPosition=(j%4)*100/3+"% "+Math.floor(j/4)*100+"%";}
  else{const j=i-1;a.style.backgroundImage="url(art-punch-moments.webp)";a.style.backgroundSize="400% 300%";a.style.backgroundPosition=(j%4)*100/3+"% "+Math.floor(j/4)*50+"%";}
  return a;
 }
 if(g==="postal")return textPostal(o);
 if(g==="tape"&&i===punchTape){
  a.classList.add("painted-washi","punch-washi");a.style.aspectRatio="7/1";
  a.style.backgroundImage="url(art-punch-expressions-washi.webp)";a.style.backgroundSize="contain";
  a.style.backgroundPosition="center";return a;
 }
 if(g==="tape"&&i>=paintedTapeStart){
  const j=i-paintedTapeStart;a.classList.add("painted-washi");a.style.aspectRatio="6/1";a.style.backgroundImage="url(art-washi-collection.webp)";
  a.style.backgroundSize="200% 600%";a.style.backgroundPosition=(j%2)*100+"% "+Math.floor(j/2)*20+"%";return a;
 }
 if(g==="tape"&&i===birdTape){a.classList.add("art-washi-bird");a.style.aspectRatio="6/1";a.style.backgroundImage="url(art-bird-washi-v6.webp)";return a;}
 if(g==="tape"&&i>=classicTapeCount){
  const spec=tapeStyle.fresh[i-classicTapeCount];a.classList.add("newtape");a.style.aspectRatio="6/1";
  a.style.backgroundImage=tapeStyle.graphic(spec[1],spec[2],spec[3]);a.style.backgroundSize="100% 100%";return a;
 }
 if(g==="stamps"&&i>=handwrittenStampStart&&i<words.stamps.length){
  const daily=i>=dailyStampStart,tile=i-(daily?dailyStampStart:handwrittenStampStart);
  a.classList.add("handwritten-stamp");a.style.aspectRatio="432 / 300";
  a.style.backgroundImage=daily?"url(art-handwritten-daily.webp)":"url(art-handwritten-stamps.webp)";a.style.backgroundSize="400% 300%";
  a.style.backgroundPosition=(tile%4)*100/3+"% "+Math.floor(tile/4)*50+"%";
  return a;
 }
 if(g==="stamps"&&i>=landmarkStart&&i<handwrittenStampStart){
  const [,tone,city,d]=tapeStyle.landmarks[i-landmarkStart],root=document.createElementNS(svgNS,"svg");
  root.setAttribute("viewBox","0 0 48 48");root.setAttribute("aria-hidden","true");
  const add=(tag,attrs)=>{const node=document.createElementNS(svgNS,tag);for(const [k,v] of Object.entries(attrs))node.setAttribute(k,v);root.append(node);return node;};
  add("circle",{cx:24,cy:24,r:21,stroke:tone,fill:"none","stroke-width":1.65});
  add("circle",{cx:24,cy:24,r:18.6,stroke:tone,fill:"none","stroke-width":.75,"stroke-dasharray":"1 1.35"});
  if(city==="NEW YORK"){
   // Front-view silhouette: the statue's right, raised arm is on the viewer's left.
   add("path",{d:"M12.9 9.6c-1.2-1.8.5-2.5.6-4.2 2.1 1.7 3.4 2.7 2.1 4.3l-.5.8.7 3.6 1.5 4.4 3.1 3.7 2.2-.4v-1.4c-1.8-.7-2.3-2.5-1.6-4.5.6-1.7 3.1-2.4 4.8-1.8 2.5.8 2.7 3.5.7 5.7l.2 1.6 3.8 1.2 4.3 5.3-2.6 3.2-3.9-1.6.7 5.5h-9.8l1.4-6.7-2.9-3.4-3.9-5.2-1.7-7.4z",fill:tone});
   add("path",{d:"M11.7 11.2h5.2m4.1 6.3-3.1-1.6m3.7.4-2.5-3.6m4.2 2.4-.9-4.5m2.6 4 1.2-4.4m.5 4.8 3-3.1m-2 4.4 3.8-1.3m-3.3 2.7 3.8.4M17.5 35h14.3m-12.8 2.1h11.5",stroke:tone,"stroke-width":1.05,"stroke-linecap":"round",fill:"none"});
   add("path",{d:"m29 23.4 4.4 2.3-2.9 4.5-4.4-2.1z",fill:"#fbf7ea",stroke:tone,"stroke-width":.9,"stroke-linejoin":"round"});
   add("path",{d:"m24 22.3-1.2 5-1.4 6m3.3-4.7-.8 5.3",stroke:"#fbf7ea","stroke-width":.57,fill:"none","stroke-linecap":"round"});
  }else add("path",{d,stroke:tone,fill:"none","stroke-width":1.55,"stroke-linecap":"round","stroke-linejoin":"round",transform:"translate(0 1)"});
  add("text",{x:24,y:41,fill:tone,"text-anchor":"middle","font-family":"sans-serif","font-size":4.25,"font-weight":750}).textContent=city;
  a.classList.add("stamp","postal-stamp");a.style.aspectRatio="1/1";a.append(root);return a;
 }
 if(g==="tape"&&i>=18){
  const vec=i>=18+extraTape.length;
  const tape=vec?tapes[i-18-extraTape.length]:extraTape[i-18];
  if(!tape)return a;
  const [,color,ink,type]=tape;
  a.classList.add("newtape");a.style.aspectRatio="6 / 1";a.style.backgroundColor=color;a.style.backgroundImage=(vec?tapeSvg:tapeImage)(type,color,ink);a.style.backgroundSize="100% 100%";return a;
 }
 if(g==="stamps"&&i>=classicStampCount&&i<landmarkStart){
  const tile=i-classicStampCount;
  a.classList.add("restamped");a.style.aspectRatio="1 / 1";a.style.backgroundImage="url(art-stamp-round-moods.webp)";
  a.style.backgroundSize="400% 200%";a.style.backgroundPosition=(tile%4)*100/3+"% "+Math.floor(tile/4)*100+"%";return a;
 }
 if(g==="stamps"&&i>=0&&i<classicStampCount){
  a.classList.add("restamped");a.style.aspectRatio="1 / 1";
  a.style.backgroundImage="url(art-stamp-ink-classics.webp)";
  a.style.backgroundSize="500% 400%";a.style.backgroundPosition=(i%5)*25+"% "+Math.floor(i/5)*100/3+"%";return a;
 }
 if(packIds.has(g)){
  a.classList.add("watercolor-sticker");a.style.aspectRatio="1 / 1";
  a.style.backgroundImage="url(art-packs-"+g.slice(5)+".webp)";
  a.style.backgroundSize="500% 400%";
  a.style.backgroundPosition=(i%5)*25+"% "+(Math.floor(i/5)*100/3)+"%";
  return a;
 }
 if(!artworkGroups.has(g)||!words[g]?.[i])return make("span","unknown-piece","舊素材");
 if(g==="mini"||g==="season"||g==="stickers"){
  const cols=g==="mini"?5:4, sizes={mini:[264,275],season:[300,286],stickers:[304,268]},[w,h]=sizes[g];
  a.classList.remove("topic");a.classList.add("classic-cut");a.style.aspectRatio=w+"/"+h;
  a.style.backgroundImage="url(art-classic-cut-"+g+".webp)";
  a.style.backgroundSize=cols*100+"% 600%";a.style.backgroundPosition=(i%cols)*100/(cols-1)+"% "+Math.floor(i/cols)*20+"%";
  return a;
 }
 const [x,y,w,h]=atlas(g,i);
 a.style.aspectRatio=w+"/"+h;
 a.style.backgroundImage="url(art-"+g+".png)";
 a.style.backgroundSize=(1024/w*100)+"% "+(1536/h*100)+"%";
 a.style.backgroundPosition=(x/(1024-w)*100)+"% "+(y/(1536-h)*100)+"%";
 return a;
}
const stampBoxKey="ting-tape-diary-stamp-box-v1";
const validStamp=i=>Number.isInteger(i)&&i>=0&&i<words.stamps.length;
const tidyStamps=(list,max)=>Array.isArray(list)?[...new Set(list.filter(validStamp))].slice(0,max):[];
let stampBox={stars:[],recent:[]};
try{const box=JSON.parse(localStorage.getItem(stampBoxKey));if(box)stampBox={stars:tidyStamps(box.stars,words.stamps.length),recent:tidyStamps(box.recent,12)};}catch{}
function saveStampBox(){try{localStorage.setItem(stampBoxKey,JSON.stringify(stampBox));}catch{}}
function toggleStampStar(i){
 if(!validStamp(i))return;
 const had=stampBox.stars.includes(i);
 stampBox.stars=had?stampBox.stars.filter(n=>n!==i):[i,...stampBox.stars];saveStampBox();
 renderSwatches();textStatus((had?"已從收藏移除「":"已收藏「")+words.stamps[i]+"」。");
}
$("favoriteStamp").onclick=()=>{if(chosen?.g==="stamps")toggleStampStar(chosen.i);};
function showStampStar(){
 const button=$("favoriteStamp"),active=chosen?.g==="stamps"&&validStamp(chosen.i);
 button.hidden=!active||group!=="stamps"||stampCat==="name";
 if(active){const on=stampBox.stars.includes(chosen.i);button.textContent=on?"★ 已收藏":"☆ 收藏這款";setPressed(button,on);}
}
function subPalette(id,anchor,role,choices,active,set){
 let el=$(id);
 if(!el){el=make("div","bar tabs");el.id=id;el.setAttribute("aria-label",role);$(anchor).after(el);}
 el.hidden=!choices.length;
 if(!choices.length)return;
 const keys=["all",...choices];
 if(Array.from(el.children,b=>b.dataset.sub).join("|")!==keys.join("|")){
  el.replaceChildren(...keys.map(key=>{
   const b=make("button",null,key==="all"?"全部":key);b.type="button";b.dataset.sub=key;
   b.onclick=()=>{set(key);chosen=null;renderSwatches();$("swatches").scrollTop=0;};
   return b;
  }));
 }
 for(const b of el.children)setPressed(b,b.dataset.sub===active);
}
function renderSwatches(){
 closeMaterialPreview();
 showRecentMaterials();
 for(const b of $("tabs").children)setPressed(b,b.dataset.group===group);
 const picker=$("swatches"),isSticker=group==="sticker";
 const custom=compositionGroups.has(group),isPostal=group==="stamps"&&stampCat==="name";
 $("composition").hidden=!custom;$("textCompose").hidden=!custom||group==="photos";$("photoCompose").hidden=group!=="photos";picker.hidden=custom||isPostal;$("postalCompose").hidden=!isPostal;
 $("stickerTools").hidden=!isSticker;picker.dataset.group=group;picker.dataset.stickerCat=isSticker?cat:"";
 $("tapeFilters").hidden=group!=="tape";$("tapeTypes").hidden=tapeMode!=="theme";$("tapeLooks").hidden=tapeMode!=="look";
 for(const button of $("tapeModes").children)setPressed(button,button.dataset.kind===tapeMode);
 for(const button of $("tapeTypes").children)setPressed(button,button.dataset.theme===tapeTheme);
 for(const button of $("tapeLooks").children)setPressed(button,button.dataset.look===tapeLook);
 $("tapeForms").hidden=group!=="tape"||tapeMode==="material-favorites";
 for(const b of $("tapeForms").children)setPressed(b,b.dataset.form===tapeForm);
 $("letterTools").hidden=!isSticker||cat!=="alphabet";
 $("letterInk").hidden=alphabetDefaults[letterStyle]==null;
 for(const b of $("letterStyles").children)setPressed(b,b.dataset.style===letterStyle);
 for(const b of $("letterCases").children)setPressed(b,b.dataset.case===letterCase);
 for(const b of $("letterInk").children)setPressed(b,+b.dataset.tone===alphabetToneFor(letterStyle));
 $("stampTypes").hidden=group!=="stamps";for(const button of $("stampTypes").children)setPressed(button,button.dataset.stamps===stampCat);
 showStampStar();
 if(isPostal){renderPostal();return;}if(custom)return;
 for(const b of $("cats").children)setPressed(b,b.dataset.cat===cat);
 $("numberStyles").hidden=!isSticker||cat!=="numbers";
 for(const b of $("numberStyles").children)setPressed(b,b.dataset.numberStyle===numberStyle);
 subPalette("stickerSeriesFilters","cats",cat==="today-series"?"今日系列":"童話・角色",!isSticker?[]:cat==="today-series"?daySeries.filter(x=>stickerItems.some(o=>o.key===cat&&o.sub===x)):cat==="fairy-series"?fairySeries.filter(x=>stickerItems.some(o=>o.key===cat&&o.sub===x)):[],cat==="today-series"?daySub:fairySub,x=>{if(cat==="today-series")daySub=x;else fairySub=x;});
 subPalette("fairyTapeFilters","tapeTypes","童話紙膠帶",group==="tape"&&tapeMode==="theme"&&tapeTheme==="fairy"?fairySeries.filter(x=>addedTapes.some(a=>fairyTape(a)&&fairyOrigin(a)===x)):[],fairyWashiSub,x=>fairyWashiSub=x);
 const query=$("stickerSearch").value.trim().normalize("NFKC").toLocaleLowerCase();
 const items=isSticker
  ?cat==="material-favorites"?stickerItems.filter(o=>isFavoriteMaterial(o.g,o.i)&&(!query||(o.name+" "+o.label).normalize("NFKC").toLocaleLowerCase().includes(query)))
  :stickerItems.filter(o=>(cat==="all"||o.key===cat)&&(cat!=="today-series"||daySub==="all"||o.sub===daySub)&&(cat!=="fairy-series"||fairySub==="all"||o.sub===fairySub)&&(o.key!=="alphabet"||(cat==="alphabet"?(alphabetStyleOf(o.i)===letterStyle&&(letterCase==="upper"?o.i%52<26:o.i%52>=26)):!!query))&&(cat!=="numbers"||(numberStyle==="all"?numberFamily(o.i)!=="common":numberFamily(o.i)===numberStyle))&&(!query||(o.name+" "+o.label).normalize("NFKC").toLocaleLowerCase().includes(query)))
  :words[group].map((name,i)=>({g:group,i,name})).filter(o=>group==="stamps"?(stampCat==="all"||(stampCat==="box"?stampBox.stars.includes(o.i):stampCat==="recent"?stampBox.recent.includes(o.i):stampCat==="classic"?o.i<classicStampCount:stampCat==="mood"?o.i>=classicStampCount&&o.i<landmarkStart:stampCat==="handwritten"?o.i>=handwrittenStampStart&&o.i<dailyStampStart:stampCat==="daily"?((o.i>=dailyStampStart&&o.i<addedStampStart)||o.i>=releaseStampStart):o.i>=landmarkStart&&o.i<handwrittenStampStart)):group==="tape"?(tapeMode==="material-favorites"?favoriteMaterialKind(o.g,o.i)==="tape"&&isFavoriteMaterial(o.g,o.i):matchesTape(o.i)):true);
 if(group==="stamps"&&["box","recent"].includes(stampCat)){
  const order=stampCat==="box"?stampBox.stars:stampBox.recent;
  items.sort((a,b)=>order.indexOf(a.i)-order.indexOf(b.i));
 }
 if(group==="tape"){
  // Lead with this release's tapes in the catch-all; never change the IDs already stored in diaries.
  const rank=i=> i>=addedTapeStart?(fairyTape(addedTapes[i-addedTapeStart])?0:1):i===punchTape?2:i>=craftTapeStart?3:4;
  items.sort((a,b)=>rank(a.i)-rank(b.i));
 }
 if(group==="tape"){
  const count=words.tape.length-hiddenLegacyTapes.size-nextMaterials.photo.length;
  $("tapeCount").textContent=tapeMode==="material-favorites"?items.length+" 款":items.length===count?"共 "+count+" 款":items.length+" / "+count+" 款";
 }
 if(isSticker)$("stickerCount").textContent=items.length+" 款";
 picker.replaceChildren(...(items.length?items.map(({g,i,name})=>{
  const b=make("button");b.type="button";b.title=name;b.setAttribute("aria-label",name);
  setPressed(b,chosen?.g===g&&chosen?.i===i);b.append(material(g,i,g===alphabetGroup?{color:alphabetToneFor(alphabetStyleOf(i))}:{}));
  let timer=0,origin,held=false;
  if(g==="stamps"){
   if(stampBox.stars.includes(i))b.classList.add("stamp-favorite");
   const stop=()=>clearTimeout(timer);
   b.onpointerdown=e=>{if(e.button!==0)return;held=false;origin=[e.clientX,e.clientY];timer=setTimeout(()=>{held=true;chosen={g,i};selected=null;renderDecor();toggleStampStar(i);},525);};
   b.onpointermove=e=>{if(origin&&Math.hypot(e.clientX-origin[0],e.clientY-origin[1])>9)stop();};
   b.onpointercancel=b.onpointerup=b.onpointerleave=stop;
   b.oncontextmenu=e=>e.preventDefault();
  }
  b.onclick=()=>{
   if(held)return;
   const choice=g===alphabetGroup?{g,i,color:alphabetToneFor(alphabetStyleOf(i))}:{g,i};
   if(imagePreviewAllowed(g)){openMaterialPreview(choice,name,b);return;}
   chosen=choice;selected=null;showStampStar();
   for(const btn of picker.children)setPressed(btn,btn===b);showRecentMaterials();
   renderDecor();textStatus("已選「"+name+"」。"+(g==="pikmin"?"每次貼上隨機出現葉子、花苞或小花。":"點紙面貼上，可重複貼。"));
  };
  return b;
 }):[make("p","empty-stickers",(group==="sticker"&&cat==="material-favorites"||group==="tape"&&tapeMode==="material-favorites")?(query&&isSticker?"沒有符合搜尋的最愛。":"還沒有最愛。點任一素材的預覽，再按 ♡。"):group==="stamps"&&stampCat==="box"?"還沒有收藏。長按喜歡的印章，或選取後按「收藏這款」。":group==="stamps"&&stampCat==="recent"?"蓋過的印章會出現在這裡。":"這一類找不到，試試「全部」或換個篩選。")]));
}
for(const b of $("numberStyles").children)b.onclick=()=>{numberStyle=b.dataset.numberStyle;chosen=null;renderSwatches();$("swatches").scrollTop=0;};
const repaintPalette=()=>{chosen=null;renderSwatches();$("swatches").scrollTop=0;};
function paletteButton(where,text,field,value,fn){
 const b=make("button",null,text);b.type="button";b.dataset[field]=value;b.onclick=()=>{fn(value);repaintPalette();};$(where).append(b);return b;
}
for(const [id,label] of alphabetFamilies)paletteButton("letterStyles",label,"style",id,x=>letterStyle=x);
for(const [id,label] of [["upper","大寫 A–Z"],["lower","小寫 a–z"]])paletteButton("letterCases",label,"case",id,x=>letterCase=x);
alphabetPalette.forEach(([label,hex],i)=>paletteButton("letterInk",label,"tone",i,x=>letterInk=x).style.setProperty("--letter-ink",hex));
for(const [id,label] of [["all","全部長度"],["short","短段"],["thin","細條"]])paletteButton("tapeForms",label,"form",id,x=>tapeForm=x);
for(const [key,label] of stickerCats){
 const b=make("button",null,label);b.type="button";b.dataset.cat=key;
 b.onclick=()=>{cat=key;chosen=null;renderSwatches();$("swatches").scrollTop=0;textStatus(guides.decor);};
 $("cats").append(b);
}
$("stickerSearch").addEventListener("input",()=>{chosen=null;renderSwatches();$("swatches").scrollTop=0;});
for(const b of $("tabs").children)b.onclick=()=>{if(group!==b.dataset.group){group=b.dataset.group;resetComposer();}chosen=null;renderSwatches();$("swatches").scrollTop=0;textStatus(guides.decor);};
const snugNote=o=>o?.g==="notes"&&!bubbleStyle(o.g,o.i)&&o.fit==="snug";
const noteEm=o=>Number.isFinite(o?.noteEm)&&o.noteEm>=.2&&o.noteEm<=25?o.noteEm:null;
const measureNote=document.createElement("canvas").getContext("2d");
function noteWidth(o,em){
 const realPage=page.clientWidth||380, px=realPage*em/100;
 const lines=String(o.text||"").split("\n").map(line=>line.replace(/\t/g,"    "));
 const family=document.querySelector(".font-sample.type-"+paperFonts[fontIndex(o.font)][1]);
 if(measureNote)measureNote.font=(o.font==="sans"?"750 ":"400 ")+px+"px "+(family?getComputedStyle(family).getPropertyValue("--paper-face").trim()||"serif":"serif");
 const longest=Math.max(...lines.map(line=>measureNote?measureNote.measureText(line).width:[...line].length*px));
 const fraction=o.i===3?.68:1;
 return cap(((longest+Math.max(px*.4,4))/fraction+px*1.6+4)/realPage*100,7,88);
}
function updateNoteUnit(){if(page.clientWidth)page.style.setProperty("--diary-note-unit",(page.clientWidth/100)+"px");}
if(typeof ResizeObserver==="function")new ResizeObserver(updateNoteUnit).observe(page);
else window.addEventListener("resize",updateNoteUnit);
updateNoteUnit();
function place([x,y]){
 if(!chosen)return;
 remember();const contents={...chosen};const {g}=contents;
 if(g==="pikmin"&&contents.i!==8&&contents.bloom==null)contents.bloom=Math.floor(Math.random()*3);
 const id=typeof crypto.randomUUID==="function"?crypto.randomUUID():Date.now()+"-"+Math.random();
 if(snugNote(contents))contents.noteEm=view==="month"?3.25:3.65;
 const w=fixedPaper(g,contents.i)?(view==="month"?24:36):g==="tape"&&addedTapes[contents.i-addedTapeStart]?(addedTapes[contents.i-addedTapeStart].width||28):g==="stamps"&&contents.i>=handwrittenStampStart?(view==="month"?13:22):snugNote(contents)?noteWidth(contents,contents.noteEm):g==="labels"?fitPieceText(contents.text,g,view,contents.i):g==="tape"?(miniTapes[contents.i-miniTapeStart]?.[1]==="short"?(view==="month"?13:19):miniTapes[contents.i-miniTapeStart]?.[1]==="thin"?(view==="month"?23:31):29):g==="postal"?(view==="month"?14:22):g==="notes"||g==="photos"?(view==="month"?24:36):(view==="month"?8:15);
 state(current).pieces.push({...contents,id,x:cap(x,38,962),y:cap(y,27,973),w:g==="tape"?thinWidth(contents.i,w):w,spin:0});
 if(g==="stamps"&&validStamp(contents.i)){stampBox.recent=[contents.i,...stampBox.recent.filter(i=>i!==contents.i)].slice(0,12);saveStampBox();if(stampCat==="recent")renderSwatches();}
 selected=id;renderDecor();const saved=safe();if(saved)rememberRecent(chosen);return saved;
}
const levelLine=$("tapeLevelLine");
function showTapeLevel(o){
 const visible=mode==="decor"&&!!o&&!positionLocked(o);
 levelLine.hidden=!visible;
 if(visible){levelLine.style.top=(o.y/10)+"%";levelLine.classList.toggle("level",o.spin%180===0);}
}
function sizePiece(el,o){
 el.style.left=(o.x/10)+"%";el.style.top=(o.y/10)+"%";
 el.style.width=o.w+"%";el.style.setProperty("--spin",o.spin+"deg");
 if(o.g==="tape"&&Number.isFinite(o.ratio)&&o.ratio>0){const core=el.querySelector(".piece-core");if(core){if(o.tapeRepeat===true)updateTapeRepeat(core,o);else if(core.firstElementChild)core.firstElementChild.style.aspectRatio=String(o.ratio);}}
 if(snugNote(o)&&noteEm(o)!=null){
  el.dataset.noteReflow="";el.style.setProperty("--note-locked","calc(var(--diary-note-unit, 3.8px) * "+o.noteEm+")");
 }else{delete el.dataset.noteReflow;el.style.removeProperty("--note-locked");}
}
const quick=$("quickEdit");
const tapeSnap=$("tapeSnap"),tapeSnapGuide=$("tapeSnapGuide");
const tapeSnapKey="ting-tape-diary-tape-snap-v1";
let tapeSnapEnabled=false;
try{tapeSnapEnabled=localStorage.getItem(tapeSnapKey)==="1";}catch{}
const canResizeTape=o=>view==="month"&&o?.g==="tape"&&!positionLocked(o);
tapeSnap.onclick=()=>{
 tapeSnapEnabled=!tapeSnapEnabled;
 try{localStorage.setItem(tapeSnapKey,tapeSnapEnabled?"1":"0");}catch{}
 if(!tapeSnapEnabled)tapeSnapGuide.hidden=true;
 updateInspector();
 textStatus(tapeSnapEnabled?"已開啟吸齊格線。拉紙膠帶任一端靠近日期格線即可對齊。":"已關閉吸齊格線，仍可自由調整紙膠帶長度。");
};
function tapeColumnEdges(){
 const grid=$("dategrid"),cells=[...grid.children].slice(0,7);
 if(cells.length!==7||grid.hidden)return [];
 const rects=cells.map(c=>c.getBoundingClientRect());
 return rects.every(r=>r.width>0)?[rects[0].left,...rects.slice(0,-1).map((r,i)=>(r.right+rects[i+1].left)/2),rects[6].right]:[];
}
function tapeLengthGeometry(anchor,direction,delta,r,lines,threshold){
 const theta=anchor.spin*Math.PI/180,cos=Math.cos(theta),sin=Math.sin(theta),unit=r.width/100;
 const maxShiftX=direction*cos>=0?976-anchor.x:anchor.x-24;
 const maxShiftY=direction*sin>=0?975-anchor.y:anchor.y-25;
 const minShiftX=direction*cos>=0?anchor.x-24:976-anchor.x;
 const minShiftY=direction*sin>=0?anchor.y-25:975-anchor.y;
 const perX=Math.abs(cos)*5,perY=Math.abs(sin)*unit*500/r.height;
 const low=Math.max(5,anchor.w-Math.min(perX>1e-6?minShiftX/perX:Infinity,perY>1e-6?minShiftY/perY:Infinity));
 const high=Math.min(100,anchor.w+Math.min(perX>1e-6?maxShiftX/perX:Infinity,perY>1e-6?maxShiftY/perY:Infinity));
 let w=cap(anchor.w+direction*delta/unit,Math.min(low,anchor.w),Math.max(high,anchor.w)),guide=null;
 if(Math.abs(cos)>=Math.cos(8*Math.PI/180)&&lines.length){
  const projection=direction*unit*cos;
  const edge0=r.left+anchor.x*r.width/1000+projection*anchor.w/2;
  const edge=edge0+projection*(w-anchor.w);
  let best=threshold;
  for(const line of lines){
   const gap=Math.abs(line-edge),candidate=anchor.w+(line-edge0)/projection;
   if(gap<=best&&candidate>=low-1e-7&&candidate<=high+1e-7){best=gap;w=candidate;guide=line-r.left;}
  }
 }
 const shift=direction*(w-anchor.w)*unit/2;
 return {w,x:anchor.x+shift*cos/r.width*1000,y:anchor.y+shift*sin/r.height*1000,guide};
}
function resizeTape(o,anchor,direction,delta,r,lines,threshold,show=false){
 const {w,x,y,guide}=tapeLengthGeometry(anchor,direction,delta,r,tapeSnapEnabled?lines:[],threshold);
 Object.assign(o,{w,x,y});if(anchor.tapeThickness>0&&Math.abs(w-anchor.w)>1e-8){o.ratio=cap((w*r.width/100)/anchor.tapeThickness,.15,200);o.tapeRepeat=true;}
 if(show){tapeSnapGuide.hidden=guide===null;if(guide!==null)tapeSnapGuide.style.left=(guide/r.width*100)+"%";}
}
function updateInspector(){
 const o=state(current).pieces.find(p=>p.id===selected);
 const active=mode==="decor"&&!!o&&!positionLocked(o);
 quick.hidden=!active;$("pieceTools").hidden=!active;
 tapeSnap.hidden=!active||!canResizeTape(o);
 if(!tapeSnap.hidden){tapeSnap.textContent="吸齊格線："+(tapeSnapEnabled?"開":"關");setPressed(tapeSnap,tapeSnapEnabled);}
 $("quickLevel").hidden=!active;showTapeLevel(o);
 $("quickMirror").hidden=!active||!canMirrorPiece(o);setPressed($("quickMirror"),pieceMirrored(o));
 $("quickChange").hidden=!active||!editableExtras.has(o?.g);
 if(o)$("selectedName").textContent=pieceName(o);
 const doc=state(current),order=view==="day"||isMixed(doc)?layerRows(doc).map(r=>r.o):doc.pieces;
 const position=order.indexOf(o);$("layerUp").disabled=position<0||position>=order.length-1;$("layerDown").disabled=position<=0;
}
function showControls(){if(mode!=="decor"||!selected)return;updateInspector();}
function elementFor(id){return Array.from(decor.children).find(e=>e.dataset.piece===id);}
function selectPiece(id){
 if(mode==="ink")return;
 selected=id;chosen=null;
 if(mode!=="decor")setMode("decor",true);
 else{renderDecor();renderSwatches();}
 const piece=state(current).pieces.find(o=>o.id===id);
 textStatus(positionLocked(piece)?"素材已鎖定位置。可從「本頁素材」解鎖。":snugNote(piece)?"拉便利貼左右的小把手可改行寬，字不會變大；圓把手仍可旋轉縮放。":"拖中間移動，拖圓把手旋轉縮放，也可以雙指操作。");
}
let placedAction=null;
const placedActions=$("placedActions");
function materialSeriesRoute(o){
 if(!o||!Number.isInteger(o.i)||o.i<0)return null;
 if(o.g==="tape"&&words.tape[o.i]){
  const replacement=hiddenLegacyTapes.has(o.i)?addedTapes.findIndex((a,j)=>a.title===words.tape[o.i]&&!hiddenLegacyTapes.has(addedTapeStart+j)):-1;
  if(hiddenLegacyTapes.has(o.i)&&replacement<0)return null;
  const i=replacement<0?o.i:addedTapeStart+replacement,added=addedTapes[i-addedTapeStart];
  if(!hiddenLegacyTapes.has(i)&&i>=addedTapeStart+nextMaterials.tapes.length&&i<addedTapeStart+nextMaterials.tapes.length+nextMaterials.photo.length)return null;
  const mini=miniTapes[i-miniTapeStart],craft=craftTape[i-craftTapeStart];
  const fresh=tapeStyle.fresh[i-classicTapeCount],paint=tapeStyle.natural[i-paintedTapeStart];
  const fairy=fairyTape(added),theme=fairy?"fairy":added?.theme||mini?.[2]||craft?.[1]||(i===punchTape?"animal":paint?.[1]||fresh?.[4]||tapeStyle.oldThemes[i]||"daily");
  const category=[...$("tapeTypes").children].find(b=>b.dataset.theme===theme);
  if(!category)return null;
  const sub=fairy&&fairySeries.includes(fairyOrigin(added))?fairyOrigin(added):"all";
  return {g:"tape",theme,sub,label:sub==="all"?category.textContent:sub,series:sub!=="all"};
 }
 if(o.g==="stamps"&&validStamp(o.i)){
  const i=o.i,sub=i<classicStampCount?"classic":i<landmarkStart?"mood":i<handwrittenStampStart?"travel":i<dailyStampStart?"handwritten":i<addedStampStart||i>=releaseStampStart?"daily":"all";
  const b=[...$("stampTypes").children].find(b=>b.dataset.stamps===sub);
  return b&&sub!=="all"?{g:"stamps",sub,label:b.textContent,series:true}:null;
 }
 const item=stickerItems.find(s=>s.g===o.g&&s.i===o.i);
 if(!item)return null;
 const category=stickerCats.find(([key])=>key===item.key);
 if(!category)return null;
 const series=item.key==="alphabet"||item.key==="numbers"||!!item.sub;
 return {g:"sticker",cat:item.key,sub:item.sub||"all",i:o.i,label:item.sub||category[1],series};
}
function openMaterialSeries(route){
 if(!route)return;
 group=route.g;chosen=null;selected=null;
 if(group==="tape"){tapeMode="theme";tapeTheme=route.theme;tapeForm="all";fairyWashiSub=route.sub;}
 if(group==="stamps")stampCat=route.sub;
 if(group==="sticker"){
  cat=route.cat;$("stickerSearch").value="";
  if(cat==="today-series")daySub=route.sub;
  if(cat==="fairy-series")fairySub=route.sub;
  if(cat==="alphabet"){letterStyle=alphabetStyleOf(route.i);letterCase=route.i%52<26?"upper":"lower";}
  if(cat==="numbers")numberStyle=numberFamily(route.i);
 }
 renderDecor();renderSwatches();$("swatches").scrollTop=0;
 const control=group==="tape"?(route.sub!=="all"?$("fairyTapeFilters"):$("tapeTypes")):group==="stamps"?$("stampTypes"):$("stickerTools");
 control?.scrollIntoView({block:"start",behavior:"instant"});control?.querySelector("button[aria-pressed=true]")?.focus({preventScroll:true});
 textStatus("已開啟「"+route.label+"」"+(route.series?"素材。":"分類。"));
}
$("placedActionSeries").onclick=()=>{
 const entry=placedAction,o=entry?.key===current&&mode==="decor"?state(current).pieces.find(p=>p.id===entry.id):null;
 const route=materialSeriesRoute(o);
 placedActions.close();
 openMaterialSeries(route);
};
function showPlacedActions(o){
 if(mode!=="decor"||placedActions.open||!state(current).pieces.includes(o))return;
 placedAction={key:current,id:o.id};
 $("placedActionName").textContent=pieceName(o);
 const route=materialSeriesRoute(o),find=$("placedActionSeries");
 find.hidden=!route;find.textContent=route?.series?"找同系列":"找同類素材";
 placedActions.showModal();$("placedActionCopy").focus();
}
placedActions.addEventListener("close",()=>{placedAction=null;});
$("placedActionCancel").onclick=()=>placedActions.close();
function changedPositionLock(o,locked){
 if(!o||positionLocked(o)===locked)return;
 remember();
 if(locked)o.locked=true;else delete o.locked;
 if(locked&&selected===o.id)selected=null;
 renderDecor();
 if(safe())textStatus(locked?"已鎖定位置。可到「本頁素材」解鎖。":"已解鎖，可以移動、旋轉和縮放。");
}
$("placedActionLock").onclick=()=>{
 const entry=placedAction,o=entry?.key===current&&mode==="decor"?state(current).pieces.find(p=>p.id===entry.id):null;
 placedActions.close();changedPositionLock(o,true);
};
function duplicatePieces(ids){
 if(mode!=="decor")return false;
 const data=state(current).pieces,wanted=new Set(ids),originals=data.filter(o=>wanted.has(o.id));
 if(!originals.length)return false;
 // Apply one rigid translation to the whole selection, including at paper edges.
 const shift=(values,low,high,step)=>{
  const left=Math.min(0,low-Math.min(...values)),right=Math.max(0,high-Math.max(...values));
  return right>=step?step:left<=-step?-step:right>=-left?right:left;
 };
 const dx=shift(originals.map(o=>o.x),24,976,44),dy=shift(originals.map(o=>o.y),25,975,38);
 const used=new Set(data.map(o=>o.id));
 const copies=originals.map(o=>{
  const clone=JSON.parse(JSON.stringify(o));delete clone.locked;delete clone.inkStack;
  do{clone.id=typeof crypto.randomUUID==="function"?crypto.randomUUID():Date.now()+"-"+Math.random();}while(used.has(clone.id));
  used.add(clone.id);clone.x+=dx;clone.y+=dy;return clone;
 });
 remember();data.push(...copies);resetMulti();selected=copies.length===1?copies[0].id:null;chosen=null;
 renderDecor();renderSwatches();
 if(safe())textStatus(copies.length===1?"已複製，原本的素材沒有變更。":"已複製 "+copies.length+" 個素材，保留原本的相對位置。");
 return true;
}
$("placedActionCopy").onclick=()=>{
 const entry=placedAction;placedActions.close();
 if(entry?.key===current)duplicatePieces([entry.id]);
};
function placedArtwork(o){
  const artwork=material(o.g,o.i,o);
  return artwork;
}
function tapeRatioOf(art){
 const parts=String(art.style.aspectRatio||"6").split("/").map(Number);const r=parts[0]/(parts[1]||1);
 return Number.isFinite(r)&&r>0?r:6;
}
function updateTapeRepeat(core,o){
 let root=core.firstElementChild;
 if(!root?.classList.contains("tape-repeat-art")){
  const original=placedArtwork(o),base=tapeRatioOf(original);
  root=make("span","chip-art tape-repeat-art");root.dataset.tileRatio=String(base);
  root.style.cssText="display:flex;align-items:stretch;justify-content:flex-start;overflow:hidden;background:none;max-height:none;pointer-events:none;gap:0";
  // Generate from original catalogue art, not the already distorted element.
  root.append(original);core.replaceChildren(root);
 }
 const base=+root.dataset.tileRatio,outer=cap(o.ratio,.15,200),tileWidth=base/outer*100,count=Math.max(1,Math.min(128,Math.ceil(outer/base)));
 root.style.aspectRatio=String(outer);
 while(root.children.length>count)root.lastElementChild.remove();
 while(root.children.length<count)root.append(placedArtwork(o));
 for(const tile of root.children){tile.style.width=tileWidth+"%";tile.style.maxWidth="none";tile.style.flex="0 0 "+tileWidth+"%";tile.style.height="100%";tile.style.margin="0";tile.style.maxHeight="none";tile.style.boxSizing="border-box";}
}
function renderDecor(){
 const display=state(current).pieces.map(o=>{
  const b=make("div","piece"+(o.id===selected?" selected":"")+(o.g==="tape"?" piece-tape":""));
  if(o.g==="photos"&&o.videoId)b.classList.add("video-piece");b.dataset.piece=o.id;b.dataset.positionLocked=String(positionLocked(o));b.dataset.edge=o.y<170?"top":o.x>800?"right":"";
  sizePiece(b,o);
  const core=make("button","piece-core");core.type="button";
  if(pieceMirrored(o))core.style.transform="scaleX(-1)";
  core.tabIndex=(mode==="decor"&&!positionLocked(o)||mode==="browse"&&o.videoId)?0:-1;core.setAttribute("aria-label",(mode==="browse"&&o.videoId?"播放":"編輯已貼的")+pieceName(o));
  core.append(placedArtwork(o));
  if(o.g==="tape"&&Number.isFinite(o.ratio)&&o.ratio>0){if(o.tapeRepeat===true)updateTapeRepeat(core,o);else core.firstElementChild.style.aspectRatio=String(o.ratio);}
  core.setAttribute("aria-haspopup","dialog");core.setAttribute("aria-keyshortcuts","Shift+F10");
  core.addEventListener("keydown",e=>{
   if(mode!=="decor"||(e.key!=="ContextMenu"&&!(e.shiftKey&&e.key==="F10")))return;
   e.preventDefault();if(gesture)return;showPlacedActions(o);
  });
  core.addEventListener("contextmenu",e=>{
   if(mode!=="decor")return;
   e.preventDefault();if(!gesture&&!placedActions.open)showPlacedActions(o);
  });
  core.addEventListener("pointerdown",e=>activateGesture(e,o,false));
  core.addEventListener("click",e=>{if(mode==="browse"&&o.g==="photos"&&o.videoId){e.stopPropagation();DiaryVideo.play(o);return;}if(mode==="decor"&&(selected!==o.id||e.detail===0))selectPiece(o.id);});
  const grip=make("button","spin-grip","↻");grip.type="button";grip.tabIndex=-1;
  grip.setAttribute("aria-label","拖曳圓把手旋轉或縮放");
  grip.addEventListener("pointerdown",e=>activateGesture(e,o,true));
  b.append(core,grip);
  if((snugNote(o)||canResizeTape(o))&&o.id===selected&&mode==="decor"&&!positionLocked(o)){
   const tapeLength=canResizeTape(o);
   for(const [side,direction] of [["left",-1],["right",1]]){
    const edge=make("button","note-width-grip "+side,"↔");edge.type="button";
    edge.setAttribute("aria-label","拖曳"+(side==="left"?"左":"右")+"側把手改變"+(tapeLength?"紙膠帶長度":"便利貼寬度"));
    edge.addEventListener("pointerdown",e=>activateGesture(e,o,direction));
    edge.addEventListener("keydown",e=>{
     if(!["ArrowLeft","ArrowRight"].includes(e.key))return;
     e.preventDefault();e.stopPropagation();
     if(tapeLength){
      const r=page.getBoundingClientRect(),delta=(e.key==="ArrowRight"?1:-1)*r.width*.03;
      pieceEdit(p=>resizeTape(p,{...p,tapeThickness:b.querySelector(".piece-core .chip-art")?.offsetHeight},direction,delta,r,tapeColumnEdges(),10));
      elementFor(o.id)?.querySelector(".note-width-grip."+side)?.focus({preventScroll:true});
      return;
     }
     const base=baseNoteEm(o,b,page.clientWidth);
     pieceEdit(p=>{p.noteEm=base;p.noteManual=true;p.w=cap(p.w+(e.key==="ArrowRight"?3:-3)*direction,7,88);});
     elementFor(o.id)?.querySelector(".note-width-grip."+side)?.focus();
    });
    b.append(edge);
   }
  }
  return b;
 });
 // Preserve the editable textarea node and its scroll/caret across decoration renders.
 for(const node of [...decor.children])if(node.id!=="daynote")node.remove();
 decor.append(...display);if(view==="day"||isMixed(state(current)))renderInk();updateInspector();renderManager();
}
function baseNoteEm(o,node,width){
 const text=node?.querySelector(".paper-text");
 return noteEm(o)??cap((text?parseFloat(getComputedStyle(text).fontSize)||13:13)*100/Math.max(1,width),.2,25);
}
function coords(e){return {x:e.clientX,y:e.clientY};}
function phaseStart(g){
 g.anchor={x:g.o.x,y:g.o.y,w:g.o.w,spin:g.o.spin,noteEm:noteEm(g.o)};
 g.base=Array.from(g.points.values(),p=>({...p}));
 const r=g.bounds;g.center={x:r.left+g.o.x*r.width/1000,y:r.top+g.o.y*r.height/1000};
}
function activateGesture(e,o,handle){
 if(mode!=="decor"||e.button!==0)return;
 if(gesture){if(gesture.points.size===1)addPointer(e);return;}
 if(positionLocked(o))return;
 e.preventDefault();e.stopPropagation();
 selectPiece(o.id);
 gesture={o,node:elementFor(o.id),editTap:handle===false&&!!fixedPaper(o.g,o.i),bounds:page.getBoundingClientRect(),points:new Map([[e.pointerId,coords(e)]]),handle,changed:false};
 if(typeof handle==="number"&&canResizeTape(o))gesture.tapeColumns=tapeColumnEdges();
 phaseStart(gesture);if(gesture.tapeColumns)gesture.anchor.tapeThickness=gesture.node?.querySelector(".piece-core .chip-art")?.offsetHeight;try{page.setPointerCapture(e.pointerId);}catch{}page.dataset.gesture="true";
 if(handle===false){
  const g=gesture;
  g.hold=setTimeout(()=>{
   if(gesture!==g||g.points.size!==1||g.changed||mode!=="decor")return;
   endGesture();showPlacedActions(o);
  },540);
 }
}
function addPointer(e){
 const g=gesture;if(!g||g.points.has(e.pointerId)||g.points.size>=2||typeof g.handle==="number")return;
 clearTimeout(g.hold);e.preventDefault();e.stopPropagation();g.points.set(e.pointerId,coords(e));phaseStart(g);page.setPointerCapture(e.pointerId);
}
page.addEventListener("pointermove",e=>{
 const g=gesture;if(!g||!g.points.has(e.pointerId)||positionLocked(g.o))return;
 g.points.set(e.pointerId,coords(e));const next=Array.from(g.points.values()),[a,b]=g.base,[c,d]=next;
 if(!g.changed&&g.base.every((p,i)=>Math.hypot(next[i].x-p.x,next[i].y-p.y)<3))return;
 clearTimeout(g.hold);
 if(typeof g.handle==="number"){
  if(g.tapeColumns){
   if(!g.changed){remember();g.changed=true;}
   const theta=g.anchor.spin*Math.PI/180,delta=(c.x-a.x)*Math.cos(theta)+(c.y-a.y)*Math.sin(theta);
   resizeTape(g.o,g.anchor,g.handle,delta,g.bounds,g.tapeColumns,e.pointerType==="touch"?14:10,true);
   sizePiece(g.node,g.o);showTapeLevel(g.o);return;
  }
  if(!g.changed){remember();g.changed=true;g.o.noteEm=baseNoteEm(g.o,g.node,g.bounds.width);g.o.noteManual=true;}
  const theta=g.anchor.spin*Math.PI/180,cos=Math.cos(theta),sin=Math.sin(theta),dx=(c.x-a.x)*cos+(c.y-a.y)*sin;
  const w=cap(g.anchor.w+g.handle*dx/g.bounds.width*100,7,88);
  const centerShift=g.handle*(w-g.anchor.w)*g.bounds.width/200;
  g.o.w=w;g.o.x=cap(g.anchor.x+centerShift*cos/g.bounds.width*1000,24,976);
  g.o.y=cap(g.anchor.y+centerShift*sin/g.bounds.height*1000,25,975);
  sizePiece(g.node,g.o);return;
 }
 let edit;
 if(d)edit=TapeGeometry.pinch(a,b,c,d);
 else if(g.handle)edit=TapeGeometry.polar(g.center,a,c);
 else edit={dx:c.x-a.x,dy:c.y-a.y,ratio:1,turn:0};
 if(!g.changed){remember();g.changed=true;}
 g.o.x=cap(g.anchor.x+(edit.dx||0)/g.bounds.width*1000,24,976);
 g.o.y=cap(g.anchor.y+(edit.dy||0)/g.bounds.height*1000,25,975);
 g.o.w=cap(g.anchor.w*edit.ratio,5,g.o.g==="tape"?100:88);
 if(g.anchor.noteEm!=null)g.o.noteEm=cap(g.anchor.noteEm*g.o.w/g.anchor.w,.2,25);
 g.o.spin=((g.anchor.spin+edit.turn)%360+360)%360;
 if(d||g.handle){
  const level=Math.round(g.o.spin/180)*180;
  if(Math.abs(g.o.spin-level)<=4)g.o.spin=level%360;
 }
 sizePiece(g.node,g.o);showTapeLevel(g.o);
});
function endGesture(){
 if(!gesture)return;
 const g=gesture;gesture=null;clearTimeout(g.hold);delete page.dataset.gesture;tapeSnapGuide.hidden=true;
 for(const id of g.points.keys())if(page.hasPointerCapture(id))page.releasePointerCapture(id);
}
function pointerEnd(e){
 const g=gesture;if(!g||!g.points.has(e.pointerId))return;
 g.points.delete(e.pointerId);
 if(g.points.size){g.handle=false;phaseStart(g);return;}
 const changed=g.changed;endGesture();
 if(changed){renderDecor();safe();}
 else if(e.type==="pointerup"&&g.editTap&&mode==="decor")$("quickChange").click();
}
page.addEventListener("pointerup",pointerEnd);
page.addEventListener("pointercancel",pointerEnd);
page.addEventListener("lostpointercapture",pointerEnd);
$("quickRemove").onclick=()=>pieceEdit((o,a,i)=>{a.splice(i,1);selected=null;});
$("quickDone").onclick=()=>setMode("browse");
function straightenPiece(){
 const o=state(current).pieces.find(p=>p.id===selected);
 if(mode!=="decor"||!o||positionLocked(o))return;
 if(o.spin!==0)pieceEdit(p=>{p.spin=0;});
 textStatus("已擺正，位置和大小不變。");
}
$("quickLevel").onclick=$("levelBelow").onclick=straightenPiece;
 $("quickMirror").onclick=()=>{
  const o=state(current).pieces.find(p=>p.id===selected);
  if(mode!=="decor"||positionLocked(o)||!canMirrorPiece(o))return;
  const mirror=!pieceMirrored(o);
  remember();if(mirror)o.mirrorX=true;else delete o.mirrorX;renderDecor();
  if(safe())textStatus(mirror?"已左右翻轉，位置及大小不變。":"已翻回原方向。");
 };
function pieceEdit(fn){
 const data=state(current),idx=data.pieces.findIndex(x=>x.id===selected);if(idx<0)return;
 if(positionLocked(data.pieces[idx]))return;
 remember();fn(data.pieces[idx],data.pieces,idx);renderDecor();safe();
}
const scaleSticker=(o,ratio)=>{const w=cap(o.w*ratio,5,o.g==="tape"?100:88),em=noteEm(o);if(em!=null)o.noteEm=cap(em*w/o.w,.2,25);o.w=w;};
$("smaller").onclick=()=>pieceEdit(o=>scaleSticker(o,.82));
$("bigger").onclick=()=>pieceEdit(o=>scaleSticker(o,1.22));
$("rotate").onclick=()=>pieceEdit(o=>o.spin=(o.spin+15)%360);
function moveLayer(d){
 const doc=state(current),arr=doc.pieces,i=arr.findIndex(p=>p.id===selected),j=i+d;
 if(i<0||positionLocked(arr[i]))return;
 if(view==="day"||isMixed(doc)){moveStack(arr[i],d);return}
 if(j<0||j>=arr.length)return;
 pieceEdit((o,list)=>{[list[i],list[j]]=[list[j],list[i]];});textStatus(d>0?"這張素材往前一層。":"這張素材往後一層。");
}
$("layerUp").onclick=()=>moveLayer(1);$("layerDown").onclick=()=>moveLayer(-1);
$("remove").onclick=()=>pieceEdit((o,a,idx)=>{a.splice(idx,1);selected=null;});
window.addEventListener("keydown",e=>{if((e.ctrlKey||e.metaKey)&&!e.shiftKey&&e.key==="z"&&!["INPUT","TEXTAREA"].includes(document.activeElement?.tagName)){e.preventDefault();undo();}});

function userMaterial(g,i,o){
 const art=make("span","chip-art user-material");
 const releaseNote=g==="notes"?releaseArt.notes[i-releaseNoteStart]:null;
 if(releaseNote){
  art.classList.add("release-paper","type-"+paperFonts[fontIndex(o.font)][1]);
  art.style.aspectRatio=String(releaseNote.ratio);
  art.style.backgroundImage="url("+releaseNote.file+")";
  art.style.color=labelColors[o.color]?.[1]||"#413747";
  art.append(make("span","paper-text",o.text||""));
  return art;
 }
 const bubble=bubbleStyle(g,i);
 if(bubble){
  const [,fill,line,d]=bubble;
  art.classList.add("speech-paper","type-"+paperFonts[fontIndex(o.font)][1]);
  const svg=document.createElementNS(svgNS,"svg");
  svg.setAttribute("viewBox","0 0 100 78");svg.setAttribute("aria-hidden","true");
  const shape=document.createElementNS(svgNS,"path");
  shape.setAttribute("d",d);shape.setAttribute("fill",fill);shape.setAttribute("fill-opacity",".8");
  shape.setAttribute("stroke",line);shape.setAttribute("stroke-opacity",".72");shape.setAttribute("stroke-width",".65");
  svg.append(shape);art.append(svg);
  const content=make("span","paper-text",o.text||"");
  const len=Array.from(o.text||"").length, lines=(o.text||"").split("\n").length;
  art.style.setProperty("--speech-size",Math.max(6.1,Math.min(13.4,54/Math.sqrt(Math.max(1,len)),42/lines))+"cqw");
  art.style.color=labelColors[o.color]?.[1]||"#413747";art.append(content);
  return art;
 }
 if(g==="photos"){
  const k=frames[i]?.[1]||"instant";
  art.classList.add("photo-material","frame-"+k);
  const image=make("img");image.alt="";image.draggable=false;
  const clip=make("span","photo-image");clip.append(image);art.append(clip);
  if(["edge","film","postage","torn","ticket-photo","arched","album"].includes(k))clip.style.aspectRatio=String(cap(Number(o.ratio)||1,.2,5));
  if(k==="tv-retro"||k==="tv-modern")clip.style.aspectRatio=k==="tv-retro"?"4 / 3":"16 / 9";
  if(k==="ticket-photo"){const stub=make("span","frame-ticket-stub");stub.setAttribute("aria-hidden","true");art.append(stub);}
  if(k==="album")for(const pos of ["tl","tr","bl","br"]){const corner=make("span","frame-album-corner "+pos);corner.setAttribute("aria-hidden","true");art.append(corner);}
  if(k==="tv-retro"){const panel=make("span","tv-controls");panel.setAttribute("aria-hidden","true");panel.append(make("i","tv-knob"),make("i","tv-knob small"),make("i","tv-speaker"));art.append(panel,make("span","tv-feet"));}
  if(k==="tv-modern"){const stand=make("span","tv-stand");stand.setAttribute("aria-hidden","true");stand.append(make("span","tv-neck"),make("span","tv-foot"));art.append(stand);}

  if(o.photoId)photoUrl(o.photoId).then(url=>{if(url)image.src=url;else{image.remove();clip.classList.add("photo-missing");clip.textContent="找不到照片";}});
  if(o.videoId)DiaryVideo.badge(clip,o);
  return art;
 }
 const chosenColor=labelColors[o.color]||labelColors[g==="labels"?0:5];
 const content=make("span","paper-text",o.text||"");
 const type=paperFonts[fontIndex(o.font)][1];art.classList.add("type-"+type);
 const snug=g==="labels"||o.fit==="snug";if(snug)art.classList.add("snug");
 const fit=TapeGeometry.fitPaper(o.text,g,view);
 art.style.setProperty("--piece-color",chosenColor[1]);art.style.setProperty("--piece-contrast",chosenColor[2]);
 if(g==="notes"&&i===3){const stub=make("span","ticket-stub");stub.append(make("b",null,"ADMIT"),make("small",null,"ONE"));art.append(stub);}
 if(g==="labels"){
  art.classList.add("label-material");art.style.setProperty("--tag-font",fit.font+"cqw");
 }else{
  art.classList.add("note-material","paper-"+(papers[i]?.[1]||"butter"));art.style.setProperty("--note-ink",chosenColor[1]);
  const weight=[...(o.text||"")].length,lines=(o.text||"").split("\n").length;
  art.style.setProperty("--note-font",(snug?fit.font:Math.max(6.7,Math.min(14,88/Math.sqrt(Math.max(1,weight)),54/lines)))+"cqw");
 }
 art.append(content);return art;
}
function resetComposer(){
 if(group==="notes"||group==="labels"){
  const tag=group==="labels";
  $("presetTags").hidden=!tag;$("composeKind").textContent=tag?"材質":"紙張";
  pickStyles($("paperStyle"),tag?[["色紙標籤"]]:papers);
  pickStyles($("composeColor"),labelColors,0);pickStyles($("composeFont"),paperFonts,tag?1:0);
  $("composeFit").value="snug";$("composeFitWrap").hidden=tag;
  $("composeText").maxLength=tag?12:90;
  $("composeText").value="";$("composeText").placeholder=tag?"例如：演唱會":"今天想貼什麼？";previewText();
 }
}
for(const title of presets){
 const b=make("button",null,title);b.type="button";
 b.onclick=()=>{$("composeText").value=title;$("textCompose").requestSubmit();};$("presetTags").append(b);
}
function composerPiece(sample){
 const tag=group==="labels",bubble=fixedPaper(group,+$("paperStyle").value),raw=$("composeText").value.trim(),val=sample?(tag?"演唱會":"備忘錄"):raw;
 const text=tag?val.replace(/\s+/gu," ").slice(0,12):val.slice(0,90);
 return {g:group,i:+$("paperStyle").value,color:+$("composeColor").value,font:paperFonts[+$("composeFont").value]?.[1]||"hand",fit:bubble?"pad":tag?"snug":$("composeFit").value,text};
}
function previewText(){
 if(!["notes","labels"].includes(group))return;
 const bubble=!!fixedPaper(group,+$("paperStyle").value);
 $("composeText").required=!bubble;$("composeFitWrap").hidden=group==="labels"||bubble;
 const o=composerPiece(!bubble&&!$("composeText").value.trim());
 const material=userMaterial(o.g,o.i,o),w=fitPieceText(o.text,o.g,view,o.i);
 const previewFont=14,previewPage=page.clientWidth||380;
 if(snugNote(o)){material.classList.add("note-preview-reflow");material.style.setProperty("--note-locked",previewFont+"px");}
 for(const button of $("fontSamples").children){
  const [label,type]=paperFonts[Number(button.dataset.font)];setPressed(button,o.font===type);
  button.querySelector(".font-example").textContent=o.text.replace(/\s+/gu," ").slice(0,7)||"田馥甄";
  button.title=label;
 }
 const previewWidth=bubble?152:snugNote(o)?Math.max(52,noteWidth(o,100*previewFont/previewPage)*previewPage/100):o.fit==="snug"?Math.max(40,w*4.2):116;
 $("paperPreview").style.setProperty("--preview-width",previewWidth+"px");
 const card=make("span","paper-preview-card");card.append(material);$("paperPreview").replaceChildren(card);
}
$("textCompose").onsubmit=e=>{
 e.preventDefault();if(!["notes","labels"].includes(group))return;
 const piece=composerPiece(false);if(!piece.text&&!fixedPaper(piece.g,piece.i)){$("composeText").focus();return;}
 chosen=piece;selected=null;renderDecor();textStatus("已準備「"+pieceName(chosen)+"」。往上點紙面貼上。");
};
for(const id of ["composeText","paperStyle","composeColor","composeFont","composeFit"]){
 $(id).addEventListener(id==="composeText"?"input":"change",()=>{previewText();if(chosen?.g===group){chosen=null;textStatus("修改好了再按「準備貼上」。");}});
}
pickStyles($("photoFrame"),frames);
$("photoFrame").onchange=()=>{if(chosen?.g==="photos")chosen.i=+$("photoFrame").value;};
let latestPhoto=0;
$("photoFile").onchange=async e=>{
 const file=e.target.files?.[0],orig=current;if(!file)return;
 const request=++latestPhoto,frame=+$("photoFrame").value;e.target.value="";chosen=null;
 const stillHere=()=>request===latestPhoto&&mode==="decor"&&group==="photos"&&current===orig;
 $("photoHint").textContent="正在讀取照片…";
 try{
  const result=await DiaryPhotoCrop.open(file,{frame:frames[frame]?.[1]||"instant",canSave:stillHere});
  if(request!==latestPhoto)return;
  if(!stillHere()){$("photoHint").textContent="你已切換頁面。回到要貼的日期後，再選一次照片。";return;}
  if(!result){$("photoHint").textContent="已取消，沒有新增照片。";return;}
  const candidates=[[500,455],[740,420],[270,440],[510,670],[750,650],[270,650],[520,230],[740,200],[270,220]];
  const score=([x,y])=>state(current).pieces.reduce((sum,p)=>sum+Math.max(0,(p.w*6+110)-Math.hypot(x-p.x,y-p.y)),0);
  const spot=candidates.reduce((a,b)=>score(b)<score(a)?b:a);
  chosen={g:"photos",i:frame,...result};
  const saved=place(spot);chosen=null;
  $("photoHint").textContent=saved?"已貼上日曆並存於這個瀏覽器。雲端備份狀態可到設定查看。":"目前沒能保存這張照片，請保留頁面，先別重新整理。";
  if(saved)textStatus("照片已貼好，可拖曳移動、雙指旋轉縮放，或按「修改」換相框。");
 }catch(err){if(request===latestPhoto)$("photoHint").textContent=err?.userPhoto||"無法存照片。請確認這個瀏覽器允許儲存資料。";}
};
// Android's existing document chooser needs a wildcard to show videos.
if(window.DiaryNative)$("videoFile").accept="video/*,application/json";
$("videoFile").onchange=async e=>{
 const file=e.target.files?.[0],orig=current;if(!file)return;
 const request=++latestPhoto,frame=+$("photoFrame").value;e.target.value="";chosen=null;
 const stillHere=()=>request===latestPhoto&&mode==="decor"&&group==="photos"&&current===orig;
 $("videoHint").textContent="正在讀取短片…";
 try{
  const result=await DiaryVideo.open(file,{canSave:stillHere});
  if(!stillHere())return;
  if(!result){$("videoHint").textContent="已取消，未新增短片。雲端僅備份封面照片。";return;}
  const {kept,...asset}=result,candidates=[[500,455],[740,420],[270,440],[510,670],[750,650],[270,650],[520,230],[740,200],[270,220]];
  const score=([x,y])=>state(current).pieces.reduce((sum,p)=>sum+Math.max(0,(p.w*6+110)-Math.hypot(x-p.x,y-p.y)),0);
  chosen={g:"photos",i:frame,...asset};const saved=place(candidates.reduce((a,b)=>score(b)<score(a)?b:a));chosen=null;
  $("videoHint").textContent=saved?(kept?"已貼上相容的小影片原檔（未重新壓縮）。":"已壓縮並貼上短片。")+" 雲端僅備份封面照片。":"尚未能保存頁面，請保留畫面。";
  if(saved)textStatus("短片已貼好，和照片一樣可移動、旋轉、修改相框。完成編輯後點一下播放。");
 }catch(err){if(request===latestPhoto)$("videoHint").textContent=err?.message||"短片無法儲存。";}
};
document.fonts?.addEventListener?.("loadingdone",()=>{if(group==="notes")previewText();});
function fitPieceText(text,g,view,i){
 const w=TapeGeometry.fitPaper(text,g,view).width;
 return g==="notes"&&i===3?Math.min(48,Math.max(view==="month"?20:28,w*1.26)):w;
}
for(const [i,[label,type]] of paperFonts.entries()){
 const b=make("button","font-sample type-"+type);b.type="button";b.dataset.font=i;b.setAttribute("aria-label","選用"+label);
 b.append(make("span","font-example","田馥甄"),make("span","font-caption",label));
 b.onclick=()=>{$("composeFont").value=String(i);$("composeFont").dispatchEvent(new Event("change"));};
 $("fontSamples").append(b);
}
function textPostal(o){
 const a=make("span","chip-art stamp text-postal"),svg=document.createElementNS(svgNS,"svg");
 a.style.aspectRatio="1/1";svg.setAttribute("viewBox","0 0 64 64");svg.setAttribute("aria-hidden","true");
 const tone=(postalTones[o.color]||postalTones[0])[1],value=(o.text||"淡水").trim();
 const add=(tag,attrs)=>{const n=document.createElementNS(svgNS,tag);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,v);svg.append(n);return n;};
 add("circle",{cx:32,cy:32,r:29.5,stroke:tone,"stroke-width":2.25,fill:"none"});
 add("circle",{cx:32,cy:32,r:25.6,stroke:tone,"stroke-width":1.05,"stroke-dasharray":".9 1.75",fill:"none"});
 const glyphs=Array.from(value),wordwidth=t=>Array.from(t).reduce((n,c)=>n+(/[\u0000-\u00ff]/u.test(c)?.55:1),0);
 const midpoint=Math.ceil(glyphs.length/2);const lines=wordwidth(value)>8?[glyphs.slice(0,midpoint).join(""),glyphs.slice(midpoint).join("")]:[value];
 const f=Math.min(lines.length===1?20:13,45/Math.max(...lines.map(wordwidth),1));
 lines.forEach((line,j)=>add("text",{x:32,y:lines.length===1?32:32+(j-.5)*(f+3),fill:tone,"font-size":f,"dominant-baseline":"central","text-anchor":"middle","font-family":"DiaryMing,serif","font-weight":400}).textContent=line);
 a.append(svg);return a;
}
function renderPostal(){
 const text=$("postalText").value.trim()||"淡水";
 $("postalPreview").replaceChildren(textPostal({text,color:+$("postalTone").value}));
}
pickStyles($("postalTone"),postalTones);
for(const id of ["postalText","postalTone"])$(id).addEventListener(id==="postalText"?"input":"change",()=>{if(chosen?.g==="postal")chosen=null;renderPostal();});
$("postalCompose").onsubmit=e=>{
 e.preventDefault();const text=$("postalText").value.replace(/\s+/gu," ").trim();if(!text)return;
 chosen={g:"postal",i:0,text,color:+$("postalTone").value};selected=null;renderDecor();textStatus("已備好「"+text+"」郵戳，點紙面蓋章。");
};
function matchesTape(i){
 if(hiddenLegacyTapes.has(i))return false;
 const added=addedTapes[i-addedTapeStart];
 if(added){
  if(i>=addedTapeStart+nextMaterials.tapes.length&&i<addedTapeStart+nextMaterials.tapes.length+nextMaterials.photo.length)return false;
  if(tapeForm!=="all"&&tapeShape(i)!==tapeForm)return false;
  return tapeMode==="theme"?(tapeTheme==="all"||(tapeTheme==="fairy"?fairyTape(added)&&(fairyWashiSub==="all"||fairyOrigin(added)===fairyWashiSub):!fairyTape(added)&&tapeTheme===added.theme)):(tapeLook==="all"||tapeLook===added.style);
 }
 const mini=miniTapes[i-miniTapeStart];
 if(tapeForm!=="all"&&tapeShape(i)!==tapeForm)return false;
 if(mini)return tapeMode==="theme"?(tapeTheme==="all"||tapeTheme===mini[2]):(tapeLook==="all"||tapeLook===mini[3]);
 const style=craftTape[i-craftTapeStart];
 if(style)return tapeMode==="theme"?(tapeTheme==="all"||tapeTheme===style[1]):(tapeLook==="all"||tapeLook===style[2]);
 if(i===punchTape)return tapeMode==="theme"?(tapeTheme==="all"||tapeTheme==="animal"):(tapeLook==="all"||tapeLook==="kr");
 const v=tapeStyle.fresh[i-classicTapeCount],n=tapeStyle.natural[i-paintedTapeStart],theme=n?.[1]||v?.[4]||tapeStyle.oldThemes[i]||"daily",look=n?.[2]||v?.[5]||"";
 return tapeMode==="theme"?(tapeTheme==="all"||tapeTheme===theme):(tapeLook==="all"||tapeLook===look);
}
for(const [key,title] of [["all",tapeStyle.themes.find(t=>t[0]==="all")?.[1]||"全部主題"],["fairy","童話・角色"],...tapeStyle.themes.filter(t=>t[0]!=="all")]){
 const b=make("button",null,title);b.type="button";b.dataset.theme=key;
 b.onclick=()=>{tapeTheme=key;chosen=null;renderSwatches();$("swatches").scrollTop=0;};$("tapeTypes").append(b);
}
for(const [key,title] of tapeStyle.styles){
 const b=make("button",null,title);b.type="button";b.dataset.look=key;
 b.onclick=()=>{tapeLook=key;chosen=null;renderSwatches();$("swatches").scrollTop=0;};$("tapeLooks").append(b);
}
const tapeFavoriteMode=make("button",null,"最愛");tapeFavoriteMode.type="button";tapeFavoriteMode.dataset.kind="material-favorites";$("tapeModes").append(tapeFavoriteMode);
for(const b of $("tapeModes").children)b.onclick=()=>{tapeMode=b.dataset.kind;chosen=null;renderSwatches();$("swatches").scrollTop=0;};
for(const button of $("stampTypes").children)button.onclick=()=>{
 stampCat=button.dataset.stamps;chosen=null;renderSwatches();$("swatches").scrollTop=0;
};
const groupShelfStorageKey="ting-tape-diary-local-groups-v1";
const groupLimit=30,groupPieceLimit=60,groupByteLimit=250000;
const canGroupPiece=o=>o&&o.g!=="photos"&&o.photoId==null&&typeof o.g==="string"&&Number.isInteger(o.i)&&
 [o.x,o.y,o.w,o.spin].every(Number.isFinite)&&o.x>=0&&o.x<=1000&&o.y>=0&&o.y<=1000&&o.w>0&&o.w<=100;
const groupSaveDialog=$("groupSaveDialog"),groupShelfDialog=$("groupShelfDialog");
let groupFrom=null,groupTo=null,deleteGroup=null;
function readGroups(){
 const raw=localStorage.getItem(groupShelfStorageKey);
 if(raw==null)return [];
 if(raw.length>groupByteLimit)throw Error("組合資料過大。");
 const items=JSON.parse(raw);
 if(!Array.isArray(items)||items.length>groupLimit||items.some(o=>!(o&&typeof o.id==="string"&&typeof o.name==="string"&&o.name.length<=28&&Array.isArray(o.pieces)&&o.pieces.length>0&&o.pieces.length<=groupPieceLimit&&o.pieces.every(canGroupPiece)))||new Set(items.map(o=>o.id)).size!==items.length)throw Error("無法讀取已存的組合。");
 return items;
}
function writeGroups(items){
 const packed=JSON.stringify(items);
 if(packed.length>groupByteLimit)throw Error("組合資料已達容量上限。");
 localStorage.setItem(groupShelfStorageKey,packed);
}
function backupTemplateImport(rows,apply=false){
 if(rows===undefined)return "";
 const malformed=" 架上的組合資料格式不符，已略過，不影響紙頁。";
 let clean;
 try{
  if(!Array.isArray(rows)||rows.length>groupLimit)return malformed;
  const seen=new Set();
  clean=rows.map(row=>{
   if(!row||Array.isArray(row)||typeof row.id!=="string"||!(/^[a-zA-Z0-9_.-]{1,120}$/).test(row.id)||seen.has(row.id)||
    typeof row.name!=="string"||!row.name.trim()||row.name.length>28||!Array.isArray(row.pieces)||!row.pieces.length||row.pieces.length>groupPieceLimit)throw Error("group");
   seen.add(row.id);
   const pieces=row.pieces.map(p=>{
    if(!canGroupPiece(p)||(!Object.hasOwn(words,p.g)&&!["postal","notes","labels"].includes(p.g))||p.i<0||p.i>10000||Math.abs(p.spin)>1e6)throw Error("piece");
    const {g,i,x,y,w,spin}=p,copy={g,i,x,y,w,spin};
    for(const k of ["text","font","fit"])if(Object.hasOwn(p,k)){
     if(typeof p[k]!=="string"||p[k].length>300)throw Error("piece");copy[k]=p[k];
    }
    for(const k of ["color","noteEm","ratio","bloom"])if(Object.hasOwn(p,k)){
     if(typeof p[k]!=="number"||!Number.isFinite(p[k])||Math.abs(p[k])>10000)throw Error("piece");copy[k]=p[k];
    }
    if(Object.hasOwn(p,"tapeRepeat")){if(p.g!=="tape"||typeof p.tapeRepeat!=="boolean")throw Error("piece");copy.tapeRepeat=p.tapeRepeat;}
    if(Object.hasOwn(p,"mirrorX")){if(typeof p.mirrorX!=="boolean")throw Error("piece");copy.mirrorX=p.mirrorX;}
    if(Object.hasOwn(p,"underText")){if(typeof p.underText!=="boolean")throw Error("piece");copy.underText=p.underText;}
    if(Object.hasOwn(p,"noteManual")){
     if(typeof p.noteManual!=="boolean")throw Error("piece");copy.noteManual=p.noteManual;
    }
    return copy;
   });
   return {id:row.id,name:row.name,pieces};
  });
  if(JSON.stringify(clean).length>groupByteLimit)return malformed;
 }catch{return malformed;}
 if(!clean.length)return "";
 try{
  const live=readGroups(),known=new Set(live.map(g=>g.id)),fresh=clean.filter(g=>!known.has(g.id));
  const keep=clean.length-fresh.length,next=[...live];
  for(const g of fresh){
   if(next.length>=groupLimit||JSON.stringify([...next,g]).length>groupByteLimit)break;
   next.push(g);
  }
  const add=next.length-live.length,skip=fresh.length-add;
  if(apply&&add)writeGroups(next);
  return (apply?" 新增 ":" 可新增 ")+add+" 組。"+(keep?" 同組保留此裝置原有的 "+keep+" 組。":"")+(skip?" 組合數量或空間不足，略過 "+skip+" 組。":"");
 }catch{return apply?" 紙頁匯入已完成；組合未寫入，此裝置原有組合不變。":" 目前無法讀取此裝置的組合，將略過組合匯入。";}
}
function pickedGroupPieces(){const doc=state(current);return stackRows(doc).filter(r=>r.type==="piece").map(r=>r.o).filter(p=>managePicked.has(p.id));}
function groupSnapshot(o){
 const item=JSON.parse(JSON.stringify(o));delete item.id;delete item.locked;delete item.inkStack;return item;
}
function groupID(used){
 let id;
 do{id=typeof crypto.randomUUID==="function"?crypto.randomUUID():Date.now()+"-"+Math.random();}while(used.has(id));
 used.add(id);return id;
}
function applyGroup(item,target){
 if(mode!=="decor"||target!==current||!item.pieces.every(canGroupPiece))return false;
 const doc=state(current),before=doc.pieces;
 const used=new Set(before.map(p=>p.id));
 const copies=item.pieces.map(p=>({...groupSnapshot(p),id:groupID(used)}));
 const previousHistory=history.get(current)?.slice();
 remember();
 doc.pieces=[...before,...copies];
 if(!safe()){
  doc.pieces=before;
  if(previousHistory)history.set(current,previousHistory);else history.delete(current);
  $("undo").disabled=!previousHistory?.length;
  return false;
 }
 chosen=null;selected=null;resetMulti();renderDecor();renderSwatches();
 textStatus("已貼上「"+item.name+"」。可單獨編輯各個素材，也可按復原收回整組。");
 return true;
}
$("groupSaveOpen").onclick=()=>{
 if(mode!=="decor"||!manageOpen||!manageMulti)return;
 const originals=pickedGroupPieces();
 if(!originals.length||originals.length>groupPieceLimit||!originals.every(canGroupPiece))return;
 groupFrom={key:current,pieces:originals.map(groupSnapshot)};
 $("groupName").value="";$("groupSaveStatus").textContent="";
 $("groupSaveSummary").textContent="會保留 "+originals.length+" 個素材的相對位置、大小、角度與前後順序，不改動原頁。";
 groupSaveDialog.showModal();
};
$("groupSaveCancel").onclick=()=>groupSaveDialog.close();
groupSaveDialog.addEventListener("close",()=>{groupFrom=null;});
$("groupSaveForm").onsubmit=e=>{
 e.preventDefault();
 const name=$("groupName").value.trim().slice(0,28),from=groupFrom;
 if(!name){$("groupSaveStatus").textContent="請先輸入組合名稱。";return;}
 if(!from||from.key!==current||mode!=="decor")return;
 try{
  const items=readGroups();
  if(items.length>=groupLimit){$("groupSaveStatus").textContent="最多儲存 "+groupLimit+" 組。可從「我的組合」刪除不用的組合後再試。";return;}
  writeGroups([{id:groupID(new Set(items.map(i=>i.id))),name,pieces:from.pieces},...items]);
  groupSaveDialog.close();textStatus("已存成「"+name+"」。到別頁的「本頁素材 → 我的組合」即可貼上。");
 }catch{$("groupSaveStatus").textContent="組合未儲存。現有組合與紙頁沒有變更。";}
};
function renderGroupShelf(){
 const list=$("groupShelfList");list.replaceChildren();
 let items;
 try{items=readGroups();}catch{$("groupShelfStatus").textContent="目前無法讀取已存組合，未改動任何資料。";return;}
 if(!items.length){list.append(make("li","group-note","還沒有組合。在「本頁素材」多選素材後，可存成一組。"));return;}
 for(const item of items){
  const row=make("li","group-shelf-row"),label=make("div","group-shelf-name"),actions=make("div","group-actions");
  const paste=make("button","soft","貼上"),remove=make("button","soft",deleteGroup===item.id?"確認刪除":"刪除組合");
  label.append(make("strong",null,item.name),make("small",null,item.pieces.length+" 個素材"));
  paste.type=remove.type="button";
  paste.setAttribute("aria-label","貼上 "+item.name);remove.setAttribute("aria-label",(deleteGroup===item.id?"確認刪除 ":"刪除組合 ")+item.name);
  paste.onclick=()=>{
   // Look up the latest on-device template again before applying it.
   try{
    const active=readGroups().find(o=>o.id===item.id);
    if(!active||!applyGroup(active,groupTo)){$("groupShelfStatus").textContent="沒有貼上。請確認儲存空間後再試。";return;}
    groupShelfDialog.close();
   }catch{$("groupShelfStatus").textContent="沒有貼上，紙頁沒有變更。";}
  };
  remove.onclick=()=>{
   if(deleteGroup!==item.id){deleteGroup=item.id;$("groupShelfStatus").textContent="再按一次「確認刪除」只會刪除組合，不會刪掉已貼在任何頁面的素材。";renderGroupShelf();return;}
   try{writeGroups(readGroups().filter(o=>o.id!==item.id));deleteGroup=null;$("groupShelfStatus").textContent="已刪除組合。已貼上的素材不受影響。";renderGroupShelf();}
   catch{$("groupShelfStatus").textContent="目前無法刪除組合。";}
  };
  actions.append(paste,remove);row.append(label,actions);list.append(row);
 }
}
$("groupShelfOpen").onclick=()=>{
 if(mode!=="decor"||!manageOpen)return;
 groupTo=current;deleteGroup=null;$("groupShelfStatus").textContent="";
 $("groupTarget").textContent="貼到目前的"+(view==="month"?"月曆":"每日")+"頁："+current.slice(2)+"。";
 renderGroupShelf();groupShelfDialog.showModal();
};
$("groupShelfClose").onclick=()=>groupShelfDialog.close();
groupShelfDialog.addEventListener("close",()=>{groupTo=null;deleteGroup=null;});

const layoutDialog=$("copyLayoutDialog"),layoutTarget=$("copyLayoutDate"),layoutHelp=$("copyLayoutHelp"),layoutSubmit=$("copyLayoutSubmit");
let layoutSource=null;
function canLayoutPiece(p){
 return canGroupPiece(p)&&p.g!=="labels"&&p.g!=="postal"&&
  (p.g==="notes"?!!papers[p.i]&&papers[p.i][1]!=="bare":!p.text);
}
function layoutSnapshot(doc){
 const ordered=stackRows(doc).filter(r=>r.type==="piece").map(r=>r.o);
 return ordered.filter(canLayoutPiece).map(p=>{
  // Copy only known layout properties. User-entered text, photo metadata and locks are intentionally not copied.
  const item={g:p.g,i:p.i,x:p.x,y:p.y,w:p.w,spin:p.spin};
  if(pieceMirrored(p))item.mirrorX=true;
  if(typeof p.underText==="boolean")item.underText=p.underText;
  if(p.g==="tape"&&Number.isFinite(p.ratio)&&p.ratio>0){item.ratio=p.ratio;if(p.tapeRepeat===true)item.tapeRepeat=true;}
  for(const k of ["color","bloom"])if(typeof p[k]==="number"&&Number.isFinite(p[k]))item[k]=p[k];
  if(p.g==="notes"){
   item.fit="pad";item.text="";
   if(typeof p.font==="string")item.font=p.font;
  }
  return item;
 });
}
function layoutDateName(s){return s.slice(2)+(s.startsWith("m:")?" 月曆":" 每日手帳");}
function layoutDestination(){
 if(!layoutSource||layoutSource.key!==current)return {error:"原頁已變更，請關閉後重新選擇。"};
 const value=layoutTarget.value,month=layoutSource.key.startsWith("m:");
 if(!value)return {error:month?"請選一個月份。":"請選要貼到哪一天。"};
 const d=copyDate(month&&/^\d{4}-\d{2}$/.test(value)?value+"-01":value);
 if(!d)return {error:month?"請選有效月份。":"請選有效日期。"};
 const key=(month?"m:":"d:")+dkey(d).slice(0,month?7:10);
 if(key===current)return {error:month?"請選跟原頁不同的月份。":"請選跟原頁不同的日期。"};
 const disk=copyRead(),source=disk[current],newest=disk[key],existing=local[key];
 if(!validDay(source)||JSON.stringify(layoutSnapshot(source))!==layoutSource.rendered||JSON.stringify(layoutSnapshot(state(current)))!==layoutSource.rendered)
  return {error:"原頁的版面有變動，請關閉後重新開啟。"};
 if((newest!==undefined&&!validDay(newest))||(existing!==undefined&&!validDay(existing)))
  return {error:"這頁的資料無法讀取，沒有變更。"};
 if(newest&&existing&&JSON.stringify(paperFields(newest))!==JSON.stringify(paperFields(existing)))
  return {error:"目的頁剛有變動，請重新整理後再試，原本的資料不會覆蓋。"};
 if(!newest&&existing&&dayWritten(existing))return {error:"目的頁有尚未存好的內容，請先儲存。"};
 return {key,d,disk,destination:newest||existing||emptyDay()};
}
function layoutFeedback(){
 try{
  const check=layoutDestination();
  layoutSubmit.disabled=!!check.error;
  layoutHelp.textContent=check.error||("加到 "+layoutDateName(check.key)+"，不會覆蓋那一頁的內容。");
 }catch{layoutSubmit.disabled=true;layoutHelp.textContent="目前讀不到已儲存資料，沒有變更任何頁面。";}
}
$("copyLayoutOpen").onclick=()=>{
 if(!manageOpen||journalOnly)return;
 const src=state(current),pieces=layoutSnapshot(src);
 if(!pieces.length)return;
 layoutSource={key:current,pieces,rendered:JSON.stringify(pieces)};
 const month=view==="month",start=new Date(date.getFullYear(),date.getMonth(),date.getDate(),12);
 layoutTarget.type=month?"month":"date";
 // Older month-picker implementations gracefully fall back to a date input.
 if(month&&layoutTarget.type!=="month")layoutTarget.type="date";
 layoutTarget.min=layoutTarget.type==="month"?"1900-01":"1900-01-01";
 layoutTarget.max=layoutTarget.type==="month"?"2100-12":"2100-12-31";
 layoutTarget.value="";
 $("copyLayoutDateLabel").textContent=month?(layoutTarget.type==="month"?"要貼到的月份":"選目標月份裡的任一天"):"要貼到的日期";
 $("copyLayoutNext").textContent=month?"選下個月":"選原頁後一天";
 $("copyLayoutSummary").textContent="從 "+layoutDateName(current)+" 複製 "+pieces.length+" 個素材，保留位置、大小、角度和順序。";
 $("copyLayoutNext").onclick=()=>{
  const d=month?new Date(start.getFullYear(),start.getMonth()+1,1,12):new Date(start.getFullYear(),start.getMonth(),start.getDate()+1,12);
  layoutTarget.value=dkey(d).slice(0,layoutTarget.type==="month"?7:10);layoutFeedback();
 };
 layoutFeedback();layoutDialog.showModal();
};
layoutTarget.oninput=layoutTarget.onchange=layoutFeedback;
$("copyLayoutCancel").onclick=()=>layoutDialog.close();
layoutDialog.addEventListener("close",()=>{layoutSource=null;});
$("copyLayoutForm").onsubmit=e=>{
 e.preventDefault();
 let next,check,prev,count;
 try{
  check=layoutDestination();if(check.error){layoutFeedback();return;}
  const {disk,destination,key}=check;
  const doc=JSON.parse(JSON.stringify(destination)),used=new Set(doc.pieces.map(p=>p.id));
  const copies=layoutSource.pieces.map(p=>({...p,id:groupID(used)}));
  if(isMixed(doc)){
   const rows=stackRows(doc),lastPiece=rows.findLastIndex(r=>r.type==="piece"),lastMarker=rows.findLastIndex(r=>r.type==="marker");
   rows.splice(Math.max(lastPiece,lastMarker)+1,0,...copies.map(o=>({o,type:"piece"})));
   rows.forEach(({o},i)=>{o.inkStack=i+1;});
  }
  doc.pieces.push(...copies);count=copies.length;
  prev=JSON.stringify({ink:destination.ink,pieces:destination.pieces});
  next={...disk,[key]:doc};
  localStorage.setItem(storeKey,JSON.stringify(next)); // Atomic: only append on the destination, never mutate the source.
 }catch{layoutSubmit.disabled=true;layoutHelp.textContent="沒有貼上；原頁與目的頁都沒有變更。請確認儲存空間後再試。";return;}
 Object.assign(local,next);
 const key=check.key,prior=history.get(key)||[];
 history.set(key,[...prior,prev].slice(-28));
 layoutDialog.close();date=check.d;showDate();
 window.dispatchEvent(new Event("today-backup-changed"));
 textStatus("已複製 "+count+" 個版面素材到這一頁。原本內容沒有被取代，可按「復原」收回。");
};


function renderManagerSelection(){
 $("manageMulti").textContent=manageMulti?"取消多選":"多選";
 setPressed($("manageMulti"),manageMulti);
 $("manageDuplicate").hidden=!manageMulti;
 $("manageDuplicate").disabled=managePicked.size===0;
 const groupItems=manageMulti?pickedGroupPieces():[],photos=groupItems.some(p=>p.g==="photos"||p.photoId!=null);
 $("groupSaveOpen").hidden=!manageMulti;
 $("groupSaveOpen").disabled=!groupItems.length||groupItems.length>groupPieceLimit||!groupItems.every(canGroupPiece);
 $("groupSaveHint").textContent=photos?"上傳的照片不能存成組合。取消勾選照片即可儲存。":groupItems.length>groupPieceLimit?"每組最多 "+groupPieceLimit+" 個素材。":"";
 $("managePickedCount").textContent=manageMulti?"已選 "+managePicked.size+" 個":"";
}
$("manageMulti").onclick=()=>{if(manageMulti)resetMulti();else manageMulti=true;renderManager();};
$("manageDuplicate").onclick=()=>duplicatePieces([...managePicked]);
function renderManager(){
 const data=state(current).pieces, list=$("manageList");
 $("manageButton").textContent="本頁素材"+(data.length?" "+data.length:"");
 $("manageButton").setAttribute("aria-expanded",String(manageOpen));
 $("managePanel").hidden=!manageOpen;if(!manageOpen)return;
 for(const id of managePicked)if(!data.some(o=>o.id===id))managePicked.delete(id);
 $("manageMulti").hidden=!data.length;
 $("copyLayoutOpen").hidden=manageMulti||!data.some(canLayoutPiece);
 renderManagerSelection();
 if(!data.length){list.replaceChildren(make("li","manage-empty","這一頁還沒貼素材。"));return;}
 list.replaceChildren(...[...data].reverse().map(o=>{
  const row=make("li","manage-row"),choose=make("button","manage-choose"),thumb=make("span","manage-thumb"),removeButton=make("button","manage-delete","撕下");
  choose.type=removeButton.type="button";const thumbnail=material(o.g,o.i,o);
  if(pieceMirrored(o))thumbnail.style.transform="scaleX(-1)";thumb.append(thumbnail);
  choose.append(thumb,make("span",null,pieceName(o)));choose.setAttribute("aria-label","選取 "+pieceName(o));setPressed(choose,o.id===selected);
  choose.onclick=()=>{selectPiece(o.id);};
  if(manageMulti){
   const pick=make("input","manage-pick");pick.type="checkbox";pick.checked=managePicked.has(o.id);
   pick.setAttribute("aria-label","多選 "+pieceName(o));
   pick.onchange=()=>{if(pick.checked)managePicked.add(o.id);else managePicked.delete(o.id);renderManagerSelection();};
   choose.onclick=()=>{pick.checked=!pick.checked;pick.onchange();};
   row.append(pick);
  }
  removeButton.setAttribute("aria-label","撕下 "+pieceName(o));removeButton.onclick=()=>removeById(o.id);
  row.append(choose);
  if(positionLocked(o)){
   const release=make("button","soft manage-unlock","解鎖");release.type="button";
   release.setAttribute("aria-label","解鎖 "+pieceName(o));release.onclick=()=>changedPositionLock(o,false);
   row.append(release);
  }
  row.append(removeButton);return row;
 }));
}
function removeById(id){
 const data=state(current).pieces,idx=data.findIndex(o=>o.id===id);if(idx<0)return;
 const name=pieceName(data[idx]);remember();data.splice(idx,1);if(selected===id)selected=null;
 renderDecor();if(safe())textStatus("已撕下「"+name+"」。要放回去可以按「復原」。");
}
$("manageButton").onclick=()=>{if(mode!=="decor")setMode("decor");manageOpen=!manageOpen;if(!manageOpen)resetMulti();renderManager();};
$("manageClose").onclick=()=>{manageOpen=false;resetMulti();renderManager();};
$("quickRemove").onclick=()=>removeById(selected);$("remove").onclick=()=>removeById(selected);
$("quickChange").onclick=()=>{
 const piece=state(current).pieces.find(o=>o.id===selected);if(!piece||!editableExtras.has(piece.g))return;
 const photo=piece.g==="photos",note=piece.g==="notes",postal=piece.g==="postal",bubble=!!fixedPaper(piece.g,piece.i);
 configureId=piece.id;configurePage=current;$("editTitle").textContent="修改"+modeNames[piece.g];
 $("editTextWrap").hidden=photo;$("editStyleWrap").hidden=!photo&&!note;$("editColorWrap").hidden=photo;$("editFontWrap").hidden=photo||postal;$("editFitWrap").hidden=!note||bubble;
 $("editStyleLabel").textContent=photo?"相框":"紙張";pickStyles($("editStyle"),photo?frames:papers,piece.i);
 pickStyles($("editColor"),postal?postalTones:labelColors,piece.color||0);pickStyles($("editFont"),paperFonts,fontIndex(piece.font));$("editFit").value=piece.fit==="pad"?"pad":"snug";
 $("editText").value=piece.text||"";$("editText").maxLength=note?90:postal?28:12;
 $("editMaterial").showModal();
};
$("cancelMaterialEdit").onclick=()=>$("editMaterial").close();
$("editMaterialForm").onsubmit=e=>{
 e.preventDefault();if(current!==configurePage){$("editMaterial").close();return;}
 const piece=state(current).pieces.find(o=>o.id===configureId);if(!piece){$("editMaterial").close();return;}
 const next=$("editText").value.trim(),bubble=!!fixedPaper(piece.g,+$("editStyle").value);
 if(piece.g!=="photos"&&!next&&!bubble){$("editText").focus();return;}
 remember();
 if(piece.g==="photos"||piece.g==="notes")piece.i=+$("editStyle").value;
 if(piece.g==="postal"){piece.text=next.replace(/\s+/gu," ").slice(0,28);piece.color=+$("editColor").value;}
 else if(piece.g!=="photos"){
  const tag=piece.g==="labels",text=tag?next.replace(/\s+/gu," ").slice(0,12):next.slice(0,90),fit=bubble?"pad":tag?"snug":$("editFit").value;
  if(!tag&&fit==="snug"){
   const newFont=paperFonts[+$("editFont").value]?.[1]||"hand";
   if(piece.fit!=="snug"||piece.text!==text||piece.font!==newFont){
    const em=noteEm(piece)??(view==="month"?3.25:3.65);
    piece.noteEm=em;
    if(!piece.noteManual||piece.fit!=="snug")piece.w=noteWidth({...piece,text,font:newFont},em);
   }
  }else if(fit==="snug"){
   const priorFit=tag||piece.fit==="snug",prev=fitPieceText(piece.text,piece.g,view,piece.i),target=fitPieceText(text,piece.g,view,piece.i);
   if(piece.text!==text||!priorFit)piece.w=cap((priorFit?piece.w/prev:1)*target,5,88);
  }else if(piece.fit==="snug"){piece.w=view==="month"?24:36;delete piece.noteEm;delete piece.noteManual;}
  piece.text=text;piece.fit=fit;piece.color=+$("editColor").value;piece.font=paperFonts[+$("editFont").value]?.[1]||"hand";
 }
 $("editMaterial").close();renderDecor();if(safe())textStatus("已儲存這張素材的修改。");
};
let removedTodo=null;
const JOURNAL_PREFS="ting-tape-diary-journal-settings-v1";
const baseHabits=()=>LittleJournal.habits.filter(([id])=>id!=="write").map(([id,label])=>({id,label,active:true}));
function journalPrefs(){
 let p;try{p=JSON.parse(localStorage.getItem(JOURNAL_PREFS));}catch{}
 return {habits:Array.isArray(p?.habits)?p.habits.filter(h=>h&&/^(water|stretch|h_[a-z0-9]+)$/.test(h.id)&&typeof h.label==="string"&&h.label.trim()).slice(0,40):baseHabits(),
  retired:p?.retired&&typeof p.retired==="object"?p.retired:{},
  cup:Number.isInteger(p?.cup)&&p.cup>=50&&p.cup<=3000?p.cup:null,
  goal:Number.isInteger(p?.goal)&&p.goal>=200&&p.goal<=6000?p.goal:null};
}
window.todayJournalPrefs=()=>DiaryBackup.journalSettings(journalPrefs());
window.todayJournalPrefsConfigured=()=>localStorage.getItem(JOURNAL_PREFS)!==null;
window.todayApplyJournalPrefs=p=>{const clean=DiaryBackup.journalSettings(p);if(!clean)return false;return changeJournalPrefs(clean)===true;};
function changeJournalPrefs(p){
 try{localStorage.setItem(JOURNAL_PREFS,JSON.stringify(p));}catch{return false;}
 renderLittleJournal();renderHabitSettings();window.dispatchEvent(new Event("today-journal-prefs-changed"));return true;
}
function renderHabitSettings(){
 const p=journalPrefs(),list=$("habitSettingsRows");
 let recovery=$("recoverOldHabits");if(!recovery){recovery=make("button","soft","從舊打卡找回項目");recovery.id="recoverOldHabits";recovery.type="button";list.before(recovery);}
 const known=new Set(p.habits.map(h=>h.id)),old=DiaryBackup.legacyHabits(local).filter(h=>!known.has(h.id)).slice(0,Math.max(0,40-p.habits.length));
 recovery.hidden=!old.length;recovery.onclick=()=>{if(confirm("找回 "+old.length+" 個曾經打卡的自訂項目？以前的紀錄不變，找回後可自行停用或刪除。")){const f=journalPrefs();f.habits.push(...old);changeJournalPrefs(f);}};
 list.replaceChildren(...p.habits.map((h,i)=>{
  const row=make("div","habit-edit"+(h.active?"":" archived")),field=make("input");
  field.value=h.label;field.maxLength=48;field.setAttribute("aria-label","打卡項目名稱："+h.label);
  field.onchange=()=>{const val=field.value.trim();if(!val){field.value=h.label;return;}const fresh=journalPrefs(),found=fresh.habits.find(x=>x.id===h.id);if(found){found.label=val;changeJournalPrefs(fresh);}};
  const button=(label,action,disabled=false)=>{const b=make("button",null,label);b.type="button";b.onclick=action;b.disabled=disabled;return b;};
  const move=delta=>{const fresh=journalPrefs(),k=fresh.habits.findIndex(x=>x.id===h.id);if(k<0||!fresh.habits[k+delta])return;[fresh.habits[k],fresh.habits[k+delta]]=[fresh.habits[k+delta],fresh.habits[k]];changeJournalPrefs(fresh);};
  const up=button("↑",()=>move(-1),i===0),down=button("↓",()=>move(1),i===p.habits.length-1);
  up.setAttribute("aria-label","往前："+h.label);down.setAttribute("aria-label","往後："+h.label);
  const actions=make("div","habit-edit-actions");
  actions.append(up,down,button(h.active?"停用":"啟用",()=>{const fresh=journalPrefs(),found=fresh.habits.find(x=>x.id===h.id);if(found){found.active=!found.active;changeJournalPrefs(fresh);}}),button("刪除",()=>{
   const fresh=journalPrefs(),found=fresh.habits.find(x=>x.id===h.id);if(!found||!window.confirm("刪除「"+found.label+"」這個打卡項目？以前打過的紀錄會保留。"))return;
   if(found.id==="water"||found.id==="stretch")fresh.retired={...fresh.retired,[found.id]:found.label};
   fresh.habits=fresh.habits.filter(x=>x.id!==h.id);changeJournalPrefs(fresh);
  }));
  row.append(field,actions);return row;
 }));
 $("habitAdd").querySelector("button").disabled=p.habits.length>=40;
}
$("habitSettings").addEventListener("toggle",()=>{if($("habitSettings").open)renderHabitSettings();});
$("habitAdd").onsubmit=e=>{
 e.preventDefault();const el=$("habitLabel"),label=el.value.trim(),p=journalPrefs();if(!label||p.habits.length>=40)return;
 p.habits.push({id:"h_"+Date.now().toString(36)+Math.random().toString(36).slice(2,10),label,active:true});
 el.value="";changeJournalPrefs(p);el.focus();
};
$("cupPresets").replaceChildren(...[250,350,500,750].map(n=>{
 const b=make("button",null,n+" mL");b.type="button";b.onclick=()=>{$("cupMl").value=n;};return b;
}));
$("cupSettings").addEventListener("toggle",()=>{if(!$("cupSettings").open)return;const j=LittleJournal.normalize(state(current).journal),p=journalPrefs();$("cupMl").value=p.cup||j.bottleMl;$("cupGoal").value=p.goal||Math.min(6000,j.goalMl);});
$("cupForm").onsubmit=e=>{
 e.preventDefault();const p=journalPrefs(),cup=$("cupMl").valueAsNumber,goal=$("cupGoal").valueAsNumber;
 if(!Number.isInteger(cup)||cup<50||cup>3000||!Number.isInteger(goal)||goal<200||goal>6000)return;
 p.cup=cup;p.goal=goal;changeJournalPrefs(p);$("cupSettings").open=false;$("cupSettings").querySelector("summary").focus();
};
function renderLittleJournal(){
 const visible=view==="day"&&journalOnly,section=$("littleJournal");
 section.hidden=!visible;
 if(!visible)return;
 const day=state(current),j=LittleJournal.normalize(day.journal),written=LittleJournal.diaryDone(day);
 const put=next=>{day.journal=next;safe();renderLittleJournal();};
 const tick=(text,checked,change)=>{
  const label=make("label","journal-tick"+(checked?" on":"")),box=make("input");
  box.type="checkbox";box.checked=checked;
  if(change)box.onchange=()=>change(box.checked);else box.disabled=true;
  label.append(box,make("span",null,text));return label;
 };
 $("journalDate").textContent=(date.getMonth()+1)+"/"+date.getDate();
 $("journalWeather").hidden=!j.weather;$("journalWeather").textContent=j.weather;
 const oldNames={"開心":"超開心","平靜":"微微笑","低落":"有點難過","難過":"有點難過","有點累":"累累","疲累":"累累"};
 const selectedMood=oldNames[j.mood]||j.mood;
 $("journalMood").replaceChildren(...faces.map(([label],i)=>{
  const b=make("button","journal-mood-stamp");b.type="button";
  b.setAttribute("aria-label",label);setPressed(b,selectedMood===label);
  const art=material("stamps",classicStampCount+i);art.setAttribute("aria-hidden","true");
  b.append(art,make("span",null,label));
  b.onclick=()=>{put({...j,mood:selectedMood===label?"":label});$("journalMood").children[i]?.focus({preventScroll:true});};
  return b;
 }));
 const legacyMood=j.mood&&!faces.some(([label])=>label===selectedMood);
 $("journalPreviousMood").hidden=!legacyMood;
 $("journalPreviousMood").textContent=legacyMood?"原本記的是「"+j.mood+"」。選一個印章就能更換。":"";
 const prefs=journalPrefs(),used=j.habitMarks||{};
 const rows=[tick("完成小日記（紙頁有內容就勾）",written,null)];
 let done=Number(written);
 for(const {id,label,active} of prefs.habits){
  const builtin=id==="water"||id==="stretch",checked=builtin?j.checks.includes(id):Object.hasOwn(used,id);
  if(!active){if(checked){rows.push(tick(label+"（已停用）",true,null));done++;}continue;}
  rows.push(tick(label,checked,on=>{
   if(builtin){put({...j,checks:on?[...j.checks,id]:j.checks.filter(k=>k!==id)});return;}
   const habitMarks={...used};if(on)habitMarks[id]=label;else delete habitMarks[id];
   put({...j,habitMarks});
  }));done+=Number(checked);
 }
 for(const [id,original] of LittleJournal.habits)if(id!=="write"&&j.checks.includes(id)&&!prefs.habits.some(h=>h.id===id)){
  rows.push(tick((prefs.retired[id]||original)+"（舊打卡）",true,null));done++;
 }
 for(const [id,label] of Object.entries(used))if(!prefs.habits.some(h=>h.id===id)){rows.push(tick(label+"（舊打卡）",true,null));done++;}
 for(const label of j.extra){rows.push(tick(label,true,null));done++;}
 $("journalHabits").replaceChildren(...rows);
 $("journalProgress").textContent=done+" / "+rows.length+" 完成";
 const volumes=LittleJournal.volumes(j),total=volumes.reduce((a,n)=>a+n,0),
       bottle=prefs.cup||j.bottleMl,goal=prefs.goal||j.goalMl,limit=j.water+250,
       count=Math.min(limit,volumes.length+Math.ceil(Math.max(0,goal-total)/bottle));
 $("journalWater").textContent=total+" / "+goal+" mL · 每杯 "+bottle+" mL";
 let mark=0;
 $("journalCups").replaceChildren(...Array.from({length:count},(_,i)=>{
  const isFilled=i<volumes.length,n=volumes[i]||bottle;mark+=n;
  const b=make("button","journal-cup");b.type="button";setPressed(b,isFilled);
  b.setAttribute("aria-label","第 "+(i+1)+" 杯："+n+" mL，累計 "+mark+" mL");
  const ns="http://www.w3.org/2000/svg",svg=document.createElementNS(ns,"svg"),path=document.createElementNS(ns,"path");
  svg.setAttribute("viewBox","0 0 24 28");svg.setAttribute("aria-hidden","true");
  path.setAttribute("d","M9 3h6v4c0 2 4 3 4 7v9a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-9c0-4 4-5 4-7z M9 3V1h6v2 M6 16h12");svg.append(path);
  b.append(svg,make("span",null,mark));b.onclick=()=>{
   put({...LittleJournal.setCupCount(j,i+(i+1===volumes.length?0:1),bottle),goalMl:goal});
   $("journalCups").children[i]?.focus({preventScroll:true});
  };return b;
 }));
 $("journalExtraCup").hidden=total<goal||volumes.length>=limit;
 $("journalExtraCup").onclick=()=>put({...LittleJournal.setCupCount(j,volumes.length+1,bottle),goalMl:goal});
 $("journalTodoCount").textContent=j.todos.filter(t=>!t.done).length+" 項未完成";
 $("journalTodoList").replaceChildren(...j.todos.map((item,i)=>{
  const li=make("li"),label=make("label"),box=make("input");box.type="checkbox";box.checked=item.done;
  box.onchange=()=>put({...j,todos:j.todos.map((x,k)=>i===k?{...x,done:box.checked}:x)});
  label.append(box,make("span",null,item.text));const remove=make("button",null,"移除");remove.type="button";
  remove.setAttribute("aria-label","移除待辦："+item.text);
  remove.onclick=()=>{removedTodo={key:current,item,i};put({...j,todos:j.todos.filter((_,k)=>k!==i)});};
  li.append(label,remove);return li;
 }));
 $("journalUndoRow").hidden=removedTodo?.key!==current;
}
$("journalJump").onclick=openJournalPage;
$("journalToPaper").onclick=()=>{
 if(view!=="day")return;
 if(journalOnly){journalOnly=false;showDate();}
 if(mode!=="browse")setMode("browse");
 const field=$("daynote");field.scrollIntoView({block:"start"});field.dispatchEvent(new Event("diary-open-editor"));
};
$("journalTodoForm").onsubmit=e=>{
 e.preventDefault();
 const input=$("journalTodoInput"),text=input.value.trim();
 if(view!=="day"||!text)return;
 const doc=state(current),j=LittleJournal.normalize(doc.journal);
 if(j.todos.length>=60)return;
 doc.journal={...j,todos:[...j.todos,{text,done:false}]}; input.value="";safe();renderLittleJournal();input.focus();
};
$("journalUndo").onclick=()=>{
 if(removedTodo?.key!==current||view!=="day")return;
 const doc=state(current),j=LittleJournal.normalize(doc.journal);
 if(j.todos.length>=60)return;
 j.todos.splice(removedTodo.i,0,removedTodo.item);removedTodo=null;doc.journal=j;safe();renderLittleJournal();
};
showDate();setMode("browse");

{
 let pending=null,busy=false,cloudBases=null,cloudGuard=null,protectedPages=null;
 const message=text=>{$("backupStatus").textContent=text;};
 const habitBox=document.createElement("label");habitBox.hidden=true;habitBox.id="backupHabitBox";const habitTick=document.createElement("input");habitTick.type="checkbox";habitTick.id="backupHabitRestore";const habitInfo=document.createElement("span");habitBox.append(habitTick,habitInfo);$("backupCompare").after(habitBox);

 let backupScopeChosen=false;
 function refreshPeriods(){
  const ctl=$("backupPeriod"),prior=ctl.value,{years,months}=DiaryBackup.periods(local);
  const opt=(value,label)=>{const item=make("option",null,label);item.value=value;return item;};
  const group=(label,keys,labels)=>{const g=make("optgroup");g.label=label;g.append(...keys.map(k=>opt(k,labels(k))));return g;};
  ctl.replaceChildren(opt("","整本手帳"),...(years.length?[group("依年份",years,k=>k+" 年")]:[]),...(months.length?[group("依月份",months,k=>k.replace("-"," 年 ")+" 月")]:[]));
  const requested=backupScopeChosen?prior:"";
  if([...ctl.options].some(o=>o.value===requested))ctl.value=requested;
 }
 $("backupPeriod").addEventListener("change",()=>{backupScopeChosen=true;});
 $("backupPanel").addEventListener("toggle",()=>{if($("backupPanel").open){backupScopeChosen=false;refreshPeriods();}});
 window.addEventListener("today-backup-changed",()=>{if($("backupPanel").open)refreshPeriods();});
 const setBusy=v=>{busy=v;for(const id of ["backupExport","backupChoose","backupApply","backupCancel","backupSaveBefore","backupPeriod"])$(id).disabled=v;};
 function resetBackup(){
  pending=null;cloudBases=null;cloudGuard=null;protectedPages=null;habitBox.hidden=true;habitTick.checked=false;$("backupPreview").hidden=true;$("backupReplace").checked=false;$("backupReplace").disabled=true;
 }
 function saveDownload(blob,name){
  const url=URL.createObjectURL(blob),a=document.createElement("a");
  a.download=name;a.href=url;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);
 }
 window.todayBackupIndex=opts=>DiaryBackup.index(local,opts);
 window.todayBackupPhoto=id=>diaryExtras.readBackupPhoto(id);
 // Internal bridge: autosync may apply one verified day only while the user's
 // local page is still exactly the one the synchronizer compared.
 window.todayCloudApply=async(text,key,expected,guard=()=>{})=>{
  if(busy||pending||(key===current&&(gesture||stroke||inkDrag||erasing||($("editMaterial").open||$("diaryTypingPanel")?.open)||document.activeElement?.matches("textarea, input:not([type=checkbox]):not([type=radio]), [contenteditable=true]"))))return {status:"retry"};
  const unchanged=()=>{
   const v=local[key];
   const raw=DiaryBackup.index(local,{keys:[key],includeEmpty:true})[key];
   return JSON.stringify(raw??null)===JSON.stringify(expected??null)&&(!v||raw);
  };
  if(!unchanged())return {status:"changed"};
  const packet=DiaryBackup.read(text);
  if(!packet.pages[key]||Object.keys(packet.pages).length!==1||packet.missingPhotos.length)throw new Error("雲端頁面或附帶照片不完整，未更改本機。");
  const before=localStorage.getItem(storeKey), disk=JSON.parse(before||"{}");
  const diskPage=disk[key];
  if(diskPage&&JSON.stringify(diskPage)!==JSON.stringify(expected??null))return {status:"retry"};
  if(!diskPage&&expected&&DiaryBackup.index({[key]:expected})[key])return {status:"retry"};
  const built=await DiaryBackup.merge({[key]:local[key]},packet,true,diaryExtras.readBackupPhoto,async blob=>{
   const url=URL.createObjectURL(blob);
   try{const img=new Image();img.src=url;await img.decode();if(img.naturalWidth*img.naturalHeight>10e6)throw new Error("photo size");}
   finally{URL.revokeObjectURL(url);}
  },{recheckSame:true});
  guard();
  if(!unchanged())return {status:"changed"};
  if(busy||pending||localStorage.getItem(storeKey)!==before||(key===current&&(gesture||stroke||inkDrag||erasing||($("editMaterial").open||$("diaryTypingPanel")?.open)||document.activeElement?.matches("textarea, input:not([type=checkbox]):not([type=radio]), [contenteditable=true]"))))return {status:"retry"};
  if(built.writes.length)await diaryExtras.writeBackupPhotos(built.writes);
  guard();
  if(!unchanged())return {status:"changed"};
  if(busy||pending||localStorage.getItem(storeKey)!==before||(key===current&&(gesture||stroke||inkDrag||erasing||($("editMaterial").open||$("diaryTypingPanel")?.open)||document.activeElement?.matches("textarea, input:not([type=checkbox]):not([type=radio]), [contenteditable=true]"))))return {status:"retry"};
  const merged=built.next[key];
  localStorage.setItem(storeKey,JSON.stringify({...disk,[key]:merged}));
  Object.assign(local,disk,{[key]:merged});history.delete(key);
  if(key===current){if(view==="day"){$("daynote").value=merged.note||"";applyDayNoteStyle(merged);}selected=null;clearInkSelection();renderDecor();renderInk();renderLittleJournal();$("undo").disabled=true;}
  else if(view==="month"){renderGrid();renderGoogleEvents();}
  window.dispatchEvent(new CustomEvent("today-backup-changed",{detail:{source:"cloud-sync",keys:[key]}}));
  return {status:"applied",doc:DiaryBackup.index(local,{keys:[key],includeEmpty:true})[key]};
 };
 window.todayBackupExport=async()=>JSON.stringify(await DiaryBackup.snapshot(local,diaryExtras.readBackupPhoto));
 async function downloadBackup(protect=false){
  const keys=protect&&pending?DiaryBackup.plan(local,pending).conflicts:null,
   period=protect?"":$("backupPeriod").value;
  const packet=await DiaryBackup.snapshot(local,diaryExtras.readBackupPhoto,{period,keys,includeVideos:true});
  if(protect&&(packet.missingPhotos.length||packet.missingVideos?.length))throw new Error("這本手帳有照片或影片讀不到。為了保護原本頁面，先不開放取代。");
  if(!protect&&!period){
   packet.journalSettings=journalPrefs();
   try{const rows=readGroups();if(rows.length)packet.deviceGroups=rows;}
   catch{throw new Error("這本手帳的組合暫時無法讀取，原有資料沒有變更。可先選擇月份或年份匯出紙頁。");}
  }
  if(!Object.keys(packet.pages).length&&!packet.deviceGroups?.length&&!packet.journalSettings)throw new Error("這本手帳在選定範圍還沒有內容。");
  const scope=protect?"取代前":period||"整本";
  const text=JSON.stringify(packet),blob=new Blob([text],{type:"application/json"});
  if(blob.size>DiaryBackup.max)throw new Error("這本手帳超過單一備份檔上限，請選擇按年或按月下載。");
  saveDownload(blob,"貼貼日曆備份-"+scope+"-"+dkey(new Date())+"-"+new Date().toTimeString().slice(0,8).replaceAll(":","")+".json");
  const summary="已送出下載："+Object.keys(packet.pages).length+" 頁、"+Object.keys(packet.photos).length+" 張照片、"+Object.keys(packet.videos||{}).length+" 段短片。"+(packet.deviceGroups?.length?" 包含 "+packet.deviceGroups.length+" 組素材組合。":"");
  message(summary+(packet.missingPhotos.length?"有 "+packet.missingPhotos.length+" 張照片本來就讀不到，備份無法還原這些照片。":"請到下載資料夾確認。"));
  return packet.pages;
 }
 async function triggerDownload(unlock){
  if(busy)return;setBusy(true);
  try{const saved=await downloadBackup(unlock);if(unlock){protectedPages=saved;$("backupReplace").disabled=false;}}
  catch(e){message(e?.message?.startsWith("這本")?e.message:"下載備份失敗。原本的手帳沒有變更。");}
  finally{setBusy(false);}
 }
 $("backupExport").onclick=()=>triggerDownload(false);
 $("backupSaveBefore").onclick=()=>triggerDownload(true);
 $("backupChoose").onclick=()=>{if(!busy)$("backupFile").click();};
 $("backupCancel").onclick=()=>{resetBackup();message("已取消，原本的手帳沒有變更。");};
 $("backupFile").onchange=async ev=>{
  const input=ev.target,file=input.files?.[0];
  if(!file||busy)return;
  resetBackup();setBusy(true);message("正在檢查備份…");
  try{
   if(file.size>DiaryBackup.max)throw new Error("這份備份超過 128 MB，這個版本無法匯入。");
   if(file.size===0)throw new Error("這份備份是 0 KB（空檔案），請重新備份。");
   // Keep the input's selected file alive until all reading finishes. Some
   // Android document providers revoke the temporary URI on input reset.
   let text;
   try{
    const buf=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=()=>reject(reader.error||new Error("read"));reader.onabort=()=>reject(new Error("abort"));reader.readAsArrayBuffer(file);});
    const bytes=new Uint8Array(buf);if(bytes.length!==file.size)throw new Error("length");
    const utf16=bytes[0]===255&&bytes[1]===254?"utf-16le":bytes[0]===254&&bytes[1]===255?"utf-16be":"utf-8";
    text=new TextDecoder(utf16).decode(bytes);
   }catch{
    try{if(typeof file.text!=="function")throw new Error("unsupported");text=await file.text();}
    catch{throw new Error("這份備份無法從手機讀取（"+Math.round(file.size/1024)+" KB）。請另存到下載資料夾再試。");}
   }
   if(typeof text!=="string"||!text.trim())throw new Error("這份備份沒有可讀取的文字。");
   previewPacket(text);
  }catch(e){message(e?.backupDiagnostic||e?.message?.startsWith("這份")?e.message:"備份已讀取，但匯入檢查遇到問題。原本的手帳沒有變更。");}
  finally{input.value="";setBusy(false);}
 };
 function previewPacket(text,cloud=false){
   let packet;
   try{packet=DiaryBackup.read(text,{manual:!cloud});}catch(e){if(cloud)throw e;try{packet=LittleJournal.parseOld(text.replace(/^\uFEFF/,""));}catch{throw e;}if(!packet)throw e;}
   const p=DiaryBackup.plan(local,packet);pending=packet;
   const candidate=!cloud&&packet.journalSettings, oldMarks=DiaryBackup.legacyHabits(packet.pages);
   const canRecover=oldMarks.some(h=>!journalPrefs().habits.some(x=>x.id===h.id));
   habitBox.hidden=!(candidate||canRecover);habitTick.checked=!!candidate&&localStorage.getItem(JOURNAL_PREFS)==null;
   habitInfo.textContent=candidate?"一併還原打卡項目、順序及喝水設定（取代本機打卡設定）":"找回已打過卡的舊自訂項目（不包含從未打卡的項目）";

   $("backupCompare").textContent=(packet.legacy?"舊版《今日亭好》："+Object.keys(packet.pages).length+" 天。會補入日記、心情、已打卡習慣與待辦；同日期會保留新版已寫的日記與紙面。":"可新增 "+p.fresh.length+" 頁，已有相同內容 "+p.same.length+" 頁，同日期但內容不同 "+p.conflicts.length+" 頁。")+(packet.missingPhotos.length?"備份有 "+packet.missingPhotos.length+" 張照片未附檔。":"")+(packet.videos?" 含 "+Object.keys(packet.videos).length+" 段短片。":"")+(packet.missingVideos?.length?" 有 "+packet.missingVideos.length+" 段只保留封面。":"")+backupTemplateImport(packet.deviceGroups);
   $("backupConflicts").hidden=!p.conflicts.length;
   $("backupConflicts").textContent=p.conflicts.length?"日期："+p.conflicts.slice(0,12).map(k=>k.slice(2)).join("、")+(p.conflicts.length>12?" 等 "+p.conflicts.length+" 頁":""):"";
   $("backupReplaceTools").hidden=packet.legacy||!p.conflicts.length;
   $("backupPreview").hidden=false;message("確認後才會寫入。");
 }
 window.todayBackupRestore=(text,metadata)=>{
  if(busy)return false;
  resetBackup();
  try{previewPacket(text,true);cloudBases=metadata?.cloudBases||null;cloudGuard=metadata?.guard||null;openDiarySettings("backupPanel");$("backupPreview").scrollIntoView({behavior:"smooth",block:"nearest"});return true;}
  catch{message("無法讀取雲端備份，原本的手帳沒有變更。");return false;}
 };
 $("backupApply").onclick=async ()=>{
  if(busy||!pending)return;
  const packet=pending,repl=$("backupReplace").checked&&!$("backupReplace").disabled;
  setBusy(true);message("正在匯入，請先不要關閉頁面…");
  try{
   if(cloudGuard)cloudGuard();
   const before=JSON.stringify(local);
   const original=JSON.parse(before),prior=DiaryBackup.plan(original,packet);
   if(repl&&!prior.conflicts.every(k=>JSON.stringify(original[k])===JSON.stringify(protectedPages?.[k])))throw new Error("unprotected");
   const acceptedKeys=packet.legacy?[]:[...prior.same,...prior.fresh,...(repl?prior.conflicts:[])];
   let built;
   if(packet.legacy){
    const next={...original};let changed=0;
    for(const [key,doc] of Object.entries(packet.pages)){const j=LittleJournal.combineOld(original[key],doc);if(JSON.stringify(j)!==JSON.stringify(original[key])){next[key]=j;changed++;}}
    built={next,changed,writes:[],skipped:0};
   }else built=await DiaryBackup.merge(original,packet,repl,diaryExtras.readBackupPhoto,async blob=>{
    const url=URL.createObjectURL(blob);
    try{const image=new Image();image.src=url;await image.decode();if(image.naturalWidth*image.naturalHeight>10e6)throw new Error("photo size");}
    finally{URL.revokeObjectURL(url);}
   },{recheckSame:!!packet.videos,includeVideos:!!packet.videos});
   if(built.changed||built.writes.length||built.videoWrites?.length){
    if(JSON.stringify(local)!==before)throw new Error("edited");
    if(built.writes.length)await diaryExtras.writeBackupPhotos(built.writes);
    if(built.videoWrites?.length)await DiaryVideo.write(built.videoWrites);
    if(JSON.stringify(local)!==before)throw new Error("edited");
    if(cloudGuard)cloudGuard(acceptedKeys.length>0);
    localStorage.setItem(storeKey,JSON.stringify(built.next));
    Object.assign(local,built.next);history.clear();showDate();
    setMode("browse");
   }
   if(cloudGuard)cloudGuard(acceptedKeys.length>0);
   window.dispatchEvent(new CustomEvent("today-backup-changed",{detail:{source:"import",cloudBases,acceptedKeys}}));
   let prefMessage="";
   if(!habitBox.hidden&&habitTick.checked){
    if(packet.journalSettings){changeJournalPrefs(packet.journalSettings);prefMessage=" 已還原打卡設定。";}
    else {const prefs=journalPrefs(),known=new Set(prefs.habits.map(h=>h.id));const restore=DiaryBackup.legacyHabits(packet.pages).filter(h=>!known.has(h.id));prefs.habits.push(...restore.slice(0,40-prefs.habits.length));changeJournalPrefs(prefs);prefMessage=" 已找回舊自訂打卡項目，請到設定確認。";}
   }
   const templates=backupTemplateImport(packet.deviceGroups,true);
   resetBackup();refreshPeriods();message("已匯入 "+built.changed+" 頁、恢復 "+(built.videoWrites?.length||0)+" 段短片。"+(built.skipped?"保留這裡原有的 "+built.skipped+" 頁。":"")+"請翻到原來的日期確認。"+templates+prefMessage);
  }catch(e){if(e.message==="unprotected"){protectedPages=null;$("backupReplace").checked=false;$("backupReplace").disabled=true;message("這次要取代的頁面有變動。請重新下載受影響頁面的備份。");}else message(e.message==="edited"?"手帳在匯入期間有改動，沒有取代任何頁面。請再按一次確認匯入。":"無法匯入，可能是照片損毀或手機空間不足。原本的頁面沒有被取代。");}
  finally{setBusy(false);}
 };
}

// v0.86 Back navigation. Browser history contains only a marker and depth.
// All actual page state stays in the existing in-memory editor.
(()=>{
 const marker="__tingDiaryBack86",token=Math.random().toString(36).slice(2);
 let removing=false,modalOrder=[],handling=false,activeDepth=0;
 const dirty=new WeakSet();
 const draftDialogs=new Set(["editMaterial","googleEditor","groupSaveDialog"]);
 function modals(){
  const open=[...document.querySelectorAll("dialog[open]")];
  modalOrder=modalOrder.filter(d=>open.includes(d));
  modalOrder.push(...open.filter(d=>!modalOrder.includes(d)));
  return modalOrder;
 }
 function innerDetails(dialog){
  return [...dialog.querySelectorAll("details[open]")].filter(d=>!d.closest("[hidden],details:not([open])")).at(-1);
 }
function depth(){
 let n=view==="month"?0:Math.max(1,diaryRouteTrail.length);
 if(!journalOnly&&mode!=="browse"){
  n++;
  if(mode==="decor")n+=Number(!!materialPreviewChoice)+Number(!!chosen)+Number(!!manageMulti)+Number(!!selected)+Number(!!manageOpen);
  if(mode==="ink")n+=Number(!!writingZoom)+Number(!!$("inkSettings").open)+Number(inkSet.size>0)+Number(inkTask!=="draw");
 }
 const dialogs=modals();
 n+=dialogs.length;
 for(const d of dialogs)if(d.id==="diarySettings"){
  n+=[...d.querySelectorAll("details[open]")].filter(x=>!x.closest("[hidden],details:not([open])")).length;
  if(!$("backupPreview").hidden)n++;
 }
 return n;
}
function historyDepth(){const s=window.history.state;return s?.[marker]===token&&Number.isSafeInteger(s.backDepth)?s.backDepth:0;}
function goDepth(delta){if(delta){removing=true;window.history.go(delta);}}
function syncBack(){
 if(removing||handling)return;
 const want=depth(),current=historyDepth();activeDepth=current;
 if(want<current){goDepth(want-current);return;}
 for(let level=current+1;level<=want;level++){window.history.pushState({...window.history.state,[marker]:token,backDepth:level},'',location.href);activeDepth=level;}
}
 function cancelModal(d){
  // Dispatch the same cancellable event as native Back/Escape so the photo,
  // video and typing editors retain their original cleanup/commit handlers.
  if(d.dispatchEvent(new Event("cancel",{cancelable:true}))&&d.open)d.close();
 }
 function closeTop(){
  const d=modals().at(-1);
  if(d){cancelModal(d);return;}
  // Never abandon a pointer stroke, eraser job or drag mid-gesture.
  if(stroke||erasing||inkDrag||gesture)return;
  if(!journalOnly&&mode==="decor"){
   if(materialPreviewChoice){closeMaterialPreview(true,true);return;}
   if(chosen){chosen=null;renderSwatches();renderDecor();textStatus(guides.decor);return;}
   if(manageMulti){resetMulti();renderManager();return;}
   if(selected){selected=null;renderDecor();renderSwatches();return;}
   if(manageOpen){$("manageClose").click();return;}
   // The original setMode keeps text drafts in the hidden composer.
   // Do not clear the fields when navigating back.
  }
  if(!journalOnly&&mode==="ink"){
   if(writingZoom){closeWritingZoom(true);return;}
   if($("inkSettings").open){$("inkSettings").open=false;return;}
   if(inkSet.size){clearInkSelection();renderInk();renderBrush();return;}
   if(inkTask!=="draw"){steerInk("draw");return;}
  }
  if(!journalOnly&&mode!=="browse"){setMode("browse");return;}
  if(view!=="month")diaryReturnRoute();
 }
 document.addEventListener("input",e=>{
  const d=e.target.closest?.("dialog[open]");
  if(d&&draftDialogs.has(d.id))dirty.add(d);
 },true);
 document.addEventListener("change",e=>{
  const d=e.target.closest?.("dialog[open]");
  if(d&&draftDialogs.has(d.id))dirty.add(d);
 },true);
 document.addEventListener("cancel",e=>{
  const d=e.target;
  if(d.tagName!=="DIALOG")return;
  if(d.id==="diarySettings"){
   // An import in progress must finish; otherwise cancel its review first.
   if(!$("backupPreview").hidden){
    e.preventDefault();if(!$("backupCancel").disabled)$("backupCancel").click();return;
   }
   const detail=innerDetails(d);
   if(detail){e.preventDefault();detail.open=false;detail.querySelector("summary")?.focus({preventScroll:true});return;}
   if($("backupCancel").disabled){e.preventDefault();return;}
  }
  if(dirty.has(d)&&!confirm("尚有未儲存的內容，確定要返回？"))e.preventDefault();
 },true);
 document.addEventListener("close",e=>{
  if(e.target.tagName==="DIALOG"&&!e.target.open){dirty.delete(e.target);modalOrder=modalOrder.filter(d=>d!==e.target);}
  syncBack();
 },true);
window.addEventListener('popstate',()=>{
 const landed=historyDepth(),prior=activeDepth;activeDepth=landed;
 if(removing){removing=false;syncBack();return;}
 if(landed>=prior){syncBack();return;}
 handling=true;try{if(depth())closeTop();}finally{handling=false;}
 const want=depth();if(want>landed&&want<=prior){goDepth(want-landed);return;}
 syncBack();
 });
 new MutationObserver(syncBack).observe(document.body,{
  subtree:true,childList:true,attributes:true,attributeFilter:["open","hidden","data-mode","data-view","aria-pressed"]
 });
 window.addEventListener("pageshow",syncBack);
 syncBack();
})();
