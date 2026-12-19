(() => {
 const distance=(a,b)=>Math.hypot(b.x-a.x,b.y-a.y);
 const angle=(a,b)=>Math.atan2(b.y-a.y,b.x-a.x);
 const angleDelta=(a,b)=>Math.atan2(Math.sin(b-a),Math.cos(b-a))*180/Math.PI;
 const middle=(a,b)=>({x:(a.x+b.x)/2,y:(a.y+b.y)/2});
 function fitPaper(text,group,view){
  const lines=String(text||"").split("\n"),width=s=>Array.from(s).reduce((a,c)=>a+(/[\u0000-\u00ff]/u.test(c)?(c===" "?.37:.58):1),0);
  const cols=Math.max(1,Math.min(group==="labels"?12:13,Math.max(...lines.map(width))));
  const isDay=view==="day",min=isDay?12:9,max=isDay?45:37;
  return {width:Math.min(max,Math.max(min,(cols+1.7)*(isDay?3.9:3.23))),cols,font:Math.min(group==="labels"?27:24,Math.max(8.4,83/(cols+.22)))};
 }
 function hitInk(strokes,x,y,width,height,slop=15){
  let nearest=-1,best=Infinity;
  function distance2(px,py,a,b){
   const ax=a[0]*width/1000,ay=a[1]*height/1000,bx=b[0]*width/1000,by=b[1]*height/1000;
   const dx=bx-ax,dy=by-ay,l=dx*dx+dy*dy,t=l?Math.min(1,Math.max(0,((px-ax)*dx+(py-ay)*dy)/l)):0;
   return (px-ax-t*dx)**2+(py-ay-t*dy)**2;
  }
  for(let i=0;i<strokes.length;i++){
   const stroke=strokes[i],pp=stroke?.points||[];let d=Infinity;
   for(let j=0;j<pp.length;j++)d=Math.min(d,distance2(x,y,pp[j],pp[j+1]||pp[j]));
   const raw=Math.sqrt(d),extra=typeof TapeBorder!=="undefined"&&stroke.kind==="pen"&&TapeBorder.has(stroke.border)?5:0,excess=Math.max(0,raw-(Number(stroke.width)||1)/2-extra);
   if(excess<=slop&&excess<=best){nearest=i;best=excess;}
  }
  return nearest;
 }
 const api={fitPaper,hitInk,
  polar:(origin,first,last)=>({ratio:distance(origin,last)/Math.max(2,distance(origin,first)),turn:angleDelta(angle(origin,first),angle(origin,last))}),
  pinch:(a,b,c,d)=>{const from=middle(a,b),to=middle(c,d);return {ratio:distance(c,d)/Math.max(2,distance(a,b)),turn:angleDelta(angle(a,b),angle(c,d)),dx:to.x-from.x,dy:to.y-from.y};}
 };
 if(typeof module==="object"&&module.exports)module.exports=api;
 else window.TapeGeometry=api;
})();
