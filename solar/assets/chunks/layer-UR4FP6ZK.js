import{a as z}from"./chunk-L4VCOKHO.js";import{$ as J,Aa as q,Ka as ae,Q as O,S as Z,T as n,da as ee,db as re,ga as g,ia as te,ja as U,l as I,mb as ne,za as oe}from"./chunk-HKSC2AC5.js";import{k as P}from"./chunk-ARVNNNMU.js";var A={lon:255.4,lat:5.2},B=[{id:"v1-ts",craft:"Voyager 1",zh:"\u65C5\u884C\u8005 1 \u53F7 \xB7 \u7EC8\u6B62\u6FC0\u6CE2",year:2004.96,au:94,lon:255,lat:34.5,surface:"ts"},{id:"v2-ts",craft:"Voyager 2",zh:"\u65C5\u884C\u8005 2 \u53F7 \xB7 \u7EC8\u6B62\u6FC0\u6CE2",year:2007.66,au:84,lon:289,lat:-32,surface:"ts"},{id:"v1-hp",craft:"Voyager 1",zh:"\u65C5\u884C\u8005 1 \u53F7 \xB7 \u65E5\u7403\u5C42\u9876",year:2012.65,au:121.6,lon:255.1,lat:34.6,surface:"hp"},{id:"v2-hp",craft:"Voyager 2",zh:"\u65C5\u884C\u8005 2 \u53F7 \xB7 \u65E5\u7403\u5C42\u9876",year:2018.85,au:119,lon:290.7,lat:-32.3,surface:"hp"}],l={hp:500,ts:500*(94/121.6),wallIn:535,wallOut:575};function S(c,o){let r=c*Math.PI/180,s=o*Math.PI/180;return[Math.cos(s)*Math.cos(r),Math.sin(s),Math.cos(s)*Math.sin(r)]}function se(c,o,r=0,s=0){let p=Math.max(-.999,Math.min(1,o)),R=c*Math.min(1.9,Math.pow(2/(1+p),.42));return r>0&&p<0&&(R*=1-r*.45*-p*(1-Math.abs(s))),R}var L=14e3,N=3e4,ie=9e3,he=7e3,me=`
attribute vec3 aDir;      // \u5355\u4F4D\u65B9\u5411\uFF08\u4EE5\u9F3B\u5B50\u4E3A +X \u7684\u5C40\u90E8\u5750\u6807\uFF09
attribute vec2 aAttr;     // x: \u79CD\u7C7B 0 TS / 1 HP / 2 \u6C22\u5899 / 3 \u661F\u9645\u98CE\uFF1By: \u968F\u673A 0..1
uniform float uRts, uRhp, uWallIn, uWallOut;
uniform float uCroissant, uTime, uOpacity, uPixelRatio;
uniform vec3 uCam;        // \u955C\u5934\u65B9\u5411\uFF08\u5C40\u90E8\u5750\u6807\uFF09
varying vec3 vColor;
varying float vAlpha;
float bound(float R, vec3 d) {
  float c = clamp(d.x, -0.999, 1.0);
  float r = R * min(1.9, pow(2.0 / (1.0 + c), 0.42));
  if (uCroissant > 0.0 && c < 0.0) r *= 1.0 - uCroissant * 0.45 * (-c) * (1.0 - abs(d.z));
  return r;
}
void main() {
  float kind = aAttr.x, rnd = aAttr.y;
  vec3 d = normalize(aDir);
  vec3 p; float a; float size = 1.4;
  float tail = smoothstep(-0.2, -0.85, d.x);          // \u80CC\u9762\u5C3E\u5DF4\u6DE1\u51FA
  if (kind < 0.5) {
    p = d * bound(uRts, d) * (0.99 + rnd * 0.02);
    vColor = vec3(1.0, 0.76, 0.42);
    a = 0.95 * (1.0 - tail * 0.9);
    size = 1.7;
  } else if (kind < 1.5) {
    p = d * bound(uRhp, d) * (0.98 + rnd * 0.05);
    vColor = mix(vec3(0.30, 0.78, 1.0), vec3(0.70, 0.94, 1.0), rnd);
    a = 0.9 * (1.0 - tail * 0.85);
    size = 1.8;
  } else if (kind < 2.5) {
    // \u6C22\u5899\uFF1A\u53EA\u5728\u8FCE\u98CE\u9762\uFF0C\u9F3B\u5B50\u6700\u539A
    float c = max(d.x, 0.0);
    p = d * mix(uWallIn, uWallOut, rnd) * (1.0 + 0.04 * (1.0 - c));
    vColor = vec3(0.72, 0.58, 1.0);
    a = 0.5 * smoothstep(0.15, 0.75, c);
  } else {
    // \u661F\u9645\u98CE\uFF1A\u4ECE +X \u8FDC\u5904\u5439\u6765\uFF0C\u6CBF \u2212X \u6D41\u8FC7\uFF1B\u5728\u65E5\u7403\u5C42\u9876\u5916\u7ED5\u884C
    float lane = rnd * 6.2831853;
    float rad = uRhp * (0.5 + 1.3 * fract(rnd * 7.31));
    float x = uRhp * 2.4 - mod(uTime * 22.0 + fract(rnd * 13.7) * uRhp * 4.8, uRhp * 4.8);
    vec3 q = vec3(x, cos(lane) * rad, sin(lane) * rad);
    // \u7ED5\u969C\u788D\u7269\uFF1A\u5728\u8FB9\u754C\u5185\u7684\u63A8\u5230\u8FB9\u754C\u5916
    vec3 qd = normalize(q);
    float rb = bound(uRhp * 1.05, qd);
    if (length(q) < rb) q = qd * rb;
    p = q;
    vColor = vec3(0.6, 0.86, 0.9);
    a = 0.32 * smoothstep(uRhp * 2.4, uRhp * 1.6, x) * smoothstep(-uRhp * 2.4, -uRhp * 1.4, x);
    size = 1.1;
  }
  // \u671D\u955C\u5934\u7684\u534A\u8FB9\u6DE1\u5316\uFF08\u770B\u5F97\u89C1\u91CC\u9762\u7684\u7EC8\u6B62\u6FC0\u6CE2\u4E0E\u592A\u9633\u7CFB\uFF09
  if (kind < 2.5) a *= mix(1.0, 0.18, smoothstep(0.05, 0.55, dot(d, uCam)));
  // \u63A0\u5C04\u8FB9\u7F18\u589E\u4EAE
  float rim = 1.0 - abs(dot(d, uCam));
  a *= 0.55 + 0.9 * rim * rim;
  vAlpha = a * uOpacity;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = vAlpha > 0.003 ? projectionMatrix * mv : vec4(2.0, 2.0, 2.0, 1.0);
  gl_PointSize = size * uPixelRatio;
}
`,Ee=`
varying vec3 vColor;
varying float vAlpha;
void main() {
  vec2 q = gl_PointCoord * 2.0 - 1.0;
  float d = dot(q, q);
  if (d > 1.0) discard;
  float a = vAlpha * (1.0 - d);
  gl_FragColor = vec4(vColor * a, a);
}
`;function ve(){let c=new n(...S(A.lon,A.lat)),o=new n(0,1,0),r=new n().crossVectors(c,o).normalize(),s=new n().crossVectors(r,c).normalize();return new Z().setFromRotationMatrix(new J().makeBasis(c,s,r))}function Ae(c){let o=new ee;o.name="layer:L13.heliosphere";let r=ve(),s=r.clone().invert(),p=L+N+ie+he,R=new Float32Array(p*3),W=new Float32Array(p*2),f=5369127,M=()=>(f^=f<<13,f^=f>>>17,f^=f<<5,(f>>>0)%1e6/1e6);for(let e=0;e<p;e++){let T=e<L?0:e<L+N?1:e<L+N+ie?2:3,t=M()*2-1,u=M()*Math.PI*2,d=Math.sqrt(1-t*t);R.set([t,d*Math.cos(u),d*Math.sin(u)],e*3),W.set([T,M()],e*2)}let m=new U;m.setAttribute("position",new g(new Float32Array(p*3),3)),m.setAttribute("aDir",new g(R,3)),m.setAttribute("aAttr",new g(W,2)),m.boundingSphere=new te(new n,2e3);let C=new ae({vertexShader:me,fragmentShader:Ee,uniforms:{uRts:{value:l.ts},uRhp:{value:l.hp},uWallIn:{value:l.wallIn},uWallOut:{value:l.wallOut},uCroissant:{value:0},uTime:{value:0},uOpacity:{value:0},uPixelRatio:{value:c.dpr},uCam:{value:new n(1,0,0)}},transparent:!0,depthWrite:!1,depthTest:!0,blending:I}),y=new q(m,C);y.quaternion.copy(r),y.frustumCulled=!1,y.raycast=()=>null,o.add(y);let x=new U,_=new Float32Array(B.length*3),D=B.map((e,T)=>{let t=new n(...S(e.lon,e.lat)),u=t.clone().applyQuaternion(s),d=e.surface==="ts"?l.ts:l.hp,i=t.clone().multiplyScalar(se(d,u.x));_.set([i.x,i.y,i.z],T*3);let h=new z({size:10,color:e.surface==="ts"?"rgba(255,214,160,0.95)":"rgba(170,226,255,0.95)"});return o.add(h.sprite),{x:e,p:i,direction:t,label:h}});x.setAttribute("position",new g(_,3));let V=new oe({color:16777215,size:5,sizeAttenuation:!1,transparent:!0,depthWrite:!1,blending:I}),F=new q(x,V);F.frustumCulled=!1,o.add(F);let E=new z({size:11,color:"rgba(170,226,255,0.95)"});E.setAlign("center");let b=new z({size:10,color:"rgba(200,180,255,0.9)"});o.add(E.sprite,b.sprite);let le=new n(...S(A.lon,A.lat)),H=0,k=0,G=e=>{(e.key==="l"||e.key==="L")&&!(e.target instanceof HTMLInputElement)&&(k=k>.5?0:1)};window.addEventListener("keydown",G);let X=new n,$=new n,Q=NaN,j=NaN;return{object:o,update(e,T){let t=re(),u=ne(),d=O.lerp(t,121.6*P/l.hp,u);y.scale.setScalar(d),H+=(k-H)*(1-Math.exp(-T*2.5));let i=C.uniforms;i.uCroissant.value=H,i.uTime.value=e.elapsed,i.uPixelRatio.value=e.dpr,e.camera.getWorldPosition(X).normalize().applyQuaternion(s),i.uCam.value.copy(X);let h=e.camera,ce=h.isOrthographicCamera?(h.top-h.bottom)/(h.zoom||1):900,w=e.fade*O.smoothstep(ce/t,260,520);i.uOpacity.value=w,V.opacity=w;let v=e.locale==="zh",K=Q!==t||j!==u,Y=x.attributes.position;D.forEach((a,ue)=>{if(a.label.setText([v?a.x.zh:`${a.x.craft} \xB7 ${a.x.surface==="ts"?"termination shock":"heliopause"}`,`${Math.floor(a.x.year)} \xB7 ${a.x.au} AU`]),K){$.copy(a.direction).multiplyScalar(a.x.au*P),a.label.sprite.position.copy(a.p).multiplyScalar(t).lerp($,u);let{x:pe,y:de,z:fe}=a.label.sprite.position;Y.setXYZ(ue,pe,de,fe)}a.label.update(e.size.height,w*.92,e.camera)}),K&&(Y.needsUpdate=!0,Q=t,j=u),E.setText([v?"\u65E5\u7403\u5C42":"HELIOSPHERE",H>.5?v?"\u7F8A\u89D2\u9762\u5305\u5F62\uFF08Opher 2015\uFF09\xB7 L \u5207\u6362":"croissant model \xB7 L to switch":v?"\u5F57\u661F\u5F62 \xB7 L \u5207\u6362\u5F62\u72B6\u6A21\u578B":"comet model \xB7 L to switch"]),E.sprite.position.set(0,l.hp*1.12*d,0),E.update(e.size.height,w*.9,e.camera),b.setText([v?"\u661F\u9645\u98CE\u6765\u5411":"INTERSTELLAR WIND",v?"26 km/s \xB7 \u9EC4\u7ECF 255\xB0":"26 km/s \xB7 \u03BB 255\xB0"]),b.sprite.position.copy(le).multiplyScalar(l.wallOut*1.06*d),b.update(e.size.height,w*.85,e.camera)},dispose(){window.removeEventListener("keydown",G),m.dispose(),C.dispose(),x.dispose(),V.dispose(),E.dispose(),b.dispose();for(let e of D)e.label.dispose()},legend:()=>({title:{zh:"\u65E5\u7403\u5C42\u8FB9\u754C",en:"Heliosphere"},items:[{color:"#ffc775",label:{zh:"\u7EC8\u6B62\u6FC0\u6CE2\uFF1A\u592A\u9633\u98CE\u964D\u5230\u4E9A\u58F0\u901F\uFF08V1 94 AU\uFF0CV2 84 AU\uFF09",en:"Termination shock (V1 94 AU, V2 84 AU)"}},{color:"#5cbdf5",label:{zh:"\u65E5\u7403\u5C42\u9876\uFF1A\u592A\u9633\u98CE\u4E0E\u661F\u9645\u4ECB\u8D28\u7684\u5206\u754C\uFF08V1 121.6 AU\uFF0CV2 119 AU\uFF09",en:"Heliopause (V1 121.6 AU, V2 119 AU)"}},{color:"#b894ff",label:{zh:"\u6C22\u5899\uFF1A\u8FCE\u98CE\u9762\u5806\u79EF\u7684\u4E2D\u6027\u6C22",en:"Hydrogen wall (upwind)"}},{color:"#99dbe6",label:{zh:"\u661F\u9645\u98CE",en:"Interstellar wind"}}],note:{zh:"\u7A7F\u8D8A\u70B9\u662F Voyager \u5B9E\u6D4B\uFF1B\u6574\u4F53\u5F62\u72B6\u662F\u6A21\u578B\uFF0C\u5F57\u661F\u5F62\u4E0E\u7F8A\u89D2\u9762\u5305\u5F62\u4ECD\u6709\u4E89\u8BAE\uFF08L \u952E\u5207\u6362\uFF09\u3002\u8DDD\u79BB\u4E3A\u53D9\u4E8B\u6BD4\u4F8B\u3002",en:"Crossings are Voyager measurements; the overall shape is debated (press L). Narrative scale."}})}}export{Ae as create};
