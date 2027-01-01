const IQ="assets/work/inquirer/";const IQK={ink:"#222222",blue:"#1A6AFF",blueN:"#6E9BFF",lime:"#D5FA5D",paper:"#F7F6F2",strip:"linear-gradient(90deg,#F7CB56,#EA392E 19%,#DF94BD 41%,#3B5CC8 59%,#1851CF)"};const IQ_IC={food:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M216,40V224a8,8,0,0,1-16,0V176H152a8,8,0,0,1-8-8,268.75,268.75,0,0,1,7.22-56.88c9.78-40.49,28.32-67.63,53.63-78.47A8,8,0,0,1,216,40Zm-96.11-1.31a8,8,0,1,0-15.78,2.63L111.89,88H88V40a8,8,0,0,0-16,0V88H48.11l7.78-46.68a8,8,0,1,0-15.78-2.63l-8,48A8.17,8.17,0,0,0,32,88a48.07,48.07,0,0,0,40,47.32V224a8,8,0,0,0,16,0V135.32A48.07,48.07,0,0,0,128,88a8.17,8.17,0,0,0-.11-1.31Z"/></svg>',events:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32Zm0,48H48V48H72v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24Z"/></svg>',map:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M228.92,49.69a8,8,0,0,0-6.86-1.45L160.93,63.52,99.58,32.84a8,8,0,0,0-5.52-.6l-64,16A8,8,0,0,0,24,56V200a8,8,0,0,0,9.94,7.76l61.13-15.28,61.35,30.68A8.15,8.15,0,0,0,160,224a8,8,0,0,0,1.94-.24l64-16A8,8,0,0,0,232,200V56A8,8,0,0,0,228.92,49.69ZM96,176a8,8,0,0,0-1.94.24L40,189.75V62.25L95.07,48.48l.93.46Zm120,17.75-55.07,13.77-.93-.46V80a8,8,0,0,0,1.94-.23L216,66.25Z"/></svg>',forums:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M232,96a16,16,0,0,0-16-16H184V48a16,16,0,0,0-16-16H40A16,16,0,0,0,24,48V176a8,8,0,0,0,13,6.22L72,154V184a16,16,0,0,0,16,16h93.59L219,230.22a8,8,0,0,0,5,1.78,8,8,0,0,0,8-8Zm-42.55,89.78a8,8,0,0,0-5-1.78H88V152h80a16,16,0,0,0,16-16V96h32V207.25Z"/></svg>',pin:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M128,16a88.1,88.1,0,0,0-88,88c0,75.3,80,132.17,83.41,134.55a8,8,0,0,0,9.18,0C136,236.17,216,179.3,216,104A88.1,88.1,0,0,0,128,16Zm0,56a32,32,0,1,1-32,32A32,32,0,0,1,128,72Z"/></svg>',user:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M230.93,220a8,8,0,0,1-6.93,4H32a8,8,0,0,1-6.92-12c15.23-26.33,38.7-45.21,66.09-54.16a72,72,0,1,1,73.66,0c27.39,8.95,50.86,27.83,66.09,54.16A8,8,0,0,1,230.93,220Z"/></svg>'};const IQ_IDEAS=[["kia","Local on the App"],["zoe","Content discovery and reading"],["amanda","Community engagement"],["lindsay","Personal reading and saved content"],["clara","Engaging Gen Z through games"]];const IQ_TEAM={zoe:"Zo&euml;",amanda:"Amanda",lindsay:"Lindsay",clara:"Clara",kia:"Kia"};const IQ_DIRS=[["lindsay","A","Lindsay&rsquo;s direction: a Vicinity card in The Latest, a show and two dinner spots nearby tonight"],["amanda","A","Amanda&rsquo;s direction: Fishtown&rsquo;s events on a map, with list and map views and date filters"],["zoe","A","Zo&euml;&rsquo;s direction: a lock-screen reminder for an event marked Interested"],["clara","B","Clara&rsquo;s direction: a Local tab with Fishtown&rsquo;s news and events, and a map of what&rsquo;s near you"],["kia","B","Kia&rsquo;s direction: a map of the week&rsquo;s events and places to eat, an event saved from it"]];const IQ_SURVEY=[["food",68,"Food guides"],["events",59,"Events"],["map",57,"Maps"],["forums",49,"Forums"]];(function(){const css=`
  .iqs.story{--gut:116px;--s-tight:12px;--s-head:16px;--s-block:48px;--s-chapter:96px;--s-part:160px;--iq-acc:${IQK.blue};
    position:relative;box-sizing:content-box;max-width:1100px;margin-left:auto;margin-right:auto;padding-left:var(--gut);padding-bottom:22vh}
  .iqs.story > *{margin-top:0}
  .iqs.story > .iq-sec{margin-top:var(--s-part)}
  .iqs.story > .iq-sec + .iq-sec,.iqs.story > .iq-next{margin-top:var(--s-chapter)}
  .iqs.story > .case-end{margin-top:var(--s-part)}
  /* the hero: the presentation's 18 s opener (Kia's pick) */
  .room .case-hero video.iq-hero{aspect-ratio:16/9;object-fit:cover;background:#F1F0EC}
  /* a chapter: the Inquirer's rainbow strip, short, over its heading (as under its own section titles), a sentence or
     two, then the pictures; the one-word name lives only in the nav */
  .room .iqs .iq-sec h2{margin:0 0 var(--s-head)}
  .room .iqs .iq-sec h2::before{content:'';display:block;width:44px;height:4px;border-radius:2px;margin-bottom:var(--s-head);background:${IQK.strip}}
  .room .iq-words p{margin:0;font-size:17px;line-height:1.6;max-width:44em}
  .room .iq-words p + p{margin-top:var(--s-tight)}
  .iqs h2,.iqs dd,.iqs .case-card b,.iqs p.big{text-wrap:balance}
  .iqs p,.iqs li{text-wrap:pretty}
  .iqs .iq-sec > * + *:not(.iq-words),.iqs .iq-sec > .iq-ask{margin-top:var(--s-block)}
  .iqs .iq-sec > .iq-ask + *{margin-top:var(--s-head)}   /* the survey's question belongs to its cards */
  /* a phone screen: rounded like an iPhone, a thin ink bezel so white screens read on the page */
  .iq-phone{display:block;width:100%;height:auto;aspect-ratio:393/852;object-fit:cover;object-position:top;border-radius:13.8% / 6.4%;
    background:${IQK.paper};box-shadow:0 0 0 var(--iq-bz,5px) ${IQK.ink}}
  .iq-lab{display:block;margin-top:var(--s-head);font:600 13px/1.4 var(--sans);color:var(--ink-muted);text-align:center;text-wrap:balance}
  .iq-lab b{display:block;margin-bottom:2px;font:400 21px/1.2 var(--display);letter-spacing:-.01em;color:var(--bg)}
  .iq-row{display:grid;gap:var(--s-block);margin:0;padding:0;list-style:none}
  .iq-row > li{margin:0;min-width:0}
  .iq-row.c2{grid-template-columns:repeat(2,minmax(0,1fr));max-width:640px;margin-left:auto;margin-right:auto}
  .iq-row.c3{grid-template-columns:repeat(3,minmax(0,1fr))}
  /* Brief: five ideas as chips, each with its pitcher's face; his, the one picked, lit in the Inquirer's blue */
  .iq-ideas{display:flex;flex-wrap:wrap;align-items:center;gap:var(--s-tight);margin:0;padding:0;list-style:none}
  .iq-ideas li{display:flex;align-items:center;gap:10px;margin:0;padding:6px 18px 6px 6px;border-radius:999px;background:#fff;
    font:500 15px/1.2 var(--sans);color:var(--ink-muted)}
  .iq-ideas .iq-face{width:32px;height:32px}
  .iq-ideas li.on{padding:8px 22px 8px 8px;background:${IQK.blue};color:#fff;font-size:17px;font-weight:600}
  .iq-ideas li.on .iq-face{width:40px;height:40px;box-shadow:0 0 0 2px #fff}
  /* Research: the survey as pictures (round 4). Four shares as rings on a white card, each with its icon inside, and the
     map answer on a blue card of its own, a big number. The two cards stand at one height, flush with the page's edges */
  .iq-survey{display:grid;grid-template-columns:minmax(0,3fr) minmax(0,1fr);gap:var(--s-head)}
  .iq-card{border-radius:24px;background:#fff;padding:var(--s-block)}
  .iq-rings{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:var(--s-block);align-items:center;margin:0;padding:var(--s-block);list-style:none}
  .iq-rings li{margin:0;min-width:0;text-align:center}
  .iq-ring{position:relative;display:block;width:min(100%,132px);margin:0 auto var(--s-head);color:${IQK.blue}}
  .iq-ring > svg{display:block;width:100%;height:auto;transform:rotate(-90deg)}
  .iq-ring circle{fill:none;stroke:#ECEAE4;stroke-width:9}
  .iq-ring circle.v{stroke:currentColor;stroke-linecap:round;stroke-dasharray:var(--v) 100;transition:stroke-dasharray .8s cubic-bezier(.12,.23,.5,1)}
  .iq-rise:not(.seen) .iq-ring circle.v{stroke-dasharray:0 100;stroke-linecap:butt}
  .iq-card b[data-n]{transition:opacity .2s ease}
  .iq-card.iq-rise:not(.seen) b[data-n]{opacity:0}
  .iq-ring i{position:absolute;inset:0;margin:auto;width:32%;height:32%}
  .iq-ring i svg,.iq-map i svg{display:block;width:100%;height:100%}
  .iq-rings b,.iq-map b{display:block;font:400 40px/1 var(--display);font-variant-numeric:tabular-nums;letter-spacing:-.02em;color:var(--bg)}
  .iq-rings span.t,.iq-map span{display:block;margin-top:8px;font:500 15px/1.3 var(--sans);color:var(--ink-muted);text-wrap:balance}
  .iq-map{display:flex;flex-direction:column;align-items:center;justify-content:center;margin:0;text-align:center;background:${IQK.blue}}
  .iq-map i{width:56px;height:56px;margin-bottom:var(--s-head);color:#fff}
  .iq-map b{font-size:64px;color:#fff}
  .iq-map span{color:#fff}
  /* what people said: a plain person mark and the words in a white bubble, no names (round 3) */
  .iq-heard{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--s-block)}
  .iq-say{display:flex;align-items:flex-end;gap:var(--s-tight);margin:0;min-width:0}
  .iq-say > i{flex:none;display:grid;place-items:center;width:40px;height:40px;margin-bottom:2px;border-radius:50%;background:${IQK.blue};
    color:#fff;font:700 15px/1 var(--sans);font-style:normal}
  .iq-say div{flex:1;min-width:0}
  .iq-say figcaption{margin:0 0 6px 4px;font:600 13px/1.2 var(--sans);color:var(--ink-muted)}
  .iq-say blockquote{margin:0;padding:16px 20px;border-radius:22px 22px 22px 6px;background:#fff}
  .iqs .iq-say p{margin:0;max-width:none;font:400 21px/1.4 var(--display);letter-spacing:-.005em;color:var(--bg)}
  /* Testing: the change list as it came out of the 26 sessions and after we sorted it (the deck's two images, slide 42),
     side by side at one height, then each fix down the middle: a tester's words, the change, before and after (round 4) */
  .iq-pic{display:block;width:100%;height:auto;border-radius:12px;background:#fff}
  .iq-lists{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--s-block);align-items:start;margin:0;padding:0;list-style:none}
  .iq-lists li{margin:0;min-width:0}
  /* both lists are the same sheet cropped to the same shape, so they stand at one height; the slide's marker dots are drawn
     here, in the gap beside their rows */
  .iq-marks{position:relative;display:block}
  .iq-marks i{position:absolute;left:-1.9%;top:var(--y);width:3.4%;aspect-ratio:1;border-radius:50%;background:#FBB013;transform:translate(-50%,-50%)}
  .iq-marks i.g{background:#18FB1C}
  .iq-tag{display:block;margin-bottom:var(--s-tight);font:600 13px/1.3 var(--sans);color:var(--ink-muted)}
  .iq-fixes{display:grid;gap:var(--s-chapter);margin:0;padding:0;list-style:none}
  .iq-fixes > li{display:flex;flex-direction:column;align-items:center;gap:var(--s-block);margin:0;min-width:0}
  .iq-fix{display:flex;flex-direction:column;align-items:center;gap:var(--s-block);text-align:center}
  .iq-fix .iq-say{position:relative;left:-26px;max-width:560px;text-align:left}   /* the bubble itself on the middle line, its mark hanging left */
  .iq-fix h3{margin:0;font:400 24px/1.3 var(--display);letter-spacing:-.01em;color:var(--ink);text-wrap:balance}
  .iq-fixes .iq-row{grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--s-block);width:min(100%,568px)}
  .iq-sec.fun .iq-tag{text-align:center}
  .iq-sec.fun .iq-words p{text-wrap:balance}
  /* faces: round crops of the team's photos; in a stack they overlap, each ringed in white to keep them apart */
  .iq-face{display:block;flex:none;width:40px;height:40px;border-radius:50%;object-fit:cover;background:#E2E0D8}
  .iq-faces{display:flex;flex:none;align-items:center}
  .iq-faces .iq-face{box-shadow:0 0 0 3px #fff}
  .iq-faces .iq-face + .iq-face{margin-left:-10px}
  /* the middle as an hourglass: five directions narrow to versions A and B, the two narrow to one final. Its three
     chapters are centred, the phones sit on one five-column grid (A under the middle of its three, B under its two),
     and the lines between them are drawn by inqLines once the phones have their places */
  .iq-sec.fun > h2,.iq-sec.fun > .iq-words{text-align:center}
  .room .iqs .iq-sec.fun h2::before{margin-left:auto;margin-right:auto}
  .iq-sec.fun .iq-words p{margin-left:auto;margin-right:auto;max-width:36em}
  .iq-tree > *{margin:0}
  .iq-five,.iq-two{--iq-col:24px;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));column-gap:var(--iq-col);margin:0;padding:0;list-style:none}
  .iq-five > li,.iq-two > li{margin:0;min-width:0}
  .iq-who{display:flex;flex-direction:column;align-items:center;gap:8px;margin-bottom:var(--s-head);font:600 13px/1.2 var(--sans);color:var(--ink-muted)}
  .iq-who .iq-face{width:36px;height:36px}
  .iq-five > li.me .iq-who{color:${IQK.blue}}
  .iq-five > li.me .iq-face{box-shadow:0 0 0 3px ${IQK.blue}}
  .iq-five > li.me .iq-phone,.iq-two > li.me .iq-phone{box-shadow:0 0 0 var(--iq-bz,5px) ${IQK.blue}}
  .iq-two > li{display:flex;flex-direction:column;align-items:center}
  .iq-two > li:first-child{grid-column:1 / 4}
  .iq-two > li:last-child{grid-column:4 / 6}
  .iq-two .iq-phone{width:min(100%,260px)}
  .iq-lines{display:block;width:100%;height:var(--s-chapter);overflow:visible}
  .iq-lines path{fill:none;stroke:#D3D0C7;stroke-width:3;stroke-linecap:round}
  .iq-lines path.me{stroke:${IQK.blue};stroke-width:4.5}
  /* round 3: one pair only. Its lines run down both sides of Testing (padded to make room) and end on A and B in
     the drawing above the film, drawn by inqRails in one svg laid over the page */
  .iqs.story{--iq-rail:64px}
  .iq-sec.neck,.iq-sec.end > h2,.iq-sec.end > .iq-words{padding-left:var(--iq-rail);padding-right:var(--iq-rail)}
  .iq-rails{position:absolute;left:0;top:0;overflow:visible;pointer-events:none}
  .iq-rails path{fill:none;stroke:#D3D0C7;stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
  .iq-rails path.me{stroke:${IQK.blue};stroke-width:4.5}
  .room .iqs .iq-sec.end > #iq-film{margin-top:var(--s-chapter)}
  /* the person mark (interviewees and the anonymous testing panel alike) */
  .iq-say > i.rd{background:#E2E0D8;color:rgba(14,16,17,.45)}
  .iq-say > i.rd svg{width:20px;height:20px}
  /* the "on this page" nav, pinned in the gutter: a grey track, the part read filled with the Inquirer's strip, a blue
     map pin riding it; each name is the button */
  .iq-nav{position:absolute;top:0;z-index:5;pointer-events:none}
  .iq-thread{position:absolute;left:0;top:0;overflow:visible;pointer-events:none}
  .iq-nav .iq-jump{position:absolute;left:0;display:flex;align-items:center;width:auto;margin:0;padding:0 8px 0 30px;border:0;border-radius:8px;
    background:none;cursor:pointer;pointer-events:auto;white-space:nowrap}
  .iq-nav .iq-jump span{pointer-events:none;font:600 12px/1 var(--sans);letter-spacing:.06em;text-transform:uppercase;color:var(--ink-muted);opacity:.5;
    transition:color .2s ease,opacity .2s ease,font-size .2s ease}
  .iq-nav .iq-jump:hover span,.iq-nav .iq-jump:focus-visible span,.iq-nav .iq-jump.cur span{font-size:13px;color:var(--bg);opacity:1}
  .iq-nav .iq-jump.cur span{font-weight:700}
  .iq-nav .iq-jump:focus-visible{outline:2px solid ${IQK.blue};outline-offset:2px}
  .iq-nav.narrow .iq-jump{width:100%;padding:0}
  .iq-nav.narrow .iq-jump span{display:none}
  .iq-nav.narrow{display:none}
  @container (max-width: 980px){
    .iq-survey{grid-template-columns:1fr}
  }
  @container (max-width: 760px){
    .iqs.story{--gut:4px;--s-head:12px;--s-block:32px;--s-chapter:64px;--s-part:96px}
    .room .iqs .iq-sec h2{font-size:23px}
    .room .iq-words p{font-size:16px}
    .iq-ideas li{gap:8px;padding:4px 14px 4px 4px;font-size:14px}
    .iq-ideas .iq-face{width:26px;height:26px}
    .iq-ideas li.on{padding:6px 16px 6px 6px;font-size:15px}
    .iq-ideas li.on .iq-face{width:32px;height:32px}
    .iq-row.c3{gap:var(--s-head)}
    .iq-lab{font-size:12px}
    .iq-lab b{font-size:17px}
    .iq-heard{grid-template-columns:1fr;gap:var(--s-head)}
    .iqs .iq-say p{font-size:17px}
    .iq-say > i{width:34px;height:34px;font-size:13px}
    .iq-card{padding:24px 18px;border-radius:16px}
    .iq-rings{grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--s-block) var(--s-head)}
    .iq-ring{width:min(100%,104px)}
    .iq-rings b{font-size:32px}
    .iq-map b{font-size:56px}
    .iq-fix h3{font-size:20px}
    .iq-lists{gap:var(--s-head)}
    .iq-fix .iq-say{left:0}
    .iq-say br{display:none}
    .iq-fixes .iq-row{gap:var(--s-head)}
    .iq-pic{border-radius:16px}
    .iqs.story{--iq-bz:3px}
    .iq-five,.iq-two{--iq-col:10px;--iq-bz:2px}
    .iq-who{gap:6px;margin-bottom:var(--s-tight);font-size:11px}
    .iq-who .iq-face{width:24px;height:24px}
    /* A's column is wider than B's (three of the five to two), so its share is cut to match: the two stand at one size */
    .iq-two .iq-phone{width:min(100%,220px)}
    .iq-two > li:first-child .iq-phone{width:min(65.5%,220px)}
    .iq-lines path,.iq-rails path{stroke-width:2.25}
    .iq-lines path.me,.iq-rails path.me{stroke-width:3.5}
    .iqs.story{--iq-rail:24px}
  }
  :root[data-theme="night"] .iqs{--iq-acc:${IQK.blueN}}
  :root[data-theme="night"] .iq-say blockquote,:root[data-theme="night"] .iq-card,
  :root[data-theme="night"] .iq-ideas li{background:var(--surface)}
  :root[data-theme="night"] .iq-ideas li.on{background:${IQK.blue};color:#fff}
  :root[data-theme="night"] .iq-ring{color:${IQK.blueN}}
  :root[data-theme="night"] .iq-ring circle:not(.v){stroke:rgba(255,255,255,.1)}
  :root[data-theme="night"] .iq-card.iq-map{background:${IQK.blue}}
  :root[data-theme="night"] .iq-phone{box-shadow:0 0 0 var(--iq-bz,5px) #6B6E75}
  :root[data-theme="night"] .iq-five > li.me .iq-phone,:root[data-theme="night"] .iq-two > li.me .iq-phone{box-shadow:0 0 0 var(--iq-bz,5px) ${IQK.blueN}}
  :root[data-theme="night"] .iq-five > li.me .iq-who{color:${IQK.blueN}}
  :root[data-theme="night"] .iq-faces .iq-face{box-shadow:0 0 0 3px #26292B}
  :root[data-theme="night"] .iq-five > li.me .iq-face{box-shadow:0 0 0 3px ${IQK.blueN}}
  :root[data-theme="night"] .iq-lines path,:root[data-theme="night"] .iq-rails path{stroke:rgba(255,255,255,.2)}
  :root[data-theme="night"] .iq-lines path.me,:root[data-theme="night"] .iq-rails path.me{stroke:${IQK.blueN}}
  :root[data-theme="night"] .iq-say > i.rd{background:rgba(255,255,255,.12);color:rgba(255,255,255,.6)}
  /* choreography (Kia, 2026-12-21, round 5; the plan he picked). pool-motion fades whole blocks in; the ones marked
     data-own-motion play their own entrance instead, once, on the site's curve: .in when a block's top is 12% into the
     window, .seen when a third of it is. Every fill is backwards, so the page's own values rule once an entrance is over.
     Ideas: five white chips arrive together, then his turns blue (it was the one picked). Survey: rings and numbers fill
     as one, the map answer last. Bubbles arrive like messages. Directions: a wave left to right, his last; the lines
     are drawn by the scroll (inqDraw) and A and B come in when the lines reach them (.iq-gate), as the film does.
     Change lists: the right one starts as the full list, the rows we left fade, the dots pop in. A fix: the words, the
     change, then before and after */
  .iqs{--iq-ease:cubic-bezier(.12,.23,.5,1);--iq-out:cubic-bezier(.23,1,.32,1)}
  @keyframes iqUp{from{opacity:0;transform:translateY(var(--iq-y,16px))}}
  @keyframes iqMsg{from{opacity:0;transform:translateY(12px) scale(.95)}}
  @keyframes iqPick{from{background-color:var(--iq-chip,#fff);color:var(--ink-muted)}40%{color:var(--bg)}60%{color:#fff}}   /* its words flip to white only once the blue is deep enough to carry them */
  @keyframes iqFace{from{scale:.8}60%{scale:1.1}}
  @keyframes iqDot{from{opacity:0;scale:.4}70%{opacity:1;scale:1.15}}
  .iq-ideas.iq-rise:not(.in) li,.iq-card.iq-rise:not(.in),.iq-heard.iq-rise:not(.in) > *,.iq-five.iq-rise:not(.in) > li,
  .iq-lists.iq-rise:not(.in) > li,.iq-fix.iq-rise:not(.in) > *,.iq-pair.iq-rise:not(.in) > *,.iq-gate:not(.in){opacity:0}
  .iq-ideas.in li,.iq-card.in,.iq-lists.in > li{animation:iqUp .5s var(--iq-ease) backwards}
  .iq-map.in,.iq-lists.in > li + li{animation-delay:.08s}
  .iq-ideas.iq-rise:not(.seen) li.on{background:var(--iq-chip,#fff);color:var(--ink-muted)}
  .iq-ideas.seen li.on{animation:iqUp .5s var(--iq-ease) backwards,iqPick .35s ease .6s backwards}
  .iq-ideas.seen li.on .iq-face{animation:iqFace .45s var(--iq-ease) .6s backwards}
  .iq-rings li:nth-child(2) circle.v{transition-delay:.09s}
  .iq-rings li:nth-child(3) circle.v{transition-delay:.16s}
  .iq-rings li:nth-child(4) circle.v{transition-delay:.21s}
  .iq-heard.in .iq-say,.iq-fix.in .iq-say{transform-origin:20px 100%;animation:iqMsg .45s var(--iq-ease) backwards}
  .iq-heard.in .iq-say + .iq-say{animation-delay:.22s}
  .iq-five.in > li{--iq-y:24px;animation:iqUp .55s var(--iq-ease) backwards}
  .iq-five.in > li:nth-child(2){animation-delay:.09s}
  .iq-five.in > li:nth-child(3){animation-delay:.16s}
  .iq-five.in > li:nth-child(4){animation-delay:.21s}
  .iq-five.in > li.me{--iq-y:32px;animation-duration:.65s;animation-delay:.32s}
  .iq-gate.in{--iq-y:24px;animation:iqUp .55s var(--iq-ease) backwards}
  .iq-gate.in + .iq-gate.in{animation-delay:.08s}
  .iq-veil{position:absolute;inset:0;opacity:0;transition:opacity .7s ease .35s}
  .iq-lists.iq-rise:not(.seen) .iq-veil{opacity:1}
  .iq-lists.iq-rise:not(.seen) .iq-marks i{opacity:0}
  .iq-lists.seen .iq-marks i{animation:iqDot .32s var(--iq-ease) var(--d) backwards}
  .iq-fix.in h3{animation:iqUp .5s var(--iq-ease) .14s backwards}
  .iq-pair.in > *{--iq-y:24px;animation:iqUp .5s var(--iq-ease) backwards}
  .iq-pair.in > * + *{animation-delay:.16s}
  /* the strip over a heading is drawn, from the left, or from the middle where the chapter is centred */
  .room .iqs .iq-sec h2::before{transform-origin:0 50%;transition:transform .6s var(--iq-ease) .1s}
  .room .iqs .iq-sec.fun h2::before{transform-origin:50% 50%}
  .room .iqs .iq-sec h2.iq-rise:not(.in)::before{transform:scaleX(0)}
  /* pointing at a phone in the tree lights its own path: the phone, its line, the version it went into */
  .iq-tree li > *,.iq-tree path{transition:opacity .2s ease}   /* on what's inside: the phone's own opacity belongs to its entrance */
  .iq-tree[data-hov] li:not(.hit) > *,.iq-tree[data-hov] path:not(.hit){opacity:.3}
  .iq-rails{will-change:transform}
  :root[data-theme="night"] .iq-thread stop:nth-child(n+4){stop-color:${IQK.blueN}}
  :root[data-theme="night"] .iqs{--iq-chip:var(--surface)}
  @media (prefers-reduced-motion: reduce){ .iqs .iq-rise,.iqs .iq-rise *,.iqs .iq-gate,.iqs h2::before{animation:none !important;transition:none !important} }`;const st=document.createElement("style");st.textContent=css;document.head.appendChild(st)})();let IQT=null;function inqThreadLayout(){const iqs=document.querySelector(".iqs.story");if(!iqs)return;if(VIEW.room===ROOMS.inquirer)inqRiseWatch(iqs);inqLines(iqs);if(!iqs._ro&&"ResizeObserver"in window){let h=iqs.offsetHeight;iqs._ro=new ResizeObserver(()=>{if(Math.abs(iqs.offsetHeight-h)>1){h=iqs.offsetHeight;requestAnimationFrame(inqThreadLayout)}});iqs._ro.observe(iqs)}const room=iqs.closest(".room"),gut=parseFloat(getComputedStyle(iqs).paddingLeft)||0;if(!room)return;if(gut<20){room.querySelector(".iq-nav")?.classList.add("narrow");return}const cr=iqs.getBoundingClientRect(),k=cr.height/Math.max(1,iqs.offsetHeight)||1;const stops=[...iqs.querySelectorAll("[data-stop]")].map(el=>{const r=el.getBoundingClientRect();return{el,y:(r.top-cr.top+r.height/2)/k}});if(stops.length<2)return;let nav=room.querySelector(".iq-nav");if(!nav){nav=document.createElement("nav");nav.className="iq-nav";nav.setAttribute("aria-label","On this page");room.appendChild(nav)}const rr=room.getBoundingClientRect(),kr=rr.width/Math.max(1,room.offsetWidth)||1;const H=room.offsetHeight,narrow=gut<60,gx=narrow?gut/2:14,P=narrow?28:32,rr2=narrow?9:11;const span=Math.min(H-120,(stops.length-1)*P),y0=(H-span)/2;const ys=stops.map((s,i)=>y0+span*i/(stops.length-1)),yN=ys[ys.length-1];nav.style.left=((cr.left-rr.left)/kr).toFixed(1)+"px";nav.style.width=gut+"px";nav.style.height=H+"px";const navL=narrow?null:caseNavLeft(room,gx-rr2);if(navL==null)nav.style.removeProperty("left"),nav.style.left=((cr.left-rr.left)/kr).toFixed(1)+"px";else nav.style.setProperty("left",navL.toFixed(1)+"px","important");nav.classList.toggle("narrow",narrow);const lab=s=>s.el.dataset.label||(s.el.textContent||"").trim();const full=s=>(s.el.dataset.full||s.el.textContent||"").trim();const had=nav.contains(document.activeElement)?+document.activeElement.dataset.i:-1;const pw=2*rr2+2;nav.innerHTML=`<svg class="iq-thread" width="${gut}" height="${H}" viewBox="0 0 ${gut} ${H}" aria-hidden="true">
    <defs><linearGradient id="iq-nav-g" gradientUnits="userSpaceOnUse" x1="0" y1="${ys[0].toFixed(1)}" x2="0" y2="${yN.toFixed(1)}">
      <stop offset="0" stop-color="#F7CB56"/><stop offset=".19" stop-color="#EA392E"/><stop offset=".41" stop-color="#DF94BD"/>
      <stop offset=".59" stop-color="#3B5CC8"/><stop offset="1" stop-color="#1851CF"/></linearGradient></defs>
    <line x1="${gx}" y1="${ys[0].toFixed(1)}" x2="${gx}" y2="${yN.toFixed(1)}" stroke="#E2E0D8" stroke-width="3" stroke-linecap="round"/>
    <line class="fill" x1="${gx}" y1="${ys[0].toFixed(1)}" x2="${gx}" y2="${ys[0].toFixed(1)}" stroke="url(#iq-nav-g)" stroke-width="3" stroke-linecap="round"/>
    <g class="runner"><circle r="${(rr2*.55).toFixed(1)}" fill="#fff" stroke="${IQK.blue}" stroke-width="2.5"/>
      <svg x="${(-pw/2).toFixed(1)}" y="${(-pw*1.02).toFixed(1)}" width="${pw}" height="${pw}" viewBox="0 0 256 256" style="color:${IQK.blue};overflow:visible">${IQ_IC.pin.replace(/^<svg[^>]*>|<\/svg>$/g,"").replace("<path ",'<path fill="currentColor" stroke="#fff" stroke-width="14" ')}</svg></g></svg>
    ${stops.map((s,i)=>`<button type="button" class="iq-jump" data-i="${i}"${s.el.dataset.stop==="film"?" data-film":""} style="top:${(ys[i]-P/2).toFixed(1)}px;height:${P}px;padding-left:${narrow?0:gx+16}px" aria-label="${esc(lab(s))}: ${esc(full(s))}"><span>${esc(lab(s))}</span></button>`).join("")}`;if(!narrow&&Math.max(...[...nav.querySelectorAll(".iq-jump span")].map(e=>e.getBoundingClientRect().right))>cr.left+(gut-8)*k)nav.classList.add("narrow");nav.onclick=e=>{const b=e.target.closest(".iq-jump");if(!b)return;inqJumpTo(stops[+b.dataset.i].el);if(IQT&&typeof VIEW==="object")IQT.pin={i:+b.dataset.i,t:VIEW.target}};const pin=IQT&&IQT.pin;IQT={iqs,nav,pin,stops:stops.map((s,i)=>({y:s.y,ny:ys[i]})),f:-1,gx,fill:nav.querySelector(".fill"),runner:nav.querySelector(".runner"),btns:[...nav.querySelectorAll(".iq-jump")]};if(had>=0&&IQT.btns[had])IQT.btns[had].focus({preventScroll:true});if(pin&&stops[pin.i]&&typeof VIEW==="object"){inqJumpTo(stops[pin.i].el);pin.t=VIEW.target}inqThreadUpdate()}function inqThreadUpdate(){inqDraw();const T=IQT;const r=ROOMS.inquirer;if(!T||VIEW.room!==r)return;if(!T.iqs._img){T.iqs._img=1;T.iqs.querySelectorAll("img[data-src]").forEach(i=>{i.src=i.dataset.src})}const y=Math.min(240,SCREEN.h*.3)-storyTop(T,T.iqs,r),S=T.stops,n=S.length-1;if(T.pin&&typeof VIEW==="object"&&Math.abs(VIEW.target-T.pin.t)>.001)T.pin=null;const atEnd=r&&r.max>0&&(r.scroll>=r.max-.02||T.pin&&typeof VIEW==="object"&&VIEW.target>=r.max-.001);const going=T.pin&&r&&typeof VIEW==="object"&&Math.abs(r.scroll-VIEW.target)>.001;let f;if(going)f=T.pin.i;else if(atEnd)f=T.pin?T.pin.i:n;else if(y<=S[0].y)f=0;else if(y>=S[n].y)f=n;else{let i=0;while(i<n&&S[i+1].y<y)i++;f=i+(y-S[i].y)/Math.max(1,S[i+1].y-S[i].y)}if(Math.abs(f-T.f)<.002)return;T.f=f;const i0=Math.min(n-1,Math.floor(f)),ny=S[i0].ny+(f-i0)*(S[i0+1].ny-S[i0].ny);T.fill.setAttribute("y2",ny.toFixed(1));T.runner.setAttribute("transform",`translate(${T.gx} ${ny.toFixed(1)})`);const cur=Math.min(n,Math.floor(f+.02));T.btns.forEach((b,i)=>{b.classList.toggle("cur",i===cur);if(i===cur)b.setAttribute("aria-current","location");else b.removeAttribute("aria-current")})}function inqJumpTo(el){const r=typeof ROOMS==="object"&&ROOMS.inquirer;if(!r||typeof VIEW!=="object"||typeof READ_PX!=="number")return;const y=el.getBoundingClientRect().top-r.sc.getBoundingClientRect().top-96+filmLand(el);VIEW.target=Math.min(Math.max(0,y/READ_PX),r.max||Infinity)}if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>inqThreadLayout());const iqAt=(el,root)=>{let x=0,y=0;for(let e=el;e&&e!==root;e=e.offsetParent){x+=e.offsetLeft;y+=e.offsetTop}return{x,y,w:el.offsetWidth,h:el.offsetHeight}};const IQD={iqs:null,paths:[],gates:[],head:-1};const IQ_STILL=matchMedia("(prefers-reduced-motion: reduce)").matches;function inqPen(svg,top){if(IQ_STILL)return;svg.querySelectorAll("path").forEach(p=>{const L=p.getTotalLength(),n=Math.min(240,Math.ceil(L/12)),ys=[];for(let i=0;i<=n;i++)ys.push(top+p.getPointAtLength(L*i/n).y);p.style.strokeDasharray=`${L.toFixed(1)} ${(L+10).toFixed(1)}`;IQD.paths.push({p,L,n,ys,at:-1})})}function inqDraw(){const D=IQD;const r=ROOMS.inquirer;if(!D.iqs||VIEW.room!==r)return;const head=SCREEN.h*.78-storyTop(D,D.iqs,r);if(Math.abs(head-D.head)<.3)return;if(D.head>=0&&D.unhover)D.unhover();D.head=head;for(const q of D.paths){let l=0;if(head>=q.ys[q.n])l=q.L;else if(head>q.ys[0]){let a=0,b=q.n;while(b-a>1){const m=a+b>>1;if(q.ys[m]<=head)a=m;else b=m}l=q.L*(a+(head-q.ys[a])/Math.max(.01,q.ys[b]-q.ys[a]))/q.n}if(l===q.at)continue;q.at=l;q.p.style.strokeDashoffset=(q.L-l).toFixed(1);q.p.style.visibility=l>.5?"visible":"hidden"}for(const g of D.gates)if(head>=g.y&&!g.el.classList.contains("in")){g.el.classList.add("in");if(g.el._lot&&g.el._lot.on)g.el._lot.tls[0].restart()}}function inqLines(iqs){Object.assign(IQD,{iqs,paths:[],gates:[],head:-1,top:void 0});iqs.querySelectorAll("svg.iq-lines").forEach(svg=>{const src=iqs.querySelector(svg.dataset.from),to=svg.dataset.to,dst=to==="center"?null:iqs.querySelector(to);const W=svg.clientWidth,H=svg.clientHeight;if(!src||!dst&&to!=="center"||!W||!H)return;const sr=svg.getBoundingClientRect(),k=sr.width/W||1;const cx=el=>{const r=(el.querySelector(".iq-phone")||el).getBoundingClientRect();return(r.left+r.width/2-sr.left)/k};const tx={};if(dst)dst.querySelectorAll("[data-node]").forEach(n=>{tx[n.dataset.node]=cx(n)});const ps=[...src.querySelectorAll("[data-to]")].map((s,i)=>{const x=cx(s),t=to==="center"?W/2:tx[s.dataset.to];if(t==null)return"";return{me:s.classList.contains("me"),i,to:s.dataset.to,d:`M${x.toFixed(1)} 0C${x.toFixed(1)} ${(H*.55).toFixed(1)} ${t.toFixed(1)} ${(H*.45).toFixed(1)} ${t.toFixed(1)} ${H}`}}).filter(Boolean).sort((a,b)=>a.me-b.me);svg.setAttribute("viewBox",`0 0 ${W} ${H}`);svg.innerHTML=ps.map(p=>`<path${p.me?' class="me"':""} data-i="${p.i}" data-to="${p.to}" d="${p.d}"/>`).join("");const o=iqAt(src,iqs),top=o.y+o.h;inqPen(svg,top);if(dst)IQD.gates.push(...[...dst.children].map(el=>({el,y:top+H})))});inqRails(iqs)}function inqRails(iqs){const ab=iqs.querySelector("#iq-ab"),film=iqs.querySelector("#iq-film"),mg=iqs.querySelector("#iq-merge"),neck=iqs.querySelector(".iq-sec.neck");if(!ab||!film||!mg||!neck||!iqs.offsetWidth)return;let svg=iqs.querySelector(":scope > svg.iq-rails");if(!svg){svg=document.createElementNS("http://www.w3.org/2000/svg","svg");svg.setAttribute("class","iq-rails");svg.setAttribute("aria-hidden","true");iqs.prepend(svg)}const at=el=>iqAt(el,iqs),W=iqs.offsetWidth,n=at(neck),pad=parseFloat(getComputedStyle(neck).paddingLeft)||0;const g=at(mg),prev=at(mg.previousElementSibling),f=at(film);const ends=[".a",".b",".m"].map(s=>{const p=mg.querySelector(".fon"+s);return{x:g.x+p.offsetLeft+(s===".m"?0:p.offsetWidth/2),top:g.y+p.offsetTop-p.offsetHeight/2,bot:g.y+p.offsetTop+p.offsetHeight/2}});const ps=[...ab.children].map((li,i)=>{const ph=li.querySelector(".iq-phone")||li,p=at(ph),l=at(li),xc=ends[i].x,y1=ends[i].top;const x0=p.x+p.w/2,y0=l.y+l.h+8,xr=i===0?n.x+pad/2:n.x+n.w-pad/2;const h1=Math.max(24,Math.min(n.y-y0,160)),h2=Math.max(24,Math.min(y1-prev.y-prev.h,160));const d=`M${x0.toFixed(1)} ${y0.toFixed(1)}C${x0.toFixed(1)} ${(y0+h1*.55).toFixed(1)} ${xr.toFixed(1)} ${(y0+h1*.45).toFixed(1)} ${xr.toFixed(1)} ${(y0+h1).toFixed(1)}L${xr.toFixed(1)} ${(y1-h2).toFixed(1)}C${xr.toFixed(1)} ${(y1-h2*.45).toFixed(1)} ${xc.toFixed(1)} ${(y1-h2*.55).toFixed(1)} ${xc.toFixed(1)} ${y1.toFixed(1)}`;return{me:li.classList.contains("me"),d}}).sort((a,b)=>a.me-b.me);ps.push({me:true,d:`M${ends[2].x.toFixed(1)} ${ends[2].bot.toFixed(1)}L${ends[2].x.toFixed(1)} ${f.y.toFixed(1)}`});const top=Math.floor(at(ab).y+at(ab).h),H=Math.ceil(f.y-top);svg.style.top=top+"px";svg.setAttribute("width",W);svg.setAttribute("height",H);svg.setAttribute("viewBox",`0 ${top} ${W} ${H}`);svg.innerHTML=ps.map(p=>`<path data-own-motion${p.me?' class="me"':""} d="${p.d}"/>`).join("");inqPen(svg,0);IQD.gates.push({el:mg,y:ends[0].top},{el:film,y:f.y})}function inqTreeHover(iqs){const tree=iqs.querySelector(".iq-tree");if(!tree||tree._hov)return;tree._hov=1;let mx=-1,my=-1;const clear=()=>{if(!tree.hasAttribute("data-hov"))return;tree.removeAttribute("data-hov");tree.querySelectorAll(".hit").forEach(e=>e.classList.remove("hit"))};IQD.unhover=clear;addEventListener("pointermove",e=>{mx=e.clientX;my=e.clientY},{passive:true});tree.addEventListener("pointermove",e=>{if(e.pointerType!=="mouse"||e.clientX===mx&&e.clientY===my)return;const li=e.target.closest("li");if(li&&li===tree._li&&tree.hasAttribute("data-hov"))return;tree._li=li;clear();if(!li||!tree.contains(li))return;const five=[...tree.querySelectorAll("#iq-five > li")],i=five.indexOf(li),v=li.dataset.to||li.dataset.node;const from=i>=0?[i]:five.map((f,j)=>f.dataset.to===v?j:-1).filter(j=>j>=0);from.forEach(j=>{five[j].classList.add("hit");tree.querySelector(`path[data-i="${j}"]`)?.classList.add("hit")});tree.querySelector(`[data-node="${v}"]`)?.classList.add("hit");tree.setAttribute("data-hov","")});tree.addEventListener("pointerleave",clear)}let IQ_RISE=null;function inqRiseWatch(root){const els=[...root.querySelectorAll(".iq-rise:not(.watched)")];if(!els.length)return;inqTreeHover(root);if(!("IntersectionObserver"in window)||IQ_STILL){els.forEach(e=>e.classList.add("in","seen","watched"));root.querySelectorAll(".iq-gate").forEach(e=>e.classList.add("in"));return}IQ_RISE=IQ_RISE||new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add("in");if(e.intersectionRatio<.35)return;e.target.classList.add("seen");IQ_RISE.unobserve(e.target);if(e.target.matches(".iq-card"))inqCount(e.target)}),{rootMargin:"0px 0px -12% 0px",threshold:[0,.35]});els.forEach(e=>{e.classList.add("watched");IQ_RISE.observe(e)})}function inqCount(box){if(typeof gsap==="undefined")return;const beside=box.matches(".iq-map")&&box.previousElementSibling&&Math.abs(box.previousElementSibling.offsetTop-box.offsetTop)<4;const lag=box.matches(".iq-map")?[beside?.35:0]:[0,.09,.16,.21];box.querySelectorAll("b[data-n]").forEach((b,i)=>{const o={v:0},n=+b.dataset.n;b.textContent="0%";gsap.to(o,{v:n,duration:.8,delay:lag[i]||0,ease:"power2.out",onUpdate:()=>{b.textContent=Math.round(o.v)+"%"},onComplete:()=>{b.textContent=n+"%"}})})}const iqFilmHTML=()=>casePlayerHTML({id:"iq-film",cls:"iq-gate",attr:"data-own-motion",tr:"Inquirer film",label:"The final prototype video",src:`${IQ}rec/final.mp4`,poster:`${IQ}rec/final.webp`,alt:"The final prototype video: set your area, the Radnor page, events, the map, places to eat, saving for later, the next morning and changing place",cuts:[["Your town",0],["Events",14.4],["Map",28.2],["Eat",36.9],["Save",52.4],["Change place",71.6]],dur:87.8,lead:.4,sound:true,ink:IQK.ink,ground:"#EFEEEA",acc:IQK.blue,phone:{ratio:"4/5",pos:"68% 0%",clock:false}});const iqImg=(f,w,h,alt,cls,extra)=>`<img${cls?` class="${cls}"`:""} data-src="${IQ}${f}.webp" width="${w}" height="${h}" alt="${alt}" decoding="async"${extra||""}>`;const iqShot=(f,alt)=>iqImg("shots/"+f,540,1170,alt,"iq-phone");const iqRec=(n,alt)=>`<video class="iq-phone" data-src="${IQ}rec/${n}.mp4" data-poster="${IQ}rec/${n}.webp" muted loop playsinline preload="none" aria-label="${alt}"></video>`;const iqFace=(id,alt)=>iqImg("team/"+id,192,192,alt||"","iq-face");const iqSay=text=>`<figure class="iq-say"><i class="rd" aria-hidden="true">${IQ_IC.user}</i><div><blockquote><p>&ldquo;${text}&rdquo;</p></blockquote></div></figure>`;const IQ_AUDIT=[["home","No Local tab","The Inquirer app&rsquo;s Home in October 2026: tabs Today, Sports, Food, Opinion and More, no Local"],["map-before","A map hidden in Food","Looking for the map in the app: Search has none; it opens from a promo deep in the Food tab","rec"],["map-76","No news on the map","Discover Philly: a map of restaurants from The 76 list, no news"]];const IQ_FIXES=[["We moved A&rsquo;s Near me card up and listed what&rsquo;s inside.","pt3-before","pt3-first","Before: version A&rsquo;s Home, the Near me card low on the page","After: the Near me card under Good morning, Use my location on it","Where is the Near me option? <br>I cannot find that."],["We added a way back from the full map.","pt4-before","pt4-after","Before: the full map with no way back to the list","After: a Radnor bar at the bottom of the map pulls the list back up","Right now, I can&rsquo;t get out of the map area."]];const IQ_MARKS=[[24.6],[27.4],[30.8],[46.5],[52.8,1],[56.3,1]];function inqStoryHTML(w){const sec=(label,head,words,media,cls)=>`<section class="iq-sec${cls?" "+cls:""}">
    <h2 class="iq-rise"${label?` data-stop="${label==="Final video"?"film":label.toLowerCase()}" data-label="${label}"`:""}>${head}</h2>
    ${words?`<div class="iq-words">${[].concat(words).map(p=>`<p>${p}</p>`).join("")}</div>`:""}${media}</section>`;const tool=t=>PG_TOOL[t]||"";return`<div class="iqs story">
  ${caseHeadHTML({heroLabel:"Local on the App, for The Philadelphia Inquirer",hero:`<video class="iq-hero" data-src="${IQ}rec/opener.mp4" data-poster="${IQ}rec/opener.webp" muted loop playsinline preload="none" aria-label="The presentation opener: phones play the Local section of the Inquirer app, Home, a town page, the map, events and places to eat"></video>`,icon:`${IQ}icon-512.webp`,wordmark:`${IQ}wordmark.svg`,word:[.012,.75,1],name:w.name,tagline:"Local on the App",problem:"The Inquirer reports on 8 local areas, but its app has no page for any of them.",solution:"A Near me card on Home opens your town&rsquo;s page, with local news and a map of events and places to eat.",stats:[["26","testers"],["37","people surveyed"]],summary:"UX Club @ NYU worked with The Philadelphia Inquirer, the city&rsquo;s daily newspaper, to make local news easier to find in its app. I was on the team of five from the first research to the final design, which we handed off to their product team.",marks:["paper","pin"],accent:IQK.blue,night:{wordmark:`${IQ}wordmark-night.svg`,accent:IQK.blueN},meta:{role:"Audit, prototypes, final design, videos",timeline:"Fall 2026, 13 weeks",platform:"iOS app concept",tools:[["Figma",tool("Figma")],["Claude Code",tool("Claude Code")],["UserTesting",IQ_IC.user]]}})}
  ${sec("Research","The Inquirer picked my idea.","We each pitched a direction, and mine became our brief: make the many towns and counties the Inquirer covers easy to find.",`<ul class="iq-ideas iq-rise" data-own-motion aria-label="Our five ideas">${IQ_IDEAS.map(([id,t])=>`<li${id==="kia"?' class="on"':""}>${iqFace(id,id==="kia"?"Kia":"")}${t}</li>`).join("")}</ul>`)}
  ${sec("","Local news was hard to find in the app.","I started with an audit of the app.",`${iqActBox("towns")}
    <ul class="iq-row c3" aria-label="What the audit found">${IQ_AUDIT.map(([f,t,alt,kind])=>`<li>${kind==="rec"?iqRec(f,alt):iqShot(f,alt)}<span class="iq-lab"><b>${t}</b></span></li>`).join("")}</ul>
    <div class="iq-words iq-ask"><p>Then we asked 37 people what they&rsquo;d want from a news app besides the news.</p></div>
    <div class="iq-survey" data-own-motion>
      <ul class="iq-card iq-rings iq-rise" aria-label="What 37 people want from a news app beyond the news">${IQ_SURVEY.map(([ic,v,t])=>`<li><span class="iq-ring" style="--v:${v}" aria-hidden="true"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="45"/><circle class="v" cx="50" cy="50" r="45" pathLength="100"/></svg><i>${IQ_IC[ic]}</i></span><b data-n="${v}">${v}%</b><span class="t">${t}</span></li>`).join("")}</ul>
      <div class="iq-card iq-map iq-rise"><i aria-hidden="true">${IQ_IC.map}</i><b data-n="78">78%</b><span>picked a map over a list for local news</span></div></div>
    <div class="iq-heard iq-rise" data-own-motion>${iqSay("I primarily get my news from social media, when someone reposts something.")}${iqSay("The Inquirer is a city staple, but not something I open.")}</div>`)}
  ${sec("Prototype","We narrowed five directions down to two.","I asked everyone to prototype Local alone first, so we could explore more ideas without influencing each other.",`<div class="iq-tree" data-own-motion>
      <ol class="iq-five iq-rise" id="iq-five" aria-label="Five directions, one each">${IQ_DIRS.map(([id,v,alt])=>`<li data-to="${v}"${id==="kia"?' class="me"':""}><span class="iq-who">${iqFace(id)}${IQ_TEAM[id]}</span>${iqRec("dir-"+id,alt)}</li>`).join("")}</ol>
      <svg class="iq-lines" data-from="#iq-five" data-to="#iq-ab" aria-hidden="true"></svg>
      <ul class="iq-two" id="iq-ab" aria-label="The two versions we tested">
        <li data-node="A" class="iq-gate">${iqRec("pt1-a","Version A: its Local page for Fishtown, with the top stories first and the events under them")}<span class="iq-lab"><b>Version A</b></span></li>
        <li data-node="B" class="iq-gate me">${iqRec("pt1-b","Version B: its Local page for Radnor, with the map first and the latest stories under it")}<span class="iq-lab"><b>Version B</b></span></li>
      </ul></div>`,"fun")}
  ${sec("Testing","Testers liked parts of both versions.","Version A&rsquo;s Local page puts news first and the map second; version B&rsquo;s, which Clara and I made, puts the map first. More testers liked B&rsquo;s map up front, but they preferred A&rsquo;s way in: a Near me card on Home instead of B&rsquo;s small Local pill at the top. Overall, the vote was close.",`${iqActBox("vote")}
    <div class="iq-words iq-ask"><p>I put every finding into one list. We went over each one and marked the six we thought were worth improving.</p></div>
    <ul class="iq-lists iq-rise" data-own-motion aria-label="The change list from the 26 sessions">
      <li>${iqImg("changelist-all",1600,1430,"The change list from the 26 sessions: all 23 findings","iq-pic")}</li>
      <li><span class="iq-marks">${iqImg("changelist-acted",1600,1430,"The same list sorted: the findings we acted on marked with dots, the rest faded","iq-pic")}${iqImg("changelist-all",1600,1430,"","iq-pic iq-veil",' aria-hidden="true"')}${IQ_MARKS.map(([y,g],i)=>`<i${g?' class="g"':""} style="--y:${y}%;--d:${[.7,.79,.87,.94,1,1.05][i]}s"></i>`).join("")}</span></li></ul>
    <ul class="iq-fixes" data-own-motion>${IQ_FIXES.map(([h,b,a,altB,altA,q])=>`<li><div class="iq-fix iq-rise">${iqSay(q)}<h3>${h}</h3></div>
      <div class="iq-row iq-pair iq-rise"><div><span class="iq-tag">Before</span>${iqRec(b,altB)}</div><div><span class="iq-tag">After</span>${iqRec(a,altA)}</div></div></li>`).join("")}</ul>`,"fun neck")}
  ${sec("Final video","I combined both versions into one Local section.","A&rsquo;s Home card now opens B&rsquo;s local page. I rebuilt the final design in code to record this video.",`${iqActBox("merge")}
    ${iqFilmHTML()}`,"fun end")}
  ${caseEndHTML({accent:IQK.blue,night:{accent:IQK.blueN},learned:[["This was my first time designing for a news publication.","I rebuilt the current app 1:1 before adding anything, so Local would fit what was already there."],["Ask what people like in each version.","The vote was nearly a tie, but the reasons told us what to keep from each."]],more:[["A web version.","The brief covered the app and the web, but we only designed the app."],["More readers from Philadelphia.","Our 26 testers lived near Philadelphia, but nobody we surveyed did."]]})}
  <div class="iq-next">${caseNextHTML(w)}</div>
</div>`}
