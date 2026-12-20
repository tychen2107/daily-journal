(() => {
"use strict";
const NS="http://www.w3.org/2000/svg";
const items=[
 ["dash","虛線路徑"],["wave","扇貝波浪"],["stitch","針線縫邊"],["flower","小花"],["vine","藤蔓"],["bud","小嫩芽"],
 ["star","小星星"],["moon","月亮・圓點"],["heart","小愛心"],["paw","小腳印"],["rain","小雨滴"],["lace","蕾絲"],
 ["notes","音符串"],["music","樂器串"]
];
const names=Object.fromEntries(items);
const widths=[1.6,3.2,6.2], has=id=>typeof id==="string"&&Object.prototype.hasOwnProperty.call(names,id);
const label=id=>has(id)?names[id]:"";
const round=n=>Math.round(n*100)/100;
const ok=n=>Number.isFinite(n);
const color=c=>typeof c==="string"&&/^#[0-9a-f]{6}$/i.test(c)?c:"#314660";
const sprites={"dash":{"w":23,"h":9,"src":"brush-art-dash.png"},"wave":{"w":45,"h":24,"src":"brush-art-wave.png"},"join":{"w":26,"h":8,"src":"brush-art-join.png"},"cross":{"w":23,"h":24,"src":"brush-art-cross.png"},"flower":{"w":46,"h":44,"src":"brush-art-flower.png"},"leaf":{"w":29,"h":20,"src":"brush-art-leaf.png"},"bud":{"w":67,"h":66,"src":"brush-art-bud.png"},"star":{"w":45,"h":40,"src":"brush-art-star.png"},"littleStar":{"w":21,"h":22,"src":"brush-art-little-star.png"},"moon":{"w":42,"h":46,"src":"brush-art-moon.png"},"dot":{"w":15,"h":14,"src":"brush-art-dot.png"},"heart":{"w":36,"h":35,"src":"brush-art-heart.png"},"heartLine":{"w":42,"h":8,"src":"brush-art-heart-line.png"},"paw":{"w":38,"h":38,"src":"brush-art-paw.png"},"rain":{"w":20,"h":34,"src":"brush-art-rain.png"},"lace":{"w":49,"h":32,"src":"brush-art-lace.png"},"single":{"w":88,"h":87,"src":"brush-art-single.png"},"double":{"w":124,"h":90,"src":"brush-art-double.png"},"piano":{"w":124,"h":121,"src":"brush-art-piano.png"},"guitar":{"w":114,"h":124,"src":"brush-art-guitar.png"},"violin":{"w":117,"h":124,"src":"brush-art-violin.png"}};
function node(doc,key,attrs){
 const el=doc.createElementNS(NS,key);
 for(const [k,v] of Object.entries(attrs))el.setAttribute(k,String(v));
 return el;
}
function model(points,w,h){
 // Points are stored in units of 1/1000 page size; resample in CSS px to space motifs evenly.
 let total=0;
 const p=[];
 for(const q of Array.isArray(points)?points.slice(0,2000):[]){
  if(!Array.isArray(q)||!ok(q[0])||!ok(q[1]))continue;
  const x=q[0]*w/1000,y=q[1]*h/1000,last=p[p.length-1];
  if(last){const d=Math.hypot(x-last.x,y-last.y);if(d<.03)continue;total+=d;}
  p.push({x,y,d:total});
 }
 if(!p.length)return null;
 function xy(t){
  const d=Math.max(0,Math.min(total,t));
  let n=0,m=p.length-1;
  while(m-n>1){const j=(m+n)>>>1;if(p[j].d>d)m=j;else n=j;}
  const a=p[n],b=p[m],f=a===b?0:(d-a.d)/(b.d-a.d);
  return [a.x+(b.x-a.x)*f,a.y+(b.y-a.y)*f];
 }
 function at(t,smooth=2.6){
  const [x,y]=xy(t),[ax,ay]=xy(t-smooth),[bx,by]=xy(t+smooth);
  return {x,y,angle:Math.atan2(by-ay,bx-ax)};
 }
 return {total,at};
}

// These motifs are cut directly from the approved watercolor preview artwork.
// Preserve source paper texture and natural color from one sticker to the next.
const palette={
 dash:{step:11,marks:[["dash",6.1]]},
 wave:{step:14,marks:[["wave",14.3,.9]],ribbon:true},
 stitch:{step:12,marks:[["join",7.4],["join",7.4],["cross",7.8],["join",7]],tilt:1},
 flower:{step:26,marks:[["flower",11],["flower",10]],stem:"#96a16e",tilt:.35},
 vine:{step:13,marks:[["leaf",8.8,-.5],["leaf",8.8,-.5,1]],stem:"#98a276",tilt:1},
 bud:{step:28,marks:[["bud",14.7,-2.9],["bud",13.5,-2.7]],stem:"#9daa7c",tilt:.39},
 star:{step:17,marks:[["star",10.2],["littleStar",6.9],["star",11.7],["littleStar",7.1]],tilt:.32},
 moon:{step:13.8,marks:[["dot",3.95],["moon",10.8],["dot",3.8],["moon",9.8]],tilt:.36},
 heart:{step:15,marks:[["heart",10],["heartLine",10],["heart",10],["heartLine",10]],tilt:.37},
 paw:{step:19,marks:[["paw",11]],tilt:.59},
 rain:{step:15,marks:[["rain",4.2],["rain",5.6],["rain",4.5],["rain",5.2]],tilt:.12},
 lace:{step:15,marks:[["lace",15.1,.76]],ribbon:true},
 notes:{step:20,marks:[["single",12.8],["double",15.1],["single",12.5],["double",15.3]],tilt:.62},
 music:{step:25,marks:[["piano",16.1],["guitar",15.5],["violin",16.4]],tilt:.24}
};

// Real local PNG watercolor when SVG can decode it; immediately visible paper-safe vector backup.
// Fallback stays until this actual SVG image load succeeds, not merely a separate JS preload.
const alternate={
 dash:["#8fa4b9","M-4 0Q-.2 -.4 4 .02"],wave:["#d698a8","M-5 -2Q0 5.7 5 -2"],join:["#b99c75","M-4 0Q0 -.36 4 0"],
 cross:["#b99c75","M-3 -3 3 3M3 -3-3 3"],flower:["#d79cae","M0-1.5C-4-6-6.8-1.6-2.8.2C-7 2.4-3 6-.8 3.1C1.2 7 5.6 4.9 3.2 2.1C7 1.5 5.4-2.7 2.2-1.4C3.5-5.5-.8-5.9 0-1.5Z","paint"],
 leaf:["#9da978","M-5 1Q-2-5 5-3Q3 3-5 1Z","paint"],
 bud:["#a498ba","M-.5 4.5Q.7 1.2 0-.2M-.2 2.4-3.1-.5m2.8 2.7L3.5-.7 M-3.3-1a1 1 0 1 1 0-.1M0-2a1.2 1.2 0 1 1 0-.1M3.4-1.3a1.1 1.1 0 1 1 .01-.1"],
 star:["#d5ac61","M0-5 1.52-1.58 5.1-1.49 2.33 .82 3.09 4.57 0 2.54-3 4.5-2.44 .8-5.07-1.48-1.58-1.53Z","paint"],
 littleStar:["#d6b671","M0-5 1.58-1.57 5.17-1.47 2.46 .9 3.23 4.45 0 2.6-3.02 4.48-2.4 .81-5.15-1.49-1.52-1.6Z","paint"],
 moon:["#d5b268","M2.64-5.1A5.23 5.23 0 1 0 4.53 2.6C.1 4.5-2.5-.5 2.64-5.1Z","paint"],
 dot:["#8faec9","M.04-2.9a2.96 2.96 0 1 1-.02 5.92 2.96 2.96 0 1 1 .02-5.92Z","paint"],
 heart:["#d08d95","M0 4.2C-1.2 2.8-5.15.22-4.6-2.2C-4.15-4.3-1.15-4.35 0-2.32C1.35-5.03 4.64-3.83 4.7-1.65C4.49.63 1.1 3.2 0 4.2Z"],
 heartLine:["#d08d95","M-4 0Q0-.4 4 0"],
 paw:["#a98670","M-3.6 2.54C-4 0-1.75-1.4.04-1.46 1.72-1.4 3.94.32 3.6 2.63c-.4 1.3-1.36.61-2.22.44C.43 2.8-.56 2.8-1.39 3.07c-.9.26-1.86.65-2.21-.53ZM-4.1-2.8a1 1.44 0 1 1 .1 1.2 M-1.54-4a1.02 1.36 0 1 1 .05 .89 M1.53-4a1.02 1.36 0 1 1 .05 .9 M4.01-2.8a1 1.36 0 1 1 .03 1.1","paint"],
 rain:["#8dabc7","M0-4.6C.67-2.8 2.55-.64 2.55 1.46 2.55 4.28-2.44 4.32-2.48 1.3-2.48-.79-.67-2.8 0-4.6Z","paint"],
 lace:["#c0a181","M-5-2Q-4 3.8 0 3.7Q4.6 3.75 5-2M-3.9 .01Q-.2 4.2 4.01 0M0-.39a.75 .75 0 1 1-.02 1.5 .75 .75 0 1 1 .02-1.5Z"],
 single:["#b796c7","M.38 2.76V-4.26Q2.17-4.26 3.99-2.95L3.67-1.31Q2.45-2.72.38-2.55 M.38 2.76a2.1 1.15-20 1 1-3.63.93 2.1 1.15-20 1 1 3.63-.93Z"],
 double:["#86a3c0","M-1.92 2.7V-3.5L4.06-4.66V1.45M-1.88-1.8l5.9-1.15M-1.92 2.7a1.85 1.1-25 1 1-3.25.73M4.06 1.45a1.85 1.1-25 1 1-3.25.73"],
 piano:["#7f94ad","M-5-1Q-2-2.2-.4-4.92L1.65-4.92 .78-3.2Q2.8-3.2 4.93-1L4.3 2.2-5 2.1ZM-3.5.1V1.74M-1.7-.07v1.75M.2-.1v1.7M2-.13v1.73 M-3.47 2.18l-.7 2.61m8.09-2.73.5 2.28"],
 guitar:["#ba985d","M-3.88 3.67C-5.78 2.2-4.22-.35-2.37-.03C-3.84-1.6-1.94-3.15-.51-2.02l3.64-3.55L4.63-4 .76.12C1.5 1.7.04 3.21-1.02 2.48-.72 3.98-2.8 4.89-3.88 3.67Zm1.16-2.34a.9.9 0 1 1-.01 1.8 .9.9 0 1 1 .01-1.8Z"],
 violin:["#b3846a","M-3.9 4.4C-4.79 3.55-4.55 2.1-3.31 1.51-4.49.9-3.65-.7-2.38-1.37L-1.5-.92 2.6-5.67 3.86-4.42-.18.18C1.33.54.86 2.02-.82 2.46-.71 4.16-2.65 5.4-3.9 4.4ZM1.52 4.91 5.54-1.07"]
};
const XLINK="http://www.w3.org/1999/xlink";
function backupMark(doc,key,chosen,width,y,at){
 const [tone,d,paint]=alternate[key],ink=chosen||tone;
 return node(doc,"path",{d,transform:at+" translate(0 "+round(y)+") scale("+round(width/10)+")",
  fill:paint?ink:"none",stroke:ink,"stroke-width":paint?".35":"1.04","stroke-linecap":"round","stroke-linejoin":"round",
  opacity:paint?".80":".9","data-brush-fallback":key,"aria-hidden":"true"});
}

const ordinary="#314660";
let filterN=0;
const isInk=c=>typeof c==="string"&&/^#[0-9a-f]{6}$/i.test(c);
function tint(s){
 if(s.borderTint==="natural")return "";
 if(isInk(s.borderTint))return s.borderTint;
 // V4.5 stored only color: keep explicit non-default brush colors for existing artwork.
 return isInk(s.color)&&s.color.toLowerCase()!==ordinary?s.color:"";
}
function customFilter(doc,root,chosen){
 if(!chosen)return "";
 const channels=[1,3,5].map(i=>parseInt(chosen.slice(i,i+2),16)/255);
 const rows=channels.map(v=>".085 .085 .085 0 "+round(Math.max(0,v*.85-.11)));
 const id="watercolor-brush-tint-"+ ++filterN,defs=node(doc,"defs",{}),filter=node(doc,"filter",{id,x:"-5%",y:"-5%",width:"110%",height:"110%","color-interpolation-filters":"sRGB"});
 filter.append(node(doc,"feColorMatrix",{type:"matrix",values:rows.join(" ")+" 0 0 0 1 0"}));defs.append(filter);root.append(defs);return "url(#"+id+")";
}
function draw(doc,s,w,h,limit=212){
 const id=s.border;if(!has(id))return null;
 w=Math.max(1,Number(w)||360);h=Math.max(1,Number(h)||360);
 const m=model(s.points,w,h);if(!m)return null;
 const p=palette[id],chosen=tint(s);
 const root=node(doc,"g",{"data-ink-border":id,"data-ink-paint":chosen?"custom":"watercolor",transform:"scale("+round(1000/w)+" "+round(1000/h)+")"});
 const alt=id==="stitch"&&isInk(s.borderAlt)?s.borderAlt:"";
 const effect=customFilter(doc,root,chosen),altEffect=alt===chosen?effect:customFilter(doc,root,alt);
 const spacing=s.borderSpacing===.76||s.borderSpacing===1.34?s.borderSpacing:1;
 const scale=s.width<2.2?.78:s.width>4.8?1.28:1.0;
 const count=Math.max(1,Math.min(limit,Math.round(m.total/(p.step*scale*spacing)))),stride=m.total/count;
 const smooth=Math.min(5.3,Math.max(1.8,stride*.31));
 const marks=p.marks;
 if(p.stem&&m.total>5){
  const sample=Math.min(700,Math.max(7,Math.ceil(m.total/2.65))),d=[];
  for(let i=0;i<=sample;i++){
   const at=i/sample*m.total,a=m.at(at,smooth),z=(id==="vine"?0.79:.39)*scale*Math.sin(at/(Math.max(3,stride))*Math.PI);
   d.push((i===0?"M":"L")+round(a.x-Math.sin(a.angle)*z)+" "+round(a.y+Math.cos(a.angle)*z));
  }
  root.append(node(doc,"path",{d:d.join(" "),fill:"none",stroke:chosen||p.stem,"stroke-width":round(.91*scale),opacity:id==="vine"?".76":".61","stroke-linecap":"round","stroke-linejoin":"round"}));
 }
 for(let i=0;i<count;i++){
  const [key,width0,baseline=0,mirror=0]=marks[i%marks.length],art=sprites[key];
  const a=m.at((i+.5)*stride,smooth),angle0=a.angle*180/Math.PI;
  let angle=angle0;
  if((p.tilt||p.stem)&&id!=="stitch"&&id!=="vine"){
   if(angle>90)angle-=180;if(angle<-90)angle+=180;angle*=p.tilt??1;
  }
  if(id==="dash"||p.ribbon)angle=angle0;
  const width=p.ribbon&&m.total>=4?Math.min(29,Math.max(4,(spacing===1?stride:p.step*scale)*1.035)):width0*scale;
  const height=width*art.h/art.w;

  const y=baseline*scale-(p.ribbon?height*.32:0);
  const at="translate("+round(a.x)+" "+round(a.y)+") rotate("+round(angle)+")"+(mirror?" scale(-1 -1)":"");
  const useAlt=alt&&i%2===1,markTone=useAlt?alt:chosen,markEffect=useAlt?altEffect:effect;
  const backup=backupMark(doc,key,markTone,width,y,at);
  const image=node(doc,"image",{"data-brush-mark":key,"data-brush-ready":"pending",
    x:round(-width*.5),y:round(-height*.5+y),width:round(width),height:round(height),preserveAspectRatio:"none",
    transform:at,...(markEffect?{filter:markEffect}:{})});
  image.addEventListener("load",()=>{image.dataset.brushReady="painted";backup.setAttribute("visibility","hidden");},{once:true});
  image.addEventListener("error",()=>{image.dataset.brushReady="fallback";image.setAttribute("visibility","hidden");},{once:true});
  // Explicit absolute same-origin URLs work in APK, widgets, and GitHub Pages folders.
  const url=new URL(art.src,doc.baseURI).href;
  image.setAttribute("href",url);image.setAttributeNS(XLINK,"xlink:href",url);
  root.append(backup,image);
 }
 return root;
}
function preview(doc,id,tone,width,options={}){
 const el=node(doc,"svg",{viewBox:"0 0 132 31","aria-hidden":"true",preserveAspectRatio:"xMidYMid meet"});
 const g=draw(doc,{border:id,color:ordinary,borderTint:tone||"natural",width,...options,points:[[50,487],[950,487]]},132,31,12);
 if(g){g.removeAttribute("transform");el.append(g);}
 return el;
}

function ready(root){
 const paints=[...root.querySelectorAll('image[data-brush-ready="pending"]')];
 if(!paints.length)return Promise.resolve();
 return new Promise(resolve=>{
  let waiting=paints.length;
  const callback=()=>{if(--waiting===0){clearTimeout(timer);resolve();}};
  const timer=setTimeout(resolve,430);
  for(const image of paints){
   image.addEventListener("load",callback,{once:true});
   image.addEventListener("error",callback,{once:true});
   if(image.dataset.brushReady!=="pending")callback();
  }
 });
}
const api={items,widths,has,label,model,draw,preview,tint,ready};
if(typeof module==="object"&&module.exports)module.exports=api;
else window.TapeBorder=api;
})();
