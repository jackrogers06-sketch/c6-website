"use client";

import { useEffect, useRef } from "react";

/**
 * C6 hero orb: a dark liquid-glass blob of merged bubbles, hovering over a teal
 * neon platform. Rendered live with one WebGL fragment shader (ray-marched).
 * Low resolution on phones, paused off-screen, one still frame for reduced motion,
 * and a CSS gradient fallback where WebGL isn't available.
 */
const VS = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
const FS = `precision highp float;
uniform vec2 R;uniform float T;uniform vec3 A;uniform vec3 B;uniform float TINT;
float smin(float a,float b,float k){float h=clamp(.5+.5*(b-a)/k,0.,1.);return mix(b,a,h)-k*h*(1.-h);}
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
vec3 drift(){return vec3(sin(T*.23)*.18+sin(T*.11)*.1,.12+sin(T*.31)*.1+sin(T*.7)*.03,sin(T*.19)*.15);}
float scl(){return .5*(1.+.14*sin(T*.4)+.07*sin(T*.93));}
float map(vec3 p){
  p-=drift(); float s=scl(); p/=s;
  p.xz*=rot(T*.22); p.xy*=rot(sin(T*.17)*.6);
  float d=length(p)-.6;
  for(int i=0;i<6;i++){float f=float(i);
    vec3 c=vec3(sin(T*.45+f*1.7),cos(T*.33+f*2.3),sin(T*.39+f*1.1))*.55;
    d=smin(d,length(p-c)-(.26+.08*sin(f*3.+T*.6)),.3);}
  return d*s;}
vec3 nor(vec3 p){vec2 e=vec2(.002,0);return normalize(vec3(map(p+e.xyy)-map(p-e.xyy),map(p+e.yxy)-map(p-e.yxy),map(p+e.yyx)-map(p-e.yyx)));}
// the room: dark floor with a neon platform outline, soft out-of-focus shapes behind
vec3 world(vec3 ro,vec3 rd){
  vec3 c=vec3(0.);
  if(rd.y<-.001){
    float t=(-.62-ro.y)/rd.y; vec2 q=(ro+rd*t).xz;
    vec2 k=q*rot(.785); vec2 a=abs(k)-vec2(.8);
    float box=abs(max(a.x,a.y));                                     // square outline, seen as a diamond
    float glow=.012/(box+.012);
    float fade=exp(-t*.18);
    c+=A*glow*1.4*fade;
    c+=A*exp(-box*6.)*.10*fade;
    c+=vec3(.5)*exp(-dot(q-vec2(0,.2),q-vec2(0,.2))*.6)*.08;           // soft floor sheen under the orb
  }
  vec2 h=vec2(atan(rd.x,-rd.z),abs(rd.y));                           // mirrored on the glossy floor
  float m=mix(.35,1.,smoothstep(-.08,.04,rd.y));
  for(int i=0;i<7;i++){float f=float(i);
    vec2 o=vec2(-1.1+f*.37,.02+.05*sin(f*2.1));
    float d=length((h-o)*vec2(1.,.6));
    c+=mix(A,B,fract(f*.37))*exp(-d*d*120.)*.22*m;}                   // bokeh shapes on the horizon
  return c;}
vec3 studio(vec3 r){
  vec3 c=vec3(0.);
  c+=vec3(1.)*smoothstep(.012,.0,abs(r.x+.1)-.22)*smoothstep(.25,.4,r.y);       // overhead strip
  c+=vec3(.95)*smoothstep(.012,.0,abs(r.x-.65)-.06)*smoothstep(-.3,.0,r.y)*smoothstep(.9,.5,r.y);
  c+=vec3(.7)*smoothstep(.012,.0,abs(r.x+.75)-.05)*smoothstep(.5,.1,abs(r.y-.1));
  return c*2.6;}
void main(){
  vec2 u=(gl_FragCoord.xy-.5*R)/R.y; u.y+=.04;
  vec3 ro=vec3(0,.45,3.3),ta=vec3(0,.02,0);
  vec3 w=normalize(ta-ro),uu=normalize(cross(w,vec3(0,1,0))),vv=cross(uu,w);
  vec3 rd=normalize(u.x*uu+u.y*vv+1.8*w);
  vec3 col=world(ro,rd);
  float t=0.,d;bool hit=false;
  for(int i=0;i<72;i++){d=map(ro+rd*t);if(d<.001){hit=true;break;}t+=d;if(t>7.)break;}
  if(hit){
    vec3 p=ro+rd*t,n=nor(p);
    float ndv=max(dot(-rd,n),0.);
    float fr=.04+.96*pow(1.-ndv,4.);
    vec3 rf=reflect(rd,n), tr=refract(rd,n,.7);
    vec3 inside=world(p,normalize(tr+rd*.6))*.75+studio(tr)*.05;      // refracted platform lines inside
    inside=mix(inside*.45,inside+A*.22*(1.-ndv),TINT);
    vec3 spec=studio(rf)+world(p,rf)*.6;
    col=mix(inside,spec,clamp(fr+.18,0.,1.));
    col+=vec3(1.)*pow(max(dot(rf,normalize(vec3(-.2,.9,.4))),0.),160.)*2.2;
    col+=mix(A,B,.5)*pow(1.-ndv,7.)*.25;
  }
  float v=smoothstep(1.25,.25,length(u*vec2(.85,1.)));col*=.4+.6*v;
  col=col/(1.+col*.3);col=pow(col,vec3(1.05));\n  col+=vec3(.082,.098,.118)*(1.-clamp(dot(col,vec3(.33)),0.,1.));          // sit on the page colour
  gl_FragColor=vec4(col,1.);}`;

const TEAL = [0.18, 0.83, 0.75];
const LIME = [0.56, 0.98, 0.01];

export function GlassOrb({ label }: { label: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const gl = cv.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power" });
    if (!gl) { cv.dataset.fallback = "1"; return; }
    const sh = (t: number, s: string) => { const o = gl.createShader(t)!; gl.shaderSource(o, s); gl.compileShader(o); return o; };
    const pr = gl.createProgram()!;
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS));
    gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS));
    gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { cv.dataset.fallback = "1"; return; }
    gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(pr, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const U = (n: string) => gl.getUniformLocation(pr, n);
    gl.uniform3fv(U("A"), TEAL);
    gl.uniform3fv(U("B"), LIME);
    gl.uniform1f(U("TINT"), 0);
    const uR = U("R"), uT = U("T");

    // Full sharpness by default; drop resolution only if this device can't keep up.
    let quality = 1;
    const size = () => {
      const k = Math.min(window.devicePixelRatio || 1, 2) * quality;
      cv.width = Math.max(1, Math.round(cv.clientWidth * k));
      cv.height = Math.max(1, Math.round(cv.clientHeight * k));
      gl.viewport(0, 0, cv.width, cv.height);
    };
    const draw = (t: number) => { gl.uniform2f(uR, cv.width, cv.height); gl.uniform1f(uT, t); gl.drawArrays(gl.TRIANGLES, 0, 3); };
    size();
    const ro = new ResizeObserver(() => { size(); if (still) draw(4); });
    ro.observe(cv);

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0, visible = true, start = performance.now() - 5000;
    let last = 0, slow = 0, frames = 0;
    const loop = (ms: number) => {
      if (visible && !document.hidden) {
        draw((ms - start) / 1000);
        if (last && quality > 0.5) {
          frames++;
          if (ms - last > 28) slow++;
          if (frames >= 45) { if (slow > 25) { quality = Math.max(0.5, quality - 0.25); size(); } frames = 0; slow = 0; }
        }
        last = ms;
      } else last = 0;
      raf = requestAnimationFrame(loop);
    };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0.02 });
    io.observe(cv);
    cv.dataset.ready = "1";
    if (still) draw(4); else raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); };
  }, []);

  return <canvas ref={ref} role="img" aria-label={label} className="glass-orb block aspect-[4/3] max-h-[34svh] w-full sm:aspect-[4/5] sm:max-h-none" />;
}
