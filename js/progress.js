const streak=()=>{let i=S.days.includes(day())?0:1,n=0;while(S.days.includes(day(i++)))n++;return n};
const track=ok=>{const d=day();if(!S.days.includes(d))S.days.push(d);const a=S.act[d]=S.act[d]||[0,0];a[0]++;if(ok)a[1]++;if(S.today.d!=d)S.today={d,n:0,ok:0};S.today.n++;if(ok)S.today.ok++};
const say=t=>{if(!window.speechSynthesis)return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang=/[\u0600-\u06FF]/.test(t)?'ar-SA':'en-US';u.rate=.8;speechSynthesis.speak(u)};
const LV=['مبتدئ','متوسط','متقدم'],level=n=>S.lv[n+S.g]??1;
const party=()=>{if(S.calm||matchMedia('(prefers-reduced-motion:reduce)').matches)return;for(let i=0;i<30;i++){const c=document.createElement('span');c.textContent=['🎉','⭐','🎈'][i%3];c.style.cssText=`position:fixed;top:-40px;left:${Math.random()*92}%;font-size:28px;pointer-events:none`;document.body.append(c);c.animate({transform:`translateY(${innerHeight+80}px) rotate(360deg)`},{duration:1500+Math.random()*1500}).onfinish=()=>c.remove()}};
const badges=()=>[[1,'🐣 البداية'],[20,'🦅 الصقر'],[50,'🚀 المستكشف'],[100,'👑 العالِم']].map(([n,t])=>`<span class="badge" style="opacity:${S.stars>=n?1:.5}">${t} ${S.stars>=n?'✓':n+'⭐'}</span>`).join('');
let ac;
const tone=ok=>{if(S.mute)return;try{ac=ac||new AudioContext();(ok?[660,880]:[220]).forEach((f,i)=>{const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=f;g.gain.value=.08;o.connect(g).connect(ac.destination);o.start(ac.currentTime+i*.12);o.stop(ac.currentTime+i*.12+.12)})}catch(e){}};
function daily(){const d=day(),list=[['10 إجابات صحيحة',S.today.d==d&&S.today.ok>=10],['أكمل اختبارًا واحدًا',S.hist.some(h=>h.d==d)],['العب السباق أو اكتشف الكلمة',!!S.done['play'+d]]];
if(list.every(x=>x[1])&&!S.done['daily'+d]){S.done['daily'+d]=1;S.stars+=5;save();party()}
return`<div class="panel"><b>🎯 تحديات اليوم (⭐5 عند إكمالها)</b>${list.map(([n,ok])=>`<div>${ok?'✅':'⬜'} ${n}</div>`).join('')}</div>`}
const report=()=>{const a=Object.entries(S.stats||{}).map(([n,[ok,t]])=>[n,Math.round(ok*100/t),t]).sort((x,y)=>x[1]-y[1]);return`<details class="panel"><summary>👨‍👩‍👧 تقرير ولي الأمر</summary>${a.length?a.map(([n,p,t])=>`<p><bdi>${n}</bdi>: ${p}% من ${t} سؤال ${p<70?'⚠️ يحتاج مراجعة':'✅'}</p>`).join(''):'<p>لا توجد إجابات بعد.</p>'}</details>`};
