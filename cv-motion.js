const cvmoClamp=x=>Math.max(0,Math.min(1,x)),cvmoSeg=(t,a,b)=>cvmoClamp((t-a)/(b-a));const cvmoOut=k=>1-(1-k)**3,cvmoIO=k=>k*k*(3-2*k),cvmoBack=k=>k<=0?0:1+2.7*(k-1)**3+1.7*(k-1)**2;const CVMO_PARCEL="assets/work/courierverse/map/icon-cargo.webp";function cvmoFilm(render,dur){const S={t:0},tl=gsap.timeline({paused:true});render(0);return tl.fromTo(S,{t:0},{t:dur,duration:dur,ease:"none",onUpdate:()=>render(S.t)},0)}(function(){const css=`
  .cvs .cv-ring{position:relative;margin-top:88px}
  .cvs .cv-ring .cv-phones{margin-top:0}
  .cvs .cv-lot.cv-loop{position:absolute;inset:0;width:auto;margin:0;aspect-ratio:auto;overflow:visible;background:none;box-shadow:none;border-radius:0;pointer-events:none;z-index:2}
  .cv-loop svg{position:absolute;left:0;top:0;overflow:visible}
  .cv-loop .it{position:absolute;left:0;top:0;display:block;object-fit:contain;transform-origin:50% 100%;opacity:0;will-change:transform}
  /* the playtest's own film and photos, whole (Kia, 2026-12-22: cut to a strip first, then two uneven rows): the booth film
     across the column, the three photos in one row under it. Each photo's share of the row is its own shape, so nothing is
     cropped and the row has one height */
  .cv-shots{display:grid;gap:16px}
  .cvs .cv-ch > .cv-shots{margin-top:var(--s-block)}
  .cv-shots > div{display:flex;gap:16px}
  .cv-shots > div > *{display:block;min-width:0;flex:var(--r) 1 0;width:0;height:auto;aspect-ratio:var(--r);margin:0;border-radius:var(--r-m);object-fit:cover;background:#e4e8ea}
  :root[data-theme="night"] .cv-shots > div > *{background:var(--surface)}
  /* how it started: one still picture and the words beside it. Nothing moves but the six faces, which take their colour
     once as the block comes in */
  .cv-start{display:grid;grid-template-columns:260px minmax(0,1fr);gap:64px;align-items:center}
  .cvs .cv-ch > .cv-start{margin-top:36px}
  .cv-start > img{display:block;width:100%;height:auto;border-radius:var(--r-l)}
  .cv-start > div{display:flex;flex-direction:column;gap:48px;min-width:0}
  .room .cv-start .hook{margin:0;max-width:none;font:400 var(--t-l)/1.25 var(--display);letter-spacing:-.01em;color:var(--bg);text-wrap:balance}
  .room .cv-start .lead p + p{margin:12px 0 0;max-width:none;text-wrap:pretty}
  .cv-start figure{display:grid;grid-template-columns:200px minmax(0,1fr);gap:36px;align-items:center;margin:0}
  .room .cv-start figure p{margin:0;max-width:none;font-size:var(--t-m);line-height:1.6;color:var(--bg);text-wrap:pretty}
  .cv-who{display:grid;grid-template-columns:repeat(5,1fr);gap:8px}
  .cv-who i{display:block;aspect-ratio:1;border-radius:50%;background:url(${STORY_PATH}crowd.webp) 0 0/1000% 100%;filter:grayscale(1);opacity:.42}
  .cv-start.in .cv-who .y{filter:none;opacity:1;transition:filter .5s ease,opacity .5s ease;transition-delay:calc(.3s + var(--i)*.09s)}
  .cv-start figure > img{display:block;width:150px;height:auto;margin:0 auto}
  @media (prefers-reduced-motion: reduce){ .cv-start.in .cv-who .y{transition:none} }
  .cv-asks{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));grid-template-rows:auto auto auto;gap:0 28px}
  .cvs .cv-ch > .cv-asks{margin-top:36px}
  .cv-ask{display:grid;grid-template-rows:subgrid;grid-row:span 3;margin:0;min-width:0}
  .cv-ask .bub{display:flex;align-items:flex-end;gap:10px;margin-bottom:18px}
  .cv-ask .bub > i{flex:none;display:grid;place-items:center;width:36px;height:36px;border-radius:50%;background:#E2E0D8;color:rgba(14,16,17,.45)}
  .cv-ask .bub > i svg{width:20px;height:20px}
  .cv-ask blockquote{margin:0;padding:14px 18px;border-radius:20px 20px 20px 6px;background:#fff}
  .room .cv-ask blockquote p{margin:0;max-width:none;font:400 var(--t-m)/1.45 var(--display);color:var(--bg);text-wrap:pretty}
  .cv-ask video{display:block;width:100%;height:auto;aspect-ratio:4/5;object-fit:cover;border-radius:var(--r-m);background:#e4e8ea}
  .cv-ask figcaption{margin-top:16px}
  .room .cv-ask h3{margin:0 0 6px;font:400 var(--t-m)/1.3 var(--display);text-transform:none;letter-spacing:0}
  .room .cv-ask figcaption p{margin:0;max-width:none;font-size:var(--t-m);line-height:1.55}
  .cv-ask.watched .bub{transform-origin:18px 100%;opacity:0;transform:translateY(8px) scale(.86);transition:opacity .25s ease,transform .5s cubic-bezier(.2,1.3,.4,1)}
  .cv-ask.watched > video,.cv-ask.watched > figcaption{opacity:0;transform:translateY(16px);transition:opacity .4s ease .28s,transform .5s cubic-bezier(.2,.8,.2,1) .28s}
  .cv-ask.watched.in .bub,.cv-ask.watched.in > video,.cv-ask.watched.in > figcaption{opacity:1;transform:none}
  .cv-ask:nth-child(2){--d:.12s}.cv-ask:nth-child(3){--d:.24s}
  .cv-ask.watched.in .bub{transition-delay:var(--d,0s)}
  .cv-ask.watched.in > video,.cv-ask.watched.in > figcaption{transition-delay:calc(.28s + var(--d,0s))}
  :root[data-theme="night"] .cv-ask blockquote,:root[data-theme="night"] .cv-ask .bub > i{background:var(--surface)}
  :root[data-theme="night"] .cv-ask .bub > i{color:var(--ink-muted)}
  :root[data-theme="night"] .cv-ask video{background:var(--surface)}
  @container (max-width: 900px){
    .cv-start{grid-template-columns:250px minmax(0,1fr);gap:40px}
    .cv-start > div{gap:32px}
    .cv-start figure{grid-template-columns:132px minmax(0,1fr);gap:22px}
    .cv-who{gap:5px}
    .cv-start figure > img{width:112px}
    /* a tablet: the Carvii's parts across the column, then the rest in one row, so the small words stay readable */
    .cv-row4{grid-template-columns:.9375fr .4615fr .4615fr}
    .cv-row4 > .cv-parts{grid-column:1 / -1}
  }
  /* a phone: one under the other, the two app clips side by side */
  @container (max-width: 480px){
    .cv-row4{grid-template-columns:minmax(0,1fr)}
    .cv-row4 .cv-pair{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
  }
  @container (max-width: 760px){
    .cvs .cv-ring{margin-top:76px}
    .cv-ring .cv-phones.four{row-gap:66px}
    .cv-ring .cv-phones.four video:nth-child(3){order:4}
    .cv-ring .cv-phones.four video:nth-child(4){order:3}
    .cv-shots{gap:12px}
    .cv-shots > div{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
    .cv-shots > div > *{width:100%}
    .cv-shots .w{grid-column:1 / -1}
    .cv-start{grid-template-columns:150px minmax(0,1fr);gap:36px 22px}
    .cv-start > div{display:contents}
    .cv-start .lead{align-self:center}
    .cv-start figure{grid-column:1 / -1;grid-template-columns:128px minmax(0,1fr);gap:18px}
    .cv-who{gap:5px}
    .cv-start figure > img{width:104px}
    /* on a phone each one is a bubble, then the app on the left with its words on the right */
    .cv-asks{grid-template-columns:minmax(0,1fr);grid-template-rows:none;gap:36px}
    .cvs .cv-ch > .cv-asks{margin-top:28px}
    .cv-ask{grid-template-columns:150px minmax(0,1fr);grid-template-rows:auto auto;grid-row:auto;gap:0 16px;align-items:center}
    .cv-ask .bub{grid-column:1 / -1;margin-bottom:14px}
    .cv-ask figcaption{margin-top:0}
  }
  @media (prefers-reduced-motion: reduce){ .cv-ask.watched .bub,.cv-ask.watched > *{transition:none !important} }`;const st=document.createElement("style");st.textContent=css;document.head.appendChild(st)})();const CVMO_LOOP=9.2;function cvmoLoop(el){const ring=el.parentElement,ph=[...ring.querySelectorAll(".cv-phones video")],N=5,OUT=5.65;const img=src=>`<img class="it" src="${src}" alt="">`;el.innerHTML=`<svg aria-hidden="true"></svg>${img(CVMO_PARCEL)}${`<svg class="it" viewBox="0 0 24 24" aria-hidden="true"><g fill="#FF7390">${CVS_ICON.star}</g></svg>`.repeat(N)}${img(CARVII_PATH+"crust.webp")}${reduceMotion?img(CVMO_PARCEL):""}`;const svg=el.firstElementChild,its=[...el.querySelectorAll(".it")],parcel=its[0],coins=its.slice(1,1+N),dash=its[1+N],rest=its[2+N];let A,S,up,narrow,last=0;const y0=i=>A[i][1]-S/2+2;const jump=(k,i,j,h=up)=>{const a=y0(i),b=y0(j);return[A[i][0]+(A[j][0]-A[i][0])*k,a+(b-a)*(a===b?k:b>a?k*k:1-(1-k)**2)-h*4*k*(1-k)]};const put=(e,x,y,w,sx,sy,r)=>{e.style.width=e.style.height=w+"px";e.style.opacity=1;e.style.transform=`translate(${(x-w/2).toFixed(1)}px,${(y-w/2).toFixed(1)}px) rotate(${r.toFixed(1)}deg) scale(${sx.toFixed(3)},${sy.toFixed(3)})`};const layout=()=>{if(!ring.offsetWidth)return;A=ph.map(v=>[v.offsetLeft+v.offsetWidth/2,v.offsetTop,v.offsetTop+v.offsetHeight]);narrow=Math.abs(A[0][1]-A[3][1])>40;S=narrow?46:Math.min(62,ph[0].offsetWidth*.26);up=narrow?22:36;const line=(d,c)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round" stroke-dasharray="1 11"/>`;const arc=(i,j,c)=>line(Array.from({length:21},(_,k)=>(k?"L":"M")+jump(k/20,i,j).map(n=>n.toFixed(1)).join(" ")).join(""),c);const gap=(i,j,c)=>line(`M${A[i][0]} ${A[i][2]+8}V${A[j][1]-8}`,c);svg.innerHTML=arc(0,1,CVK.blue)+(narrow?gap(1,2,CVK.pink)+gap(0,3,CVK.blue):arc(1,2,CVK.pink))+arc(2,3,CVK.pink)};const render=t=>{last=t;if(!A)return;its.forEach(e=>{e.style.opacity=0});const cs=S*.52,gap=cs*.92,coinX=i=>A[2][0]+(i-2)*gap,coinY=A[2][1]-cs/2+1,dw=S*1.08;if(reduceMotion){put(parcel,A[0][0],y0(0),S,1,1,0);put(rest,A[1][0],y0(1),S,1,1,0);coins.forEach((c,i)=>put(c,coinX(i),coinY,cs,1,1,0));put(dash,A[3][0],y0(3)-dw*.1,dw,1,1,0);return}const kick=[0,0,0,0];let rattle=0;const hit=(i,a,f=1)=>{const k=t-a;if(k>0&&k<.45)kick[i]+=f*11*Math.sin(k*14)*Math.exp(-k*9)};const sq=a=>{const k=t-a;if(k<0||k>.3)return[1,1];const s=.3*Math.exp(-k*9)*Math.cos(k*18);return[1+s,1-s]};if(t<2.95){let x,y,sx=1,sy=1,r=0;if(t<.7){x=A[0][0];y=y0(0);sx=sy=Math.max(0,cvmoBack(cvmoSeg(t,.1,.55)))}else if(t<1.25){const k=cvmoSeg(t,.7,1.25);[x,y]=jump(k,0,1);r=360*k}else if(t<2.4){const k=(t-1.35)/.3;x=A[1][0];y=y0(1);if(k>0&&k<3){y-=15*Math.abs(Math.sin(k*Math.PI));r=9*Math.sin(k*Math.PI)}else[sx,sy]=sq(1.25)}else{const k=cvmoSeg(t,2.4,2.95);[x,y]=jump(k,1,2);r=360*k}put(parcel,x,y,S,sx,sy,r)}hit(0,.12,-1);hit(1,1.25);[1.65,1.95,2.25].forEach(a=>hit(1,a,.5));hit(2,2.95,1.3);coins.forEach((c,i)=>{if(t<2.95)return;const u=cvmoSeg(t,2.95,3.45),go=3.75+(narrow?i:N-1-i)*.2,k=cvmoSeg(t,go,go+.5);if(k>=1)return;let x=A[2][0]+(coinX(i)-A[2][0])*u,y=coinY-58*4*u*(1-u)*(.7+.15*(i*2%3)),r=200*u,z=1;if(k>0){x+=(A[3][0]-x)*k;y+=(A[3][1]+10-y)*k-(up+8)*4*k*(1-k);r+=260*k;z=k>.86?(1-k)/.14:1}c.style.transformOrigin="50% 50%";put(c,x,y,cs,z,z,r)});for(let i=0;i<N;i++)hit(3,4.22+i*.2,.55);const k5=cvmoSeg(t,5.15,5.65);if(k5>0&&k5<1)rattle=1.7*Math.sin(k5*34)*Math.sin(k5*Math.PI);hit(3,OUT,-1.5);if(t>=OUT){const hops=narrow?[[6.6,3,0]]:[[6.55,3,2],[7.05,2,1],[7.55,1,0]],long=narrow?.7:.5,end=narrow?7.3:8.05;const k=cvmoSeg(t,OUT,OUT+.45);let x=A[3][0],y=y0(3)-80*k*(1-k),sx,sy,r=0;sx=sy=Math.min(1,.3+k*1.4);if(t>OUT+.45)[sx,sy]=sq(OUT+.45);hops.forEach(([a,i,j])=>{if(t<a)return;const q=cvmoSeg(t,a,a+long);[x,y]=jump(q,i,j,up*.36);r=-10*Math.sin(q*Math.PI);[sx,sy]=q>=1?sq(a+long):[.95,1.07];hit(j,a+long,.8)});const d=cvmoSeg(t,end+.45,end+.95);if(d>0){y-=136*d*(1-d)-26*d;sx=sy=d>.6?1-(d-.6)/.4:1}hit(0,end+.9,1);if(d<1)put(dash,x,y-dw*.1,dw,sx,sy,r)}ph.forEach((v,i)=>{v.style.transform=kick[i]||i===3&&rattle?`translateY(${kick[i].toFixed(2)}px) rotate(${(i===3?rattle:0).toFixed(2)}deg)`:"";if(v.paused||v.seeking||v.readyState<2)return;const d=((v.currentTime-t)%CVMO_LOOP+CVMO_LOOP*1.5)%CVMO_LOOP-CVMO_LOOP/2;if(Math.abs(d)>.22)v.currentTime=Math.min(t,(v.duration||CVMO_LOOP)-.05)})};layout();if("ResizeObserver"in window)new ResizeObserver(()=>{layout();render(last)}).observe(ring);return cvmoFilm(render,CVMO_LOOP)}const cvmoStartHTML=()=>{const YES=[0,2,3,5,7,8];return`<div class="cv-start"><img src="${STORY_PATH}courier-short.webp" width="523" height="930" alt="A YouTube short seen from the handlebars: a courier in Melbourne delivering Uber Eats by bike, his phone showing the route">
    <div><div class="lead"><p class="hook">He got popular because he delivers food by bike to stay fit.</p><p>So in my game you stay fit the same way, on foot. The deliveries are virtual, and running them is your workout.</p></div>
      <figure><div class="cv-who" role="img" aria-label="Ten people, six of them in colour">${Array.from({length:10},(_,i)=>`<i${YES.includes(i)?` class="y"`:""} style="background-position:${(i/9*100).toFixed(2)}% 0;--i:${Math.max(0,YES.indexOf(i))}"></i>`).join("")}</div><p>I asked about 50 people why running never sticks. 68% said it’s boring. 6 in 10 would love a game that turns runs into deliveries.</p></figure>
      <figure><img src="${STORY_PATH}cards-v1.webp" width="664" height="526" alt="Battle cards from the first version, pixel art Carviis with a rarity and a range"><p>My first version had card battles and a retro look. People who tried it said those didn’t fit with the deliveries, so I dropped them and made it look like a real delivery app.</p></figure></div></div>`};const cvmoAsk=(words,src,label,title,text)=>`<figure class="cv-ask"><div class="bub"><i aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor">${CVS_ICON.profile}</svg></i><blockquote><p>${words}</p></blockquote></div>
    <video data-src="assets/work/courierverse/asks/${src}.mp4" data-poster="assets/work/courierverse/asks/${src}.jpg" muted loop playsinline preload="none" aria-label="${label}"></video>
    <figcaption><h3>${title}</h3><p>${text}</p></figcaption></figure>`;const cvmoShotsHTML=()=>`<div class="cv-shots"><div><video class="w" style="--r:1.7778" data-src="${STORY_PATH}playtest-booth.mp4" data-poster="${STORY_PATH}playtest-booth.jpg" muted loop playsinline preload="none" aria-label="The playtest booth: phones on stands, a TestFlight code on an iPad, and the explainer playing on a screen"></video></div>
    <div><img class="w" style="--r:1.5988" src="${STORY_PATH}playtest-room.webp" alt="The playtest room at NYU: a sign that says Playtest, 1 players, a tester bent over a table, and my laptop with the CourierVerse site" loading="lazy"><img style="--r:.75" src="${STORY_PATH}playtest-stands.webp" alt="Phones running CourierVerse on stands at the playtest, next to an iPad with the TestFlight codes" loading="lazy"><img style="--r:.75" src="${STORY_PATH}playtest-wall.webp" alt="The playtest table with the wall of Carviis on a screen behind the phones" loading="lazy"></div></div>`;const cvmoAsksHTML=()=>`<div class="cv-asks" data-own-motion>${[["“I’ve got headphones in, and I don’t know these streets.”","voice","The Carvii beside the runner calling out the run: a fresh order, off to the drop, 100 yards to go","Voice guide","On new streets you keep pulling out your phone to check the way. Now a Carvii tells you the turns, so you don’t have to."],["“I only run on a treadmill.”","indoor","The indoor mode sheet in the app: steps power your run, and the core flow stays the same","Indoor mode","Here your steps move you along the route, so you can play on a treadmill. It also suits people who always run the same loop."],["“Give me a long story. I’d keep running just to see what happens next.”","tapes","The story tab in the app: the first chapter of Late Tapes opened, the other 13 still locked","Late Tapes","Each delivery used to have its own short story. Now they add up to one long mystery, and every delivery unlocks the next part."]].map(a=>cvmoAsk(...a)).join("")}</div>`;let CVMO_IO=null;function cvMotionLayout(){document.querySelectorAll(".cv-ask:not(.watched),.cv-start:not(.watched)").forEach(e=>{e.classList.add("watched");if(reduceMotion||!("IntersectionObserver"in window)){e.classList.add("in");return}CVMO_IO=CVMO_IO||new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add("in");CVMO_IO.unobserve(x.target)}}),{rootMargin:"0px 0px -14% 0px",threshold:0});CVMO_IO.observe(e)})}const cvmoPlayerHTML=()=>casePlayerHTML({id:"cv-film",tr:"CourierVerse film",label:"The app in use",src:"assets/work/courierverse/rec/app-film.mp4",poster:"assets/work/courierverse/rec/app-film.webp",alt:"The real app, one order from start to finish: picking the pink parcel on the map, Reed’s text, running it to Ivy, 65 coins, a draw that gives Crust the baker, the first chapter of Late Tapes, then the profile 34 runs later: the past orders, and a map with every street run in blue. It ends on the CourierVerse icon",cuts:[["Order",0],["Run",7.85],["Deliver",31.35],["Collect",46.9],["Story",65.35],["History",77.4]],dur:99.6,lead:.1,ink:CVK.ink,acc:CVK.ink});Object.assign(CV_FILMS,{loop:{draw:cvmoLoop,dur:CVMO_LOOP,gap:0,label:"One thing goes round the four phones and changes as it goes: a parcel from the order phone, running on the run phone, bursting into coins at the delivery, the coins dropping into the gacha machine, and Crust, a new Carvii, hopping back to take the next order"}});
