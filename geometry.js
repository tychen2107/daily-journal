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
 function smoothInk(points,width,height){
  const wx=width/1000,hy=height/1000;
  if(!(wx>0&&hy>0))return points;
  return points.map((b,i)=>{
   const a=points[i-1],c=points[i+1];if(!a||!c)return b;
   const ax=(b[0]-a[0])*wx,ay=(b[1]-a[1])*hy,cx=(c[0]-b[0])*wx,cy=(c[1]-b[1])*hy;
   const prev=Math.hypot(ax,ay),next=Math.hypot(cx,cy);
   if(!prev||!next||Math.max(prev,next)>16)return b;
   const dot=(ax*cx+ay*cy)/(prev*next);
   if(dot<.32)return b;
   const den=prev+next,dx=(cx*prev-ax*next)*.24/den,dy=(cy*prev-ay*next)*.24/den,move=Math.hypot(dx,dy);
   if(move<=.01)return b;
   const fac=Math.min(1,1.2/move);
   return [Math.round((b[0]+dx*fac/wx)*10)/10,Math.round((b[1]+dy*fac/hy)*10)/10];
  });
 }
 const pointLineDistance2=(px,py,ax,ay,bx,by)=>{
  const dx=bx-ax,dy=by-ay,l=dx*dx+dy*dy,t=l?Math.min(1,Math.max(0,((px-ax)*dx+(py-ay)*dy)/l)):0;
  return (px-ax-t*dx)**2+(py-ay-t*dy)**2;
 };
 const validErase=g=>g&&Number.isFinite(g.rx)&&g.rx>0&&Number.isFinite(g.ry)&&g.ry>0&&Array.isArray(g.points)&&g.points.length&&g.points.every(p=>Array.isArray(p)&&p.length===2&&p.every(Number.isFinite));
 function eraseContains(g,x,y){
  const pp=g.points, rx=g.rx,ry=g.ry;
  if(pp.length===1)return ((x-pp[0][0])/rx)**2+((y-pp[0][1])/ry)**2<=1;
  for(let j=1;j<pp.length;j++){
   if(pointLineDistance2(0,0,(pp[j-1][0]-x)/rx,(pp[j-1][1]-y)/ry,(pp[j][0]-x)/rx,(pp[j][1]-y)/ry)<=1)return true;
  }
  return false;
 }
 function hitInk(strokes,x,y,width,height,slop=15,respectErase=true){
  let nearest=-1,best=Infinity;
  function distance2(px,py,a,b){
   const ax=a[0]*width/1000,ay=a[1]*height/1000,bx=b[0]*width/1000,by=b[1]*height/1000;
   const dx=bx-ax,dy=by-ay,l=dx*dx+dy*dy,t=l?Math.min(1,Math.max(0,((px-ax)*dx+(py-ay)*dy)/l)):0;
   return (px-ax-t*dx)**2+(py-ay-t*dy)**2;
  }
  for(let i=0;i<strokes.length;i++){
   const stroke=strokes[i],pp=stroke?.points||[];let d=Infinity;
   if(respectErase&&Array.isArray(stroke.erased)&&stroke.erased.some(g=>validErase(g)&&eraseContains(g,x*1000/width,y*1000/height)))continue;
   for(let j=0;j<pp.length;j++)d=Math.min(d,distance2(x,y,pp[j],pp[j+1]||pp[j]));
   const raw=Math.sqrt(d),extra=typeof TapeBorder!=="undefined"&&stroke.kind==="pen"&&TapeBorder.has(stroke.border)?5:0,excess=Math.max(0,raw-(Number(stroke.width)||1)/2-extra);
   if(excess<=slop&&excess<=best){nearest=i;best=excess;}
  }
  return nearest;
 }
 const api={fitPaper,hitInk,smoothInk,validErase,eraseContains,
  polar:(origin,first,last)=>({ratio:distance(origin,last)/Math.max(2,distance(origin,first)),turn:angleDelta(angle(origin,first),angle(origin,last))}),
  pinch:(a,b,c,d)=>{const from=middle(a,b),to=middle(c,d);return {ratio:distance(c,d)/Math.max(2,distance(a,b)),turn:angleDelta(angle(a,b),angle(c,d)),dx:to.x-from.x,dy:to.y-from.y};}
 };
 if(typeof module==="object"&&module.exports)module.exports=api;
 else window.TapeGeometry=api;
})();
