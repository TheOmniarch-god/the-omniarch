const CHOP_SCALE=1.7;const CHOP_WAVES=[[8,34,0],[31,22,1.3],[54,27,2.1],[79,36,.4],[101,39,4],[124,24,2.7],[148,29,5.1],[170,31,.9]];const CHOP_GLSL=`
    uniform float uT, uChop;
    vec2 chop(vec2 p){
      vec2 s = vec2(0.0);
${CHOP_WAVES.map(([deg,k0,ph])=>{const a=deg*Math.PI/180,k=k0/CHOP_SCALE,d=`vec2(${S(Math.cos(a))}, ${S(Math.sin(a))})`;return`      s += ${d} * ${S(1.35/k)} * cos(dot(p, ${d}) * ${S(k)} - uT * ${S(.6*Math.sqrt(k))} + ${S(ph)});`}).join("\n")}
      return s * uChop;
    }`;const FLOOR_WORDS=(NOT_FOUND?["404","This page sank. The pool is still open."]:["Hi, I’m The Omniarch.","I design and build products that don’t feel AI-made."]).map(tr);const LOGO_H=250,NAME=(/The Omniarch\.$/.exec(FLOOR_WORDS[0])||["The Omniarch."])[0];const FLOOR_CJK=/[\u3400-\u9fff]/.test(FLOOR_WORDS[1]);const floorPieces=s=>FLOOR_CJK?s.match(/[^，、；：]+[，、；：]?/g):s.split(" ");const TEXT_PPU=512;const TEXT_D=.04;const MOSAIC=.014;const MAX_LINES=4;const faceOf=v=>getComputedStyle(document.documentElement).getPropertyValue(v).trim();const textFont=(weight,px,v)=>`${weight} ${px}px ${faceOf(v)}`;let OMNI_IMG=null;loadImage("assets/omniarch-night.png").then(im=>{OMNI_IMG=im;FT.key="";layoutFloats()}).catch(()=>{});const FT={tex:new THREE.DataTexture(new Uint8Array([255,0,0,255]),1,1),key:"",w:1,h:1,scale:1,lines:[]};FT.tex.needsUpdate=true;const TEXT_REACH=Math.ceil(TEXT_D*TEXT_PPU+.5)+1;const TEXT_STEPS=[1,-1].map(way=>Uint8Array.from({length:TEXT_REACH*TEXT_REACH+1},(_,d2)=>Math.round((Math.max(-1,Math.min(1,way*(Math.sqrt(d2)-.5)/TEXT_PPU/TEXT_D))*.5+.5)*255)));function edgeMap(px,W,H){const N=W*H,R=TEXT_REACH,R2=R*R,K=new Uint8Array(N),G=new Uint8Array(N),q=new Uint8Array(N),hx=new Uint8Array(W);for(let i=0;i<N;i++)K[i]=px[i*4]>127?1:0;G.fill(R,0,W);for(let i=W;i<N;i++)G[i]=K[i]!==K[i-W]?1:Math.min(R,G[i-W]+1);for(let i=N-W-1;i>=0;i--){const u=K[i]!==K[i+W]?1:G[i+W]+1;if(u<G[i])G[i]=u}for(let y=0;y<H;y++){const row=y*W;let n=R+1;for(let x=0;x<W;x++){const i=row+x;n=G[i]<R||x>0&&K[i]!==K[i-1]||x<W-1&&K[i]!==K[i+1]?0:Math.min(R+1,n+1);hx[x]=n}n=R+1;for(let x=W-1;x>=0;x--){n=hx[x]===0?0:Math.min(R+1,n+1);if(n<hx[x])hx[x]=n}for(let x=0;x<W;x++){const i=row+x,s=K[i];let best=R2;if(hx[x]<=R){best=Math.min(R2,G[i]*G[i]);for(let d=1;d*d<best;d++){const dd=d*d;if(x>=d){const j=i-d,c=K[j]!==s?dd:dd+G[j]*G[j];if(c<best)best=c}if(x+d<W){const j=i+d,c=K[j]!==s?dd:dd+G[j]*G[j];if(c<best)best=c}}}q[i]=TEXT_STEPS[s][best]}}return q}function drawFloorText(tall){FT.inFace=!document.fonts||[[700,FLOOR_WORDS[0]],[500,FLOOR_WORDS[1]]].every(([w,s])=>document.fonts.check(textFont(w,64,"--display"),s));const PPU=TEXT_PPU,m0=document.createElement("canvas").getContext("2d");const S2=.2;m0.font=textFont(500,S2*PPU,"--display");const SEP=FLOOR_CJK?"":" ";const words=floorPieces(FLOOR_WORDS[1]),n=Math.min(tall?3:2,words.length),widthOf=ws=>m0.measureText(ws.join(SEP)).width;let body=null,bodyW=Infinity;(function split(start,k,acc){if(k===1){const s=[...acc,words.slice(start)],w=Math.max(...s.map(widthOf));if(w<bodyW){bodyW=w;body=s.map(ws=>ws.join(SEP))}return}for(let e=start+1;e<=words.length-k+1;e++)split(e,k-1,[...acc,words.slice(start,e)])})(0,n,[]);m0.font=textFont(700,100,"--display");const helloEm=m0.measureText(FLOOR_WORDS[0]).width/100;const S1=Math.min(S2*2.1,1.1*bodyW/PPU/helloEm);const lines=[{text:FLOOR_WORDS[0],size:S1,weight:700,face:"--display"},...body.map(text=>({text,size:S2,weight:500,face:"--display"}))];lines[0].base=S1*.95;for(let i=1;i<lines.length;i++)lines[i].base=i===1?lines[0].base+S1*.32+S2*1.05:lines[i-1].base+S2*(FLOOR_CJK?1.5:1.3);const blockW=Math.max(helloEm*S1,bodyW/PPU),blockH=lines[lines.length-1].base+S2*.28;const pad=Math.ceil(TEXT_D*PPU)+2;const W=Math.ceil(blockW*PPU)+2*pad,H=Math.ceil(blockH*PPU)+2*pad;const cv=document.createElement("canvas");cv.width=W;cv.height=H;const g=cv.getContext("2d",{willReadFrequently:true});g.fillStyle="#000";g.fillRect(0,0,W,H);g.fillStyle="#fff";g.textAlign="center";g.textBaseline="alphabetic";for(const ln of lines){g.font=textFont(ln.weight,ln.size*PPU,ln.face);g.fillText(ln.text,W/2,pad+ln.base*PPU);ln.hw=g.measureText(ln.text).width/2/PPU;ln.mid=pad+(ln.base-ln.size*.35)*PPU}const cv2=document.createElement("canvas");cv2.width=W;cv2.height=H;const g2=cv2.getContext("2d",{willReadFrequently:true});g2.drawImage(cv,0,0);const h0=lines[0],base0=pad+h0.base*PPU;g.font=g2.font=textFont(h0.weight,h0.size*PPU,h0.face);const lineW=g.measureText(h0.text).width,preW=g.measureText(h0.text.slice(0,-NAME.length)).width;g.textAlign="left";const nameM=g.measureText(NAME);g.textAlign="center";const nx0=W/2-lineW/2+preW;const ix0=nx0-nameM.actualBoundingBoxLeft,ix1=nx0+nameM.actualBoundingBoxRight;const iy0=base0-nameM.actualBoundingBoxAscent,iy1=base0+nameM.actualBoundingBoxDescent;g2.fillStyle="#000";g2.fillRect(ix0-3,iy0-3,ix1-ix0+6,iy1-iy0+6);const T=MOSAIC*PPU,toTile=(v,c)=>Math.round((v-c)/T);const rows=Math.max(6,Math.round((iy1-iy0)/T)),per=rows/LOGO_H;const cols=Math.max(12,Math.round((ix1-ix0)/T));const gy1=toTile(iy1,H/2),gy0=gy1-rows;const gx0=toTile((ix0+ix1)/2,W/2)-Math.round(cols/2);const bw=Math.max(2,Math.floor((cols-5*Math.max(1,Math.round(21*per)))/6));const spare=Math.max(5,cols-6*bw),gBase=Math.floor(spare/5),gExtra=spare-5*gBase;const gaps=[0,1,2,3,4].map(i=>gBase+([2,0,4,1,3].indexOf(i)<gExtra?1:0));const colX=[0];for(let i=0;i<5;i++)colX.push(colX[i]+bw+gaps[i]);const vy=u=>Math.round(u*per);const armTop=vy(111),low=vy(132),vGap=low-armTop;const blocks=[[colX[0],0,bw,rows],[colX[1],0,bw,armTop],[colX[1],low,bw,rows-low],[colX[2],low-vGap-bw,bw,bw],[colX[2],low,bw,rows-low],[colX[3],low,bw,rows-low],[colX[4],low,bw,rows-low],[colX[5],rows-bw,bw,bw]];if(OMNI_IMG){const bw=ix1-ix0,bh=iy1-iy0,sz=Math.min(bw,bh)*0.92;g2.drawImage(OMNI_IMG,(ix0+ix1-sz)/2,(iy0+iy1-sz)/2,sz,sz)}FT.name={x0:(ix0-W/2)/PPU,x1:(ix1-W/2)/PPU,z:((iy0+iy1)/2-H/2)/PPU};const line=new Uint8Array(H);for(let y=0;y<H;y++){let li=0;for(let k=1;k<lines.length;k++)if(Math.abs(y-lines[k].mid)<Math.abs(y-lines[li].mid))li=k;line[y]=Math.round(li/(MAX_LINES-1)*255)}const job={W,H,line,px:g.getImageData(0,0,W,H).data,logo:null};if(!NOT_FOUND){const all=[[ix0-3,iy0-3,ix1+3,iy1+3]];const E=2*(TEXT_REACH+2),x0=Math.max(0,Math.floor(Math.min(...all.map(r=>r[0])))-E),y0=Math.max(0,Math.floor(Math.min(...all.map(r=>r[1])))-E);const w=Math.min(W,Math.ceil(Math.max(...all.map(r=>r[2])))+E)-x0,h=Math.min(H,Math.ceil(Math.max(...all.map(r=>r[3])))+E)-y0;job.logo={x0,y0,w,h,px:g2.getImageData(x0,y0,w,h).data}}FT.w=W/2/PPU;FT.h=H/2/PPU;FT.lines=lines.map(ln=>({z:(ln.mid-H/2)/PPU,hw:ln.hw}));const id=FT.job=(FT.job||0)+1;const show=out=>{if(id!==FT.job)return;const tex=new THREE.DataTexture(out,W,H,THREE.RGBAFormat,THREE.UnsignedByteType);tex.minFilter=tex.magFilter=THREE.LinearFilter;tex.generateMipmaps=false;tex.needsUpdate=true;FT.tex.dispose();waterMat.uniforms.textTex.value=FT.tex=tex};if(id===1&&!reduceMotion&&window.Worker)try{const w=new Worker(URL.createObjectURL(new Blob([`const TEXT_REACH=${TEXT_REACH},TEXT_STEPS=${JSON.stringify(TEXT_STEPS.map(s=>[...s]))};${edgeMap};${floorMap};onmessage=(e)=>{const o=floorMap(e.data);postMessage(o,[o.buffer])}`],{type:"text/javascript"})));w.onmessage=e=>{w.terminate();show(e.data)};w.onerror=()=>{w.terminate();show(floorMap(job))};w.postMessage(job);return}catch(e){}show(floorMap(job))}function floorMap({W,H,px,line,logo}){const word=edgeMap(px,W,H),out=new Uint8Array(W*H*4);for(let y=0,i=0,o=0;y<H;y++)for(let x=0;x<W;x++,i++,o+=4){out[o]=out[o+2]=word[i];out[o+1]=line[y];out[o+3]=255}if(!logo)return out;const{x0,y0,w,h}=logo,near=edgeMap(logo.px,w,h),E=TEXT_REACH+2;const xa=x0?E:0,ya=y0?E:0,xz=x0+w<W?w-E:w,yz=y0+h<H?h-E:h;for(let y=ya;y<yz;y++)for(let x=xa;x<xz;x++)out[((y0+y)*W+x0+x)*4+2]=near[y*w+x];return out}function fitFloorText(){const tall=camera.aspect<1,key=[tall?"tall":"wide",faceOf("--display")].join("|");if(key!==FT.key){FT.key=key;drawFloorText(tall);prefetchWorkMaps()}const fh=waterMat.uniforms.floorHalf.value,mx=tall?.15:.45,mz=tall?.6:.5;FT.scale=Math.min(1.3,(fh.x-mx)/FT.w,(fh.y-mz)/FT.h);waterMat.uniforms.textRect.value.set(0,0,FT.w*FT.scale,FT.h*FT.scale);waterMat.uniforms.textScale.value=FT.scale}function loadFloorFaces(){if(!document.fonts)return;Promise.all([document.fonts.load(textFont(700,64,"--display"),FLOOR_WORDS[0]),document.fonts.load(textFont(500,64,"--display"),FLOOR_WORDS[1])]).then(()=>{if(FT.key&&!FT.inFace){FT.key="";layoutFloats()}}).catch(()=>{})}loadFloorFaces();const FLOOR_WORKS={lockedin:["LockedIn AI","An interview coach and copilot, on your phone."],courierverse:["CourierVerse","Running is boring. I built a game to fix that."],darksand:["Dark Sand","Record, see and share your dreams."],bump:["Bump","Never wait alone."],inquirer:["Philadelphia Inquirer","Local on the App"],dishpeek:["DishPeek","Menu Translator & Real Photos"]};const floorVideoEl=src=>{let v=null;return()=>{if(!v){v=Object.assign(document.createElement("video"),{muted:true,loop:true,playsInline:true,preload:"auto"});v.setAttribute("muted","");v.setAttribute("playsinline","");v.src=src}return v}};const FLOOR_VIDEO={lockedin:{aspect:1280/776,el:floorVideoEl("assets/work/lockedin/rec/floor-hero.mp4")},courierverse:{aspect:1280/720,el:floorVideoEl("assets/work/courierverse/rec/floor-hero.mp4")},darksand:{aspect:1176/720,el:floorVideoEl("assets/work/darksand/rec/floor-hero.mp4")},bump:{aspect:1280/720,el:floorVideoEl("assets/work/bump/rec/teaser.mp4")},inquirer:{aspect:1280/720,el:floorVideoEl("assets/work/inquirer/rec/opener.mp4")},dishpeek:{aspect:1280/720,el:floorVideoEl("assets/work/dishpeek/rec/floor-hero.mp4")}};const FLOOR_VIDEO_LINE=false;const FLOOR_VIDEO_FILL=.8;const FLOOR_VIDEO_WIDE=.6;const FLOOR_VIDEO_NAME=.7;const ALT_TURN=.45;const ALT_HOLD=.2;const ALT={maps:{},key:"",want:null,held:0,a:{id:null,mix:0},b:{id:null,mix:0},blank:new THREE.DataTexture(new Uint8Array([255,0,255,255]),1,1)};ALT.blank.needsUpdate=true;function drawWorkText(id){const[name,line]=FLOOR_WORKS[id].map(tr),tall=camera.aspect<1,CJK=/[㐀-鿿]/.test(line),vid=FLOOR_VIDEO[id];const PPU=TEXT_PPU,m0=document.createElement("canvas").getContext("2d"),SEP=CJK?"":" ";const pieces=CJK?line.match(/[^，、；：。]+[，、；：。]?/g):line.split(" ");const S2=.2;m0.font=textFont(500,S2*PPU,"--display");const n=Math.min(tall?3:2,pieces.length),widthOf=ws=>m0.measureText(ws.join(SEP)).width;let body=null,bodyW=Infinity;(function split(start,k,acc){if(k===1){const s=[...acc,pieces.slice(start)],w=Math.max(...s.map(widthOf));if(w<bodyW){bodyW=w;body=s.map(ws=>ws.join(SEP))}return}for(let e=start+1;e<=pieces.length-k+1;e++)split(e,k-1,[...acc,pieces.slice(start,e)])})(0,n,[]);m0.font=textFont(700,100,"--display");const nameEm=m0.measureText(name).width/100;let S1=Math.min(S2*2.1,1.1*bodyW/PPU/nameEm);const gapOf=(s12,s22)=>[s12*.95,s12*.95+s12*.32+s22*1.05];if(vid&&!FLOOR_VIDEO_LINE)body=[];let blockW=Math.max(nameEm*S1,bodyW/PPU),blockH=gapOf(S1,S2)[1]+(body.length-1)*S2*(CJK?1.5:1.3)+S2*.28;const pad=Math.ceil(TEXT_D*PPU)+2;let fit=Math.min(1,(2*FT.w-2*pad/PPU)/blockW,(2*FT.h-2*pad/PPU)/blockH),vtext=null;if(vid){S1*=FLOOR_VIDEO_NAME;blockW=Math.max(nameEm*S1,body.length?bodyW/PPU:0);blockH=body.length?gapOf(S1,S2)[1]+(body.length-1)*S2*(CJK?1.5:1.3)+S2*.28:S1*.95;fit=Math.min(1,(2*FT.w-2*pad/PPU)/blockW);vtext={blockH:blockH*fit,inkTop:S1*.23*fit,inkH:(blockH-S1*.23)*fit,gap:S2*.5*fit}}const s1=S1*fit,s2=S2*fit;blockW*=fit;blockH*=fit;const lines=[{text:name,size:s1,weight:700},...body.map(text=>({text,size:s2,weight:500}))];lines[0].base=s1*.95;for(let i=1;i<lines.length;i++)lines[i].base=i===1?gapOf(s1,s2)[1]:lines[i-1].base+s2*(CJK?1.5:1.3);const W=Math.ceil(blockW*PPU)+2*pad,H=Math.ceil(blockH*PPU)+2*pad;const cv=document.createElement("canvas");cv.width=W;cv.height=H;const g=cv.getContext("2d",{willReadFrequently:true});g.fillStyle="#000";g.fillRect(0,0,W,H);g.fillStyle="#fff";g.textAlign="center";g.textBaseline="alphabetic";for(const ln of lines){g.font=textFont(ln.weight,ln.size*PPU,"--display");g.fillText(ln.text,W/2,pad+ln.base*PPU)}const N=W*H,q=edgeMap(g.getImageData(0,0,W,H).data,W,H),out=new Uint8Array(N*4);for(let i=0;i<N;i++){out[i*4]=q[i];out[i*4+3]=255}const tex=new THREE.DataTexture(out,W,H,THREE.RGBAFormat,THREE.UnsignedByteType);tex.minFilter=tex.magFilter=THREE.LinearFilter;tex.generateMipmaps=false;tex.needsUpdate=true;return{tex,w:W/2/PPU,h:H/2/PPU,vtext}}function videoLayout(m,aspect){const k=FT.scale,T=m.vtext,textH=T.inkH*k,gap=T.gap*k,pad=(Math.ceil(TEXT_D*TEXT_PPU)+2)/TEXT_PPU*k;const F=waterMat.uniforms.floorHalf.value;const R=F.y*FLOOR_VIDEO_FILL;const wMax=2*F.x*FLOOR_VIDEO_WIDE;let s=1,vh=Math.min(2*R-textH-gap,wMax/aspect);if(vh<1.4*textH){s=2*R/(2.4*textH+gap);vh=Math.min(1.4*textH*s,wMax/aspect)}const top=-(s*(textH+gap)+vh)/2;return{z:top+s*(T.blockH*k/2-T.inkTop*k),k:s,box:{z:top+s*(textH+gap)+vh/2,hw:vh*aspect/2,hh:vh/2}}}function workMap(id){if(ALT.key!==FT.key){for(const m of Object.values(ALT.maps))m.tex.dispose();ALT.maps={};ALT.key=FT.key}return ALT.maps[id]||(ALT.maps[id]=drawWorkText(id))}function prefetchWorkMaps(){if(!matchMedia("(hover: hover)").matches||NOT_FOUND)return;const ids=Object.keys(FLOOR_WORKS).filter(id=>!(ALT.key===FT.key&&ALT.maps[id]));if(!ids.length||!FT.key)return;const idle=window.requestIdleCallback||(f=>setTimeout(f,200));idle(()=>{if(FT.key)workMap(ids[0]);prefetchWorkMaps()})}function updateWorkWords(dt){const U=waterMat.uniforms,A=ALT.a,B=ALT.b;const ud=hovered&&hovered.userData,app=ud&&ud.app;const now=app&&FLOOR_WORKS[app.id]&&VIEW.mode==="home"&&PTR.kind!=="touch"&&!NOT_FOUND?app.id:null;if(now)ALT.want=now,ALT.held=0;else if(ALT.want&&(ALT.held+=dt)>ALT_HOLD)ALT.want=null;if(ALT.key!==FT.key&&A.id)A.id=B.id=null,A.mix=B.mix=0;const want=ALT.want,step=reduceMotion?1:dt/ALT_TURN;const up=s=>{s.mix=Math.min(1,s.mix+step)},down=s=>{s.mix=Math.max(0,s.mix-step)};if(!A.id||A.mix===0&&want!==A.id){A.id=want;B.id=null;B.mix=0}if(!want){down(A);B.mix=Math.min(B.mix,A.mix)}else if(want===A.id){up(A);down(B)}else if(!B.id||want===B.id){B.id=want;up(B)}else down(B);if(B.id&&B.mix===0&&want!==B.id)B.id=null;if(B.id&&B.mix===1){A.id=B.id;A.mix=1;B.id=null;B.mix=0}if(!A.id)A.mix=0;const put=(s,tex,rect)=>{if(!s.id)return;const m=workMap(s.id),v=FLOOR_VIDEO[s.id],L=v?m.lay=videoLayout(m,v.aspect):{z:0,k:1};U[tex].value=m.tex;U[rect].value.set(0,L.z,m.w*FT.scale*L.k,m.h*FT.scale*L.k)};put(A,"altTex","altRect");put(B,"altTex2","altRect2");const ease=s=>s.id?s.mix*s.mix*(3-2*s.mix):0;U.altMix.value=ease(A);U.altMix2.value=ease(B);updateFloorVideo(step)}const FV={};const FV_LAND=.4;function updateFloorVideo(step){const U=waterMat.uniforms,A=ALT.a,B=ALT.b;for(const s of[A,B])if(FLOOR_VIDEO[s.id]&&!FV[s.id]){const video=FLOOR_VIDEO[s.id].el(),tex=new THREE.VideoTexture(video);tex.minFilter=THREE.LinearMipmapLinearFilter;tex.magFilter=THREE.LinearFilter;tex.generateMipmaps=true;FV[s.id]={video,tex,mix:0,t:-1,ready:false}}for(const[id,f]of Object.entries(FV)){const slot=id===A.id?A:id===B.id?B:null,v=f.video;f.ready=v.readyState>=2&&v.videoWidth>0;if(slot&&v.paused&&!reduceMotion){const pl=v.play();if(pl)pl.catch(()=>{})}if(!slot&&f.mix===0&&!v.paused)v.pause();f.mix=slot&&f.ready?Math.min(1,f.mix+step):Math.max(0,Math.min(f.mix-step,slot?slot.mix:0))}U.vidR.value=Math.max(POOL_R.value-LIP,.004)*(HOME_Y+DEPTH/1.333)/HOME_Y;for(const[s,n]of[[A,""],[B,"2"]]){const f=FV[s.id],mix=f&&f.ready?Math.min(f.mix,s.mix):0;U["vidMix"+n].value=mix*mix*(3-2*mix);if(!mix)continue;if(f.video.currentTime!==f.t||U["vidTex"+n].value!==f.tex){f.t=f.video.currentTime;f.tex.needsUpdate=true;U["vidTex"+n].value=f.tex}const b=workMap(s.id).lay.box;U["vidRect"+n].value.set(-b.hw,b.z-b.hh,b.hw,b.z+b.hh)}}const TEXT_GLSL=`
    uniform sampler2D textTex;
    uniform vec4 textRect;                 // the map on the floor: its centre (x, z) and half size
    uniform float textScale;               // the map's size against the size it was drawn at
    uniform float lineRise[${MAX_LINES}];  // how far each line has come up, 0 to 1
    uniform float logoMix;                 // 0: the name in letters; 1: the logo. Between, tiles turn at random
    uniform sampler2D altTex;              // a work's name and line, on the cursor over its float (FLOOR_WORKS)
    uniform vec4 altRect;
    uniform float altMix;                  // 0: the hello; 1: the work. Between, tiles turn at random
    uniform sampler2D altTex2;             // the next work, turning straight from that one (updateWorkWords)
    uniform vec4 altRect2;
    uniform float altMix2;
    uniform sampler2D vidTex, vidTex2;     // the slots' works' videos, a's and b's (FLOOR_VIDEO, updateFloorVideo), read in screenAt
    uniform vec4 vidRect, vidRect2;        // their boxes on the floor: x0, z0, x1, z1
    uniform float vidMix, vidMix2;         // how far their tiles have turned in (0: no video in that slot)
    uniform float vidR;                    // their corners' radius on the floor (updateFloorVideo)
    ${CHOP_GLSL}
    const float TEXT_D = ${S(TEXT_D)};
    const float MOSAIC = ${S(MOSAIC)};
    // the words at floor point p: x, the signed distance to the nearest letter's edge (negative
    // inside, reaching out to TEXT_D); y, the line it belongs to
    vec2 textAt(vec2 p, float logo){
      vec2 l = (p - textRect.xy) / textRect.zw;
      if (abs(l.x) >= 1.0 || abs(l.y) >= 1.0) return vec2(TEXT_D * textScale, 0.0);
      vec4 t = texture2D(textTex, l * 0.5 + 0.5);
      return vec2((mix(t.r, t.b, logo) * 2.0 - 1.0) * TEXT_D * textScale, floor(t.g * ${MAX_LINES-1}.0 + 0.5));
    }
    // a work's words at p, as textAt's x: the first slot's, or the next one's (two)
    float altAt(vec2 p, bool two){
      vec2 l = (p - (two ? altRect2.xy : altRect.xy)) / (two ? altRect2.zw : altRect.zw);
      if (abs(l.x) >= 1.0 || abs(l.y) >= 1.0) return TEXT_D * textScale;
      float r = two ? texture2D(altTex2, l * 0.5 + 0.5).r : texture2D(altTex, l * 0.5 + 0.5).r;
      return (r * 2.0 - 1.0) * TEXT_D * textScale;
    }
    float riseOf(float i){ return i < 0.5 ? lineRise[0] : i < 1.5 ? lineRise[1] : i < 2.5 ? lineRise[2] : lineRise[3]; }
    // the mosaic: square tiles on a grid. A tile whose centre lies inside a letter is dark blue, set in
    // pale grout, each a shade apart from the next; a line's tiles turn up at random as it comes in
    vec3 mosaicAt(vec2 p, vec3 alb){
      float m = MOSAIC * textScale;
      vec2 cell = floor(p / m);
      vec2 hs = fract(sin(vec2(dot(cell, vec2(12.9898, 78.233)), dot(cell, vec2(39.3468, 11.135)))) * 43758.5453);
      // each tile turns from the word to the logo at its own moment as logoMix runs from 0 to 1
      float turn = fract(hs.x * 17.13 + hs.y * 5.71);
      // Transmission text: specks drift in a cloud, converge into the letters, then hold together as
      // flickering signal grain with a slow shimmer sweep and brief glitch bursts (uixmat, just the text).
      float now = uT * 3.0;
      float assemble = exp(-max(now - 0.2, 0.0) * 0.85);
      float gs = fract(now / 9.0);
      float burst = smoothstep(0.91, 0.94, gs) * (1.0 - smoothstep(0.97, 1.0, gs));
      float scatter = max(assemble, burst * 0.5);
      float glitch = smoothstep(0.962, 0.974, gs) * (1.0 - smoothstep(0.985, 0.996, gs));
      float band = step(0.5, fract(cell.y * 0.37 + floor(now * 24.0) * 0.13));
      vec2 cloud = (vec2(hs.x, fract(hs.x * 37.1 + hs.y * 11.7)) - 0.5) * 1.5 * scatter
                 + vec2(glitch * band * (hs.x - 0.5) * 0.28, 0.0);
      vec2 sampleP = (cell + 0.5) * m + cloud;
      // and from the hello to a work, at a moment of its own; from that work to the next at the same moment
      float wt = fract(hs.y * 13.71 + hs.x * 3.19);
      bool two = wt < altMix2 * 1.02 - 0.01;
      if (two || wt < altMix * 1.02 - 0.01) {
        if (altAt(sampleP, two) > 0.0) return alb;
      } else {
        vec2 t = textAt(sampleP, step(turn, logoMix * 1.02 - 0.01));
        if (t.x > 0.0) return alb;
        if (hs.x >= riseOf(t.y)) return alb;
      }
      // Static grain: individual specks drop in and out ~18 times a second; a bright sweep travels across.
      float sweep = exp(-pow((p.x - (fract(now * 0.18) * 5.0 - 2.5)) * 1.8, 2.0));
      float flick = fract(sin(dot(cell, vec2(127.1, 311.7)) + floor(now * 18.0) * 73.13) * 43758.5453);
      if (flick > 0.72 - 0.20 * sweep) return alb * 0.93;
      vec2 f = fract(p / m), e = min(f, 1.0 - f);
      float tile = smoothstep(0.05, 0.16, min(e.x, e.y));
      float grain = 0.70 + 0.30 * hs.y + 0.25 * sweep;
      return mix(alb * 0.93, mix(vec3(0.015, 0.018, 0.022) * grain, vec3(1.0, 1.0, 1.0) * (0.72 + 0.42 * hs.y) * grain, uNight), tile);
    }`;const FLOOR_HIT_GLSL=`
    const float IOR = 1.0 / 1.333;
    const float POOL = ${S(POOL)};
    const float DEPTH = ${S(DEPTH)};
    uniform sampler2D water; uniform vec3 light;
    uniform float uFocal, uSimGain;
    ${CHOP_GLSL}
    vec3 toFloor(vec3 origin, vec3 dir){ return origin + dir * ((-origin.y - DEPTH) / dir.y); }
    // where the sunlight through grid point xy (in -1..1) lands on the floor
    vec3 floorHit(vec2 xy){
      vec4 info = texture2D(water, xy * 0.5 + 0.5);
      info.ba *= uSimGain;   // the sim runs hot; tame its slope before refracting
      info.ba += chop(xy * POOL);
      vec2 slope = clamp(info.ba, vec2(-0.999), vec2(0.999));
      float sl = min(dot(slope, slope), 0.999);
      vec3 normal = normalize(vec3(slope.x, sqrt(max(0.001, 1.0 - sl)), slope.y));
      vec3 flatRay = refract(-light, vec3(0.0, 1.0, 0.0), IOR);
      vec3 surface = vec3(xy.x * POOL, 0.0, -xy.y * POOL);
      vec3 flatHit = toFloor(surface, flatRay);
      vec3 bentHit = toFloor(surface + vec3(0.0, info.r, 0.0), refract(-light, normal, IOR));
      return flatHit + (bentHit - flatHit) * uFocal;
    }`;const causticsU={water:{value:null},light:{value:LIGHT.clone()},uT:{value:0},uChop:{value:.6},uFocal:{value:1},uSimGain:{value:.5},tLand:{value:null},uFrom:{value:new THREE.Vector2}};const LANDS=renderer.capabilities.isWebGL2&&renderer.extensions.has("EXT_color_buffer_float");const landRT=LANDS?new THREE.WebGLRenderTarget(CAUSTIC_GRID+3,CAUSTIC_GRID+3,{type:THREE.FloatType,format:THREE.RGFormat,minFilter:THREE.NearestFilter,magFilter:THREE.NearestFilter,depthBuffer:false}):null;if(LANDS)causticsU.tLand.value=landRT.texture;const landMat=new THREE.ShaderMaterial({uniforms:causticsU,vertexShader:"void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`precision highp float;
    ${FLOOR_HIT_GLSL}
    void main(){ gl_FragColor = vec4(floorHit((gl_FragCoord.xy - 1.5) * (2.0 / ${CAUSTIC_GRID}.0) - 1.0).xz, 0.0, 1.0); }`,depthTest:false,depthWrite:false,blending:THREE.NoBlending});const causticsMat=new THREE.ShaderMaterial({uniforms:causticsU,vertexShader:`
    attribute float band;
    uniform vec2 uFrom;              // the first grid point drawn
    varying float vLight;
    #define H (2.0 / ${CAUSTIC_GRID}.0)
    #if ${LANDS?1:0}
      const float POOL = ${S(POOL)};
      const float DEPTH = ${S(DEPTH)};
      const float IOR = 1.0 / 1.333;
      uniform vec3 light;
      uniform highp sampler2D tLand;     // said out loud: left to itself a phone may read it at half the precision
      vec2 landAt(vec2 g){ return texelFetch(tLand, ivec2(g) + 1, 0).xy; }
    #else
      ${FLOOR_HIT_GLSL}
      vec2 landAt(vec2 g){ return floorHit(g * H - 1.0).xz; }
    #endif
    void main(){
      // How much light gathers here: the area a grid cell covered on the floor with flat water,
      // over the area it covers now, measured at this vertex from its neighbours. Per vertex, so
      // it blends smoothly across each triangle; reading it per triangle (dFdx in the fragment
      // shader) made each triangle one flat value, and the web showed as blurry little squares.
      vec2 g = min(uFrom + position.xy + vec2(band, 0.0), vec2(${CAUSTIC_GRID}.0));
      vec2 a = landAt(g + vec2(1.0, 0.0)) - landAt(g - vec2(1.0, 0.0)), b = landAt(g + vec2(0.0, 1.0)) - landAt(g - vec2(0.0, 1.0));
      float newArea = abs(a.x * b.y - a.y * b.x);
      float flatArea = (2.0 * H * POOL) * (2.0 * H * POOL);
      vLight = clamp(flatArea / max(newArea, 1e-7), 0.0, 4.0);
      vec3 flatRay = refract(-light, vec3(0.0, 1.0, 0.0), IOR);
      vec2 clip = (landAt(g) + flatRay.xz / flatRay.y * DEPTH) / POOL;
      gl_Position = vec4(clip.x, -clip.y, 0.0, 1.0);
    }`,fragmentShader:`precision highp float;
    varying float vLight;
    void main(){ gl_FragColor = vec4(vLight, 0.0, 0.0, 1.0); }`,blending:THREE.CustomBlending,blendEquation:THREE.AddEquation,blendSrc:THREE.OneFactor,blendDst:THREE.OneFactor,depthTest:false,depthWrite:false,side:THREE.DoubleSide});const BAND=16;const causticsGeo=new THREE.InstancedBufferGeometry;{const n=BAND+1,at=new Float32Array(n*(CAUSTIC_GRID+1)*3),ix=new Uint16Array(BAND*CAUSTIC_GRID*6);for(let y=0,o=0;y<=CAUSTIC_GRID;y++)for(let x=0;x<n;x++){at[o++]=x;at[o++]=y;o++}for(let y=0,o=0;y<CAUSTIC_GRID;y++)for(let x=0;x<BAND;x++){const ll=y*n+x,lr=ll+1,ul=ll+n,ur=ul+1;ix[o++]=ul;ix[o++]=ll;ix[o++]=ur;ix[o++]=ll;ix[o++]=lr;ix[o++]=ur}causticsGeo.setAttribute("position",new THREE.BufferAttribute(at,3));causticsGeo.setIndex(new THREE.BufferAttribute(ix,1));causticsGeo.setAttribute("band",new THREE.InstancedBufferAttribute(Float32Array.from({length:Math.ceil(CAUSTIC_GRID/BAND)},(_,i)=>i*BAND),1))}const causticsMesh=new THREE.Mesh(causticsGeo,causticsMat);causticsMesh.frustumCulled=false;causticsScene.add(causticsMesh);const causticsTmp=causticsRT.clone();causticsRT.texture.wrapS=causticsRT.texture.wrapT=THREE.MirroredRepeatWrapping;const causticsBlurMat=new THREE.ShaderMaterial({uniforms:{src:{value:null},dir:{value:new THREE.Vector2}},vertexShader:`varying vec2 coord;
    void main(){ coord = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`precision highp float;
    uniform sampler2D src; uniform vec2 dir;
    varying vec2 coord;
    void main(){
      float c = texture2D(src, coord).r * 0.2270270270
              + (texture2D(src, coord + dir * 1.3846153846).r + texture2D(src, coord - dir * 1.3846153846).r) * 0.3162162162
              + (texture2D(src, coord + dir * 3.2307692308).r + texture2D(src, coord - dir * 3.2307692308).r) * 0.0702702703;
      gl_FragColor = vec4(c, 0.0, 0.0, 1.0);
    }`,depthTest:false,depthWrite:false});const causticsBlurScene=new THREE.Scene;const causticsBlurQuad=new THREE.Mesh(new THREE.PlaneGeometry(2,2),causticsBlurMat);causticsBlurQuad.frustumCulled=false;causticsBlurScene.add(causticsBlurQuad);const CAUSTIC_BEND=.45,CAUSTIC_EDGE=.8;const causticNeed=new THREE.Vector4,causticHas=new THREE.Vector4(1,1,-1,-1);function aimCaustics(){const fh=waterMat.uniforms.floorHalf.value,X=Math.max(POOL_HALF.x,fh.x),Z=Math.max(POOL_HALF.y,fh.y);let x0=-X,x1=X,z0=-Z,z1=Z;if(VIEW.mode==="room"){const c=camFor(VIEW.room),hz=HOME_Y*Math.tan(THREE.MathUtils.degToRad(camera.fov)/2);const ex=wallFoot(hz*camera.aspect,HOME_Y)+CAUSTIC_EDGE,ez=wallFoot(hz,HOME_Y)+CAUSTIC_EDGE;x0=Math.max(x0,c.x-ex);x1=Math.min(x1,c.x+ex);z0=Math.max(z0,c.z-ez);z1=Math.min(z1,c.z+ez)}const kx=SUN_IN_WATER.x/SUN_IN_WATER.y*DEPTH,kz=SUN_IN_WATER.z/SUN_IN_WATER.y*DEPTH,in1=v=>THREE.MathUtils.clamp(v/POOL,-1,1);causticNeed.set(in1(x0+Math.min(kx,0)),in1(-z1-Math.max(kz,0)),in1(x1+Math.max(kx,0)),in1(-z0-Math.min(kz,0)))}function causticPart(rt,more){const n=rt.width,N=causticNeed,x=Math.max(0,Math.floor((N.x*.5+.5)*n)-more),y=Math.max(0,Math.floor((N.y*.5+.5)*n)-more);rt.scissor.set(x,y,Math.min(n,Math.ceil((N.z*.5+.5)*n)+more)-x,Math.min(n,Math.ceil((N.w*.5+.5)*n)+more)-y);rt.scissorTest=true}function drawCaustics(due){aimCaustics();const N=causticNeed,has=causticHas;if(!due&&has.x<=N.x&&has.y<=N.y&&has.z>=N.z&&has.w>=N.w)return;has.copy(N);causticsU.water.value=water.texture;const m=CAUSTIC_BEND/POOL+20/CAUSTIC_RES,cell=v=>THREE.MathUtils.clamp((v+1)*CAUSTIC_GRID/2,0,CAUSTIC_GRID);const x0=Math.floor(cell(N.x-m)),y0=Math.floor(cell(N.y-m)),x1=Math.ceil(cell(N.z+m)),y1=Math.ceil(cell(N.w+m)),bands=Math.ceil((x1-x0)/BAND);causticsU.uFrom.value.set(x0,y0);causticsGeo.instanceCount=bands;causticsGeo.setDrawRange(0,(y1-y0)*BAND*6);const pass=causticsBlurQuad;if(LANDS){landRT.scissor.set(x0,y0,Math.min(CAUSTIC_GRID,x0+bands*BAND)-x0+3,y1-y0+3);landRT.scissorTest=true;pass.material=landMat;renderer.autoClear=false;renderer.setRenderTarget(landRT);renderer.render(causticsBlurScene,causticsCam);pass.material=causticsBlurMat}causticPart(causticsRT,9);renderer.setRenderTarget(causticsRT);renderer.autoClear=true;renderer.setClearColor(0,1);renderer.render(causticsScene,causticsCam);renderer.autoClear=false;const u=causticsBlurMat.uniforms;u.src.value=causticsRT.texture;u.dir.value.set(1/causticsRT.width,0);causticPart(causticsTmp,5);renderer.setRenderTarget(causticsTmp);renderer.render(causticsBlurScene,causticsCam);u.src.value=causticsTmp.texture;u.dir.value.set(0,1/causticsRT.height);causticPart(causticsRT,1);renderer.setRenderTarget(causticsRT);renderer.render(causticsBlurScene,causticsCam);renderer.setRenderTarget(null);renderer.setClearColor(921617,1);renderer.autoClear=true}const waterMat=new THREE.ShaderMaterial({uniforms:{water:{value:null},caustics:{value:causticsRT.texture},eye:{value:new THREE.Vector3},sky:{value:daySky},skyN:{value:nightSky},uNight:NIGHT,...LENS_U,lampP:{value:Array.from({length:6},()=>new THREE.Vector3)},lampD:{value:Array.from({length:6},()=>new THREE.Vector3)},sun:{value:SUN.clone()},sunColor:{value:SUN_COLOR.clone()},poolHalf:{value:POOL_HALF},uDepth:{value:DEPTH},floorHalf:{value:new THREE.Vector2(1.9,1.2)},poolR:POOL_R,uT:{value:0},uChop:{value:.6},textTex:{value:FT.tex},textRect:{value:new THREE.Vector4(0,0,1,1)},textScale:{value:1},lineRise:{value:new Array(MAX_LINES).fill(0)},logoMix:{value:0},altTex:{value:ALT.blank},altRect:{value:new THREE.Vector4(0,0,1,1)},altMix:{value:0},altTex2:{value:ALT.blank},altRect2:{value:new THREE.Vector4(0,0,1,1)},altMix2:{value:0},vidTex:{value:ALT.blank},vidRect:{value:new THREE.Vector4},vidMix:{value:0},vidR:{value:.04},vidTex2:{value:ALT.blank},vidRect2:{value:new THREE.Vector4},vidMix2:{value:0},cloudMap:cloudU.cloudMap,cloudRect:cloudU.cloudRect,cloudOn:cloudU.cloudOn,blockCenters:{value:Array.from({length:MAX_BLOCKS},()=>new THREE.Vector3(999,999,999))},blockHalfs:{value:Array.from({length:MAX_BLOCKS},()=>new THREE.Vector3(.001,.001,.001))},blockTurn:{value:Array.from({length:MAX_BLOCKS},()=>new THREE.Vector2(1,0))},blockFloor:{value:Array.from({length:MAX_BLOCKS},()=>new THREE.Vector3(999,999,0))},blockShape:{value:Array.from({length:MAX_BLOCKS},()=>new THREE.Vector2(0,1))},maskMap:{value:maskTex},blockMask:{value:Array.from({length:MAX_BLOCKS},()=>new THREE.Vector4)},blockCount:{value:0},projTex:{value:null},projCenter:{value:new THREE.Vector2(99,99)},projHalf:{value:new THREE.Vector2(.3,.19)},projYaw:{value:0},projAmt:{value:0},projCrop:{value:new THREE.Vector2(1,1)}},blending:THREE.NoBlending,depthWrite:false,side:THREE.DoubleSide,vertexShader:`
    uniform vec2 poolHalf;
    varying vec3 vFlat;
    void main(){
      vFlat = vec3(position.x * (poolHalf.x + 0.05), 0.0, -position.y * (poolHalf.y + 0.05));
      gl_Position = projectionMatrix * modelViewMatrix * vec4(vFlat, 1.0);
    }`,fragmentShader:`precision highp float;
    const float IOR = 1.0 / 1.333;
    const float POOL = ${S(POOL)};
    uniform float uDepth;              // how deep this pool is: the big one 1.5, the little one shallow
    #define DEPTH uDepth
    uniform sampler2D water, caustics, sky, skyN;
    uniform vec3 lampP[6], lampD[6];
    uniform vec3 eye, sun, sunColor;
    uniform vec2 poolHalf, floorHalf;
    uniform float poolR;
    uniform sampler2D cloudMap;
    uniform vec4 cloudRect;
    uniform float cloudOn;
    uniform vec3 blockCenters[${MAX_BLOCKS}];
    uniform vec3 blockHalfs[${MAX_BLOCKS}];
    uniform vec2 blockTurn[${MAX_BLOCKS}];
    uniform vec3 blockFloor[${MAX_BLOCKS}];
    uniform vec2 blockShape[${MAX_BLOCKS}];
    uniform vec4 blockMask[${MAX_BLOCKS}];
    uniform sampler2D maskMap;
    uniform int blockCount;   // x: a rounded block's corner radius (0: an icon's squircle); y: how much sun its body stops
    uniform sampler2D projTex;
    uniform vec2 projCenter, projHalf, projCrop;
    uniform float projYaw, projAmt;
    ${NIGHT_GLSL}
    ${LENS_GLSL}
    ${TEXT_GLSL}
    // the projected loop at floor point p: its colour, and how much of it lands there (soft-cornered,
    // turned with its tile)
    vec4 projectionAt(vec2 p){
      if (projAmt < 0.002) return vec4(0.0);
      vec2 q = p - projCenter;
      float c = cos(projYaw), s = sin(projYaw);
      vec2 l = vec2(q.x * c - q.y * s, q.x * s + q.y * c) / projHalf;
      vec2 a = abs(l);
      if (a.x > 1.05 || a.y > 1.05) return vec4(0.0);
      vec2 d = max(a - 0.84, 0.0);
      float edge = 1.0 - smoothstep(0.1, 0.17, length(d));
      return vec4(texture2D(projTex, vec2(l.x, -l.y) * projCrop * 0.5 + 0.5).rgb, edge * projAmt);
    }
    vec3 skyTex(vec2 uv){
      vec3 c = uNight < 0.999 ? texture2D(sky, uv).rgb : vec3(0.0);   // one look-up by day or by night, two only between
      return uNight > 0.001 ? mix(c, texture2D(skyN, uv).rgb, uNight) : c;
    }
    vec3 skyAt(vec3 d){ return skyTex(vec2(atan(d.z, d.x) / 6.2831853 + 0.5, 1.0 - acos(clamp(d.y, -1.0, 1.0)) / 3.1415927)); }
    varying vec3 vFlat;                // this point of the still surface
    const float DISPLACE = 0.28;       // the surface is read from its normals, not its height
    const float CEILING = 0.030;       // it may never rise past this, so nothing floating on it can be swallowed, whatever the sim does

    // Bright light rolls off instead of clipping flat. Each channel rolls off on its own, which
    // turns the brightest blue toward cyan and white, the way sunlit water burns out; a fifth of
    // it rolls off by the brightest channel instead, which keeps the hue, so the lit floor stays
    // azure rather than going turquoise
    vec3 shoulder(vec3 x){
      const float K = 0.78;
      vec3 over = max(x - K, 0.0);
      vec3 each = min(x, vec3(K)) + over / (1.0 + over / (1.0 - K));
      float m = max(max(x.r, x.g), x.b);
      float om = max(m - K, 0.0);
      vec3 hue = x * ((min(m, K) + om / (1.0 + om / (1.0 - K))) / max(m, 1e-4));
      return mix(each, hue, 0.2);
    }

    // Light under the water. SW is the sun's direction once it has crossed the surface.
    const vec3 SKY_E = vec3(1.0, 1.0, 1.0);          // the sky's share, arriving from everywhere
    vec3 skyE(){ return mix(SKY_E, NIGHT_E, uNight); }  // at night the lit water's own glow takes its place
    // The sun stands still, so this is worked out here once, not four times a pixel (2026-12-24)
    const vec3 SW = vec3(${SUN_IN_WATER.toArray().map(v=>v.toFixed(7)).join(", ")});
    // The lamps (night): three a side, set into the two long walls a third of the way down, each facing straight out
    // into the pool (lampP, lampD: pool-scenes.js placeLamps). The light all six bring to point p, on a surface facing
    // n: brightest straight out of a lamp, falling off softly with distance, so the pool is lit everywhere and no
    // corner goes dark (rgb). On a wall (lens 1) the lamps set into it also show, round lenses: a warm core and a soft
    // halo, how much in a
    vec4 lampsAt(vec3 p, vec3 n, float lens){
      vec3 sum = vec3(0.0); float glow = 0.0;
      for (int i = 0; i < 6; i++){
        vec3 v = lampP[i] - p;
        float d2 = dot(v, v);
        vec3 l = v * inversesqrt(max(d2, 1e-4));
        sum += max(dot(n, l), 0.0) * (0.35 + 0.65 * max(dot(-l, lampD[i]), 0.0)) / (1.0 + 1.1 * d2);
        if (lens > 0.0 && dot(n, lampD[i]) > 0.5) glow += 0.75 * exp(-d2 / 0.0035) + 0.22 * exp(-d2 / 0.03);
      }
      return vec4(LAMP * LAMP_I * sum, glow);
    }
    // the caustic ratio where the sun reaches a point under water (on the floor, or on top of the
    // mark a little above it): 1 for flat water
    float floorLight(vec3 p){
      vec2 uv = (p.xz + SW.xz / SW.y * (-p.y)) / POOL;
      uv = vec2(uv.x, -uv.y) * 0.5 + 0.5;
      return texture2D(caustics, uv).r;             // mirrored past the map's edge (see causticsRT)
    }
    // the floats' shadows: walk from this point up the sun's ray to each float's height and test
    // its footprint, turned as it is turned, in its own shape. All of them are glass. An icon's
    // tile stops the sun only where the icon is set inside it, so its shadow is the icon's,
    // soft-edged; the mark's clear blocks stop little of it. The clear rims gather a faint ring of
    // light onto the floor (y). Under an icon only skylight is left, and no caustics
    // one float's part in that, q from the middle of its shadow: x multiplies into the shade, y adds to the ring. It is handed the
    // float's numbers, not its place in the list: WebGL 1 lets only a loop itself look a list up
    vec2 shadowOf(vec2 q, vec2 hb, vec2 turn, vec4 mask, vec2 shape){
      hb = max(hb, vec2(1e-3));
      vec2 l = vec2(q.x * turn.x - q.y * turn.y, q.x * turn.y + q.y * turn.x);
      float sq;
      if (mask.z > 0.0) {       // a model: its own outline, seen from above and softened
        vec2 mu = l / (hb * ${S(MASK_PAD)}) * 0.5 + 0.5;
        float m = (mu.x > 0.0 && mu.x < 1.0 && mu.y > 0.0 && mu.y < 1.0) ? texture2D(maskMap, mask.xy + mu * mask.zw).r : 0.0;
        sq = (0.5 - m) * 0.44;          // full shadow inside, none outside, the same soft edge as the shapes
      } else if (shape.x > 0.0) {      // a rounded block, measured against its narrow half
        vec2 qq = abs(l) - hb + shape.x;
        sq = (length(max(qq, 0.0)) + min(max(qq.x, qq.y), 0.0) - shape.x) / min(hb.x, hb.y);
      } else {                          // an icon's squircle; the icon starts inside the rim
        vec2 a = abs(l) / hb;
        sq = pow(pow(a.x, 4.2) + pow(a.y, 4.2), 1.0 / 4.2) - 1.0;      // 0 on the tile's edge
      }
      return vec2(mix(1.0, 1.0 - 0.9 * shape.y, 1.0 - smoothstep(-0.14, 0.08, sq)), (1.7 - 0.7 * shape.y) * exp(-pow((sq + 0.07) / 0.16, 2.0)));
    }
    vec2 floatShadow(vec3 p){
      const vec3 sw = SW;
      float shade = 1.0, ring = 0.0;
      for (int i = 0; i < ${MAX_BLOCKS}; i++){
        if (i >= blockCount) break;
        vec2 q = p.xz + sw.xz * ((blockCenters[i].y - p.y) / sw.y) - blockCenters[i].xz;
        if (dot(q, q) > blockFloor[i].z) continue;                       // far from this one
        vec2 s = shadowOf(q, blockHalfs[i].xz, blockTurn[i], blockMask[i], blockShape[i]);
        shade *= s.x; ring += s.y;
      }
      return vec2(shade, ring);
    }
    // the same on the floor, where nearly all of it is asked for
    vec2 floorShadow(vec2 p){
      float shade = 1.0, ring = 0.0;
      for (int i = 0; i < ${MAX_BLOCKS}; i++){
        if (i >= blockCount) break;
        vec2 q = p - blockFloor[i].xy;
        if (dot(q, q) > blockFloor[i].z) continue;
        vec2 s = shadowOf(q, blockHalfs[i].xz, blockTurn[i], blockMask[i], blockShape[i]);
        shade *= s.x; ring += s.y;
      }
      return vec2(shade, ring);
    }
    // is the sun's way up from this point blocked by a wall? (the walls reach the surface). Cast
    // from where each wall meets the floor, as if it stood upright there: cast from the lip of a
    // leaning wall, the shadow strip on the floor grew by the lean
    float wallShadow(vec3 p){
      const vec3 sw = SW;
      vec2 s = p.xz + sw.xz * (-p.y / sw.y);            // where that ray leaves the water
      vec2 inPool = floorHalf - abs(s);
      return smoothstep(-0.03, 0.05, min(inPool.x, inPool.y));
    }
    // The old caustic focus made square cells on the floor; keep its texture faint and let
    // flowing diagonal light ribbons carry the pattern instead.
    float web(float r){ return 0.96 + 0.08 * clamp(r, 0.5, 1.8); }
    float dayWeb(float r){ return 0.97 + 0.06 * clamp(r, 0.5, 1.8); }
    float lightWeave(vec2 p){
      float t = uT * 0.22;
      float flow = sin(p.x * 4.8 + p.y * 2.1 + sin(p.y * 2.7 + t) * 1.9 + t * 0.5);
      float curl = sin(p.y * 5.2 - p.x * 1.6 + sin(p.x * 3.1 - t * 0.7) * 1.7 - t * 0.4);
      float v = 0.5 + 0.5 * (0.62 * flow + 0.38 * curl);
      return 0.74 + 0.62 * pow(max(v, 0.0), 2.2);
    }
    // Rounded Omniarch-gold speckles, kept irregular rather than a square grid.
    float omniHash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    float omniSpeckle(vec2 p, float scale, float threshold){
      vec2 g = p * scale, id = floor(g), f = fract(g);
      float h = omniHash(id);
      vec2 c = vec2(omniHash(id + vec2(17.3, 41.7)), omniHash(id + vec2(73.1, 29.4)));
      float d = length(f - c);
      return (1.0 - smoothstep(0.035, 0.10, d)) * step(threshold, h);
    }
    // how much cloud shadow lies on the floor at p: the guestbook's lines, soft-edged
    ${CLOUD_GLSL}
    float cloudMask(vec2 p){ return cloudAt(p); }
    // how much of the sun gets past that much cloud (only skylight is left in a cloud's shadow)
    float cloudSun(float m){ return 1.0 - 0.92 * m; }
    // and how much of the sky. Where the sun reaches (reach 1) a cloud takes a little of the sky
    // as well. Where it does not (a wall turned from the sun, the strip a wall shades, the floor
    // under a tile) the sky is all the light there is, so the cloud takes more of it; otherwise a
    // line would vanish there (Kia, 2026-10-04: a line should be seen crossing the pool's edge
    // on the way in as well as on the way out)
    float cloudSky(float m, float reach){ return 1.0 - mix(0.65, 0.3, clamp(reach, 0.0, 1.0)) * m; }
    // at night the lamps outshine the moon, so a line's shadow takes the lamps' light too, or it would barely show
    float cloudLamp(float m){ return 1.0 - 0.7 * m; }
    vec3 cloudGlow(float m){ return vec3(0.05, 0.07, 0.09) * m * uNight; }

    vec3 plaster(vec3 p){
      float mottle = 1.0 + 0.05 * sin(p.x * 3.4 + p.z * 2.1) + 0.04 * sin(p.x * -2.3 + p.z * 4.4 + 1.7);
      // Day: broad flowing sand ripples, a different pattern from the dark pool's caustic lattice.
      float bend = sin(p.x * 2.6) * 0.24 + sin(p.x * 5.3 + 1.2) * 0.08;
      float ripple = sin((p.z + bend) * 15.0);
      float crest = smoothstep(-0.35, 0.85, ripple);
      float fine = 0.5 + 0.5 * sin((p.z + bend) * 40.0 + p.x * 1.4);
      float dunes = 0.5 + 0.5 * sin(p.z * 14.0 + sin(p.x * 5.0) * 1.6 + p.x * 2.0);
      float grain = fract(sin(dot(floor(p.xz * 90.0), vec2(12.9898, 78.233))) * 43758.5453);
      vec3 sand = vec3(0.99, 0.965, 0.91) * (0.78 + 0.24 * crest + 0.035 * fine + 0.02 * grain);
      vec3 nightSand = vec3(0.24, 0.26, 0.29) * (0.80 + 0.18 * dunes + 0.03 * grain) * mottle;
      return mix(sand, nightSand, uNight);
    }
    // the floor at p, the words laid into it in mosaic
    vec3 floorAt(vec3 p){
      float L = floorLight(p);
      vec3 alb = mosaicAt(p.xz, plaster(p));
      // a soft darkening into the corners where the floor meets the walls
      vec2 toWall = floorHalf - abs(p.xz);
      float ao = mix(0.72, 1.0, smoothstep(0.0, 0.35, min(toWall.x, toWall.y)));
      vec2 fs = floorShadow(p.xz);
      float past = wallShadow(p), reach = fs.x * past, cm = cloudMask(p.xz);
      float wv = mix(dayWeb(L), web(L), uNight) * mix(1.0, lightWeave(p.xz), mix(0.28, 0.95, uNight));
      vec3 E = sunColor * (wv * mix(1.0, 0.22, uNight) * reach + mix(0.10, 0.04, uNight) * fs.y * past) * cloudSun(cm) + skyE() * cloudSky(cm, reach) * mix(1.0, 0.40, uNight);
      // at night the lamps, a little shaded under each float, and the guestbook's lines thrown on as light
      if (uNight > 0.001) {
        E += uNight * lampsAt(p, vec3(0.0, 1.0, 0.0), 0.0).rgb * mix(1.0, fs.x, 0.6) * cloudLamp(cm);
        // Light from inside the pool: a soft glow over the sand bed so the depth reads at night.
        vec2 q = p.xz / (floorHalf * 1.15);
        float inner = exp(-dot(q, q) * 1.3);
        E += uNight * vec3(1.50, 1.80, 2.10) * (0.35 + 0.65 * inner) * (0.35 + 0.65 * lightWeave(p.xz)) * reach * cloudSun(cm);
      }
      float gold = smoothstep(0.12, 0.42, dot(alb, vec3(0.3, 0.6, 0.1)));
      return alb * E * ao + vec3(1.0, 1.0, 1.0) * gold * 0.54 * uNight + cloudGlow(cm);
    }
    // n points into the pool
    vec3 wallAt(vec3 p, vec3 n){
      const vec3 sw = SW;
      float lambert = max(0.0, dot(n, sw));
      // light reaches the wall through the same moving surface; take the floor's web where the
      // sun's ray through this point lands, fading toward the top, where it has not focused yet
      vec3 pf = p - sw * ((p.y + DEPTH) / sw.y);
      float L = floorLight(pf);
      float k = clamp(-p.y / DEPTH, 0.0, 1.0);          // 0 at the surface, 1 at the floor
      // Keep the inner walls plain: the flowing design belongs to the text floor.
      float focus = 1.0;
      float ao = mix(0.72, 1.0, smoothstep(0.0, 0.35, p.y + DEPTH));
      vec3 albedo = mix(vec3(1.0, 1.0, 1.0), vec3(0.007, 0.011, 0.016), uNight);
      // a cloud's line climbs a wall straight out from the floor, as far up it as the sun's slant
      // under water carries a shadow. The same on every wall, so a line comes in over the right
      // and top walls just as it leaves over the left and bottom ones (on a wall turned from the
      // sun no real shadow lands; this one is for the eye)
      float cm = cloudMask(p.xz - n.xz * (abs(sw.xz) / sw.y) * (p.y + DEPTH));
      float lit = floatShadow(p).x * wallShadow(p);
      vec3 E = sunColor * focus * lambert * mix(0.65, 0.22, uNight) * lit * cloudSun(cm) + skyE() * mix(0.75 + 0.25 * (1.0 - k), 0.25 + 0.15 * (1.0 - k), uNight) * cloudSky(cm, lambert / 0.3 * lit) + cloudGlow(cm) * 0.4;
      vec3 glow = vec3(0.0);
      if (uNight > 0.001) {
        vec4 lt = lampsAt(p, n, 1.0);
        E += uNight * lt.rgb * cloudLamp(cm);
        E += uNight * vec3(0.65, 0.80, 0.95) * (0.30 + 0.70 * k) * focus * lit;
        glow = LAMP * lt.a * uNight;   // the lenses shine on their own, not lit by anything
      }
      return albedo * E * ao + glow;
    }
    // What the water does to light on its way: it absorbs red first, green next, and glows with
    // its own deep blue where the path is long. Tuned against Kia's reference, then brightened at
    // his ask (2026-09-30): the lit floor a pure, light azure (hue about 197), walls about 200.
    // Absorbing green faster than blue keeps it from drifting turquoise. The glow builds at one
    // rate for every channel: built per channel, it came out green-heavy, and dark things on the
    // floor (the logo) read teal instead of navy
    vec3 throughWater(vec3 c, float viewLen, float depth){
      float L = viewLen + depth / max(SW.y, 0.3);
      // at night the lamps' light alone would come out violet-blue (hue 213): the water lets a little more green through,
      // so the lit pool keeps Kia's pure azure (hue 191-199, never turquoise)
      vec3 T = exp(-mix(vec3(0.14, 0.14, 0.14), vec3(0.48, 0.42, 0.38), uNight) * L);
      return c * T + mix(vec3(0.015, 0.015, 0.015), NIGHT_GLOW, uNight) * (1.0 - exp(-mix(0.35, 0.32, uNight) * L));
    }

    // how far along a ray the wall it is heading for lies, on one axis. The wall on side s (+1 or
    // -1) is the plane s*x + lean*y = lip: at the surface it stands at the lip, and it reaches
    // lip + lean*DEPTH at the floor
    float wallT(float p, float py, float r, float ry, float lip, float lean){
      float s = r >= 0.0 ? 1.0 : -1.0;
      float den = s * r + lean * ry;
      return den > 1e-5 ? (lip - s * p - lean * py) / den : 1e9;
    }

    // a rounded rectangle: signed distance (negative inside) and the outward way at p
    float sdRB(vec2 p, vec2 h, float r){ vec2 q = abs(p) - h + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
    vec2 outRB(vec2 p, vec2 h, float r){ vec2 q = abs(p) - h + r;
      vec2 g = (q.x > 0.0 && q.y > 0.0) ? normalize(q) : (q.x > q.y ? vec2(1.0, 0.0) : vec2(0.0, 1.0)); return g * sign(p); }
    float lensGrain(){ return (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 255.0; }   // a hair of noise: a smooth blur shows no bands
    // is a blurred float near p (from the camera's middle)? Its soft edge shows some of the water behind it
    bool lensNearBy(vec2 p){
      if (uLensNear == 0.0) return false;
      for (int i = 0; i < ${MAX_BLOCKS}; i++) {
        if (i >= blockCount) break;
        vec3 c = blockCenters[i];
        float up = uLensH / max(uLensH - c.y, 0.2);          // one still falling looks bigger, and further out
        if (distance(p, (c.xz - eye.xz) * up) < (length(blockHalfs[i].xz) + 0.1) * up) return true;
      }
      return false;
    }
    // A work's video on the floor (FLOOR_VIDEO): its colour seen along a ray coming down through the surface at from, and
    // how much of it shows there. Kia wants to see what is in it (2026-11-21), so it is read where the ray would land
    // through flat water, a tenth of the waves' bend kept so it still lives under water but its type never breaks up; it
    // keeps its own colours, a touch cooler by day, a touch lit at night like a screen; the web of light crosses it at a
    // quarter and the floats' and clouds' shadows at a third. It comes in tile by tile on the words' grid, at their
    // per-tile moments, each tile the sharp video under it, set in the floor's grout (floorC) until it has landed
    vec4 screenAt(vec3 from, vec3 incoming, vec2 bent, vec3 floorC){
      vec3 rf = refract(incoming, vec3(0.0, 1.0, 0.0), IOR);
      vec2 p = mix((from + rf * ((-DEPTH - from.y) / min(rf.y, -1e-4))).xz, bent, 0.1);
      // each slot's video where its box covers p (its corners round as the pool's), read before any tile turns away, for
      // clean mipmaps
      float d = 1.0, d2 = 1.0;
      vec3 v = vec3(0.0), v2 = vec3(0.0);
      if (vidMix > 0.0) {
        d = sdRB(p - (vidRect.xy + vidRect.zw) * 0.5, (vidRect.zw - vidRect.xy) * 0.5, vidR);
        vec2 uv = (p - vidRect.xy) / (vidRect.zw - vidRect.xy);
        if (d <= 0.003) v = texture2D(vidTex, vec2(uv.x, 1.0 - uv.y)).rgb;
      }
      if (vidMix2 > 0.0) {
        d2 = sdRB(p - (vidRect2.xy + vidRect2.zw) * 0.5, (vidRect2.zw - vidRect2.xy) * 0.5, vidR);
        vec2 uv = (p - vidRect2.xy) / (vidRect2.zw - vidRect2.xy);
        if (d2 <= 0.003) v2 = texture2D(vidTex2, vec2(uv.x, 1.0 - uv.y)).rgb;
      }
      if (min(d, d2) > 0.003) return vec4(0.0);
      float m = MOSAIC * textScale;
      vec2 cell = floor(p / m);
      vec2 hs = fract(sin(vec2(dot(cell, vec2(12.9898, 78.233)), dot(cell, vec2(39.3468, 11.135)))) * 43758.5453);
      float wt = fract(hs.y * 13.71 + hs.x * 3.19);            // the moment mosaicAt turns this tile
      bool two = wt < altMix2 * 1.02 - 0.01;                   // the slot this tile shows (mosaicAt's choice)
      if (!two && wt >= altMix * 1.02 - 0.01) return vec4(0.0);
      if (two) { d = d2; v = v2; }
      if (d > 0.003) return vec4(0.0);
      float landed = (two ? vidMix2 : vidMix) * ${S(1.02+FV_LAND)} - 0.01 - wt;  // how far the turn has run since this tile came
      if (landed < 0.0) return vec4(0.0);
      vec3 fp = vec3(p.x, -DEPTH, p.y);
      float sh = floorShadow(p).x * cloudSun(cloudMask(p));
      // the web at a quarter and the shadows at a third over a dark picture, less over a light one: on CourierVerse's
      // cream the web's threads read as more lines of the map, and the guestbook's words as words on the screen (2026-11-21)
      float lum = dot(v, vec3(0.3, 0.59, 0.11));
      v *= mix(1.0, lightWeave(fp.xz), 0.25 * (1.0 - uNight) * (1.0 - 0.75 * lum)) * mix(1.0, sh, 0.33 * (1.0 - 0.6 * lum));
      v = v * mix(vec3(0.93, 0.98, 1.0), vec3(1.05, 1.08, 1.12), uNight) + vec3(0.0, 0.012, 0.025);
      vec2 f = fract(p / m), e = min(f, 1.0 - f);
      float tile = smoothstep(0.05, 0.16, min(e.x, e.y));
      v = mix(floorC, v, max(tile, clamp(landed / ${S(FV_LAND)}, 0.0, 1.0)));   // the grout fades as it lands
      return vec4(v, 1.0 - smoothstep(-0.003, 0.003, d));
    }
    void main(){
      // the water ends at its walls, under the coping's rounded edge: past that lies the deck,
      // drawn underneath; the corners are rounded (POOL_R). A wave moves that edge by a hair, so close to it the wave decides
      float edge = sdRB(vFlat.xz, poolHalf - ${S(LIP)}, max(poolR - ${S(LIP)}, 0.004));
      if (edge > 0.02) discard;
      vec3 incoming = normalize(vFlat - eye);
      vec2 lean = (floorHalf - poolHalf) / DEPTH;
      // Through the lens most of this water is out of focus, and a blur needs no fine picture under it: every point is worked
      // out once, on the screen where it is sharp and in the small picture where it is not (Kia, 2026-12-24: fast on weak
      // phones and computers too). Which of the two is told from still water, before anything costly
      if (uLensH > 0.0 && edge < -0.02) {
        vec3 r0 = refract(incoming, vec3(0.0, 1.0, 0.0), IOR);
        float t0 = min(-DEPTH / min(r0.y, -1e-4), min(wallT(vFlat.x, 0.0, r0.x, r0.y, poolHalf.x, lean.x), wallT(vFlat.z, 0.0, r0.z, r0.y, poolHalf.y, lean.y)));
        vec2 uv = lensUv();
        float d0 = abs(lensDisc(lensT(0.75 * r0.y * max(t0, 0.0)), lensFocus(uv)));
        if (uLensDraw > 1.5) { if (d0 > 2.2) { gl_FragColor = lensShow(texture2D(tLensFar, uv).rgb, uv); gl_FragColor.rgb += lensGrain(); return; } }
        else if (d0 < 0.01 && !lensNearBy(vFlat.xz - eye.xz)) { gl_FragColor = vec4(0.04, 0.48, 0.87, 0.0); return; }   // sharp: never read, the pool's own blue
      }
      // where the eye's line meets the waves: their height under the still point, then once more from where that lands
      const vec2 TO_SIM = vec2(0.5, -0.5) / POOL;
      vec3 down = (vFlat - eye) / eye.y;
      vec4 info = texture2D(water, vFlat.xz * TO_SIM + 0.5);
      info = texture2D(water, (eye + down * (eye.y - min(info.r * DISPLACE, CEILING))).xz * TO_SIM + 0.5);
      vec3 vPos = eye + down * (eye.y - min(info.r * DISPLACE, CEILING));
      if (edge > -0.02 && sdRB(vPos.xz, poolHalf - ${S(LIP)}, max(poolR - ${S(LIP)}, 0.004)) > 0.0) discard;
      vec2 chopS = chop(vec2(vPos.x, -vPos.z));
      info.ba += ${S(.25/CHOP_SCALE)} * chopS;      // the same chop, faintly, on the surface itself
      vec3 normal = normalize(vec3(info.b, sqrt(max(0.0, 1.0 - dot(info.ba, info.ba))), info.a));
      vec3 waveN = normal;
      // a normal may never turn its back on the camera
      normal = normalize(normal + (-incoming) * max(0.0, 0.25 - dot(normal, -incoming)) * 1.5);

      // under the surface the ray meets the floor (or the mark standing on it) or one of the four
      // walls. The far walls lean out a little as they go down (see resize), so that from above
      // every wall shows the same height; they are lit as if upright, the lean is only for that
      vec3 rd = refract(incoming, normal, IOR);
      float tF = (-DEPTH - vPos.y) / min(rd.y, -1e-4);
      float tX = wallT(vPos.x, vPos.y, rd.x, rd.y, poolHalf.x, lean.x);
      float tZ = wallT(vPos.z, vPos.y, rd.z, rd.y, poolHalf.y, lean.y);
      float t = max(min(tF, min(tX, tZ)), 0.0);
      bool onWall = t < tF;
      vec3 wn = tX < tZ ? vec3(-sign(rd.x), 0.0, 0.0) : vec3(0.0, 0.0, -sign(rd.z));
      // in a corner the wall is a quarter round, met before the square corner would be: where the ray's
      // end lands in a corner's square, step along the ray by the distance to the rounded wall instead
      vec3 hc = vPos + rd * t;
      vec2 hAt = poolHalf + lean * max(0.0, -hc.y);
      if (abs(hc.x) > hAt.x - max(poolR, ${S(LIP+.004)}) && abs(hc.z) > hAt.y - max(poolR, ${S(LIP+.004)})) {
        float tt = 0.0, sp = max(length(rd.xz), 1e-3);
        for (int i = 0; i < 24; i++) {
          vec3 q = vPos + rd * tt;
          float d = -sdRB(q.xz, poolHalf + lean * max(0.0, -q.y), max(poolR, ${S(LIP+.004)}));
          if (d < 2e-4) break;
          tt += d / sp;
        }
        if (tt < t) {
          t = tt; onWall = true;
          vec3 q = vPos + rd * t;
          vec2 o = outRB(q.xz, poolHalf + lean * max(0.0, -q.y), max(poolR, ${S(LIP+.004)}));
          wn = vec3(-o.x, 0.0, -o.y);
        }
      }
      vec3 hit = vPos + rd * t;
      vec3 below = onWall ? wallAt(hit, wn) : floorAt(hit);
      below = throughWater(below, t, -hit.y);
      // Black sea night: illuminated gold words adrift in the dark (day stays original).
      if (!onWall && uNight > 0.001) {
        float gold = smoothstep(0.12, 0.42, dot(mosaicAt(hit.xz, vec3(0.010, 0.014, 0.019)), vec3(0.3, 0.6, 0.1)));
        below += vec3(1.0, 1.0, 1.0) * gold * 0.54 * uNight * (1.0 - 0.35 * cloudMask(hit.xz));
      }
      if (vidMix + vidMix2 > 0.0 && !onWall) { vec4 sv = screenAt(vPos, incoming, hit.xz, below); below = mix(below, sv.rgb, sv.a); }
      // where a tile casts its project's loop, the floor dims to the tile's shadow and the picture
      // shows in it, bent by the same waves; the water tints it only lightly, so it stays legible
      if (!onWall) {
        vec4 pj = projectionAt(hit.xz);
        if (pj.a > 0.0) below = mix(below, below * 0.45 + pj.rgb * vec3(0.8, 0.94, 1.0) * 0.72 * (1.0 - 0.6 * cloudMask(hit.xz)), pj.a);
      }

      vec3 reflected = reflect(incoming, normal);
      float fres = clamp(0.02 + 0.98 * pow(1.0 - max(0.0, dot(-incoming, normal)), 5.0), 0.0, 1.0);
      // straight down on resting water the sky is a fiftieth of the colour, and always its top: read there, without the angles
      float steep = smoothstep(0.035, 0.16, length(waveN.xz));
      vec3 skyR = steep > 0.0 || fres > 0.024 ? skyAt(reflected) : skyTex(vec2(0.5, 0.994));
      vec3 color = mix(below, skyR, fres);
      // where ripples are steep the surface catches the sky: bright wavy lines that make the water
      // itself visible, not just what lies under it. Resting water stays clear
      color = mix(color, skyR * mix(1.0, 1.40, uNight), steep * mix(0.20, 0.14, uNight));
      // Black sea night: a faint moon-path sheen across the swells (day stays original).
      float moonPath = exp(-pow((vPos.x - sin(vPos.z * 1.3 + uT * 0.18) * 0.22) * 1.35, 2.0));
      color += vec3(0.30, 0.38, 0.48) * moonPath * (0.018 + 0.070 * steep) * uNight;

      // Sun sparkles. The sun's mirror glare falls outside the frame, so what reaches the camera
      // is a scatter of points where a small facet of water happens to face it. Each small cell
      // of surface gets one facet with its own slowly turning tilt; it lights as a round point
      // when that tilt lines up with the sun, so the points twinkle and cluster where the waves
      // already lean the right way.
      vec2 q = vec2(vPos.x, -vPos.z), sb = info.ba + chopS * ${S(.6/CHOP_SCALE)};
      // only some cells hold a facet at all, so the points stay scattered (and the others cost nothing); each is a hot core
      // with a soft halo, which is how a glint looks to the eye. A facet tilts 0.06 at most: where the water's own mirror is
      // more than 18 degrees off the sun none can catch it, and that is most of the pool (2026-12-24)
      float glint = 0.0, shape = 0.0;
      if (dot(reflect(incoming, normalize(vec3(sb.x, 1.0, sb.y))), sun) > 0.95) {
        vec2 cell = floor(q * 30.0);
        vec2 hsh = fract(sin(vec2(dot(cell, vec2(127.1, 311.7)), dot(cell, vec2(269.5, 183.3)))) * 43758.5453);
        if (fract(hsh.x * 7.31 + hsh.y * 3.17) >= 0.6) {
          float ang = hsh.x * 6.2831853 + uT * (0.5 + 1.2 * hsh.y);
          sb += vec2(cos(ang), sin(ang)) * (0.02 + 0.04 * hsh.y);
          glint = pow(max(0.0, dot(reflect(incoming, normalize(vec3(sb.x, 1.0, sb.y))), sun)), 700.0);
          float r = length(fract(q * 30.0) - 0.5 + (hsh - 0.5) * 0.4);
          // in the lens's small picture a point is as wide as a pixel at least, and as much dimmer, or it would fall between them
          float fine = uLensDraw < 1.5 ? min(180.0, 0.78 / pow(60.0 * uLensSee.y * uLensPx.y, 2.0)) : 180.0, wide = min(30.0, fine);
          shape = exp(-r * r * fine) * fine / 180.0 + 0.35 * exp(-r * r * wide) * wide / 30.0;
        }
      }
      color += mix(vec3(1.0, 1.0, 1.0) * 1.5, sunColor * 1.1, uNight) * glint * shape;

      // just under the coping: its rounded edge throws a thin shadow on the water along the two
      // sides the sun comes over (right and top), and a little shade all round where it meets it
      vec2 toLip = poolHalf - abs(vPos.xz) - ${S(LIP)};
      float lipR = vPos.x > 0.0 ? toLip.x : 1.0, lipT = vPos.z < 0.0 ? toLip.y : 1.0;
      color *= (1.0 - 0.18 * (1.0 - smoothstep(0.0, 0.05, lipR)) - 0.15 * (1.0 - smoothstep(0.0, 0.045, lipT)))
             * mix(0.9, 1.0, smoothstep(0.0, 0.03, min(toLip.x, toLip.y)));

      gl_FragColor = lensOut(shoulder(color), uLensH > 0.0 ? lensT(0.75 * hit.y) : 1.0);
      // a glint is far brighter than the screen can show; given back as its blur opens, it still shows, softly
      if (uLensDraw < 1.5) gl_FragColor.rgb += 3.0 * glint * shape * sunColor * smoothstep(0.15, 0.45, -gl_FragColor.a / uLensMost);
      else if (uLensH > 0.0) gl_FragColor.rgb += lensGrain();
      // Day: black lettering with gold speckles, using the same mosaic mask as night gold.
      float ink = !onWall ? 1.0 - smoothstep(0.12, 0.42, dot(mosaicAt(hit.xz, vec3(1.0, 1.0, 1.0)), vec3(0.3, 0.6, 0.1))) : 0.0;
      // Day: a black Omniarch pool with gold speckles, and black lettering with gold speckles.
      // Light enters from above: a broad pool of illumination, darker floor edges, and ribbons
      // that fade with depth. The speckles stay small and sparse; the lighting carries the depth.
      float dayLight = clamp(0.58 + dot(shoulder(color), vec3(0.3333)) * 0.55, 0.0, 1.0);
      float speck = max(omniSpeckle(hit.xz, 145.0, 0.94), omniSpeckle(hit.xz + vec2(3.7, 1.9), 220.0, 0.96) * 0.45);
      float flow = clamp((lightWeave(hit.xz) - 0.74) / 0.62, 0.0, 1.0);
      float ribbon = pow(flow, 3.0);
      vec2 dayP = hit.xz / max(floorHalf, vec2(0.001));
      float centreLight = exp(-dot(dayP * vec2(0.72, 0.95), dayP * vec2(0.72, 0.95)) * 1.35);
      float sideLight = clamp(dot(normalize(hit.xz + vec2(0.001)), normalize(SW.xz)) * 0.5 + 0.5, 0.0, 1.0);
      vec3 poolDay = mix(vec3(0.012, 0.010, 0.008), vec3(0.83, 0.70, 0.42), clamp(speck * 0.65 + smoothstep(0.70, 0.96, flow) * 0.22, 0.0, 1.0));
      poolDay += vec3(0.34, 0.27, 0.15) * centreLight * (0.16 + 0.84 * ribbon);
      poolDay *= 0.72 + 0.28 * sideLight;
      float wallDepth = onWall ? clamp(-hit.y / DEPTH, 0.0, 1.0) : 1.0;
      vec3 wallDay = mix(vec3(0.025, 0.022, 0.018), vec3(0.65, 0.52, 0.30), speck * 0.30);
      wallDay *= mix(1.18, 0.42, wallDepth);
      wallDay += vec3(0.10, 0.075, 0.035) * (1.0 - wallDepth) * (0.25 + 0.75 * ribbon);
      float textSpeck = max(omniSpeckle(hit.xz + vec2(7.1, 2.3), 150.0, 0.84), omniSpeckle(hit.xz + vec2(1.7, 9.2), 230.0, 0.90) * 0.45);
      vec3 letterDay = mix(vec3(0.015, 0.012, 0.009), vec3(0.95, 0.78, 0.38), textSpeck);
      vec2 textInfo = textAt(hit.xz, logoMix);
      float letterEdge = onWall ? 0.0 : (1.0 - smoothstep(0.0, 0.012, abs(textInfo.x))) * smoothstep(0.0, 0.25, riseOf(textInfo.y)) * (1.0 - clamp(max(altMix, altMix2), 0.0, 1.0));
      // A directional bevel: the edge facing the sun catches gold, the far edge falls into shade.
      float letterFace = 0.0;
      if (!onWall && uNight < 0.001) {
        vec2 lightDir = normalize(SW.xz);
        float toward = textAt(hit.xz + lightDir * 0.014, logoMix).x;
        letterFace = clamp((toward - textInfo.x) / 0.014, -1.0, 1.0);
      }
      float litEdge = letterEdge * max(letterFace, 0.0);
      float shadeEdge = letterEdge * max(-letterFace, 0.0);
      vec3 dayColor = mix(onWall ? wallDay : poolDay, letterDay, ink);
      dayColor = mix(dayColor, vec3(1.0, 0.82, 0.42), letterEdge * 0.28 + litEdge * 0.60);
      dayColor *= 1.0 - shadeEdge * 0.46;
      float poolShade = clamp(dayLight * 0.65 + flow * 0.35, 0.0, 1.0);
      dayColor *= mix(0.42, 1.20, poolShade);
      float depthFade = clamp(length(hit - vPos) / (DEPTH * 2.0), 0.0, 1.0);
      float floorEdge = onWall ? 0.0 : 1.0 - smoothstep(0.0, 0.16, min(floorHalf.x - abs(hit.x), floorHalf.y - abs(hit.z)));
      float seam = onWall ? smoothstep(0.80, 1.0, wallDepth) : floorEdge;
      dayColor *= 1.0 - 0.22 * depthFade - 0.32 * seam;
      dayColor += vec3(0.045, 0.034, 0.016) * steep * (0.25 + 0.75 * fres) * (0.35 + 0.65 * centreLight);
      dayColor *= 1.0 - (1.0 - smoothstep(0.0, 0.035, lipR)) * 0.22 - (1.0 - smoothstep(0.0, 0.035, lipT)) * 0.18;
      gl_FragColor.rgb = whiteDay(gl_FragColor.rgb, 0.0, dayColor);
    }`});const waterMesh=new THREE.Mesh(new THREE.PlaneGeometry(2,2),waterMat);waterMesh.frustumCulled=false;waterMesh.renderOrder=10;scene.add(waterMesh);const deckMat=new THREE.ShaderMaterial({extensions:{derivatives:true},uniforms:{poolHalf:waterMat.uniforms.poolHalf,kid:{value:new THREE.Vector4(999,999,.001,.001)},poolR:POOL_R,cloudMap:cloudU.cloudMap,cloudRect:cloudU.cloudRect,cloudOn:cloudU.cloudOn,shift:glassU.uCloudShift,sunDir:{value:SUN.clone()},uNight:NIGHT,...LENS_U,pageBand:{value:new THREE.Vector4(0,0,0,0)}},vertexShader:`uniform vec2 poolHalf;
    varying vec3 vW;
    void main(){ vec2 p = position.xz * (position.y > 0.5 ? vec2(20.0) : poolHalf - ${S(LIP+.06)}); vW = vec3(p.x, 0.0, p.y); gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.0); }`,fragmentShader:`precision highp float;
    uniform vec2 poolHalf, shift;
    uniform float poolR;
    uniform vec4 kid, cloudRect, pageBand;
    uniform vec3 sunDir;
    uniform sampler2D cloudMap;
    uniform float cloudOn;
    varying vec3 vW;
    ${NIGHT_GLSL}
    ${LENS_GLSL}
    const float TILE = ${S(DECK_TILE)};
    float hash(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453); }
    // a rounded rectangle: signed distance (negative inside) and the outward way at p
    float sdRB(vec2 p, vec2 h, float r){ vec2 q = abs(p) - h + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
    vec2 outRB(vec2 p, vec2 h, float r){ vec2 q = abs(p) - h + r;
      vec2 g = (q.x > 0.0 && q.y > 0.0) ? normalize(q) : (q.x > q.y ? vec2(1.0, 0.0) : vec2(0.0, 1.0)); return g * sign(p); }
    // how far p lies outside a pool (square, so the coping turns its corners square; negative
    // inside), and the way into that pool from its nearest side
    float poolEdge(vec2 p, vec2 c, vec2 h, out vec2 into){
      vec2 q = p - c, d = abs(q) - h;
      if (d.x > d.y) { into = vec2(-sign(q.x), 0.0); return d.x; }
      into = vec2(0.0, -sign(q.y)); return d.y;
    }
    ${CLOUD_GLSL}
    void main(){
      vec2 p = vW.xz;
      vec2 g = (p + poolHalf) / TILE;               // tile coordinates, joints on the pool's lips
      vec2 cell = floor(g), f = fract(g);
      vec2 e = min(f, 1.0 - f) * TILE;              // how far to the nearest joint
      float px = max(fwidth(p.x), 1e-5);
      float joint = 1.0 - smoothstep(px * 0.6, px * 1.6, min(e.x, e.y));
      vec2 inA, inB;
      float dA = sdRB(p, poolHalf, max(poolR, ${S(LIP+.004)})), dB = poolEdge(p, kid.xy, kid.zw, inB);   // the big pool's corners are rounded
      inA = -outRB(p, poolHalf, max(poolR, ${S(LIP+.004)}));
      float d = min(dA, dB);
      // with a page open the whole deck goes plain, no tiles at all (Kia, 2026-11-19, third try after a fade under the
      // page and then two rows by the pool: 「直接当我进这个 case 页的时候……直接隐藏起来这个瓷砖格子，然后完全变成白色背景」,
      // the moment I enter a case page, hide the tiles and go fully white)
      float plain = pageBand.z;
      joint *= 1.0 - plain;
      vec3 stone = mix(vec3(${STONE.day.join(", ")}), DECK_N, uNight) * mix(0.988 + 0.024 * hash(cell), 1.0, plain);
      stone *= 1.0 - mix(0.03, 0.04, uNight) * joint;     // seamless black rock at night
      stone += joint * vec3(0.002, 0.003, 0.004) * uNight;
      vec2 into = dA < dB ? inA : inB;
      // the bullnose: the coping's top rounds over and down to the water, reaching LIP out past the
      // wall. Its face turns from the sky to the pool, so the sides the sun comes from (left and
      // bottom, facing it) catch light along the curve and the far sides fall into shade
      float s = clamp((d + ${S(LIP)}) / ${S(LIP_ROUND)}, 0.0, 1.0);   // 0 at the very edge, 1 where the top is flat
      if (s < 1.0) {
        float c = 1.0 - s;
        vec3 n = normalize(vec3(into.x * c, sqrt(max(1.0 - c * c, 0.0)), into.y * c));
        float lit = max(dot(n, sunDir), 0.0) / sunDir.y;            // 1 on the flat top
        stone *= (0.56 + 0.44 * lit) * mix(0.88, 1.0, smoothstep(0.0, 0.4, s));
        // at night the part of the curve turned to the water catches the lit pool's blue, more the further it turns
        // (a soft glow spread onto the flat deck read as a mask over a hard edge: Kia, 2026-10-17)
        stone += uNight * NIGHT_E * 0.55 * c * c;
        float rimLine = exp(-pow((d - 0.010) / 0.006, 2.0));
        stone += vec3(0.10, 0.12, 0.14) * rimLine * uNight;
      }
      float cl = cloudAt(p + shift);
      stone *= 1.0 - 0.22 * cl;
      stone += vec3(0.002, 0.003, 0.004) * cl * uNight;
      gl_FragColor = lensOut(stone, 1.0);   // the deck lies at the water's height
      // Day deck depth: the rounded bullnose shadow, tile joints and cloud shadow in black ink.
      gl_FragColor.rgb = whiteDay(gl_FragColor.rgb, 0.0, clamp(stone, 0.0, 1.0));
      // Day: a crisp black ink outline tracing the same rounded tab edge as the night rim line.
      float pxL = max(fwidth(p.x), 1e-5);
      float tabLine = 1.0 - smoothstep(pxL * 0.7, pxL * 2.2, abs(dA - 0.010));
      gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(0.0), tabLine * (1.0 - uNight));
    }`,depthTest:false,depthWrite:false,blending:THREE.NoBlending,side:THREE.DoubleSide});const deckGeo=new THREE.BufferGeometry;deckGeo.setAttribute("position",new THREE.BufferAttribute(new Float32Array([-1,0,-1,1,0,-1,1,0,1,-1,0,1,-1,1,-1,1,1,-1,1,1,1,-1,1,1]),3));deckGeo.setIndex([0,1,2,3].flatMap(i=>{const j=(i+1)%4;return[i,i+4,j,j,i+4,j+4]}));const deckMesh=new THREE.Mesh(deckGeo,deckMat);deckMesh.renderOrder=5;deckMesh.frustumCulled=false;scene.add(deckMesh);const WAVE_SPEED=1.17;const MIRROR_STRETCH=WAVE_SPEED/.95;const RIPPLE_LIFE=4.5;const ripples=[];function addRipple(x,z,strength){const last=ripples[ripples.length-1];if(last&&last.age<.06&&Math.hypot(x-last.x,z-last.z)<.06){const w=Math.abs(strength)/(Math.abs(strength)+Math.abs(last.strength));last.x+=(x-last.x)*w;last.z+=(z-last.z)*w;last.strength+=strength;return}ripples.push({x,z,age:0,strength});if(ripples.length>160)ripples.shift()}function thrustAt(x,z,out){let fx=0,fz=0;for(let i=0;i<ripples.length;i++){const r=ripples[i];const dx=x-r.x,dz=z-r.z;const d=Math.sqrt(dx*dx+dz*dz);if(d<1e-4)continue;const u=(d-r.age*WAVE_SPEED)/MIRROR_STRETCH;if(Math.abs(u)>.3)continue;const env=Math.exp(-(u*u)/.016)*Math.exp(-r.age*.7*MIRROR_STRETCH)/(1+d*.9);const mag=Math.abs(r.strength)*env;fx+=dx/d*mag;fz+=dz/d*mag}out.set(fx,fz);return out}function heightAt(x,z){let h=0;for(let i=0;i<ripples.length;i++){const r=ripples[i];const dx=x-r.x,dz=z-r.z;const d=Math.sqrt(dx*dx+dz*dz);const u=(d-r.age*WAVE_SPEED)/MIRROR_STRETCH;if(Math.abs(u)>.45)continue;h+=r.strength*Math.exp(-(u*u)/.022)*Math.exp(-r.age*.75*MIRROR_STRETCH)/(1+d*1.4)*Math.cos(u*20)}return h}const GUEST_LINES=["Hello", "Hell is the suffering of being unable to love.", "Man is a mystery, and it must be solved.", "The unexamined life is not worth living.", "I know that I know nothing.", "I think, therefore I am.", "In the midst of winter, I found a summer.", "One must have chaos to birth a dancing star.", "The mind is its own place.", "Man is the measure of all things.", "Whereof one cannot speak, thereof be silent.", "We suffer more in imagination than in reality.", "Every ending is a quiet beginning.", "To be is to be perceived.", "Nothing is more real than a quiet thought.", "Know thyself.", "Love the questions themselves."];const REVEAL_DELAY=.55;const REVEAL_STEP=.42;const REVEAL_RISE=.7;const REVEAL_LINES=3;const lineShown=waterMat.uniforms.lineRise.value;const lineRippled=new Array(MAX_LINES).fill(false);let revealT=0,revealing=!reduceMotion;if(!revealing)lineShown.fill(1);const easeOutCubic=x=>1-Math.pow(1-x,3);const NAME_HOLD=3.5,NAME_TURN=.5;const TURN={t:-2,logo:false};function updateName(dt){}   /* no name-to-logo shake: the words stay "The Omniarch" */function updateReveal(dt){if(!revealing)return;revealT+=dt;let done=true;FT.lines.forEach((ln,i)=>{const k=THREE.MathUtils.clamp((revealT-(REVEAL_DELAY+i*REVEAL_STEP))/REVEAL_RISE,0,1);if(k<1)done=false;lineShown[i]=easeOutCubic(k);if(k>0&&!lineRippled[i]){lineRippled[i]=true;const hw=ln.hw*FT.scale,z=ln.z*FT.scale,n=Math.max(2,Math.round(2*hw/.6));for(let j=0;j<n;j++){const x=-hw+(j+.5)*(2*hw/n);water.addDrop(x,z,.04*DROP_K,-.03);addRipple(x,z,-.016)}}});if(done){revealing=false;lineShown.fill(1)}}
