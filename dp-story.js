const DP="assets/work/dishpeek/";const DPK={ink:"#0F1A14",lime:"#93D94E",deep:"#4F8F22",sky:"#EEF6FA",limeN:"#A9E46E",skyN:"#1C2A30"};const DP_MARK='<path fill-rule="evenodd" clip-rule="evenodd" d="M60.08 16.8569C65.8293 6.97573 78.5004 3.62543 88.3817 9.37444C98.2629 15.1235 101.613 27.7948 95.8642 37.6762C90.1149 47.5577 77.4429 50.9078 67.5614 45.1586C64.4615 43.3549 62.0044 40.8697 60.2694 38.0033L52.2157 51.8491C51.4956 53.0867 50.3129 53.9878 48.9286 54.3539C47.544 54.72 46.0698 54.5205 44.8319 53.8002C43.5943 53.08 42.693 51.8975 42.327 50.5131C41.9612 49.1287 42.1606 47.6551 42.8808 46.4174L60.08 16.8569ZM77.9706 17.766C74.3438 17.7661 70.8487 19.1254 68.1747 21.5756C65.5007 24.0261 63.8422 27.3901 63.5263 31.0033C63.3099 33.4791 65.1413 35.6619 67.6171 35.8783C70.0927 36.0945 72.2747 34.2622 72.4911 31.7866C72.611 30.4162 73.2407 29.1407 74.2548 28.2114C75.269 27.2819 76.5949 26.7661 77.9706 26.766C79.3463 26.7661 80.6722 27.2819 81.6864 28.2114C82.7005 29.1407 83.3302 30.4163 83.4501 31.7866C83.6666 34.2624 85.8493 36.0948 88.3251 35.8783C90.8005 35.6616 92.6322 33.4789 92.4159 31.0033C92.1 27.3902 90.4414 24.0261 87.7675 21.5756C85.0935 19.1252 81.5975 17.7661 77.9706 17.766Z"/><path fill-rule="evenodd" clip-rule="evenodd" d="M49.747 0.179131C51.1314 -0.186759 52.6049 0.0127604 53.8427 0.732842C55.0804 1.453 55.9814 2.63559 56.3476 4.01995C56.7135 5.40433 56.5148 6.87789 55.7948 8.11565L38.5956 37.6762L38.3202 38.1352C32.4501 47.6604 20.0198 50.8179 10.2929 45.1586C0.411748 39.4093 -2.9377 26.7382 2.81143 16.8569C8.56072 6.97573 21.2318 3.62543 31.1132 9.37444C34.2127 11.1778 36.6692 13.663 38.4042 16.5287L46.4599 2.68499C47.1801 1.44729 48.3625 0.545138 49.747 0.179131ZM20.703 16.8666C14.9593 16.8666 10.3027 21.5233 10.3026 27.267C10.3026 33.0108 14.9593 37.6674 20.703 37.6674C26.4466 37.6672 31.1024 33.0107 31.1024 27.267C31.1024 21.5234 26.4466 16.8668 20.703 16.8666Z"/>';const dpMark=cls=>`<svg${cls?` class="${cls}"`:""} viewBox="-1 -1 101 57" aria-hidden="true">${DP_MARK}</svg>`;const DP_TOOL={SwiftUI:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256"><linearGradient id="dpsw1" x1="-1845.501" x2="-1797.134" y1="1255.639" y2="981.338" gradientTransform="matrix(-1 0 0 -1 -1693.21 1246.504)" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#faae42"/><stop offset="1" stop-color="#ef3e31"/></linearGradient><path fill="url(#dpsw1)" d="M56.9 0h141.8c6.9 0 13.6 1.1 20.1 3.4c9.4 3.4 17.9 9.4 24.3 17.2c6.5 7.8 10.8 17.4 12.3 27.4c.6 3.7.7 7.4.7 11.1v138.3c0 4.4-.2 8.9-1.1 13.2c-2 9.9-6.7 19.2-13.5 26.7c-6.7 7.5-15.5 13.1-25 16.1c-5.8 1.8-11.8 2.6-17.9 2.6c-2.7 0-142.1 0-144.2-.1c-10.2-.5-20.3-3.8-28.8-9.5c-8.3-5.6-15.1-13.4-19.5-22.4c-3.8-7.7-5.7-16.3-5.7-24.9V56.9C.2 48.4 2 40 5.7 32.4c4.3-9 11-16.9 19.3-22.5C33.5 4.1 43.5.7 53.7.2c1-.2 2.1-.2 3.2-.2"/><linearGradient id="dpsw2" x1="130.612" x2="95.213" y1="4.136" y2="204.893" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#e39f3a"/><stop offset="1" stop-color="#d33929"/></linearGradient><path fill="url(#dpsw2)" d="M216 209.4c-.9-1.4-1.9-2.8-3-4.1c-2.5-3-5.4-5.6-8.6-7.8c-4-2.7-8.7-4.4-13.5-4.6c-3.4-.2-6.8.4-10 1.6c-3.2 1.1-6.3 2.7-9.3 4.3c-3.5 1.8-7 3.6-10.7 5.1c-4.4 1.8-9 3.2-13.7 4.2c-5.9 1.1-11.9 1.5-17.8 1.4c-10.7-.2-21.4-1.8-31.6-4.8c-9-2.7-17.6-6.4-25.7-11.1c-7.1-4.1-13.7-8.8-19.9-14.1c-5.1-4.4-9.8-9.1-14.2-14.1c-3-3.5-5.9-7.2-8.6-11c-1.1-1.5-2.1-3.1-3-4.7L0 121.2V56.7C0 25.4 25.3 0 56.6 0h50.5l37.4 38c84.4 57.4 57.1 120.7 57.1 120.7s24 27 14.4 50.7"/><path fill="#fff" d="M144.7 38c84.4 57.4 57.1 120.7 57.1 120.7s24 27.1 14.3 50.8c0 0-9.9-16.6-26.5-16.6c-16 0-25.4 16.6-57.6 16.6c-71.7 0-105.6-59.9-105.6-59.9C91 192.1 135.1 162 135.1 162c-29.1-16.9-91-97.7-91-97.7c53.9 45.9 77.2 58 77.2 58c-13.9-11.5-52.9-67.7-52.9-67.7c31.2 31.6 93.2 75.7 93.2 75.7C179.2 81.5 144.7 38 144.7 38"/></svg>',Firebase:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 322"><path fill="#ff9100" d="M80.18 312.295c13.455 5.414 28.05 8.628 43.376 9.163a127.5 127.5 0 0 0 58.098-11.71c-21.145-8.307-40.294-20.455-56.638-35.56c-10.594 16.963-26.263 30.36-44.835 38.107"/><path fill="#ffc400" d="M125.013 274.193c-37.307-34.504-59.939-84.444-58.026-139.218c.062-1.78.156-3.557.266-5.334a96.63 96.63 0 0 0-50.456.528C6.838 147.614.828 167.63.079 189.069C-1.853 244.403 31.632 292.75 80.178 312.3c18.572-7.747 34.24-21.13 44.835-38.107"/><path fill="#ff9100" d="M125.015 274.191c8.674-13.88 13.933-30.154 14.545-47.687c1.61-46.12-29.394-85.794-72.306-96.865c-.11 1.777-.203 3.555-.265 5.334c-1.913 54.775 20.719 104.714 58.026 139.218"/><path fill="#dd2c00" d="M134.761 0c-24.44 19.58-43.738 45.396-55.414 75.136a180.5 180.5 0 0 0-12.113 54.515c42.912 11.07 73.917 50.745 72.306 96.865c-.612 17.532-5.887 33.79-14.545 47.687a180.7 180.7 0 0 0 56.637 35.56c42.441-19.618 72.553-61.833 74.297-111.764c1.129-32.351-11.3-61.184-28.864-85.521C208.517 86.738 134.76 0 134.76 0"/></svg>',Gemini:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="311 -1 75 75"><path fill="#076eff" d="M348.374 72.76c-2.846-18.788-17.592-33.533-36.38-36.38c18.788-2.847 33.534-17.593 36.38-36.38c2.847 18.787 17.593 33.533 36.38 36.38c-18.787 2.847-33.533 17.592-36.38 36.38"/></svg>'};const DP_MOOD=[[[["clouds",578,354],["lime",234,354]],[["glow",160,354],["soda",197,354],["hills",180,325]]],[[["matcha",243,354],["leaves",197,354],["salad",234,354]],[["wave",609,354]]]];const DP_TONES=["#3D9BDB","#8EC6E8","#CFE8F5","#F7FAFC","#A6E6E0","#8FF0B4","#B8E03A","#8ED15A","#4E8F2A","#2F5E1E","#F07A3A","#B5AEEA"];const DP_PAL=[["Lime","#93D94E","#13260C",1.5],["Pale sky","#EEF6FA","#13260C",1.25],["Deep leaf","#13260C","#fff",1],["Citrus","#C2410C","#fff",1]];const DP_STORE="https://apps.apple.com/app/id6843083735";(function(){const css=`
  .dps.story{--gut:116px;--s-tight:12px;--s-head:16px;--s-block:48px;--s-chapter:96px;--s-part:160px;--dp-acc:${DPK.deep};
    position:relative;box-sizing:content-box;max-width:1100px;margin-left:auto;margin-right:auto;padding-left:var(--gut);padding-bottom:22vh}
  .dps.story > *{margin-top:0}
  .dps.story > .dp-sec{margin-top:var(--s-part)}
  .dps.story > .dp-sec + .dp-sec,.dps.story > .dp-next{margin-top:var(--s-chapter)}
  .dps.story > .case-end{margin-top:var(--s-part)}
  /* the cover: a menu that becomes a table of food, then the mark (dp-films.js); the ground is the store's airy blue */
  .room .case-hero .dp-cover.cv-lot{position:relative;aspect-ratio:16/9;overflow:hidden;background:radial-gradient(120% 90% at 20% 0%,#fff 0%,rgba(255,255,255,0) 60%),linear-gradient(165deg,#DCEEF9 0%,${DPK.sky} 45%,#E4F3DA 100%)}
  .dp-cover .stg{position:absolute;left:0;top:0;width:1280px;height:720px;transform-origin:0 0;perspective:1500px;perspective-origin:50% 20%;transition:opacity .4s ease}
  .dp-cover .tab{position:absolute;left:50%;top:50%;width:0;height:0;transform-style:preserve-3d}
  .dp-cover .men{position:absolute;left:-380px;top:-689px;width:760px;height:1379px;border-radius:12px;background:#fff;box-shadow:0 60px 90px rgba(38,62,72,.35)}
  .dp-cover .men img,.dp-cover .en{position:absolute;inset:0;width:100%;height:100%;border-radius:12px}
  .dp-cover .ln{position:absolute;left:0;right:0;top:-5px;height:10px;background:${DPK.lime};box-shadow:0 0 60px 26px rgba(147,217,78,.55);opacity:0}
  .dp-cover .dsh{position:absolute;left:0;top:0;transform-style:preserve-3d}
  .dp-cover .dsh i{position:absolute;left:calc(var(--w) * -.525);top:calc(var(--w) * -.31);width:calc(var(--w) * 1.05);height:calc(var(--w) * .62);border-radius:50%;background:radial-gradient(closest-side,rgba(24,44,52,.42),rgba(24,44,52,0))}
  .dp-cover .dsh img{position:absolute;left:calc(var(--w) / -2);top:0;width:var(--w);height:auto;transform-origin:50% 100%}
  .dp-cover .mk{position:absolute;left:434px;top:236px;width:440px;height:220px;overflow:visible}
  .dp-cover .mk .li{stroke:${DPK.lime}} .dp-cover .mk .fi path,.dp-cover .mk .sp{fill:${DPK.lime}}
  /* a chapter: a short lime bar over its heading, a sentence or two, then the pictures; the one-word name lives only
     in the nav */
  .room .dps .dp-sec h2{margin:0 0 var(--s-head)}
  .room .dps .dp-sec h2::before{content:'';display:block;width:44px;height:4px;border-radius:2px;margin-bottom:var(--s-head);background:${DPK.lime}}
  .room .dp-words p{margin:0;font-size:17px;line-height:1.6;max-width:44em}
  .dps h2,.dps dd,.dps .case-card b,.dps p.big{text-wrap:balance}
  .dps p,.dps li{text-wrap:pretty}
  .dps .dp-sec > * + *:not(.dp-words){margin-top:var(--s-block)}
  /* a phone screen: rounded like an iPhone, a thin ink bezel so light screens read on the page */
  .dp-phone{display:block;width:100%;height:auto;aspect-ratio:393/852;object-fit:cover;object-position:top;border-radius:13.8% / 6.4%;
    background:#000;box-shadow:0 0 0 5px ${DPK.ink}}
  .dp-row{display:grid;gap:var(--s-block);margin:0;padding:0;list-style:none}
  .dp-row > li{margin:0;min-width:0}
  .dp-row.c3{grid-template-columns:repeat(3,minmax(0,1fr));max-width:900px;margin-left:auto;margin-right:auto}
  /* the coded animations (dp-films.js) sit in the shared film box (.cv-lot), here without its cream ground and shadow */
  .dp-film.cv-lot{aspect-ratio:auto;overflow:visible;border-radius:0;background:none;box-shadow:none;--paper:#fff;--soft:#E9EDE6;--red:#C2412D;--reds:#FCEBE6}
  .dp-film i,.dp-film em,.dp-film s,.dp-film u{font-style:normal;text-decoration:none}
  /* Why: a menu with three boxes to fill per dish, beside the phone that fills them; whoever is doing it sits behind both */
  .dp-why.cv-lot{display:grid;grid-template-columns:minmax(0,1fr) 236px;gap:var(--s-block);align-items:end;padding:180px 5px 12px 0;--line:#AEB6A9;--wood:#D8B78C;--guy:320px;--ph:241px;--gp:var(--s-block)}
  .dp-why.cv-lot::after{content:'';position:absolute;z-index:1;left:0;right:0;bottom:0;height:12px;border-radius:6px;background:var(--wood)}
  .dp-why .guy{position:absolute;left:auto;bottom:auto;top:0;right:calc(var(--ph) + var(--gp) / 2 - var(--guy) / 2);width:var(--guy);height:calc(100% - 12px)}
  .dp-why .guy [class^=br]{fill:none;stroke:#1E2A24;stroke-width:4.4;stroke-linecap:round}
  .dp-why .tb,.dp-why .fone{position:relative;z-index:1}
  .dp-why .fone{margin-bottom:5px}
  .dp-why .grip{position:absolute;z-index:2;display:flex}
  .dp-why .grip u{display:block;background:#F3C9A5;box-shadow:inset 0 0 0 1.5px #DFAA80}
  .dp-why .grip.top{gap:1px;top:163px;right:calc(var(--ph) + var(--gp) + 34px)}
  .dp-why .grip.top u{width:15px;height:32px;border-radius:8px}
  .dp-why .grip.side{flex-direction:column;gap:1px;left:-15px;top:196px}
  .dp-why .grip.side u{width:32px;height:15px;border-radius:8px}
  .dp-why img{display:block;width:100%;height:auto;aspect-ratio:4/3;object-fit:cover}
  .dp-why .tb{border-radius:24px;overflow:hidden;background:var(--paper)}
  .dp-why .r{display:grid;grid-template-columns:1.12fr 1.2fr .84fr .98fr;height:111px}
  .dp-why .hd{height:62px}
  .dp-why .r > b{white-space:nowrap;display:grid;align-items:center;padding-left:28px;background:${DPK.ink};box-shadow:0 1px 0 ${DPK.ink};font:600 25px/1 "Apple SD Gothic Neo","Noto Sans KR","Malgun Gothic",sans-serif;color:#fff}
  .dp-why .r > b small{display:block;margin-top:8px;font:500 14px/1 var(--sans);color:rgba(255,255,255,.6)}
  .dp-why .hd > b{display:block;padding-top:28px;font:600 14px/1 var(--sans);color:${DPK.lime}}
  .dp-why .cnt{position:absolute;left:0;top:92px;margin:0;font:400 64px/1 var(--display);letter-spacing:-.04em;color:var(--bg);white-space:nowrap}
  .dp-why .cnt span{margin-left:.45em;font-size:.4em;letter-spacing:-.01em;color:var(--ink-muted)}
  .dp-why .cnt s,.dp-why .hd s{font-variant-numeric:tabular-nums}
  .dp-why .r.hd > b > *{display:none}
  .dp-why .hd > span{padding:28px 0 0 20px;font:600 14px/1 var(--sans);color:var(--bg)}
  .dp-why .c{position:relative;display:grid;align-items:center;padding-left:20px}
  .dp-why .c > *{grid-area:1/1}
  .dp-why .c > u{box-sizing:border-box;border:1.5px dashed var(--line)}
  .dp-why .c0 > u{width:calc(100% - 4px);height:44px;border-radius:12px}
  .dp-why .c1 > u,.dp-why .c1 > img{width:104px;height:78px;border-radius:12px}
  .dp-why .c2 > u{width:100px;height:36px;border-radius:999px}
  .dp-why .c0 > em{font:400 20px/1.15 var(--display);letter-spacing:-.01em;color:var(--bg);white-space:nowrap}
  .dp-why .c2 > em{justify-self:start;padding:11px 14px;border-radius:999px;background:var(--reds);color:var(--red);font:700 14px/1 var(--sans);white-space:nowrap}
  /* the phone: a plain translator, then a plain browser; light in both themes, like the other screens */
  .dp-why .scr{position:relative;width:236px;height:512px;overflow:hidden;border-radius:13.8% / 6.4%;background:#A9BBC4;box-shadow:0 0 0 5px ${DPK.ink}}
  .dp-why .app{position:absolute;inset:0;box-sizing:border-box;padding:46px 14px 0;overflow:hidden;background:#fff;color:#1B1F1D;font-family:var(--sans)}
  .dp-why .app p{margin:0}
  .dp-why .app h6{margin:0 0 14px;font:700 19px/1 var(--sans);color:#1B1F1D}
  .dp-why .f{position:relative;height:104px;box-sizing:border-box;padding:14px;border-radius:14px;background:#F0F2F1}
  .dp-why .f + .f{margin-top:8px}
  .dp-why .f small{font:600 11px/1 var(--sans);color:#6B736E}
  .dp-why .f p{position:absolute;left:14px;top:44px;font:600 27px/1.15 "Apple SD Gothic Neo","Noto Sans KR","Malgun Gothic",sans-serif;white-space:nowrap}
  .dp-why .f.to{background:#E3EEF8}
  .dp-why .f.to p{font:400 24px/1.15 var(--display);color:#1F5E94}
  .dp-why .kb{position:absolute;left:0;right:0;bottom:0;display:flex;flex-wrap:wrap;justify-content:center;gap:7px 4px;padding:10px 3px 34px;background:#D5DADC}
  .dp-why .kb i{width:18.4px;height:30px;border-radius:5px;background:#fff}
  .dp-why .bar{position:relative;height:38px;border-radius:999px;background:#EEF0F1}
  .dp-why .bar svg{position:absolute;left:12px;top:11px;width:16px;height:16px;color:#6B736E}
  .dp-why .bar p{position:absolute;left:36px;top:0;font:500 15px/38px var(--sans),"Apple SD Gothic Neo","Noto Sans KR","Malgun Gothic",sans-serif;white-space:nowrap}
  .dp-why .tabs{display:flex;gap:18px;margin:14px 4px 12px;font:600 13px/1 var(--sans)}
  .dp-why .res{position:relative}
  .dp-why .res > div{position:absolute;left:0;right:0;top:0}
  .dp-why .im img{border-radius:12px}
  .dp-why .im small{display:block;margin:8px 2px 12px;font:500 10px/1.2 var(--sans);color:#6B736E;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .dp-why .more{display:grid;grid-template-columns:1fr 1fr;gap:8px}
  .dp-why .more u{display:grid;place-items:center;height:92px;border-radius:12px;background:#E9ECEB;color:#B4BCB7}
  .dp-why .more svg{width:26px;height:26px}
  .dp-why .txt{padding:6px 4px 0}
  .dp-why .txt i{display:block;height:9px;margin-bottom:9px;border-radius:5px;background:#E3E7E5}
  .dp-why .txt i:first-child{background:#BDD3EA;height:12px;margin-bottom:12px}
  .dp-why .txt p{margin:0 0 11px;font:500 14px/1.4 var(--sans)}
  .dp-why .txt mark{padding:1px 3px;border-radius:4px;background:#FFE58A;color:inherit;font-weight:700}
  .dp-why .txt hr{height:0;margin:20px 0;border:0;border-top:1px solid #E3E7E5}
  .dp-why .txt hr + i{background:#BDD3EA;height:12px;margin-bottom:12px}
  /* Tech: one Korean board translated three ways, under the app's scan line; the redraw, the one the app uses, is marked */
  .dp-three{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:var(--s-block);margin:0;padding:0;list-style:none}
  .dp-three li{position:relative;margin:0;min-width:0;text-align:center}
  .dp-three b{display:block;margin-top:20px;font:400 21px/1.2 var(--display);letter-spacing:-.01em;color:var(--ink-muted)}
  .dp-three li:not(.best) .dp-wipe{opacity:.66}
  .dp-three .best .dp-wipe::after{content:'';position:absolute;z-index:1;inset:0;border-radius:inherit;box-shadow:inset 0 0 0 5px ${DPK.lime}}
  .dp-three .best b{color:var(--bg)}
  .dp-three em{position:absolute;z-index:2;left:50%;top:-18px;transform:translateX(-50%);padding:10px 18px;border-radius:99px;background:${DPK.lime};color:${DPK.ink};font:700 15px/1 var(--sans)}
  .dp-wipe.cv-lot{aspect-ratio:732/1264;overflow:hidden;border-radius:16px;background:var(--soft)}
  .dp-wipe img,.dp-wipe .new,.dp-wipe .dim,.dp-wipe .ln{position:absolute;inset:0;width:100%;height:100%}
  .dp-wipe img{object-fit:cover}
  .dp-wipe .dim{background:rgba(15,26,20,.28);opacity:0}
  .dp-wipe .ln{opacity:0}
  .dp-wipe .ln::before{content:'';position:absolute;left:0;right:0;top:-2px;height:4px;background:${DPK.lime};box-shadow:0 0 22px 5px rgba(147,217,78,.6)}
  /* Speed: the seconds as bars in grooves (the same groove as the nine weeks), beside the app doing it */
  .dp-fast{container:fast/inline-size}
  .dp-fast > div{display:grid;grid-template-columns:minmax(0,1fr) 264px;gap:72px;align-items:center}
  .dp-wait.cv-lot{display:grid;grid-template-columns:auto minmax(0,1fr);gap:16px 24px;align-items:center;--top:82px;padding-top:var(--top)}
  .dp-wait .nm{display:flex;align-items:center;gap:10px;font:600 15px/1.2 var(--sans);color:var(--ink-muted);white-space:nowrap;transition:color .25s ease}
  .dp-wait .nm svg{flex:none;width:20px;height:20px;fill:#A3AB9C;transition:fill .25s ease}
  .dp-wait .nm.on{color:var(--bg)}
  .dp-wait .nm.on svg{fill:var(--dp-acc)}
  .dp-wait .gr{height:44px;padding:0 6px;border-radius:14px;background:#E3E8DD;box-shadow:inset 0 3px 7px rgba(52,66,40,.17),0 1px 0 rgba(255,255,255,.9)}
  .dp-wait .gr > div{position:relative;height:100%}
  .dp-wait .gh,.dp-wait .b{position:absolute;top:6px;bottom:6px;min-width:10px;border-radius:9px}
  .dp-wait .gh{background:rgba(79,143,34,.17)}
  .dp-wait .b{background:linear-gradient(90deg,${DPK.lime} var(--c,100%),#C3E5A0 0);box-shadow:0 1px 2px rgba(52,66,40,.22)}
  .dp-wait .ov{position:absolute;inset:0 6px;grid-column:2;pointer-events:none}
  .dp-wait .post{position:absolute;top:calc(var(--top) - 9px);bottom:-10px;width:4px;margin-left:-2px;border-radius:2px;background:var(--dp-acc)}
  .dp-wait .post.a{left:100%;background:#A9B1A6}
  .dp-wait .fl{position:absolute;top:0;margin:0;font:400 64px/1 var(--display);letter-spacing:-.04em;color:var(--dp-acc);white-space:nowrap}
  .dp-wait .fl s{margin-left:.14em;font-size:.5em;letter-spacing:0}
  .dp-wait .fl.a{right:-2px;text-align:right;color:var(--bg);transition:color .3s ease}
  .dp-wait .fl.a.past{color:var(--ink-muted)}
  .dp-wait .fl.z{left:29.78%;margin-left:-4px}
  /* it changes shape by its own width, not the page's: beside the pool strip a wide window still has a narrow column */
  @container fast (max-width: 860px){
    .dp-fast > div{grid-template-columns:minmax(0,1fr) 200px;gap:40px}
    .dp-wait.cv-lot{gap:10px 16px;--top:62px}
    .dp-wait .nm{gap:8px;font-size:14px} .dp-wait .nm svg{width:18px;height:18px}
    .dp-wait .gr{height:36px;border-radius:12px}
    .dp-wait .gh,.dp-wait .b{top:5px;bottom:5px;border-radius:7px}
    .dp-wait .fl{font-size:46px}
  }
  @container fast (max-width: 620px){
    .dp-fast > div{grid-template-columns:minmax(0,1fr);gap:var(--s-block)}
    .dp-fast .dp-phone{width:62%;max-width:264px;margin:0 auto}
    .dp-wait.cv-lot{gap:8px 12px;--top:49px}
    .dp-wait .nm{gap:6px;font-size:13px} .dp-wait .nm svg{width:16px;height:16px}
    .dp-wait .gr{height:32px;padding:0 4px;border-radius:10px} .dp-wait .ov{inset:0 4px}
    .dp-wait .gh,.dp-wait .b{top:4px;bottom:4px;min-width:7px;border-radius:6px}
    .dp-wait .post{width:3px}
    .dp-wait .fl{font-size:34px}
  }
  /* Brand: the mood board and the colours pulled from it, the type and the palette, the wall of dropped logos; then the one
     thing that moves here, the logo */
  .dp-board{display:grid;gap:var(--s-tight)}
  .dp-board .row,.dp-board .row > div{display:flex;gap:var(--s-tight);min-width:0}
  .dp-board .row > div{flex:var(--a) 1 0}
  .dp-board img{flex:var(--a) 1 0;display:block;width:0;min-width:0;height:auto;aspect-ratio:var(--a);object-fit:cover;border-radius:16px;background:${DPK.sky}}
  .dp-tones{display:flex;height:64px;margin:0;padding:0;border-radius:16px;overflow:hidden;list-style:none}
  .dp-tones li{flex:1;margin:0}
  .dp-kit{display:grid;grid-template-columns:1fr 1fr;gap:var(--s-block)}
  .dp-kit > *{height:320px;border-radius:24px;overflow:hidden}
  .dp-type{display:grid;place-items:center;background:${DPK.sky};color:${DPK.ink}}
  .dp-type i{width:min(86%,420px);aspect-ratio:540/400;background:currentColor;-webkit-mask:url(assets/work/dishpeek/brand/type.svg) center/contain no-repeat;mask:url(assets/work/dishpeek/brand/type.svg) center/contain no-repeat}
  .dp-pal{display:flex;margin:0;padding:0;list-style:none}
  .dp-pal li{display:flex;flex-direction:column;justify-content:flex-end;gap:6px;margin:0;padding:0 0 20px 16px;font:600 14px/1 var(--sans);min-width:0}
  .dp-pal small{font:500 12px/1 var(--sans);opacity:.75}
  .dp-logos{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--s-block)}
  .dp-wall{display:block;width:100%;height:auto}
  .dp-wall.m{display:none}
  .dp-brand.cv-lot{height:100%;margin:0;overflow:hidden;border-radius:24px;background:var(--sky);--sky:${DPK.sky}}
  .dp-brand > svg{position:absolute;inset:0;width:100%;height:100%}
  .dp-brand .eye,.dp-brand .wink{fill:var(--sky);transition:fill .35s ease}
  .dp-brand.iconed .eye,.dp-brand.iconed .wink{fill:#fff}
  /* Launch: nine weeks as a groove that fills with lime (--k, 0 at the first stop and 1 at the last; --e, on to the end), a stop for each date, his own footage, then the store listing as one strip and the link out */
  .dp-when.cv-lot{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));margin-bottom:0;padding:8px 0 0;list-style:none;--k:1;--e:1;--h:64px}
  .dp-when::before,.dp-when::after{content:'';position:absolute;left:0;right:0;top:8px;height:var(--h);border-radius:99px}
  .dp-when::before{background:#E3E8DD;box-shadow:inset 0 3px 7px rgba(52,66,40,.17),0 1px 0 rgba(255,255,255,.9)}
  .dp-when::after{background:${DPK.lime};clip-path:inset(0 calc((87.5% - var(--h) / 2 - 75% * var(--k)) * (1 - var(--e))) 0 0 round 99px)}
  .dp-when li{position:relative;z-index:1;margin:0;min-width:0;text-align:center}
  .dp-when i{display:grid;place-items:center;width:48px;height:48px;margin:8px auto 28px;border-radius:50%;background:#fff;color:#A3AB9C;transform:scale(.84);transition:transform .4s cubic-bezier(.3,1.5,.5,1),color .25s ease}
  .dp-when i svg{width:26px;height:26px}
  .dp-when .in i{transform:none;color:${DPK.deep}}
  .dp-when li:last-child i{width:80px;height:80px;margin:-8px auto 12px;border-radius:22.5%;overflow:hidden;background:none;box-shadow:0 5px 14px rgba(30,60,8,.26)}
  .dp-when i img{display:block;width:100%;height:100%}
  .dp-when b,.dp-when span{opacity:.35;transition:opacity .35s ease}
  .dp-when .in b,.dp-when .in span{opacity:1}
  .dp-when b{display:block;font:400 21px/1.2 var(--display);letter-spacing:-.01em;color:var(--bg)}
  .dp-when span{display:block;margin-top:6px;font:500 14px/1.35 var(--sans);color:var(--ink-muted)}
  /* the listing, as the App Store shows it in a browser: only what is really on it (no ratings: it has none yet) */
  .dp-shop{--sh:#fff;--shb:#F1F2F4;--shi:#1D1D1F;--shm:#6E6E73;--shp:#fff;overflow:hidden;border-radius:24px;background:var(--sh);color:var(--shi);
    font-family:-apple-system,BlinkMacSystemFont,"SF Pro Text","Helvetica Neue",Arial,sans-serif}
  .dp-shop .bar{position:relative;display:flex;align-items:center;justify-content:center;height:52px;background:var(--shb)}
  .dp-shop .bar i{position:absolute;left:22px;top:20px;width:12px;height:12px;border-radius:50%;background:#FF5F57;box-shadow:20px 0 0 #FEBC2E,40px 0 0 #28C840}
  .dp-shop .bar a{box-sizing:border-box;width:min(46%,340px);padding:9px 12px;border-radius:9px;background:var(--shp);text-align:center;font-size:13px;line-height:1.1;color:var(--shm);text-decoration:none;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .dp-shop .bar a:hover{color:var(--shi)}
  .dp-shop .app{display:flex;align-items:center;gap:28px;padding:40px 44px 0}
  .dp-shop .app > img{flex:none;width:136px;height:136px;border-radius:22.5%}
  .dp-shop h3{margin:0;font:700 34px/1.12 -apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,sans-serif;letter-spacing:-.015em;color:inherit}
  .dp-shop p{margin:6px 0 0;font-size:18px;line-height:1.35;color:var(--shm)}
  .dp-shop .buy{display:flex;align-items:center;gap:14px;margin-top:16px}
  .dp-shop .get{display:inline-block;padding:8px 24px;border-radius:999px;background:#0071E3;color:#fff;font-size:16px;font-weight:700;line-height:1.25;text-decoration:none}
  .dp-shop .get:hover{background:#0064CC}
  .dp-shop .buy small{font-size:13px;line-height:1.3;color:var(--shm)}
  .dp-shop dl{display:flex;gap:56px;margin:32px 44px 0;padding:0}
  .dp-shop dl div{min-width:0}
  .dp-shop dt{margin:0;font:600 12px/1.3 inherit;font-size:12px;color:var(--shm)}
  .dp-shop dd{margin:4px 0 0;font-size:17px;font-weight:600;line-height:1.3;color:var(--shi)}
  .dp-shop .row{position:relative;margin-top:32px}
  .dp-shop ul{display:flex;gap:16px;margin:0;padding:0 44px 44px;list-style:none;overflow-x:auto;scrollbar-width:none;touch-action:pinch-zoom;cursor:grab;outline-offset:-3px}
  .dp-shop ul::-webkit-scrollbar{display:none}
  .dp-shop ul.drag{cursor:grabbing}
  .dp-shop li{flex:none;width:236px;margin:0}
  .dp-shop li:last-child{box-sizing:content-box;padding-right:44px}
  .dp-shop li img{display:block;width:236px;height:auto;border-radius:24px;background:${DPK.sky};-webkit-user-drag:none;user-select:none}
  .dp-shop .go{position:absolute;top:calc(50% - 44px);display:grid;place-items:center;width:44px;height:44px;margin:0;padding:0;border:0;border-radius:50%;background:rgba(245,246,248,.94);color:#1D1D1F;
    box-shadow:0 2px 10px rgba(0,0,0,.18);cursor:pointer;transition:opacity .2s ease}
  .dp-shop .go svg{width:20px;height:20px}
  .dp-shop .go.nx{right:20px}
  .dp-shop .go.pv{left:20px}
  .dp-shop .go.pv svg{transform:scaleX(-1)}
  .dp-shop .go[disabled]{opacity:0;pointer-events:none}
  /* the "on this page" nav, pinned in the gutter: a grey track, the part read filled in lime, the dp mark riding it;
     each name is the button */
  .dp-nav{position:absolute;top:0;z-index:5;pointer-events:none}
  .dp-thread{position:absolute;left:0;top:0;overflow:visible;pointer-events:none}
  .dp-nav .dp-jump{position:absolute;left:0;display:flex;align-items:center;width:auto;margin:0;padding:0 8px 0 30px;border:0;border-radius:8px;
    background:none;cursor:pointer;pointer-events:auto;white-space:nowrap}
  .dp-nav .dp-jump span{pointer-events:none;font:600 12px/1 var(--sans);letter-spacing:.06em;text-transform:uppercase;color:var(--ink-muted);opacity:.5;
    transition:color .2s ease,opacity .2s ease,font-size .2s ease}
  .dp-nav .dp-jump:hover span,.dp-nav .dp-jump:focus-visible span,.dp-nav .dp-jump.cur span{font-size:13px;color:var(--bg);opacity:1}
  .dp-nav .dp-jump.cur span{font-weight:700}
  .dp-nav .dp-jump:focus-visible{outline:2px solid ${DPK.deep};outline-offset:2px}
  .dp-nav.narrow{display:none}
  /* a narrow window: the lookup drawing steps down before the phone layout takes over */
  @container (max-width: 1000px){
    .dp-why.cv-lot{grid-template-columns:minmax(0,1fr) 201px;gap:24px;--ph:206px;--gp:24px;--guy:300px;padding-top:168px}
    .dp-why .scr{zoom:.85}
    .dp-why .r{grid-template-columns:116px minmax(0,1fr) 98px 106px;height:96px}
    .dp-why .hd{height:52px}
    .dp-why .r > b{padding-left:20px;font-size:21px}
    .dp-why .hd > b,.dp-why .hd > span{padding-top:23px;font-size:13px}
    .dp-why .cnt{top:88px;font-size:56px}
    .dp-why .hd > span{padding-left:16px}
    .dp-why .c{padding-left:16px}
    .dp-why .c0 > em{font-size:17px}
    .dp-why .c1 > u,.dp-why .c1 > img{width:80px;height:60px}
    .dp-why .c2 > u{width:80px;height:32px}
    .dp-why .c2 > em{padding:9px 10px;font-size:13px}
    .dp-kit{gap:24px}
    .dp-three{gap:24px}
    .dp-logos{gap:24px}
    .dp-pal li{padding-left:12px}
  }
  @container (max-width: 760px){
    .dps.story{--gut:4px;--s-head:12px;--s-block:32px;--s-chapter:64px;--s-part:96px}
    .room .dps .dp-sec h2{font-size:23px}
    .room .dp-words p{font-size:16px}
    .dp-row.c3{gap:var(--s-head)}
    .dp-phone{box-shadow:0 0 0 3px ${DPK.ink}}
    /* three phones across are too small to read here: one strip to swipe, like the store images */
    .dp-row.c3,.dp-three{display:flex;gap:18px;margin:var(--s-block) -16px 0 0;padding:4px 16px 4px 4px;overflow-x:auto;touch-action:pinch-zoom;scrollbar-width:none}
    .dp-three{margin-top:16px;padding:20px 16px 4px 0}
    .dp-three .best{order:-1}   /* only the first shows whole here, so the redraw leads */
    .dp-row.c3::-webkit-scrollbar,.dp-three::-webkit-scrollbar{display:none}
    .dp-row.c3 > li,.dp-three > li{flex:none;width:62%}
    /* the person and the phone look out from behind the menu they are filling */
    .dp-why{max-width:480px;margin-left:auto;margin-right:auto}
    .dp-why.cv-lot{grid-template-columns:minmax(0,1fr) 201px;gap:0;padding:14px 3px 8px 0}
    .dp-why.cv-lot::after{height:8px}
    .dp-why .tb{grid-area:2/1/3/-1}
    .dp-why .fone{grid-area:1/2;height:236px;margin:0;clip-path:inset(-6px -6px 0 -24px)}
    .dp-why .guy{top:0;left:-26px;right:auto;width:224px;height:250px}
    .dp-why .grip.top{top:236px;left:26px;right:auto}
    .dp-why .grip.side{top:140px}
    .dp-why .grip.top u{width:12px;height:25px}
    .dp-why .grip.side u{width:25px;height:12px}
    .dp-why .scr{zoom:.85;height:560px;border-radius:34px;box-shadow:0 0 0 3px ${DPK.ink}}
    .dp-why .app{padding-top:22px}
    .dp-why .f{height:88px}
    .dp-why .f p{top:36px}
    .dp-why .tb{position:relative;z-index:1;border-radius:16px}
    .dp-why .r{grid-template-columns:78px minmax(0,1fr) 74px 88px;height:68px}
    .dp-why .cnt{display:none}
    .dp-why .hd{height:62px}
    .dp-why .r > b{padding-left:12px;font-size:17px}
    .dp-why .r > b small{margin-top:5px;font-size:11px}
    .dp-why .hd > b{padding-top:11px;font:400 30px/1 var(--display);letter-spacing:-.03em}
    .dp-why .r.hd > b > *{display:block} .dp-why .r.hd > b small{margin-top:3px;font:600 11px/1 var(--sans);letter-spacing:0;color:${DPK.lime}}
    .dp-pal li{padding-left:12px}
    .dp-why .hd > span{padding:36px 0 0 10px;font-size:12px}
    .dp-why .c{padding-left:10px}
    .dp-why .c0 > u{height:34px;border-radius:9px}
    .dp-why .c0 > em{font-size:15px;white-space:normal}
    .dp-why .c1 > u,.dp-why .c1 > img{width:64px;height:48px;border-radius:9px}
    .dp-why .c2 > u{width:70px;height:28px}
    .dp-why .c2 > em{padding:8px 8px;font-size:12px}
    .dp-board,.dp-board .row,.dp-board .row > div{gap:8px}
    .dp-board .row{flex-direction:column}
    .dp-board .row > div{flex:none}
    .dp-board img{border-radius:10px}
    .dp-tones{height:40px;border-radius:10px}
    .dp-kit{grid-template-columns:1fr;gap:var(--s-block)}
    .dp-kit > *{height:240px;border-radius:16px}
    .dp-wall{display:none}
    .dp-wall.m{display:block}
    .dp-three b{margin-top:16px;font-size:17px}
    .dp-three em{top:-15px;padding:8px 14px;font-size:14px}
    .dp-logos{grid-template-columns:minmax(0,1fr);gap:var(--s-block)}
    .dp-brand.cv-lot{height:auto;aspect-ratio:3/2;border-radius:16px}
    .dp-when.cv-lot{--h:44px;padding-top:6px}
    .dp-when::before,.dp-when::after{top:6px}
    .dp-when i{width:32px;height:32px;margin:6px auto 20px}
    .dp-when i svg{width:18px;height:18px}
    .dp-when li:last-child i{width:56px;height:56px;margin:-6px auto 8px}
    .dp-when b{font-size:17px}
    .dp-when span{padding:0 2px;font-size:12px}
    /* seven don't fit a phone's width: one strip to swipe, as LockedIn's clips do */
    .dp-shop{border-radius:16px}
    .dp-shop .bar{height:40px}
    .dp-shop .bar i{left:14px;top:15px;width:10px;height:10px;box-shadow:15px 0 0 #FEBC2E,30px 0 0 #28C840}
    .dp-shop .bar a{width:auto;max-width:72%;padding:7px 10px;font-size:12px}
    .dp-shop .app{align-items:flex-start;gap:16px;padding:20px 16px 0}
    .dp-shop .app > img{width:92px;height:92px}
    .dp-shop h3{font-size:22px}
    .dp-shop p{margin-top:4px;font-size:14px}
    .dp-shop .buy{gap:10px;margin-top:12px}
    .dp-shop .get{padding:6px 18px;font-size:15px}
    .dp-shop .buy small{font-size:12px}
    .dp-shop dl{gap:0;justify-content:space-between;margin:20px 16px 0}
    .dp-shop dt{font-size:11px}
    .dp-shop dd{font-size:14px}
    .dp-shop .row{margin-top:20px}
    .dp-shop ul{gap:10px;padding:0 16px 20px}
    .dp-shop li,.dp-shop li img{width:182px}
    .dp-shop li:last-child{padding-right:16px}
    .dp-shop li img{border-radius:18px}
    .dp-shop .go{display:none}
  }
  :root[data-theme="night"] .dps{--dp-acc:${DPK.limeN}}
  :root[data-theme="night"] .room .case-hero .dp-cover.cv-lot{background:radial-gradient(120% 90% at 20% 0%,#2B3F47 0%,rgba(43,63,71,0) 60%),linear-gradient(165deg,#1F3038 0%,${DPK.skyN} 45%,#22331F 100%)}
  :root[data-theme="night"] .dp-cover .men{box-shadow:0 60px 90px rgba(0,0,0,.5)}
  :root[data-theme="night"] .dp-cover .men img{filter:brightness(.88)}
  :root[data-theme="night"] .dp-cover .dsh i{background:radial-gradient(closest-side,rgba(0,0,0,.6),rgba(0,0,0,0))}
  :root[data-theme="night"] .dp-film.cv-lot{--paper:#2A2D2B;--soft:rgba(255,255,255,.1);--red:#FF9C8A;--reds:rgba(255,120,96,.16)}
  :root[data-theme="night"] .dp-why.cv-lot{--line:rgba(255,255,255,.26)}
  :root[data-theme="night"] .dp-why .r > b{background:#121614;box-shadow:0 1px 0 #121614}
  :root[data-theme="night"] .dp-why .scr{box-shadow:0 0 0 5px #3A3A3A}
  :root[data-theme="night"] .dp-type{background:${DPK.skyN};color:#EDEFEA}
  :root[data-theme="night"] .dp-wall{filter:brightness(.92)}
  :root[data-theme="night"] .dp-brand.cv-lot{--sky:${DPK.skyN}}
  :root[data-theme="night"] .dp-phone{box-shadow:0 0 0 5px #3A3A3A}
  :root[data-theme="night"] .dp-wait .gr{background:#1E211F;box-shadow:inset 0 3px 7px rgba(0,0,0,.5),0 1px 0 rgba(255,255,255,.08)}
  :root[data-theme="night"] .dp-wait .gh{background:rgba(169,228,110,.2)}
  :root[data-theme="night"] .dp-wait .b{background:linear-gradient(90deg,${DPK.limeN} var(--c,100%),#6F9350 0)}
  :root[data-theme="night"] .dp-wait .post.a{background:#7C857A}
  :root[data-theme="night"] .dp-wait .nm:not(.on) svg{fill:#7C857A}
  :root[data-theme="night"] .dp-when::before{background:#1E211F;box-shadow:inset 0 3px 7px rgba(0,0,0,.5),0 1px 0 rgba(255,255,255,.08)}
  :root[data-theme="night"] .dp-when::after{background:${DPK.limeN}}
  :root[data-theme="night"] .dp-when i{background:#3A3E3B;color:#8B918C}
  :root[data-theme="night"] .dp-when .in i{background:#fff;color:${DPK.deep}}
  :root[data-theme="night"] .dp-shop{--sh:#1C1C1E;--shb:#2C2C2E;--shp:#1C1C1E;--shi:#F5F5F7;--shm:#A1A1A6}`;const st=document.createElement("style");st.textContent=css;document.head.appendChild(st)})();let DPT=null;function dpThreadLayout(){const dps=document.querySelector(".dps.story");if(!dps)return;if(!dps._ro&&"ResizeObserver"in window){let h=dps.offsetHeight;dps._ro=new ResizeObserver(()=>{if(Math.abs(dps.offsetHeight-h)>1){h=dps.offsetHeight;requestAnimationFrame(dpThreadLayout)}});dps._ro.observe(dps)}const room=dps.closest(".room"),gut=parseFloat(getComputedStyle(dps).paddingLeft)||0;if(!room)return;if(gut<20){room.querySelector(".dp-nav")?.classList.add("narrow");return}const cr=dps.getBoundingClientRect(),k=cr.height/Math.max(1,dps.offsetHeight)||1;const stops=[...dps.querySelectorAll("[data-stop]")].map(el=>{const r=el.getBoundingClientRect();return{el,y:(r.top-cr.top+r.height/2)/k}});if(stops.length<2)return;let nav=room.querySelector(".dp-nav");if(!nav){nav=document.createElement("nav");nav.className="dp-nav";nav.setAttribute("aria-label","On this page");room.appendChild(nav)}const rr=room.getBoundingClientRect(),kr=rr.width/Math.max(1,room.offsetWidth)||1;const H=room.offsetHeight,narrow=gut<60,gx=narrow?gut/2:14,P=narrow?28:32;const span=Math.min(H-120,(stops.length-1)*P),y0=(H-span)/2;const ys=stops.map((s,i)=>y0+span*i/(stops.length-1)),yN=ys[ys.length-1];const navL=narrow?null:caseNavLeft(room,gx-11);if(navL==null)nav.style.removeProperty("left"),nav.style.left=((cr.left-rr.left)/kr).toFixed(1)+"px";else nav.style.setProperty("left",navL.toFixed(1)+"px","important");nav.style.width=gut+"px";nav.style.height=H+"px";nav.classList.toggle("narrow",narrow);const lab=s=>s.el.dataset.label||(s.el.textContent||"").trim();const full=s=>(s.el.dataset.full||s.el.textContent||"").trim();const had=nav.contains(document.activeElement)?+document.activeElement.dataset.i:-1;const mw=26,mh=mw*57/101;nav.innerHTML=`<svg class="dp-thread" width="${gut}" height="${H}" viewBox="0 0 ${gut} ${H}" aria-hidden="true">
    <defs><linearGradient id="dp-nav-g" gradientUnits="userSpaceOnUse" x1="0" y1="${ys[0].toFixed(1)}" x2="0" y2="${yN.toFixed(1)}">
      <stop offset="0" stop-color="#CDEBAE"/><stop offset="1" stop-color="${DPK.lime}"/></linearGradient></defs>
    <line x1="${gx}" y1="${ys[0].toFixed(1)}" x2="${gx}" y2="${yN.toFixed(1)}" stroke="#E2E0D8" stroke-width="3" stroke-linecap="round"/>
    <line class="fill" x1="${gx}" y1="${ys[0].toFixed(1)}" x2="${gx}" y2="${ys[0].toFixed(1)}" stroke="url(#dp-nav-g)" stroke-width="3" stroke-linecap="round"/>
    <g class="runner"><rect x="${(-mw/2-5).toFixed(1)}" y="${(-mh/2-4).toFixed(1)}" width="${mw+10}" height="${(mh+8).toFixed(1)}" rx="${((mh+8)/2).toFixed(1)}" fill="#fff" stroke="#E2E0D8" stroke-width="1.5"/>
      <svg x="${(-mw/2).toFixed(1)}" y="${(-mh/2).toFixed(1)}" width="${mw}" height="${mh.toFixed(1)}" viewBox="-1 -1 101 57" fill="${DPK.lime}">${DP_MARK}</svg></g></svg>
    ${stops.map((s,i)=>`<button type="button" class="dp-jump" data-i="${i}"${s.el.dataset.stop==="film"?" data-film":""} style="top:${(ys[i]-P/2).toFixed(1)}px;height:${P}px;padding-left:${narrow?0:gx+22}px" aria-label="${esc(lab(s))}: ${esc(full(s))}"><span>${esc(lab(s))}</span></button>`).join("")}`;if(!narrow&&Math.max(...[...nav.querySelectorAll(".dp-jump span")].map(e=>e.getBoundingClientRect().right))>cr.left+gut*k)nav.classList.add("narrow");nav.onclick=e=>{const b=e.target.closest(".dp-jump");if(!b)return;dpJumpTo(stops[+b.dataset.i].el);if(DPT&&typeof VIEW==="object")DPT.pin={i:+b.dataset.i,t:VIEW.target}};const pin=DPT&&DPT.pin;DPT={dps,nav,pin,stops:stops.map((s,i)=>({y:s.y,ny:ys[i]})),f:-1,gx,fill:nav.querySelector(".fill"),runner:nav.querySelector(".runner"),btns:[...nav.querySelectorAll(".dp-jump")]};if(had>=0&&DPT.btns[had])DPT.btns[had].focus({preventScroll:true});if(pin&&stops[pin.i]&&typeof VIEW==="object"){dpJumpTo(stops[pin.i].el);pin.t=VIEW.target}dpThreadUpdate()}let DP_WIRED=false;function dpThreadUpdate(){const T=DPT,page=DP_WIRED?null:document.querySelector(".dps.story");if(page){DP_WIRED=true;page.querySelectorAll(".dp-shop").forEach(dpShopWire);page.querySelectorAll(".dp-row.c3, .dp-three").forEach(dpSwipe)}const r=ROOMS.dishpeek;if(!T||VIEW.room!==r)return;if(!T.dps._img){T.dps._img=1;T.dps.querySelectorAll("img[data-src]").forEach(i=>{i.src=i.dataset.src})}const y=Math.min(240,SCREEN.h*.3)-storyTop(T,T.dps,r),S=T.stops,n=S.length-1;if(T.pin&&typeof VIEW==="object"&&Math.abs(VIEW.target-T.pin.t)>.001)T.pin=null;const atEnd=r&&r.max>0&&(r.scroll>=r.max-.02||T.pin&&typeof VIEW==="object"&&VIEW.target>=r.max-.001);const going=T.pin&&r&&typeof VIEW==="object"&&Math.abs(r.scroll-VIEW.target)>.001;let f;if(going)f=T.pin.i;else if(atEnd)f=T.pin?T.pin.i:n;else if(y<=S[0].y)f=0;else if(y>=S[n].y)f=n;else{let i=0;while(i<n&&S[i+1].y<y)i++;f=i+(y-S[i].y)/Math.max(1,S[i+1].y-S[i].y)}if(Math.abs(f-T.f)<.002)return;T.f=f;const i0=Math.min(n-1,Math.floor(f)),ny=S[i0].ny+(f-i0)*(S[i0+1].ny-S[i0].ny);T.fill.setAttribute("y2",ny.toFixed(1));T.runner.setAttribute("transform",`translate(${T.gx} ${ny.toFixed(1)})`);const cur=Math.min(n,Math.floor(f+.02));T.btns.forEach((b,i)=>{b.classList.toggle("cur",i===cur);if(i===cur)b.setAttribute("aria-current","location");else b.removeAttribute("aria-current")})}function dpJumpTo(el){const r=typeof ROOMS==="object"&&ROOMS.dishpeek;if(!r||typeof VIEW!=="object"||typeof READ_PX!=="number")return;const y=el.getBoundingClientRect().top-r.sc.getBoundingClientRect().top-96+filmLand(el);VIEW.target=Math.min(Math.max(0,y/READ_PX),r.max||Infinity)}if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>dpThreadLayout());const dpImg=(f,w,h,alt,cls)=>`<img${cls?` class="${cls}"`:""} data-src="${DP}${f}.webp" width="${w}" height="${h}" alt="${alt}" decoding="async">`;const dpRec=(n,alt)=>`<video class="dp-phone" data-src="${DP}rec/${n}.mp4" data-poster="${DP}rec/${n}.webp" muted loop playsinline preload="none" aria-label="${alt}"></video>`;const DP_THREE=[["boxes","Boxes on top","A Korean menu board: white boxes with English names cover the lines, overlap each other and hide some of the prices"],["printed","Printed over","The same board: English names printed where the Korean ones were, some huge, some too small to read, some lines still in Korean"],["redrawn","Redrawn","The same board redrawn in English: every line in the menu&rsquo;s own lettering, every price in its place"]];const dpDisc=d=>`<svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="${d}"/></svg>`;const DP_WHEN=[["Oct 15","App class homework","M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM80,208H48V48H80Zm96-56H112a8,8,0,0,1,0-16h64a8,8,0,0,1,0,16Zm0-32H112a8,8,0,0,1,0-16h64a8,8,0,0,1,0,16Z"],["Dec 8","Open on TestFlight","M231.4,44.34s0,.1,0,.15l-58.2,191.94a15.88,15.88,0,0,1-14,11.51q-.69.06-1.38.06a15.86,15.86,0,0,1-14.42-9.15L107,164.15a4,4,0,0,1,.77-4.58l57.92-57.92a8,8,0,0,0-11.31-11.31L96.43,148.26a4,4,0,0,1-4.58.77L17.08,112.64a16,16,0,0,1,2.49-29.8l191.94-58.2.15,0A16,16,0,0,1,231.4,44.34Z"],["Dec 10","App class final","M216,40H136V24a8,8,0,0,0-16,0V40H40A16,16,0,0,0,24,56V176a16,16,0,0,0,16,16H79.36L57.75,219a8,8,0,0,0,12.5,10l29.59-37h56.32l29.59,37a8,8,0,1,0,12.5-10l-21.61-27H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM104,144a8,8,0,0,1-16,0V120a8,8,0,0,1,16,0Zm32,0a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm32,0a8,8,0,0,1-16,0V88a8,8,0,0,1,16,0Z"],["Dec 19","On the App Store",""]];const DP_STORE_ALT=["Store image 1: Translate any menu. AI redraws it. The original Korean menu.","Store image 2: See what each dish looks like. The menu redrawn in English, with dish photos.","Store image 3: The whole menu, redrawn in your language.","Store image 4: See every dish before you order.","Store image 5: Picks you can trust.","Store image 6: Know what&rsquo;s in every dish.","Store image 7: Point. The server knows."];const dpDemoHTML=()=>casePlayerHTML({id:"dp-film",tr:"DishPeek film",label:"DishPeek used in a restaurant, start to finish",src:`${DP}rec/demo.mp4`,poster:`${DP}rec/demo.webp`,alt:"My hands using DishPeek over a paper menu in a restaurant: I set my language, what I don&rsquo;t eat and how spicy I like it, scan the menu, read it redrawn in English, look through the dishes with photos, let it pick for two, and open the order in Chinese for the server",cuts:[["Set up",0],["Scan",17.55],["Menu",23.9],["Dishes",32.95],["AI picks",42.65],["Order",51.4]],dur:61.4,lead:.26,ink:DPK.ink,ground:"#E9EDE6",acc:DPK.lime,footage:true,phone:{ratio:"10/9",pos:"8% 50%"}});const dpShopHTML=()=>`<div class="dp-shop" data-no-zh><div class="bar"><i aria-hidden="true"></i><a href="${DP_STORE}" target="_blank" rel="noopener">${DP_STORE.slice(8)}</a></div>
      <div class="app"><img data-src="${DP}icon-512.webp" width="136" height="136" alt=""><div><h3>DishPeek AI</h3><p>Menu Translator &amp; Real Photos</p>
        <div class="buy"><a class="get" href="${DP_STORE}" target="_blank" rel="noopener" aria-label="Get DishPeek on the App Store">Get</a><small>In-App Purchases</small></div></div></div>
      <dl>${[["Category","Food &amp; Drink"],["Age","13+"],["Languages","10"],["Device","iPhone"]].map(([k,t])=>`<div><dt>${k}</dt><dd>${t}</dd></div>`).join("")}</dl>
      <div class="row"><ul tabindex="0" aria-label="Screenshots">${DP_STORE_ALT.map((alt,i)=>`<li>${dpImg("store/"+(i+1),480,1043,alt)}</li>`).join("")}</ul>
        ${["pv","nx"].map((c,i)=>`<button class="go ${c}" type="button" aria-label="${i?"Next":"Previous"} screenshots"${i?"":" disabled"}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg></button>`).join("")}</div></div>`;function dpShopWire(el){const ul=el.querySelector("ul"),pv=el.querySelector(".pv"),nx=el.querySelector(".nx");const go=d=>ul.scrollBy({left:d*504,behavior:reduceMotion?"auto":"smooth"});const ends=()=>{pv.disabled=ul.scrollLeft<8;nx.disabled=ul.scrollLeft>ul.scrollWidth-ul.clientWidth-8};pv.addEventListener("click",()=>go(-1));nx.addEventListener("click",()=>go(1));ul.addEventListener("scroll",ends,{passive:true});ul.addEventListener("keydown",e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();go(d)}});dpSwipe(ul)}function dpSwipe(el){let g=null;const wide=()=>el.scrollWidth>el.clientWidth+1;el.addEventListener("dragstart",e=>e.preventDefault());el.addEventListener("wheel",e=>{if(!wide()||Math.abs(e.deltaX)<=Math.abs(e.deltaY))return;e.preventDefault();e.stopPropagation();el.scrollLeft+=e.deltaX*(e.deltaMode===1?16:1)},{passive:false});el.addEventListener("pointerdown",e=>{if(!e.button&&e.isPrimary&&wide())g={id:e.pointerId,x:e.clientX,y:e.clientY,l:el.scrollLeft,on:false,px:e.clientX,pt:e.timeStamp,v:0}});el.addEventListener("pointermove",e=>{if(!g||e.pointerId!==g.id)return;const dx=e.clientX-g.x,dy=e.clientY-g.y;if(!g.on){if(Math.abs(dy)>8&&Math.abs(dy)>=Math.abs(dx)){g=null;return}if(Math.abs(dx)<=6)return;g.on=true;g.x=e.clientX;el.classList.add("drag");el.setPointerCapture(e.pointerId)}e.stopPropagation();const dt=Math.max(1,e.timeStamp-g.pt);g.v=.6*g.v+.4*(g.px-e.clientX)/dt;g.px=e.clientX;g.pt=e.timeStamp;el.scrollLeft=g.l-(e.clientX-g.x)});const end=e=>{if(!g||e.pointerId!==g.id)return;const{on,v,pt}=g;g=null;if(!on)return;el.classList.remove("drag");const to=el.scrollLeft+(e.timeStamp-pt<80?v*260:0),x0=el.getBoundingClientRect().left+(parseFloat(getComputedStyle(el).paddingLeft)||0);const at=[...el.children].map(c=>c.getBoundingClientRect().left-x0+el.scrollLeft);el.scrollTo({left:at.reduce((a,b)=>Math.abs(b-to)<Math.abs(a-to)?b:a),behavior:reduceMotion?"auto":"smooth"})};el.addEventListener("pointerup",end);el.addEventListener("pointercancel",end)}function dpStoryHTML(w){const sec=(label,head,words,media)=>`<section class="dp-sec">
    <h2${label?` data-stop="${label.toLowerCase()}" data-label="${label}"`:""}>${head}</h2>
    <div class="dp-words"><p>${words}</p></div>${media}</section>`;const tool=t=>DP_TOOL[t]||PG_TOOL[t]||"";return`<div class="dps story">
  ${caseHeadHTML({heroLabel:"DishPeek, a menu translator for iPhone",hero:dpCoverBox(),icon:`${DP}icon-512.webp`,wordmark:`${DP}wordmark.svg`,word:[.198,.808,1.05],name:w.name,tagline:"Menu Translator &amp; Real Photos",problem:"A translated menu still doesn&rsquo;t show what a dish is or what&rsquo;s in it.",solution:"Scan once. AI redraws the whole menu in your language and finds a photo of every dish.",stats:[["10","languages"],["9","weeks to the App Store"],["14","allergens flagged"]],summary:"DishPeek began as homework in my mobile app class at NYU and is now live on the App Store. I designed and built all of it: the iOS app, the backend and the brand.",marks:["translate","dish"],accent:DPK.deep,night:{wordmark:`${DP}wordmark-night.svg`,accent:DPK.limeN},meta:{role:"Solo: design and build",timeline:"Oct to Dec 2026, 9 weeks",platform:"iOS, App Store",tools:[["Figma",tool("Figma")],["SwiftUI",tool("SwiftUI")],["Claude Code",tool("Claude Code")],["Firebase",tool("Firebase")],["Gemini",tool("Gemini")]]}})}
  ${sec("Why","A translation gives you a name, not a dish.","Many menus have no pictures. So after I translate one, I still have to search every dish to see what it looks like and what&rsquo;s in it. Travelers I interviewed got stuck the same way, and many of my friends have allergies they can&rsquo;t check from a name.",dpWhyBox())}
  ${sec("Tech","I had AI redraw the whole menu.","AI can now redraw a whole menu quickly and accurately enough to order from. It also looks much better than text laid over the photo, so I chose the redraw.",`<ul class="dp-three" aria-label="Three ways DishPeek has translated the same Korean menu">${DP_THREE.map(([f,t,alt])=>`<li${f==="redrawn"?' class="best"':""}>${dpWipeBox(DP+"menu/ko-photo.webp",DP+`menu/ko-${f}.webp`,alt)}${f==="redrawn"?"<em>Best</em>":""}<b>${t}</b></li>`).join("")}</ul>`)}
  ${sec(null,"I cut the wait from 45 seconds to 13.","When I first built it, the biggest problem was how long a scan took to load. I tried all sorts of ways to shorten it. In the end I ran the steps that don&rsquo;t depend on each other at the same time, and gave the redraw to a faster AI model.",`<div class="dp-fast"><div>${dpWaitBox()}${dpRec("scan","The app scanning a Korean menu: it finds 45 lines, names the dishes one by one, then wipes the redrawn menu in")}</div></div>`)}
  ${sec(null,"Every dish gets a photo, and a warning if it&rsquo;s not for you.","Tell DishPeek what you don&rsquo;t eat, and it marks those dishes. AI also searches the web for a photo of every dish, so you don&rsquo;t have to.",`<ul class="dp-row c3">
      <li>${dpRec("onboard","The first launch asks four things: eating habits, what you do not eat, allergies, and how spicy you can go, where the logo turns red and sweats as you drag")}</li>
      <li>${dpRec("list","The redrawn menu, then the list: Popular picks, then every dish with a photo and its price")}</li>
      <li>${dpRec("tap","Tapping a line on the redrawn menu opens the dish: Spicy tofu and squid stir-fry, its allergens and a warning that it is spicier than you like")}</li>
    </ul>`)}
  ${sec("Brand","I turned D and P, for DishPeek, into a winking face.","Most food brands are red and orange, so lime and blue set DishPeek apart. It&rsquo;s also a travel app, and I wanted it to feel like grass and blue sky. The logo took eleven rounds in one night.",`<div class="dp-board" role="img" aria-label="The mood board: pale green gradients, green hills under white clouds, leaves against the sky, limes and ice, an iced matcha, cold sodas and salads on blue tiles; under it, the twelve colors pulled from the pictures">${DP_MOOD.map(row=>`<div class="row">${row.map(g=>`<div style="--a:${g.reduce((t,[,w2,h])=>t+w2/h,0).toFixed(3)}">${g.map(([f,w2,h])=>dpImg("brand/mood-"+f,w2,h,"").replace("<img",`<img style="--a:${(w2/h).toFixed(3)}"`)).join("")}</div>`).join("")}</div>`).join("")}
      <ul class="dp-tones">${DP_TONES.map(c=>`<li style="background:${c}"></li>`).join("")}</ul></div>
    <div class="dp-kit"><div class="dp-type" role="img" aria-label="The typeface: SF Pro Rounded"><i></i></div>
      <ul class="dp-pal" aria-label="The palette">${DP_PAL.map(([n,c,ink,g])=>`<li style="flex:${g} 1 0;background:${c};color:${ink}">${n}<small>${c}</small></li>`).join("")}</ul></div>
    <div class="dp-logos">${["wall","wall-m"].map((f,i)=>`<img class="dp-wall${i?" m":""}" data-src="${DP}brand/${f}.svg" width="${i?980:1310}" height="${i?1310:980}" loading="lazy" decoding="async" alt="The logos in the order I tried them: food icons, single eyes, bowls, chopsticks, travel tags, cameras, letters with faces, and last the tilted d and p that became the app icon">`).join("")}
      ${dpBrandBox()}</div>`)}
  ${sec("Launch","From homework to the App Store in nine weeks.","It was my project for Mobile App Development Lab, and I tested it on real menus the whole time.",`<ol class="cv-lot dp-film dp-when" data-gs="dp:when" data-once aria-label="Nine weeks">${DP_WHEN.map(([d,t,ic])=>`<li class="in"><i>${ic?dpDisc(ic):`<img data-src="${DP}icon-512.webp" width="80" height="80" alt="">`}</i><b>${d}</b><span>${t}</span></li>`).join("")}</ol>`)}
  ${sec(null,"Now it&rsquo;s on the App Store.","DishPeek is out for iPhone, in 10 languages.",dpShopHTML())}
  <section class="dp-sec"><h2 class="sr" data-stop="film" data-label="Final video">DishPeek used in a restaurant, start to finish</h2>${dpDemoHTML()}</section>
  ${caseEndHTML({stop:"lessons",accent:DPK.deep,night:{accent:DPK.limeN},learned:[["Add limits before sharing.","Every scan costs me money, so I added sign-in and a daily scan limit before I shared the beta."],["Use exact words in prompts.","On a German menu, early redraws kept the German next to the translation. I showed the AI four wrong examples and one right one, and the German was gone."]],more:[["A Yelp for travelers.","See which dishes travelers order most at a restaurant, with their own ratings and photos."],["An Android version.",'DishPeek only runs on iPhone today. <span style="white-space:nowrap">Sign-in</span> is already set up so Android can use the same accounts.']]})}
  <div class="dp-next">${caseNextHTML(w)}</div>
</div>`}
