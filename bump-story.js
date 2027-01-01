const BM="assets/work/bump/";const BMK={paper:"#F1EFE8",ink:"#1F1F1F",stone:"#75726C",clay:"#E78136",sage:"#7C9557"};const BM_APPS=["Flo","What to Expect","BabyCenter","Premom","Glow","Ovia","Natural Cycles","Pregnancy+","Huckleberry"];const BM_AUDIT=[["Expert articles",[1,1,1,1,1,1,1,1,1]],["Daily tips",[1,1,1,1,1,1,1,1,1]],["Week-by-week guide",[1,1,1,1,0,1,1,1,0]]];const BM_TOOL={figma:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 384"><path fill="#0acf83" d="M64 384c35.328 0 64-28.672 64-64v-64H64c-35.328 0-64 28.672-64 64s28.672 64 64 64"/><path fill="#a259ff" d="M0 192c0-35.328 28.672-64 64-64h64v128H64c-35.328 0-64-28.672-64-64"/><path fill="#f24e1e" d="M0 64C0 28.672 28.672 0 64 0h64v128H64C28.672 128 0 99.328 0 64"/><path fill="#ff7262" d="M128 0h64c35.328 0 64 28.672 64 64s-28.672 64-64 64h-64z"/><path fill="#1abcfe" d="M256 192c0 35.328-28.672 64-64 64s-64-28.672-64-64s28.672-64 64-64s64 28.672 64 64"/></svg>'};(function(){const css=`
  .bms.story{--gut:116px;--s-tight:12px;--s-head:16px;--s-block:48px;--s-chapter:96px;--s-part:160px;
    position:relative;box-sizing:content-box;max-width:1100px;margin-left:auto;margin-right:auto;padding-left:var(--gut);padding-bottom:22vh}
  .bms.story > *{margin-top:0}
  .bms.story > .bm-sec{margin-top:var(--s-part)}
  .bms.story > .bm-sec + .bm-sec,.bms.story > .bm-next{margin-top:var(--s-chapter)}
  .bms.story > .case-end{margin-top:var(--s-part)}
  /* the hero: the team's teaser, from the clay ball dropping in (its "Loading" intro cut, Kia round 2) */
  .room .case-hero video.bm-hero{aspect-ratio:16/9;object-fit:cover;background:${BMK.paper}}
  /* a chapter: its heading (the one-word name lives only in the nav), a sentence or two, then the pictures */
  .room .bms .bm-sec h2{margin:0 0 var(--s-head)}
  .room .bm-words p{margin:0;font-size:17px;line-height:1.6;max-width:44em}
  .bms h2,.bms dd,.bms .case-card b,.bms p.big,.bms .bm-fix b{text-wrap:balance}
  .bms p,.bms li,.bms .bm-fix span{text-wrap:pretty}
  .bms .bm-sec > * + *:not(.bm-words){margin-top:var(--s-block)}
  .bm-ic{display:block;flex:none;width:44px;height:44px;object-fit:contain}
  /* a phone screen: the prototype's own rounded corners (54 of 390), a thin ink bezel so white screens read on the page */
  .bm-phone{display:block;width:100%;height:auto;aspect-ratio:390/844;object-fit:cover;object-position:top;border-radius:13.8% / 6.4%;
    background:${BMK.paper};box-shadow:0 0 0 5px ${BMK.ink}}
  .bm-lab{display:flex;align-items:center;justify-content:center;gap:8px;margin-top:var(--s-head);font:600 13px/1.3 var(--sans);color:var(--ink-muted);text-align:center}
  .bm-lab .bm-ic{width:30px;height:30px}
  /* the audit, as on his deck slide: on a white card, the feature, the nine apps' icons (faded where the app lacks it), the count */
  .bm-card{border-radius:24px;background:#fff;padding:var(--s-block)}
  .bm-audit{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:auto 1fr auto;align-items:center;gap:28px var(--s-block)}
  .bm-audit li{display:contents}
  .bm-audit .t{font:500 17px/1.3 var(--sans);color:var(--bg)}
  .bm-audit .d{display:flex;justify-content:space-between;gap:8px;min-width:0}
  .bm-audit .d img{flex:1 1 0;min-width:0;max-width:56px;width:100%;height:auto;aspect-ratio:1;border-radius:23%;object-fit:cover;
    transition:transform .5s cubic-bezier(.23,1,.32,1),opacity .4s ease}
  .bm-audit .d img.no{opacity:.16;filter:grayscale(1)}
  .bm-audit b{font:400 28px/1 var(--display);letter-spacing:-.01em;color:var(--bg)}
  .bm-rise:not(.in) .bm-audit .d img{opacity:0;transform:scale(.6)}
  ${Array.from({length:9},(_,i)=>`.bm-audit .d img:nth-child(${i+1}){transition-delay:${(i*.04).toFixed(2)}s}`).join("")}
  /* what interviewees said, as the app's own chat bubble: the clay face, the name above, the words in a white bubble */
  .bm-say{display:flex;align-items:flex-end;gap:var(--s-tight);margin:0}
  .bm-say > img{flex:none;width:44px;height:auto;margin-bottom:2px}
  .bm-say div{flex:1;min-width:0}
  .bm-say figcaption{margin:0 0 6px 4px;font:600 13px/1 var(--sans);color:var(--ink-muted)}
  .bm-say blockquote{margin:0;padding:16px 20px;border-radius:22px 22px 22px 6px;background:#fff}
  .bms .bm-say p{margin:0;max-width:none;font:400 21px/1.4 var(--display);letter-spacing:-.005em;color:var(--bg)}
  /* branding: the other apps' icons faded with one x badge, beside Bump's clay faces; a caption under each */
  .bm-vs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--s-block);align-items:end}
  .bm-vs figure{margin:0;min-width:0}
  .bm-vs figcaption{margin-top:var(--s-head);font:400 17px/1.45 var(--sans);color:var(--ink-muted)}
  .bm-crossed{position:relative;display:grid;width:fit-content;max-width:100%;grid-template-columns:repeat(9,minmax(0,44px));gap:6px}
  .bm-crossed .bm-ico{position:relative;display:block}
  .bm-crossed img{display:block;width:100%;height:auto;border-radius:23%}
  .bm-faces{display:grid;grid-template-columns:repeat(5,minmax(0,72px));gap:10px}
  .bm-faces img{display:block;width:100%;height:auto}
  /* phones in a row, all one width; a before/after pair split by a gap a block wide */
  .bm-row{display:grid;gap:var(--s-head);margin:0;padding:0;list-style:none}
  .bm-row > li{margin:0;min-width:0}
  /* the pivot: one scene, and the three lines it acts out under it (bump-films.js lights each in its turn) */
  .bm-pivot{display:grid;gap:var(--s-block)}
  .room .bms .pline{max-width:none}
  .bm-acts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:var(--s-block);margin:0;padding:0;list-style:none}
  .bm-acts li{display:grid;grid-template-columns:34px minmax(0,1fr);gap:var(--s-tight);align-items:start;margin:0}
  .bm-acts .bm-num{transition:opacity .35s ease}
  .bm-acts.on li:not(.now) .bm-num{opacity:.3}   /* only the number waits: people read ahead of the scene */
  .bm-num{display:block;width:auto;height:40px;margin:0 auto}
  .bms .bm-acts p{margin:0;max-width:none;font-size:17px;line-height:1.5}
  /* the other apps in branding (Kia's pick, 2026-12-20): they fade, one clay x badge on their corner. Not on the pivot's
     first wireframes: the words beside them already say it was the first idea (Kia, round 13) */
  .bm-crossed .bm-ico{opacity:.4}
  .bm-crossed::after{content:'\\2715';position:absolute;top:-14px;right:-14px;width:30px;height:30px;border-radius:50%;background:${BMK.clay};color:#fff;font:700 15px/30px var(--sans);text-align:center}
  /* the branding, as whole pictures from his deck (round 3, Kia: no cut-outs): the mood board, the faces, the growing baby
     beside the icon set (one height: each column's fr is its picture's width over height), then the baby's five rounds */
  .bm-pic{display:block;width:100%;height:auto;border-radius:24px}
  .bm-pair{display:grid;grid-template-columns:1.464fr 1.482fr;gap:var(--s-head)}
  .bms .bm-sec .bm-pic + .bm-pair{margin-top:var(--s-head)}
  .bm-cap{margin:var(--s-tight) 0 0;font-size:13px;color:var(--ink-muted)}
  .bms .bm-cap-top{margin:0 0 var(--s-head);font-size:17px;color:var(--bg)}
  /* the five rounds, small, with arrows between; the final one bigger and outlined */
  /* the five rounds: an arrow stands in the gap after each picture, level with the picture's middle */
  .bm-rounds{--g:42px;display:flex;align-items:flex-end;gap:var(--g);margin:0;padding:0;list-style:none}
  .bm-rounds li{flex:0 1 150px;min-width:0;margin:0;font:600 13px/1.3 var(--sans);color:var(--ink-muted);text-align:center}
  .bm-rounds i{position:relative;display:block;margin-bottom:8px}
  .bm-rounds li:not(.now) i::after{content:'\\2192';position:absolute;left:100%;top:0;bottom:0;display:grid;place-items:center;width:var(--g);font:400 17px/1 var(--sans)}
  .bm-rounds img{display:block;width:100%;height:auto;aspect-ratio:3/2;object-fit:cover;border-radius:12px}
  .bm-rounds li.now{flex-basis:260px;font-weight:700;color:var(--bg)}
  .bm-rounds li.now img{box-shadow:0 0 0 3px ${BMK.ink};border-radius:18px}
  /* the prototype: the final prototype video, then four recordings */
  .bm-clips{grid-template-columns:repeat(4,minmax(0,1fr));gap:var(--s-block) var(--s-block)}
  /* testing: the sessions, then four fixes, two to a row: before and after, then an icon and two lines */
  .bm-sessions{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:var(--s-tight);margin:0;padding:0;list-style:none}
  .bm-sessions img{display:block;width:100%;height:auto;aspect-ratio:3/2;object-fit:cover;border-radius:12px;background:#1C1C1C}
  .bm-fixes{display:grid;grid-template-columns:1fr;gap:var(--s-chapter);margin:0;padding:0;list-style:none}
  .bm-fixes > li{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.25fr);align-items:center;gap:var(--s-block);margin:0;min-width:0}
  .bm-fixes .bm-row{grid-template-columns:repeat(2,minmax(0,1fr))}
  .bm-fixes .bm-row span{display:block;margin-bottom:var(--s-tight);font:600 13px/1.3 var(--sans);color:var(--ink-muted)}
  .bm-fix{min-width:0}
  .bms .bm-nw{white-space:nowrap}
  .bms .bm-did{margin:var(--s-head) 0 0 56px;max-width:none;font-size:17px;line-height:1.5;color:var(--ink-muted)}   /* under the bubble, past the face */
  /* the "on this page" nav, pinned in the gutter: a grey track, the part read filled stone to clay, the clay baby
     riding it; each name is the button, so the whole word takes the click */
  .bm-nav{position:absolute;top:0;z-index:5;pointer-events:none}
  .bm-thread{position:absolute;left:0;top:0;overflow:visible;pointer-events:none}
  .bm-nav .bm-jump{position:absolute;left:0;display:flex;align-items:center;width:auto;margin:0;padding:0 8px 0 30px;border:0;border-radius:8px;
    background:none;cursor:pointer;pointer-events:auto;white-space:nowrap}
  .bm-nav .bm-jump span{pointer-events:none;font:600 12px/1 var(--sans);letter-spacing:.06em;text-transform:uppercase;color:var(--ink-muted);opacity:.5;
    transition:color .2s ease,opacity .2s ease,font-size .2s ease}
  .bm-nav .bm-jump:hover span,.bm-nav .bm-jump:focus-visible span,.bm-nav .bm-jump.cur span{font-size:13px;color:var(--bg);opacity:1}
  .bm-nav .bm-jump.cur span{font-weight:700}
  .bm-nav .bm-jump:focus-visible{outline:2px solid ${BMK.clay};outline-offset:2px}
  .bm-nav.narrow .bm-jump{width:100%;padding:0}
  .bm-nav.narrow .bm-jump span{display:none}
  .bm-nav.narrow{display:none}
  @container (max-width: 980px){
    .bm-clips{grid-template-columns:repeat(2,minmax(0,1fr))}
    .bm-fixes > li{grid-template-columns:1fr;gap:var(--s-head)}
    .bms .bm-did{margin-left:48px;font-size:16px}
    .bm-sessions{grid-template-columns:repeat(2,minmax(0,1fr))}
  }
  @container (max-width: 760px){
    .bms.story{--gut:4px;--s-head:12px;--s-block:32px;--s-chapter:64px;--s-part:96px}
    .room .bms .bm-sec h2{font-size:23px}
    .room .bm-words p{font-size:16px}
    .bms .bm-say p{font-size:17px;line-height:1.45}
    .bm-say > img{width:36px}
    .bm-vs,.bm-acts{grid-template-columns:1fr}
    .bm-crossed::after{top:-10px;right:-8px}
    .bm-acts{gap:var(--s-head)} .bm-num{height:34px} .bms .bm-acts p{font-size:16px;padding-top:4px}
    .bm-card{padding:24px 18px;border-radius:16px}
    .bm-audit{grid-template-columns:1fr auto;gap:8px var(--s-tight)}
    .bm-audit .t{grid-column:1 / -1;font-size:17px;margin-top:var(--s-tight)}
    .bm-audit .d{gap:5px}
    .bm-audit b{font-size:21px}
    .bm-pic{border-radius:16px}
    .bm-pair{grid-template-columns:1fr}
    /* four rounds in one row, the final one large under them */
    .bm-rounds{--g:18px;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));row-gap:var(--s-head)}
    .bm-rounds li{font-size:12px;white-space:nowrap}
    .bm-rounds li:not(.now) i::after{font-size:12px}
    .bm-rounds li:nth-child(4) i::after{display:none}
    .bm-rounds li.now{grid-column:1 / -1;font-size:13px}
    .bm-rounds li.now img{aspect-ratio:2/1}
    .bm-phone{box-shadow:0 0 0 3px ${BMK.ink}}
    .bms .case-stats{column-gap:28px}   /* "15 -> 1" is wide: without the room it ran into the 5 beside it */
  }
  :root[data-theme="night"] .bm-say blockquote{background:var(--surface)}
  :root[data-theme="night"] .bm-lab .bm-ic[src*="plus"],:root[data-theme="night"] .bm-lab .bm-ic[data-src*="plus"]{filter:invert(1)}
  :root[data-theme="night"] .bm-card{background:var(--surface)}
  :root[data-theme="night"] .bm-rounds li.now img{box-shadow:0 0 0 3px ${BMK.paper}}
  /* choreography (Kia's pick, 2026-12-20). pool-motion fades whole blocks in; these three opt out (data-own-motion) and
     play one entrance each when they come into view (.in), on the site's curve. Branding: the apps' icons arrive, dim, x pops; then the clay faces pop in,
     gaps shrinking. Rounds: a wave left to right, Final last and rising most. Testing fix: the bubble, its line, then
     the before/after pair. Each group is done inside a second; nothing replays */
  .bms{--bm-ease:cubic-bezier(.12,.23,.5,1)}
  @keyframes bmUp{from{opacity:0;transform:translateY(var(--bm-y,12px))}to{opacity:1;transform:none}}
  @keyframes bmIn{from{opacity:0}to{opacity:1}}
  @keyframes bmDim{0%{opacity:0;transform:translateY(12px)}45%{opacity:1;transform:none}100%{opacity:.4;transform:none}}
  @keyframes bmPop{0%{opacity:0;transform:scale(.4)}70%{opacity:1;transform:scale(1.12)}100%{opacity:1;transform:scale(1)}}
  @keyframes bmClay{0%{opacity:0;transform:translateY(10px) scale(.7)}60%{opacity:1;transform:translateY(0) scale(1.08)}100%{opacity:1;transform:none}}
  .bm-rise:not(.in) .bm-crossed::after,.bm-rise:not(.in) .bm-crossed .bm-ico,.bm-rise:not(.in) .bm-faces img,
  .bm-vs.bm-rise:not(.in) figcaption,.bm-rise:not(.in) > .bm-cap-top,.bm-rise:not(.in) > .bm-rounds > li,
  .bm-fixes > .bm-rise:not(.in) .bm-say,.bm-fixes > .bm-rise:not(.in) .bm-did,.bm-fixes > .bm-rise:not(.in) .bm-row{opacity:0}
  .bm-vs.bm-rise.in .bm-crossed .bm-ico{animation:bmDim 1.1s var(--bm-ease) both}
  .bm-vs.bm-rise.in .bm-crossed::after{animation:bmPop .32s var(--bm-ease) .85s both}
  .bm-vs.bm-rise.in figure:first-child figcaption{animation:bmUp .5s var(--bm-ease) .1s both}
  .bm-vs.bm-rise.in .bm-faces img{animation:bmClay .5s var(--bm-ease) .45s both}
  .bm-vs.bm-rise.in .bm-faces img:nth-child(2){animation-delay:.52s}
  .bm-vs.bm-rise.in .bm-faces img:nth-child(3){animation-delay:.58s}
  .bm-vs.bm-rise.in .bm-faces img:nth-child(4){animation-delay:.63s}
  .bm-vs.bm-rise.in .bm-faces img:nth-child(5){animation-delay:.67s}
  .bm-vs.bm-rise.in figure + figure figcaption{animation:bmUp .5s var(--bm-ease) .6s both}
  .bm-rise.in > .bm-cap-top{animation:bmUp .5s var(--bm-ease) both}
  .bm-rise.in > .bm-rounds > li{animation:bmUp .5s var(--bm-ease) .05s both}
  .bm-rise.in > .bm-rounds > li:nth-child(2){animation-delay:.12s}
  .bm-rise.in > .bm-rounds > li:nth-child(3){animation-delay:.19s}
  .bm-rise.in > .bm-rounds > li:nth-child(4){animation-delay:.25s}
  .bm-rise.in > .bm-rounds > li.now{--bm-y:24px;animation-duration:.6s;animation-delay:.31s}
  .bm-fixes > .bm-rise.in .bm-say{--bm-y:16px;animation:bmUp .5s var(--bm-ease) both}
  .bm-fixes > .bm-rise.in .bm-did{--bm-y:8px;animation:bmUp .5s var(--bm-ease) .12s both}
  .bm-fixes > .bm-rise.in .bm-row{animation:bmUp .5s var(--bm-ease) .2s both}
  @media (prefers-reduced-motion: reduce){ .bm-audit .d img{transition:none} .bm-rise:not(.in) .bm-audit .d img{opacity:1;transform:none}
    .bms .bm-rise *,.bms .bm-rise *::after{animation:none !important} }`;const st=document.createElement("style");st.textContent=css;document.head.appendChild(st)})();let BMT=null;function bumpThreadLayout(){const bms=document.querySelector(".bms.story");if(!bms)return;if(VIEW.room===ROOMS.bump)bumpRiseWatch(bms);if(!bms._ro&&"ResizeObserver"in window){let h=bms.offsetHeight;bms._ro=new ResizeObserver(()=>{if(Math.abs(bms.offsetHeight-h)>1){h=bms.offsetHeight;requestAnimationFrame(bumpThreadLayout)}});bms._ro.observe(bms)}const room=bms.closest(".room"),gut=parseFloat(getComputedStyle(bms).paddingLeft)||0;if(!room)return;if(gut<20){room.querySelector(".bm-nav")?.classList.add("narrow");return}const cr=bms.getBoundingClientRect(),k=cr.height/Math.max(1,bms.offsetHeight)||1;const stops=[...bms.querySelectorAll("[data-stop]")].map(el=>{const r=el.getBoundingClientRect();return{el,y:(r.top-cr.top+r.height/2)/k}});if(stops.length<2)return;let nav=room.querySelector(".bm-nav");if(!nav){nav=document.createElement("nav");nav.className="bm-nav";nav.setAttribute("aria-label","On this page");room.appendChild(nav)}const rr=room.getBoundingClientRect(),kr=rr.width/Math.max(1,room.offsetWidth)||1;const H=room.offsetHeight,narrow=gut<60,gx=narrow?gut/2:14,P=narrow?28:32,rr2=narrow?9:11;const span=Math.min(H-120,(stops.length-1)*P),y0=(H-span)/2;const ys=stops.map((s,i)=>y0+span*i/(stops.length-1)),yN=ys[ys.length-1];nav.style.left=((cr.left-rr.left)/kr).toFixed(1)+"px";nav.style.width=gut+"px";nav.style.height=H+"px";const navL=narrow?null:caseNavLeft(room,gx-rr2);if(navL==null)nav.style.removeProperty("left"),nav.style.left=((cr.left-rr.left)/kr).toFixed(1)+"px";else nav.style.setProperty("left",navL.toFixed(1)+"px","important");nav.classList.toggle("narrow",narrow);const lab=s=>s.el.dataset.label||(s.el.textContent||"").trim();const full=s=>(s.el.dataset.full||s.el.textContent||"").trim();const had=nav.contains(document.activeElement)?+document.activeElement.dataset.i:-1;const bw=2*rr2+6;nav.innerHTML=`<svg class="bm-thread" width="${gut}" height="${H}" viewBox="0 0 ${gut} ${H}" aria-hidden="true">
    <defs><linearGradient id="bm-nav-g" gradientUnits="userSpaceOnUse" x1="0" y1="${ys[0].toFixed(1)}" x2="0" y2="${yN.toFixed(1)}">
      <stop offset="0" stop-color="${BMK.stone}"/><stop offset="1" stop-color="${BMK.clay}"/></linearGradient></defs>
    <line x1="${gx}" y1="${ys[0].toFixed(1)}" x2="${gx}" y2="${yN.toFixed(1)}" stroke="#E2E0D8" stroke-width="3" stroke-linecap="round"/>
    <line class="fill" x1="${gx}" y1="${ys[0].toFixed(1)}" x2="${gx}" y2="${ys[0].toFixed(1)}" stroke="url(#bm-nav-g)" stroke-width="3" stroke-linecap="round"/>
    <g class="runner"><image href="${BM}clay/baby-12.webp" x="${(-bw/2).toFixed(1)}" y="${(-bw*.44).toFixed(1)}" width="${bw}" height="${(bw*.876).toFixed(1)}"/></g></svg>
    ${stops.map((s,i)=>`<button type="button" class="bm-jump" data-i="${i}"${s.el.dataset.stop==="film"?" data-film":""} style="top:${(ys[i]-P/2).toFixed(1)}px;height:${P}px;padding-left:${narrow?0:gx+16}px" aria-label="${esc(lab(s))}: ${esc(full(s))}"><span>${esc(lab(s))}</span></button>`).join("")}`;if(!narrow&&Math.max(...[...nav.querySelectorAll(".bm-jump span")].map(e=>e.getBoundingClientRect().right))>cr.left+(gut-8)*k)nav.classList.add("narrow");nav.onclick=e=>{const b=e.target.closest(".bm-jump");if(!b)return;bumpJumpTo(stops[+b.dataset.i].el);if(BMT&&typeof VIEW==="object")BMT.pin={i:+b.dataset.i,t:VIEW.target}};const pin=BMT&&BMT.pin;BMT={bms,nav,pin,stops:stops.map((s,i)=>({y:s.y,ny:ys[i]})),f:-1,gx,fill:nav.querySelector(".fill"),runner:nav.querySelector(".runner"),btns:[...nav.querySelectorAll(".bm-jump")]};if(had>=0&&BMT.btns[had])BMT.btns[had].focus({preventScroll:true});if(pin&&stops[pin.i]&&typeof VIEW==="object"){bumpJumpTo(stops[pin.i].el);pin.t=VIEW.target}bumpThreadUpdate()}function bumpThreadUpdate(){const T=BMT;const r=ROOMS.bump;if(!T||VIEW.room!==r)return;if(!T.bms._img){T.bms._img=1;T.bms.querySelectorAll("img[data-src]").forEach(i=>{i.src=i.dataset.src})}const y=Math.min(240,SCREEN.h*.3)-storyTop(T,T.bms,r),S=T.stops,n=S.length-1;if(T.pin&&typeof VIEW==="object"&&Math.abs(VIEW.target-T.pin.t)>.001)T.pin=null;const atEnd=r&&r.max>0&&(r.scroll>=r.max-.02||T.pin&&typeof VIEW==="object"&&VIEW.target>=r.max-.001);const going=T.pin&&r&&typeof VIEW==="object"&&Math.abs(r.scroll-VIEW.target)>.001;let f;if(going)f=T.pin.i;else if(atEnd)f=T.pin?T.pin.i:n;else if(y<=S[0].y)f=0;else if(y>=S[n].y)f=n;else{let i=0;while(i<n&&S[i+1].y<y)i++;f=i+(y-S[i].y)/Math.max(1,S[i+1].y-S[i].y)}if(Math.abs(f-T.f)<.002)return;T.f=f;const i0=Math.min(n-1,Math.floor(f)),ny=S[i0].ny+(f-i0)*(S[i0+1].ny-S[i0].ny);T.fill.setAttribute("y2",ny.toFixed(1));T.runner.setAttribute("transform",`translate(${T.gx} ${ny.toFixed(1)})`);const cur=Math.min(n,Math.floor(f+.02));T.btns.forEach((b,i)=>{b.classList.toggle("cur",i===cur);if(i===cur)b.setAttribute("aria-current","location");else b.removeAttribute("aria-current")})}function bumpJumpTo(el){const r=typeof ROOMS==="object"&&ROOMS.bump;if(!r||typeof VIEW!=="object"||typeof READ_PX!=="number")return;const y=el.getBoundingClientRect().top-r.sc.getBoundingClientRect().top-96+filmLand(el);VIEW.target=Math.min(Math.max(0,y/READ_PX),r.max||Infinity)}if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>bumpThreadLayout());let BM_RISE=null;function bumpRiseWatch(root){const els=[...root.querySelectorAll(".bm-rise:not(.watched)")];if(!els.length)return;if(!("IntersectionObserver"in window)||matchMedia("(prefers-reduced-motion: reduce)").matches){els.forEach(e=>e.classList.add("in","watched"));return}BM_RISE=BM_RISE||new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");BM_RISE.unobserve(e.target)}}),{rootMargin:"0px 0px -12% 0px",threshold:0});els.forEach(e=>{e.classList.add("watched");BM_RISE.observe(e)})}const bmPlayerHTML=()=>casePlayerHTML({id:"bm-film",tr:"Bump film",label:"The final prototype video",src:`${BM}rec/final.mp4`,poster:`${BM}rec/final.webp`,alt:"The final prototype video: setting up, the You page, the week dial, posting, circles and chats",cuts:[["Set up",0],["You",15.87],["Community",33.27],["Threads",43.18],["Circles",60.4],["Friends",69.15]],dur:87.2,lead:.4,sound:true,ink:BMK.ink,ground:BMK.paper,acc:BMK.clay});const bmImg=(f,w,h,alt,cls,extra)=>`<img${cls?` class="${cls}"`:""} data-src="${BM}${f}.webp" width="${w}" height="${h}" alt="${alt}" decoding="async"${extra||""}>`;const bmIc=name=>bmImg(name.startsWith("face-")?"clay/"+name:"icons/"+name,160,160,"","bm-ic",' aria-hidden="true"');const bmPhone=(f,alt)=>bmImg(f,540,1170,alt,"bm-phone");const bmRec=(n,alt)=>`<video class="bm-phone" data-src="${BM}rec/${n}.mp4" data-poster="${BM}rec/${n}.webp" muted loop playsinline preload="none" aria-label="${alt}"></video>`;const bmSay=(text,who,face)=>`<figure class="bm-say">${bmImg("clay/face-"+face,217,205,"","",' aria-hidden="true"')}<div>${who?`<figcaption>${who}</figcaption>`:""}<blockquote><p>&ldquo;${text}&rdquo;</p></blockquote></div></figure>`;const BM_ACTS=["We started with one app that gave the mom and her partner different screens.","We interviewed 6 moms and 1 partner. The partner already felt involved. The moms wanted someone to talk to.","So Bump became a community for each week of pregnancy. Everyone at the same week sees the same posts."];const BM_ROUNDS=["Realistic","Kawaii","Matte toy","Peach lump","Final"];const BM_CLIPS=[["start","plus","Start","Onboarding: choosing IVF, the transfer date, a name, then the week 12 reveal"],["log","face-glowing","Log today","Logging today: a mood face, symptoms and a scan photo, then the insights"],["dial","calendar","Week dial","The week dial: spinning ahead to week 24, then back to week 12"],["post","camera","Post","Reading the week 12 feed, then posting with two photos"]];const BM_FIXES=[["post","calm","I wish I could add photos to my post.","Posts can now have up to 4 photos."],["log","tired","I didn&rsquo;t know what the three bars were for, especially the last one.","They show sleep, energy and appetite. Each now has its name beside it, and appetite has a new icon."],["week","anxious","It took so many taps to get to another week.","Now you turn a dial to get to any week."]];function bumpStoryHTML(w){const sec=(label,head,words,media)=>`<section class="bm-sec">
    <h2${label?` data-stop="${label==="Final video"?"film":label.toLowerCase()}" data-label="${label}"`:""}>${head}</h2>
    ${words?`<div class="bm-words"><p>${words}</p></div>`:""}${media}</section>`;return`<div class="bms story">
  ${caseHeadHTML({heroLabel:"Bump",hero:`<video class="bm-hero" data-src="${BM}rec/teaser.mp4" data-poster="${BM}rec/teaser.webp" muted loop playsinline preload="none" aria-label="The Bump teaser: clay mood faces, the clay baby growing week by week, posts from people at the same week, then the Bump logo"></video>`,icon:`${BM}icon-512.webp`,wordmark:`${BM}wordmark.webp`,word:[.012,.768,1.08],name:w.name,tagline:"A pregnancy app where you meet people at the same week as you.",problem:"Pregnant people want to talk with others at the same stage, but forums mix every stage together.",solution:"A pregnancy community sorted by your exact week.",stats:[["22","prototype versions"],["24","hi-fi screens"],["3","screens fixed after testing"]],summary:"Bump is our group final for UX Design Studio at NYU, made by a team of three in fall 2026. I came up with the idea for a pregnancy app, ran the competitive analysis, made the branding, and built the clickable prototype we used in usability tests.",marks:["mixed","people"],accent:BMK.clay,night:{wordmark:`${BM}wordmark-night.webp`},meta:{role:"Idea, research, branding, prototype",timeline:"Fall 2026, 12 weeks",platform:"iOS app concept",tools:[["Figma",BM_TOOL.figma],["Claude Code",PG_TOOL["Claude Code"]]]}})}
  ${sec("Research","Every app gave the same articles and tips.","I audited 9 pregnancy apps.",`<div class="bm-card bm-rise"><ul class="bm-audit" aria-label="Features across 9 pregnancy apps">${BM_AUDIT.map(([t,has])=>`<li><span class="t">${t}</span><span class="d">${has.map((x,i)=>bmImg("apps/app-"+(i+1),120,120,BM_APPS[i]+(x?" has it":" does not"),x?"":"no",` title="${BM_APPS[i]}"`)).join("")}</span><b>${has.reduce((a,b)=>a+b,0)}/9</b></li>`).join("")}</ul></div>`)}
  ${sec("","Interviews made us drop our first idea, an app for couples.","",`<div class="bm-pivot"><div class="cv-lot bm-film-box bm-phones" data-gs="bm:phones" role="img" aria-label="Low-fi phones. One app asks who you are. The mom gets a warm screen of faces, how are you feeling; the partner gets a cool list, today&rsquo;s one thing, run Nari a warm bath. Then Hara, a mom, says: a partner app wouldn&rsquo;t add anything, and the partner&rsquo;s phone leaves. She says: I want to talk with someone who has done that. Three moms at week 19, day 1 now have the very same screen: one posts, anyone else up at 3 am, and the other two answer, me too, every night"></div>
    <ol class="bm-acts">${BM_ACTS.map((t,i)=>`<li>${bmImg("clay/num-"+(i+1),80,96,String(i+1),"bm-num")}<p>${t}</p></li>`).join("")}</ol></div>`)}
  ${sec("Branding","I gave Bump a clay look so it feels alive and cute.","",`<div class="bm-vs bm-rise" data-own-motion>
      <figure><span class="bm-crossed">${BM_APPS.map((a,i)=>`<span class="bm-ico">${bmImg("apps/app-"+(i+1),120,120,a,"",` title="${a}"`)}</span>`).join("")}</span><figcaption>Other pregnancy apps are mostly pink and purple.</figcaption></figure>
      <figure><span class="bm-faces">${["glowing","calm","meh","tired","anxious"].map(f=>bmImg("clay/face-"+f,217,205,"","",' aria-hidden="true"')).join("")}</span><figcaption>In Bump, you pick a clay face to log your mood.</figcaption></figure>
    </div>
    ${bmImg("brand/moodboard",1550,300,"The mood board: clay vessels and figures, hands shaping clay, soft light on pregnant bellies","bm-pic")}
    <div class="bm-pair">${bmImg("brand/baby-growth",1640,1120,"The clay baby at weeks 8, 12, 20, 28 and 36","bm-pic")}${bmImg("brand/icon-set",1660,1120,"The 26 clay icons the app uses","bm-pic")}</div>
    <div class="bm-rise" data-own-motion><p class="bm-cap bm-cap-top">The baby took 5 rounds to look cute.</p><ul class="bm-rounds" aria-label="The five rounds of the clay baby">${BM_ROUNDS.map((t,i)=>`<li${i===4?' class="now"':""}><i>${bmImg("clay/round-"+(i+1),600,400,t+" baby")}</i>${t}</li>`).join("")}</ul></div>`)}
  ${sec("Prototype","Every screen works, so we could test it.","I built the hi-fi prototype in code so testers could tap through each task.",`<ul class="bm-row bm-clips">${BM_CLIPS.map(([n,ic,t,alt])=>`<li>${bmRec(n,alt)}<span class="bm-lab">${bmIc(ic)}${t}</span></li>`).join("")}</ul>`)}
  ${sec("","We tested the prototype with 9 people and changed 3 screens.","",`<ul class="bm-sessions" aria-label="Usability test sessions over video calls">${[1,2,3,4].map(i=>`<li>${bmImg("testing/sessions/s"+i,1400,825,"A usability test session over a video call: the prototype shared on screen, the tester and Kia beside it")}</li>`).join("")}</ul>
    <ul class="bm-fixes" data-own-motion>${BM_FIXES.map(([f,face,said,did])=>`<li class="bm-rise"><div class="bm-fix">${bmSay(said,"",face)}<p class="bm-did">${did}</p></div>
      <div class="bm-row"><div><span>Before</span>${bmPhone("testing/before-"+f,"Before. A tester: "+said)}</div><div><span>After</span>${bmPhone("testing/after-"+f,"After: "+did)}</div></div></li>`).join("")}</ul>`)}
  ${sec("Final video","The final prototype, after testing.","",bmPlayerHTML())}
  ${caseEndHTML({stop:"lessons",accent:BMK.clay,learned:[["The research proved me wrong.","The app for couples was my idea, and the interviews showed partners didn&rsquo;t need it."],["The bars I thought were obvious needed words.","Testers couldn&rsquo;t tell what the three bars in a log measured, so each one got a label."]],more:[["More words for who you are.",'Now you can pick Mom, Mama, Parent or your own word. I&rsquo;d add Papa, Partner, <span class="bm-nw">Co-parent</span> and Surrogate.'],["A home-screen widget.","Week 12, Day 3 and who&rsquo;s here today."],["An Apple Watch version.","Your week and a quick &ldquo;How are you?&rdquo; on the wrist."]]})}
  <div class="bm-next">${caseNextHTML(w)}</div>
</div>`}
