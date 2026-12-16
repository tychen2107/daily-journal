"use strict";
const LittleJournal=(()=>{
 const habits=[["water","早起喝一杯溫水"],["write","完成小日記"],["stretch","伸展放鬆 10 分鐘"]];
 const moods=[["開心","☺"],["平靜","◡"],["普通","·"],["有點累","☁"],["低落","☂"]];
 const record=x=>x!==null&&typeof x==="object"&&!Array.isArray(x);
 const clean=(s,n)=>typeof s==="string"?s.trim().slice(0,n):"";
 const int=(n,max)=>Number.isInteger(n)?Math.min(max,Math.max(0,n)):0;
 const blank=()=>({mood:"",weather:"",checks:[],extra:[],todos:[],water:0,bottleMl:500,goalMl:2000});
 function normalize(v){
  const data=record(v)?v:{};
  return {mood:clean(data.mood,32),weather:clean(data.weather,50),checks:Array.isArray(data.checks)?[...new Set(data.checks.filter(k=>k==="water"||k==="stretch"))]:[],
   extra:Array.isArray(data.extra)?[...new Set(data.extra.map(x=>clean(x,80)).filter(Boolean))].slice(0,25):[],
   todos:Array.isArray(data.todos)?data.todos.filter(x=>record(x)&&clean(x.text,120)).slice(0,60).map(x=>({text:clean(x.text,120),done:x.done===true})):[],
   water:int(data.water,100),bottleMl:int(data.bottleMl,3000)||500,goalMl:int(data.goalMl,12000)||2000,
   ...(record(data.habitMarks)?{habitMarks:Object.fromEntries(Object.entries(data.habitMarks).filter(([k,v])=>/^h_[a-z0-9]+$/.test(k)&&clean(v,48)).slice(0,40).map(([k,v])=>[k,clean(v,48)]))}:{}),
   ...(Array.isArray(data.cups)?{cups:data.cups.filter(n=>Number.isInteger(n)&&n>=1&&n<=3000).slice(0,250)}:{})};
 }
 const has=v=>{const x=normalize(v);return !!(x.mood||x.weather||x.checks.length||x.extra.length||x.todos.length||x.water||x.cups?.length||Object.keys(x.habitMarks||{}).length);};
 function parseOld(raw){
  const o=JSON.parse(raw);
  if(!record(o)||!record(o.settings)||!Array.isArray(o.settings.habits)||!record(o.days)||Object.keys(o.days).length>18000)return null;
  const defaults=new Map([["hb_1","water"],["hb_2","write"],["hb_3","stretch"]]);
  const original=new Map(o.settings.habits.filter(record).map(x=>[x.id,clean(x.name,80)])),pages={};
  for(const [d,input] of Object.entries(o.days)){
   if(!/^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.test(d)||!record(input))continue;
   const ticks=Array.isArray(input.doneHabits)?input.doneHabits:[];
   const j=normalize({mood:clean(input.mood,32).replace(/^[^\p{L}\p{N}]+/u,""),
    weather:[clean(input.weather,20),clean(input.weatherNote,28)].filter(Boolean).join(" "),
    checks:ticks.map(k=>defaults.get(k)).filter(Boolean),
    extra:ticks.filter(k=>!defaults.has(k)).map(k=>original.get(k)),
    todos:input.todos,water:input.filledBottles,bottleMl:o.settings.bottleMl,goalMl:o.settings.goalMl});
   const note=[clean(input.story,1500),clean(input.moodNote,400)].filter(Boolean).join("\n").slice(0,1500);
   if(note||j.water||j.checks.length||j.extra.length||j.todos.length||clean(input.weatherNote,28)||!["","晴天"].includes(j.weather)||!["","開心"].includes(j.mood))pages["d:"+d]={note,journal:j,ink:[],pieces:[]};
  }
  return {pages,photos:{},missingPhotos:[],legacy:true};
 }
 function combineOld(current,incoming){
  const note=current?.note?.trim()?current.note:incoming.note;
  const a=normalize(current?.journal),b=normalize(incoming.journal),todos=a.todos.slice();
  for(const t of b.todos)if(!todos.some(u=>t.text===u.text)&&todos.length<60)todos.push(t);
  const journal=normalize({...a,mood:a.mood||b.mood,weather:a.weather||b.weather,
   checks:[...a.checks,...b.checks],extra:[...a.extra,...b.extra],todos,water:(a.water||a.cups?.length)?a.water:b.water,
   bottleMl:(a.water||a.cups?.length)?a.bottleMl:b.bottleMl,goalMl:(a.water||a.cups?.length)?a.goalMl:b.goalMl});
  return {...(current||{ink:[],pieces:[]}),note,journal};
 }
 const volumes=j=>[...Array(j.water).fill(j.bottleMl),...(j.cups||[])];
 function setCupCount(j,count,bottle){
  if(count<j.water)return {...j,water:count,cups:[]};
  const cups=j.cups||[],n=count-j.water;
  return {...j,cups:n<cups.length?cups.slice(0,n):[...cups,...Array(n-cups.length).fill(bottle)]};
 }
 const diaryDone=page=>!!(clean(page?.note,1500)||page?.pieces?.length||page?.ink?.length);
 return {habits,moods,normalize,blank,has,parseOld,combineOld,diaryDone,volumes,setCupCount};
})();
