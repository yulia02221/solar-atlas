import{a as L}from"./chunk-WDMY4SIC.js";import{b as z}from"./chunk-ZVRS4AOH.js";import"./chunk-ATBI7YAE.js";import"./chunk-TJUFS7EA.js";import"./chunk-BH45R7QB.js";import{a as M}from"./chunk-TN4236LJ.js";import"./chunk-E4AEFDIB.js";import"./chunk-TY7GD2TP.js";import{a as H}from"./chunk-L4VCOKHO.js";import{Ga as w,Ka as x,Q as f,S as c,T as p,da as P,i as b,mb as F,ra as T}from"./chunk-HKSC2AC5.js";import{n as y}from"./chunk-ARVNNNMU.js";var h={mercury:5429,venus:5243,earth:5514,mars:3934,jupiter:1326,saturn:687,uranus:1270,neptune:1638,pluto:1854},N={mercury:3e3,venus:3e3,earth:3340,mars:1876,jupiter:1e3,saturn:900,uranus:1200,neptune:1e3,pluto:1700};function S(u){let r=h[u],a=N[u];if(!r||!a)return null;let n=Math.cbrt(r/a);return{fluid:2.44*n,rigid:1.26*n,satDensity:a}}var A=`
varying vec2 vP;
void main() { vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
`,I=`
uniform float uOpacity;
uniform float uFluid;
uniform float uRigid;
uniform float uPlanet;
varying vec2 vP;
float line(float d, float px) { return 1.0 - smoothstep(0.0, fwidth(d) * px, abs(d)); }
void main() {
  float r = length(vP);
  float ang = atan(vP.y, vP.x);
  float dash = step(0.45, fract(ang * 72.0 / 6.2831853));
  float fluid = line(r - uFluid, 1.2) * dash;
  float rigid = line(r - uRigid, 0.9);
  // 45\xB0 \u6392\u7EBF\uFF1A\u95F4\u8DDD\u6309\u5C4F\u5E55\u50CF\u7D20\u6052\u5B9A\uFF08fwidth \u6362\u7B97\uFF09
  float pitch = fwidth(vP.x) * 7.0;
  float hatch = line(mod(vP.x + vP.y, pitch) - pitch * 0.5, 0.8);
  float zone = smoothstep(uRigid, uRigid + fwidth(r), r) * (1.0 - smoothstep(uFluid - fwidth(r), uFluid, r));
  // \u6392\u7EBF\u53EA\u8D34\u7740\u6D41\u4F53\u6781\u9650\u5185\u4FA7\u4E00\u7A84\u6761\uFF0C\u5411\u5185\u6307\u6570\u8870\u51CF\uFF08\u5DE5\u7A0B\u56FE\u7684\u5256\u9762\u7EBF\u753B\u6CD5\uFF09\uFF0C\u4E0D\u94FA\u6EE1\u6574\u4E2A\u7834\u788E\u5E26
  float hug = exp(-(uFluid - r) / (0.035 * uFluid));
  // \u884C\u661F\u672C\u4F53\u4EE5\u5185\u4E0D\u753B
  float outside = smoothstep(uPlanet * 1.01, uPlanet * 1.04, r);
  vec3 warm = vec3(1.0, 0.86, 0.68);
  float a = (fluid * 0.62 + rigid * 0.36 + hatch * zone * hug * 0.09 + zone * 0.006) * outside;
  if (a < 0.003) discard;
  gl_FragColor = vec4(warm, a * uOpacity);
}
`;function Y(u){let r=new P;r.name="layer:L07.roche";let a=new w(2,2),n=Object.keys(h).map(t=>{let l=S(t),s=new x({vertexShader:A,fragmentShader:I,uniforms:{uOpacity:{value:0},uFluid:{value:l.fluid},uRigid:{value:l.rigid},uPlanet:{value:1}},transparent:!0,depthWrite:!1,depthTest:!0,side:b,extensions:{derivatives:!0}}),e=new T(a,s);e.raycast=()=>null,e.renderOrder=2;let i=new H({size:10,color:"rgba(255,232,206,0.9)"});return r.add(e,i.sprite),{id:t,lim:l,mat:s,mesh:e,label:i}}),g=new p,D=new c().setFromAxisAngle(new p(1,0,0),-Math.PI/2),d=new c,v=new Map;return{object:r,update(t){let l=L(z()),s=t.locale==="zh";for(let e of n){let i=l.planets.get(e.id);if(!i){e.mesh.visible=!1,e.label.sprite.visible=!1;continue}let o=v.get(e.id);if((!o||!o.parent)&&(o=t.scene.getObjectByName(`planet:${e.id}`),o&&v.set(e.id,o)),!o){e.mesh.visible=!1,e.label.sprite.visible=!1;continue}o.getWorldQuaternion(d).multiply(D);let m=y(i.planet.radius,i.planet.realRadiusKm,F()),O=e.lim.fluid*1.12*m;e.mesh.visible=!0,e.mesh.position.copy(i.position),e.mesh.quaternion.copy(d),e.mesh.scale.setScalar(O),e.mat.uniforms.uFluid.value=e.lim.fluid/(e.lim.fluid*1.12),e.mat.uniforms.uRigid.value=e.lim.rigid/(e.lim.fluid*1.12),e.mat.uniforms.uPlanet.value=1/(e.lim.fluid*1.12);let E=m*M(t,i.position),j=E*e.lim.fluid,R=t.fade*f.smoothstep(E,26,70)*(1-f.smoothstep(j,t.size.height*.75,t.size.height*1.1));e.mat.uniforms.uOpacity.value=R,g.set(Math.cos(.7),Math.sin(.7),0).multiplyScalar(e.lim.fluid*m).applyQuaternion(d),e.label.sprite.position.copy(i.position).add(g),e.label.setText([`${s?"\u6D1B\u5E0C\u6781\u9650":"ROCHE LIMIT"} ${e.lim.fluid.toFixed(2)} R`,`${s?"\u521A\u4F53":"rigid"} ${e.lim.rigid.toFixed(2)} R \xB7 \u03C1 ${(e.lim.satDensity/1e3).toFixed(1)} g/cm\xB3`]),e.label.update(t.size.height,R*.92,t.camera)}},dispose(){a.dispose();for(let t of n)t.mat.dispose(),t.label.dispose()},legend:()=>({title:{zh:"\u6D1B\u5E0C\u6781\u9650",en:"Roche limit"},items:[{color:"#ffdcae",label:{zh:"\u6D41\u4F53\u536B\u661F\u6781\u9650 2.44 R (\u03C1P/\u03C1m)^\u2153",en:"Fluid limit 2.44 R (\u03C1P/\u03C1m)^\u2153"},dashed:!0},{color:"#ffdcae",label:{zh:"\u521A\u4F53\u536B\u661F\u6781\u9650 1.26 R (\u03C1P/\u03C1m)^\u2153",en:"Rigid limit 1.26 R (\u03C1P/\u03C1m)^\u2153"}}],note:{zh:"\u6309\u884C\u661F\u534A\u5F84\u7684\u771F\u5B9E\u500D\u6570\u7ED8\u5236\uFF1B\u56FE\u8C31\u4E2D\u536B\u661F\u8F68\u9053\u4E3A\u53D9\u4E8B\u95F4\u8DDD\uFF0C\u4E0D\u80FD\u76F4\u63A5\u5BF9\u7167\u3002",en:"Drawn to true multiples of the planet radius; moon orbits in the atlas use narrative spacing."}})}}export{Y as create};
