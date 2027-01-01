// Shared WebGL2 runner for the alternative pool studies.
window.PoolGL = function (opts) {
  opts = opts || {};
  const canvas = document.createElement('canvas');
  document.body.prepend(canvas);
  const gl = canvas.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'high-performance' });
  if (!gl) {
    const fb = document.getElementById('fallback');
    if (fb) fb.classList.add('on');
    return;
  }
  const common = `#version 300 es
precision highp float;
out vec4 fragColor;
uniform vec2 u_res;
uniform float u_time;
uniform float u_level;
uniform float u_night;
uniform float u_sun;
uniform vec2 u_mouse;
uniform vec4 u_ripples[8];
float hash12(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(hash12(i),hash12(i+vec2(1,0)),f.x),mix(hash12(i+vec2(0,1)),hash12(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*noise(p);p*=2.03;a*=.5;}return s;}
mat3 cam(vec3 ro,vec3 ta){vec3 f=normalize(ta-ro),r=normalize(cross(f,vec3(0,1,0))),u=cross(r,f);return mat3(r,u,f);}
vec2 ripples(vec2 uv){
  vec2 g=vec2(0.);
  for(int i=0;i<8;i++){
    vec4 rp=u_ripples[i];
    float age=u_time-rp.z;
    if(age>0.&&age<5.&&rp.w>0.){
      vec2 d=uv-rp.xy; d.x*=u_res.x/u_res.y;
      float dist=length(d), front=age*.26;
      float env=exp(-abs(dist-front)*22.)*exp(-age*.75)*rp.w;
      g+=normalize(d+1e-5)*sin((dist-front)*88.)*env;
    }
  }
  return g;
}
float caustics(vec2 p,float t){
  vec2 a=p*3.1+vec2(t*.24,t*.17), b=p*4.3+vec2(-t*.19,t*.28);
  float v=sin(a.x+sin(a.y*1.3+t*.6))+sin(b.y+cos(b.x*1.2-t*.5));
  return pow(max(0.,1.-abs(v)*.5),6.);
}
vec3 grade(vec3 c,vec2 uv){
  c*=1.-.34*dot(uv,uv);
  c+=(hash12(uv*u_res+fract(u_time)*71.)-.5)*.018;
  return pow(max(c,0.),vec3(.9));
}
`;
  const fsSrc = common + document.getElementById('fs').textContent;
  const vsSrc = `#version 300 es
in vec2 a;void main(){gl_Position=vec4(a,0,1);}`;
  function compile(type, src) {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
      console.error('SHADER:', gl.getShaderInfoLog(s));
      return null;
    }
    return s;
  }
  const vs = compile(gl.VERTEX_SHADER, vsSrc);
  const fs = compile(gl.FRAGMENT_SHADER, fsSrc);
  if (!vs || !fs) return;
  const prog = gl.createProgram();
  gl.attachShader(prog, vs); gl.attachShader(prog, fs); gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { console.error('LINK:', gl.getProgramInfoLog(prog)); return; }
  gl.useProgram(prog);
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 3,-1, -1,3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'a');
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const U = {};
  for (const n of ['u_res','u_time','u_level','u_night','u_sun','u_mouse','u_ripples']) U[n] = gl.getUniformLocation(prog, n);

  const state = {
    level: opts.level ?? .5, targetLevel: opts.level ?? .5,
    night: opts.night ? 1 : 0, targetNight: opts.night ? 1 : 0,
    sun: opts.sun ?? .3, targetSun: opts.sun ?? .3,
    mouse: [0, 0], ripples: Array.from({ length: 8 }, () => [0, 0, -99, 0]), ri: 0,
    lastRipple: 0, start: performance.now(), drag: false, lastX: 0
  };
  function splash(x, y, strength) {
    state.ripples[state.ri] = [x, y, (performance.now() - state.start) / 1000, strength];
    state.ri = (state.ri + 1) % 8;
  }
  function resize() {
    const d = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(innerWidth * d);
    canvas.height = Math.round(innerHeight * d);
    gl.viewport(0, 0, canvas.width, canvas.height);
  }
  addEventListener('resize', resize); resize();
  addEventListener('pointermove', e => {
    const x = e.clientX / innerWidth, y = 1 - e.clientY / innerHeight;
    state.mouse = [x, y];
    const now = (performance.now() - state.start) / 1000;
    if (now - state.lastRipple > (opts.rippleGap || .085)) {
      splash(x, y, opts.rippleStrength || .55);
      state.lastRipple = now;
    }
    if (state.drag && opts.drag === 'sun') {
      state.targetSun += (e.clientX - state.lastX) * .004;
      state.lastX = e.clientX;
    }
  });
  addEventListener('pointerdown', e => {
    if (opts.drag === 'sun') { state.drag = true; state.lastX = e.clientX; }
    splash(e.clientX / innerWidth, 1 - e.clientY / innerHeight, opts.clickStrength || 1.25);
  });
  addEventListener('pointerup', () => state.drag = false);
  addEventListener('wheel', e => {
    const key = opts.wheel || 'level';
    if (key === 'sun') state.targetSun += e.deltaY * .0016;
    else state.targetLevel = Math.max(0, Math.min(1, state.targetLevel - e.deltaY * .0009));
    e.preventDefault();
  }, { passive: false });
  addEventListener('keydown', e => {
    if (e.key === 'n' || e.key === 'N') state.targetNight = 1 - state.targetNight;
    if (e.key === 'r' || e.key === 'R') { state.targetLevel = .5; state.targetSun = opts.sun ?? .3; }
  });
  const theme = document.getElementById('theme');
  if (theme) theme.addEventListener('click', () => state.targetNight = 1 - state.targetNight);

  const read = document.getElementById('read');
  const flat = new Float32Array(32);
  function frame(now) {
    const t = (now - state.start) / 1000;
    state.level += (state.targetLevel - state.level) * .07;
    state.night += (state.targetNight - state.night) * .05;
    state.sun += (state.targetSun - state.sun) * .08;
    for (let i = 0; i < 8; i++) {
      flat[i * 4] = state.ripples[i][0];
      flat[i * 4 + 1] = state.ripples[i][1];
      flat[i * 4 + 2] = state.ripples[i][2];
      flat[i * 4 + 3] = state.ripples[i][3];
    }
    gl.uniform2f(U.u_res, canvas.width, canvas.height);
    gl.uniform1f(U.u_time, t);
    gl.uniform1f(U.u_level, state.level);
    gl.uniform1f(U.u_night, state.night);
    gl.uniform1f(U.u_sun, state.sun);
    gl.uniform2f(U.u_mouse, state.mouse[0], state.mouse[1]);
    gl.uniform4fv(U.u_ripples, flat);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (read && opts.readout) read.textContent = opts.readout(state);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
};
