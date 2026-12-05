import{b as V}from"./chunk-ZDM4Q356.js";import{a as b}from"./chunk-L4VCOKHO.js";import{Aa as _,Ka as G,Q as A,R as L,T as f,da as F,ga as h,ia as M,ja as C,l as R,nb as y}from"./chunk-HKSC2AC5.js";import"./chunk-ARVNNNMU.js";var P=4.57;function q(o){return P+(V(o)-2e3)/1e9}function B(o){return 1/(1+.4*(1-Math.min(10,Math.max(.05,o))/P))}var E={recentVenus:1.776,runawayGreenhouse:1.107,maximumGreenhouse:.356,earlyMars:.32};function x(o){let r=B(q(o)),a=n=>Math.sqrt(r/n);return{luminosity:r,conservative:[a(E.runawayGreenhouse),a(E.maximumGreenhouse)],optimistic:[a(E.recentVenus),a(E.earlyMars)],frostLine:2.7*Math.sqrt(r)}}var O=26e3,W=9e3,I=`
attribute vec4 aSeed;      // x: \u5E26\u5185\u4F4D\u7F6E \u22121..1\uFF0Cy: \u622A\u9762\u89D2\uFF0Cz: \u622A\u9762\u534A\u5F84 0..1\uFF0Cw: \u521D\u59CB\u65B9\u4F4D
attribute float aKind;     // 0 \u5B9C\u5C45\u5E26\uFF0C1 \u971C\u7EBF
uniform vec2 uHz;          // \u5B9C\u5C45\u5E26\u5185\u5916\u7F18\uFF08\u573A\u666F\u5355\u4F4D\uFF09
uniform float uFrost;
uniform float uTime, uOpacity, uPixelRatio, uWarm;
varying vec3 vColor;
varying float vAlpha;
void main() {
  float r, y, alpha, size;
  if (aKind < 0.5) {
    float mid = 0.5 * (uHz.x + uHz.y), half_ = 0.5 * (uHz.y - uHz.x);
    r = mid + aSeed.x * half_ + cos(aSeed.y) * aSeed.z * half_ * 0.18;
    y = sin(aSeed.y) * aSeed.z * half_ * 0.34;
    alpha = (1.0 - aSeed.x * aSeed.x) * (1.0 - aSeed.z * 0.6);
    vColor = mix(vec3(0.30, 0.86, 0.72), vec3(0.95, 0.88, 0.70), uWarm);
    size = 1.9;
  } else {
    r = uFrost * (1.0 + aSeed.x * 0.018);
    y = sin(aSeed.y) * aSeed.z * uFrost * 0.012;
    alpha = 0.55 + 0.45 * sin(uTime * 2.3 + aSeed.w * 41.0);
    vColor = vec3(0.70, 0.86, 1.0);
    size = 1.2;
  }
  // \u5F00\u666E\u52D2\u516C\u8F6C\uFF08\u53D9\u4E8B\u901F\u5EA6\uFF09\uFF1A\u89D2\u901F\u5EA6 \u221D r^-1.5
  float phi = aSeed.w + uTime * 0.9 * pow(max(r, 1.0) / 40.0, -1.5) * 0.05;
  vec3 p = vec3(cos(phi) * r, y, sin(phi) * r);
  vAlpha = alpha * uOpacity;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = size * uPixelRatio;
}
`,N=`
varying vec3 vColor;
varying float vAlpha;
void main() {
  vec2 q = gl_PointCoord * 2.0 - 1.0;
  float d = dot(q, q);
  if (d > 1.0) discard;
  float a = vAlpha * (1.0 - d);
  gl_FragColor = vec4(vColor * a, a);
}
`;function J(o){let r=new F;r.name="layer:L14.frostline";let a=O+W,n=new Float32Array(a*4),T=new Float32Array(a),i=2654435769,u=()=>(i^=i<<13,i^=i>>>17,i^=i<<5,(i>>>0)%1e6/1e6);for(let e=0;e<a;e++){let m=e>=O;n[e*4]=m?(u()-.5)*2:u()+u()-1,n[e*4+1]=u()*Math.PI*2,n[e*4+2]=Math.sqrt(u()),n[e*4+3]=u()*Math.PI*2,T[e]=m?1:0}let l=new C;l.setAttribute("position",new h(new Float32Array(a*3),3)),l.setAttribute("aSeed",new h(n,4)),l.setAttribute("aKind",new h(T,1)),l.boundingSphere=new M(new f,1e4);let t=new G({vertexShader:I,fragmentShader:N,uniforms:{uHz:{value:new L},uFrost:{value:0},uTime:{value:0},uOpacity:{value:0},uPixelRatio:{value:o.dpr},uWarm:{value:0}},transparent:!0,depthWrite:!1,depthTest:!0,blending:R}),z=new _(l,t);z.frustumCulled=!1,z.raycast=()=>null,r.add(z);let d=new b({size:10.5,color:"rgba(150,240,210,0.95)"}),c=new b({size:10,color:"rgba(190,225,255,0.9)"});r.add(d.sprite,c.sprite);let w=new f,s=new f,j=new f(0,1,0),H=o.jd,p=x(o.jd);return{object:r,update(e){e.jd!==H&&(H=e.jd,p=x(e.jd));let m=p.luminosity;t.uniforms.uHz.value.set(y(p.conservative[0]),y(p.conservative[1])),t.uniforms.uFrost.value=y(p.frostLine),t.uniforms.uTime.value=e.elapsed,t.uniforms.uPixelRatio.value=e.dpr,t.uniforms.uWarm.value=A.clamp((m-1)/1.2,0,.8),t.uniforms.uOpacity.value=e.fade*.95,e.camera.getWorldDirection(w),s.crossVectors(w,j).normalize(),s.lengthSq()<1e-6&&s.set(1,0,0);let v=e.locale==="zh",g=t.uniforms.uHz.value.y;d.setText([v?"\u5B9C\u5C45\u5E26":"HABITABLE ZONE",v?`\u592A\u9633\u5149\u5EA6 ${m.toFixed(2)} L\u2609`:`L = ${m.toFixed(2)} L\u2609`]),d.sprite.position.set(s.x*g,2,s.z*g),d.update(e.size.height,e.fade*.9,e.camera);let S=t.uniforms.uFrost.value;c.setText([v?"\u971C\u7EBF":"FROST LINE",v?"\u6C34\u51B0\u5F00\u59CB\u51DD\u7ED3":"water ice condenses"]),c.sprite.position.set(s.x*S,2,s.z*S),c.update(e.size.height,e.fade*.85,e.camera)},dispose(){l.dispose(),t.dispose(),d.dispose(),c.dispose()},legend:()=>({title:{zh:"\u971C\u7EBF\u4E0E\u5B9C\u5C45\u5E26",en:"Frost line & habitable zone"},items:[{color:"#5cdbb8",label:{zh:"\u4FDD\u5B88\u5B9C\u5C45\u5E26\uFF08Kopparapu 2013\uFF09",en:"Conservative HZ (Kopparapu 2013)"}},{color:"#b3dbff",label:{zh:"\u971C\u7EBF\uFF1A\u6C34\u51B0\u51DD\u7ED3\uFF08\u793A\u610F\uFF0C\u221D \u221AL\uFF09",en:"Frost line (schematic, \u221D \u221AL)"}}],note:{zh:"\u62D6\u52A8\u300C\u6DF1\u65F6\u95F4\u300D\u770B\u592A\u9633\u53D8\u4EAE\u3001\u5B9C\u5C45\u5E26\u5916\u79FB\u3002\u592A\u9633\u5149\u5EA6\u6309 Gough (1981)\uFF1B\u4EC5\u4E3B\u5E8F\u9636\u6BB5\u6709\u6548\u3002\u7C92\u5B50\u539A\u5EA6\u53EA\u662F\u89C6\u89C9\u8868\u8FBE\u3002",en:"Drag Deep Time to watch the zone drift outward. Luminosity per Gough (1981). Thickness is visual only."}})}}export{J as create};
