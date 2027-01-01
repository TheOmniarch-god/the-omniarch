const LENS_MAX=11;const LENS_RES=.6;const LENS_RISE=.17;const LENS_AT={home:{F:[.03,1.03,6.5,1],rim:.83,top:4,open:.025},film:{F:[.03,0,6.5,1],rim:.85,top:1,open:.011},page:{F:[1.06,0,7,0],rim:.94,top:4,open:.018},strip:{F:[1.06,0,0,0],rim:.94,top:4,open:.018}};const LENS={k:0,open:LENS_AT.home.open,F:LENS_U.uLensF.value.fromArray(LENS_AT.home.F),V:LENS_U.uLensV.value,words:.4,ready:false,page:0,soft:0,room:null};const LENS_OFF=DEBUG&&/[?&]lens=0\b/.test(location.search);const LENS_CAN=!LENS_OFF&&renderer.capabilities.isWebGL2&&["EXT_color_buffer_float","EXT_color_buffer_half_float"].some(x=>renderer.extensions.has(x));const weak=()=>dprStep>=WEAK_STEP;const LENS_VERT="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }";class PoolLens{constructor(){const T=THREE,half={minFilter:T.LinearFilter,magFilter:T.LinearFilter,type:T.HalfFloatType},flat={...half,depthBuffer:false};this.small=new T.WebGLRenderTarget(1,1,half);this.tiles=new T.WebGLRenderTarget(1,1,{...flat,format:T.RGFormat,minFilter:T.NearestFilter,magFilter:T.NearestFilter});this.discs=[new T.WebGLRenderTarget(1,1,flat),new T.WebGLMultipleRenderTargets(1,1,2,flat)];this.soft=[new T.WebGLRenderTarget(1,1,flat),new T.WebGLMultipleRenderTargets(1,1,2,flat)];this.targets=[this.small,this.tiles,...this.discs,...this.soft];const u=this.u={...LENS_U,tSmall:{value:this.small.texture},tTiles:{value:this.tiles.texture},tFar:{value:null},tNear:{value:this.discs[1].texture[1]},uStep:{value:.5},uTexel:{value:new T.Vector2},uTiles:{value:new T.Vector2(1,1)}};const pass=(body,both)=>new T.ShaderMaterial({uniforms:u,vertexShader:LENS_VERT,glslVersion:T.GLSL3,depthTest:false,depthWrite:false,blending:T.NoBlending,fragmentShader:`precision highp float; in vec2 vUv; layout(location = 0) out vec4 o0;
        #define BOTH ${both?1:0}
        #if BOTH
          layout(location = 1) out vec4 o1;
        #endif
        ${LENS_GLSL}
        uniform sampler2D tSmall, tTiles, tFar, tNear; uniform vec2 uTexel, uTiles; uniform float uStep;
        // the widest blur that reaches here, x, and the widest in front of the focus, y
        vec2 widest(){
          #if BOTH
            return texture(tTiles, vUv * uTiles).rg;
          #else
            return vec2(-lensDisc(0.0, lensFocus(vUv)), 0.0);
          #endif
        }
        ${body}`});this.widest=pass(`void main(){
        ivec2 at = ivec2(gl_FragCoord.xy) * 16 - 15, end = textureSize(tSmall, 0) - 1; vec2 most = vec2(0.0);
        for (int y = 0; y < 16; y++) for (int x = 0; x < 16; x++) { float d = texelFetch(tSmall, clamp(at + ivec2(x, y) * 3, ivec2(0), end), 0).a; most = max(most, vec2(abs(d), d)); }
        o0 = vec4(most, 0.0, 0.0);
      }`);const gather=`void main(){
        vec4 c = texture(tSmall, vUv);
        float most = widest().x;
        o0 = vec4(c.rgb, 1.0);
        #if BOTH
          o1 = vec4(0.0);
        #endif
        if (most < 0.2) return;
        #if !BOTH
          // sharp stone or a float: nobody reads this layer there, but for a hair round something blurred
          vec2 e = uTexel * 2.0;
          if (c.a > -0.05 && min(min(texture(tSmall, vUv + vec2(e.x, 0.0)).a, texture(tSmall, vUv - vec2(e.x, 0.0)).a), min(texture(tSmall, vUv + vec2(0.0, e.y)).a, texture(tSmall, vUv - vec2(0.0, e.y)).a)) > -0.2) return;
        #endif
        float reach = min(most + 1.0, uLensMost), back = max(-c.a, 0.0), own = smoothstep(0.3, 1.0, back);
        float fw = mix(0.01, 1.0, own), limit = own > 0.0 ? max(back * 2.0, 1.0) : 1e3;
        vec3 far = c.rgb * fw;
        #if BOTH
          float front = max(c.a, 0.0), nw = 0.0; vec3 near = vec3(0.0);
          if (front > 0.0) { nw = min(1.0, uStep * uStep / max(front * front, 0.01)) * smoothstep(0.0, 0.8, front); near = c.rgb * nw; }
        #endif
        float r = uStep; vec2 dir = vec2(1.0, 0.0);
        const mat2 TURN = mat2(-0.7373688, 0.6754903, -0.6754903, -0.7373688);   // the golden angle
        for (int i = 0; i < 80; i++) {
          if (r > reach) break;
          vec4 s = texture(tSmall, vUv + dir * r * uTexel);
          float sb = min(-s.a, limit), w = smoothstep(r - 1.0, r + 0.5, sb) * clamp(sb * 1.25, 0.0, 1.0);
          #if BOTH
            float sf = max(s.a, 0.0), n = smoothstep(r - 1.0, r + 0.5, sf) * smoothstep(0.0, 0.8, sf) * 2.0 * uStep / max(sf * sf, 1.0);
            if (front > 0.5) w = 1.0 - smoothstep(0.0, 1.0, sf);
            near += s.rgb * n; nw += n;
          #endif
          far += s.rgb * w; fw += w;
          r += uStep / r; dir = TURN * dir;
        }
        o0.rgb = far / fw;
        #if BOTH
          float cover = min(nw, 1.0);
          o1 = vec4(near / max(nw, 1e-4) * cover, cover);
        #endif
      }`;const smooth=`vec4 tent(sampler2D t){ vec2 e = uTexel; return 0.2 * (texture(t, vUv) + texture(t, vUv - e) + texture(t, vUv + e) + texture(t, vUv + vec2(e.x, -e.y)) + texture(t, vUv + vec2(-e.x, e.y))); }
      void main(){
        vec2 most = widest();
        o0 = most.x < 0.2 ? texture(tFar, vUv) : tent(tFar);
        #if BOTH
          o1 = most.y < 0.2 ? vec4(0.0) : tent(tNear);
        #endif
      }`;this.gather=[pass(gather),pass(gather,true)];this.smooth=[pass(smooth),pass(smooth,true)];this.quad=new T.Mesh(new T.PlaneGeometry(2,2),this.widest);this.quad.frustumCulled=false;this.scene=new T.Scene;this.scene.add(this.quad);this.cam=new T.OrthographicCamera(-1,1,1,-1,0,1);this.stone=new T.Color}warm(){if(this.warmed||!LENS_CAN)return;this.warmed=true;const s=new THREE.Scene;for(const m of[this.widest,...this.gather,...this.smooth])s.add(new THREE.Mesh(this.quad.geometry,m));renderer.compileAsync(s,this.cam).then(()=>{LENS.ready=true},()=>{})}run(mat,target){this.quad.material=mat;renderer.setRenderTarget(target);renderer.render(this.scene,this.cam)}view(){if(VIEW.mode!=="room"||!DECK_PLAIN||cloudU.cloudOn.value>0)return null;const S=LENS_U.uLensSee.value,m=LIP_ROUND+LENS_MAX/READ_PX,at=(v,c,s)=>THREE.MathUtils.clamp(((v-c)/s+1)/2,0,1);const cx=camera.position.x,cz=camera.position.z;return{x0:at(-POOL_HALF.x-m,cx,S.x),x1:at(POOL_HALF.x+m,cx,S.x),y0:at(-POOL_HALF.y-m,-cz,S.y),y1:at(POOL_HALF.y+m,-cz,S.y)}}trim(v){const on=v&&SCREEN.w>=860&&!theme.moving,W=SCREEN.w,V=SCREEN.h;const at=on?`rect(${Math.floor((1-v.y1)*V)-1}px,${Math.ceil(v.x1*W)+1}px,${Math.ceil((1-v.y0)*V)+1}px,${Math.floor(v.x0*W)}px)`:"";if(at===this.trimmed)return;if(!this.ground){this.ground=document.createElement("div");this.ground.className="ground";canvas.before(this.ground)}this.trimmed=at;canvas.style.clip=at;this.ground.classList.toggle("on",!!on)}due(n,sw,sh){const c=camera.position,key=[c.x,c.z,sw,sh,n,LENS.k].join(),every=IS_PHONE||weak()||VIEW.mode==="room"||LENS.calm?2:1;this.wait=(this.wait||0)+Math.min(LENS.dt*70,1);if(key===this.key&&(!n||LENS.calm)&&!LENS.turning&&!theme.moving&&(this.wait<.99||(frameNo+1)%every))return false;this.key=key;this.wait=0;return true}draw(){const R=renderer,u=this.u,k=LENS.ready?LENS.k:0,H=camera.position.y,pr=R.getPixelRatio(),W=SCREEN.w,V=SCREEN.h;const see=H*Math.tan(THREE.MathUtils.degToRad(camera.fov)/2);LENS_U.uLensSee.value.set(see*camera.aspect,see);const v=this.view();if(k>0){const res=Math.min(LENS_RES,.5*pr)*(weak()?.8:1),sw=Math.max(1,Math.round(W*res)),sh=Math.max(1,Math.round(V*res));if(this.small.width!==sw||this.small.height!==sh){for(const t of this.targets)t.setSize(sw,sh);this.tiles.setSize(Math.ceil(sw/16),Math.ceil(sh/16))}for(const t of this.targets){t.scissorTest=!!v;if(v){const m=t===this.small?Math.ceil(LENS_MAX*res)+4:2,x=Math.floor(v.x0*t.width)-m,y=Math.floor(v.y0*t.height)-m;t.scissor.set(x,y,Math.ceil(v.x1*t.width)+m-x,Math.ceil(v.y1*t.height)+m-y)}}LENS_U.uLensH.value=H;LENS_U.uLensDisc.value=LENS.open*READ_PX*k*res;LENS_U.uLensMost.value=LENS_MAX*res;u.uStep.value=weak()?.7:.5;u.uTexel.value.set(1/sw,1/sh);u.uTiles.value.set(sw/16/this.tiles.width,sh/16/this.tiles.height);const n=LENS_U.uLensNear.value,discs=this.discs[n],soft=this.soft[n];if(this.due(n,sw,sh)){LENS_U.uLensDraw.value=1;LENS_U.uLensPx.value.set(1/sw,1/sh);const sharp=appTiles.filter(b=>b.visible&&b.userData.hold===1);for(const b of sharp)b.visible=false;R.setRenderTarget(this.small);R.render(scene,camera);for(const b of sharp)b.visible=true;u.tFar.value=n?discs.texture[0]:discs.texture;if(n)this.run(this.widest,this.tiles);this.run(this.gather[n],discs);this.run(this.smooth[n],soft)}LENS_U.tLensFar.value=n?soft.texture[0]:soft.texture;LENS_U.tLensNear.value=this.soft[1].texture[1];LENS_U.uLensDraw.value=2;LENS_U.uLensPx.value.set(1/R.domElement.width,1/R.domElement.height)}else LENS_U.uLensH.value=0;R.setRenderTarget(null);if(v){R.setClearColor(this.stone.setRGB(...STONE.day.map((c,i)=>c+(STONE.night[i]-c)*NIGHT.value)),1);R.clear();R.setClearColor(921617,1);R.setScissorTest(true);R.setScissor(v.x0*W,v.y0*V,(v.x1-v.x0)*W+1,(v.y1-v.y0)*V+1)}R.autoClear=!v;R.render(scene,camera);R.autoClear=true;if(v)R.setScissorTest(false);this.trim(v);this.warm()}}const poolLens=new PoolLens;function lensWords(){LENS.words=seenAt((FT.h-TEXT_D)*FT.scale)/POOL_HALF.y-.03}function updateLens(dt){const ease=s=>reduceMotion?1:1-Math.exp(-dt/s),room=VIEW.route?VIEW.room:null;const on=LENS.ready&&!(room&&SCREEN.w<860)?1:0;LENS.k+=(on-LENS.k)*ease(.22);if(Math.abs(on-LENS.k)<.004)LENS.k=on;LENS.moving=LENS.k!==on;const film=!room&&VIEW.mode==="home"&&!!ALT.want,soften=film&&!weak(),to=room?room.axis[1]?LENS_AT.page:LENS_AT.strip:film?LENS_AT.film:LENS_AT.home,e=ease(.26);LENS.F.x+=(to.F[0]-LENS.F.x)*e;LENS.F.y+=(to.F[1]-LENS.F.y)*e;LENS.F.z+=(to.F[2]-LENS.F.z)*e;LENS.F.w+=(to.F[3]-LENS.F.w)*e;LENS.open+=(to.open-LENS.open)*e;LENS.V.set(LENS.words,LENS.words+LENS_RISE,to.rim,LENS.V.w+(to.top-LENS.V.w)*e);LENS.dt=dt;LENS.turning=LENS.moving||Math.abs(to.open-LENS.open)>1e-5||Math.abs(to.F[0]-LENS.F.x)+Math.abs(to.F[1]-LENS.F.y)>.002;const kh=ease(.12);let near=0,moving=false;for(const b of appTiles){const ud=b.userData,want=ud.state!=="float"?0:soften?b===hovered?1:0:1;ud.hold=(ud.hold||0)+(want-(ud.hold||0))*kh;if(want-ud.hold<.002&&want)ud.hold=1;else if(b.visible){near=1;moving=moving||ud.state!=="float"||Math.abs(want-ud.hold)>.01}for(const m of ud.mats)m.uniforms.uHold.value=ud.hold}LENS_U.uLensNear.value=near;LENS.calm=!!near&&!moving&&!LENS.turning;if(LENS.film!==soften){LENS.film=soften;labelsEl.classList.toggle("dim",soften&&LENS.ready)}updatePageEdges(room,ease(.22))}const EDGE_BLUR=[2.5],PULL_BLUR=[7];const edgeGov={on:true,done:false,n:0,sum:0,before:0};function edgeGovernor(fps){const g=edgeGov;if(g.done||!LENS.ready||weak()||VIEW.fast||VIEW.speed<40||VIEW.scroll*READ_PX<70)return;if(g.on&&fps>=50){g.n=g.sum=0;return}g.n++;g.sum+=fps;if(g.n<3)return;if(g.on)g.before=g.sum/3;else g.done=true;g.on=g.done&&g.sum/3<g.before*1.1;g.n=g.sum=0}function updatePageEdges(room,k){const r=room&&room.axis[1]?room:null;LENS.page+=((r&&LENS.ready&&!weak()&&edgeGov.on?1:0)-LENS.page)*k;if(LENS.page<.004)LENS.page=0;if(r&&LENS.room!==r){LENS.soft=1;LENS.room=r}const at=LENS.room;if(!at||!LENS.ready)return;LENS.soft+=((VIEW.mode==="fly"?1:0)-LENS.soft)*k;if(LENS.soft<.004||reduceMotion||VIEW.mode==="home"||SCREEN.w<860||weak())LENS.soft=0;if(!at.edges)at.edges=["t","b","all"].map(side=>{const e=document.createElement("div");e.className="lens-edge "+side;e.setAttribute("aria-hidden","true");e.innerHTML="<i></i>".repeat((side==="all"?PULL_BLUR:EDGE_BLUR).length);e.shown=-1;at.el.insertBefore(e,at.sc.nextSibling);return e});const px=at.scroll*READ_PX,end=at.max*READ_PX,in70=d=>THREE.MathUtils.smoothstep(d,0,70);at.edges.forEach((e,i)=>{const v=Math.round((i===2?LENS.soft:VIEW.fast?0:LENS.page*in70(px)*(i?in70(end-px):1))*50)/50;if(v===e.shown)return;e.shown=v;e.style.display=v?"":"none";if(v)(i===2?PULL_BLUR:EDGE_BLUR).forEach((b,n)=>{const s=e.children[n].style;s.backdropFilter=s.webkitBackdropFilter=`blur(${(b*v).toFixed(2)}px)`})})}
