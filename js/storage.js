const $=s=>document.querySelector(s),app=$('#app');
const AV=['🦅','🦁','🐱','🐼','🦊','🐢'],DB={list:[],id:0};
const day=(o=0)=>new Date(Date.now()-o*864e5).toLocaleDateString('en-CA');
const esc=t=>String(t).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const num0=(v,d=0)=>Number.isFinite(+v)&&+v>=0?Math.floor(+v):d,obj=v=>v&&typeof v=='object'?v:{};
const clean=(p={})=>{const g=Math.min(8,Math.max(1,num0(p.g,1)));return{id:num0(p.id)||Date.now()+Math.floor(Math.random()*1e6),name:String(p.name||'بطل').slice(0,20),av:AV.includes(p.av)?p.av:'🦅',g,age:g<3?0:g<6?1:2,stars:num0(p.stars),best:obj(p.best),stats:obj(p.stats),lv:obj(p.lv),hist:Array.isArray(p.hist)?p.hist.slice(-100):[],days:Array.isArray(p.days)?p.days.slice(-400):[],today:obj(p.today),last:String(p.last||''),act:obj(p.act),time:obj(p.time),done:obj(p.done),review:obj(p.review),mute:!!p.mute,calm:!!p.calm}};
let S=clean(),idb=null;
const req=r=>new Promise((ok,no)=>{r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
const old=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}};
const persist=()=>{const data=JSON.parse(JSON.stringify(DB));if(idb)try{idb.transaction('kv','readwrite').objectStore('kv').put(data,'db')}catch(e){}try{localStorage.setItem('fq4',JSON.stringify(data))}catch(e){}};
const save=()=>{persist();document.body.classList.toggle('calm',!!S.calm);$('#score').textContent='⭐ '+S.stars};
const use=id=>{S=DB.list.find(p=>p.id==id)||DB.list[0];DB.id=S.id};
async function boot(){let d=null;try{const o=indexedDB.open('falcon',1);o.onupgradeneeded=()=>o.result.createObjectStore('kv');idb=await req(o);d=await req(idb.transaction('kv').objectStore('kv').get('db'))}catch(e){}
d=d||old('fq4');if(d&&d.list&&d.list.length){DB.list=d.list.map(clean);DB.id=d.id;DB.pin=d.pin}else DB.list=[clean(old('fq3')||old('fq2')||{})];use(DB.id);home()}
