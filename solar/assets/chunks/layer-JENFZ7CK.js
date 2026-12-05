import{a as N}from"./chunk-WDMY4SIC.js";import{b as W}from"./chunk-ZVRS4AOH.js";import"./chunk-ATBI7YAE.js";import{g as K}from"./chunk-TJUFS7EA.js";import"./chunk-BH45R7QB.js";import{a as n,b as i}from"./chunk-WX3DJW2N.js";import{b as G}from"./chunk-TN4236LJ.js";import"./chunk-E4AEFDIB.js";import{d as O}from"./chunk-TY7GD2TP.js";import{a as R,c as U}from"./chunk-L4VCOKHO.js";import{Ca as V,Ka as x,Q as k,T as h,da as D,i as H,l as $,nb as v,ra as L}from"./chunk-HKSC2AC5.js";import"./chunk-ARVNNNMU.js";var d=600,j=[{au:i*60/n,zh:"1 \u5149\u5206",en:"1 light-min"},{au:1,zh:"8.3 \u5149\u5206",en:"8.3 light-min"},{au:i*3600/n,zh:"1 \u5149\u65F6",en:"1 light-hour"},{au:i*7200/n,zh:"2 \u5149\u65F6",en:"2 light-hours"},{au:i*14400/n,zh:"4 \u5149\u65F6",en:"4 light-hours"}],S=42,I=`
uniform float uExtent;
varying vec2 vP;
void main() { vP = position.xz * uExtent; gl_Position = projectionMatrix * modelViewMatrix * vec4(position * uExtent, 1.0); }
`,Y=`
uniform float uOpacity;
uniform float uRadii[5];
varying vec2 vP;
void main() {
  float r = length(vP);
  float w = fwidth(r);
  float a = 0.0;
  for (int k = 0; k < 5; k++) a = max(a, 1.0 - smoothstep(0.0, w * 0.9, abs(r - uRadii[k])));
  if (a < 0.003) discard;
  gl_FragColor = vec4(vec3(1.0, 0.94, 0.84), a * 0.26 * uOpacity);
}
`,Z=`
uniform float uOpacity;
uniform float uFront;     // \u524D\u6CBF\u534A\u5F84\uFF08\u573A\u666F\u5355\u4F4D\uFF0C\u672A\u4E58\u7D27\u51D1\u7CFB\u6570\uFF09
uniform float uTrail;     // \u4F59\u8F89\u957F\u5EA6
varying vec2 vP;
void main() {
  float r = length(vP);
  float w = fwidth(r);
  float d = uFront - r;
  float front = 1.0 - smoothstep(0.0, w * 1.6, abs(d));
  float trail = d > 0.0 ? exp(-d / uTrail) : 0.0;
  float a = (front * 0.95 + trail * 0.16) * uOpacity;
  if (a < 0.002) discard;
  vec3 col = mix(vec3(1.0, 0.82, 0.55), vec3(1.0, 0.97, 0.9), front);
  gl_FragColor = vec4(col * a, a);
}
`;function fe(g){let a=new D;a.name="layer:L04.lightspeed";let s=new V(1,192);s.rotateX(-Math.PI/2);let r=new x({vertexShader:I,fragmentShader:Y,uniforms:{uOpacity:{value:0},uRadii:{value:j.map(e=>v(e.au))},uExtent:{value:1}},transparent:!0,depthWrite:!1,depthTest:!0,side:H,extensions:{derivatives:!0}}),E=new L(s,r);E.userData.sceneLayer=!0,E.raycast=()=>null;let c=new x({vertexShader:I,fragmentShader:Z,uniforms:{uOpacity:{value:0},uFront:{value:0},uTrail:{value:6},uExtent:{value:1}},transparent:!0,depthWrite:!1,depthTest:!0,side:H,blending:$,extensions:{derivatives:!0}}),z=new L(s,c);z.raycast=()=>null,E.frustumCulled=z.frustumCulled=!1,a.add(E,z);let A=j.map(e=>{let o=new R({size:9.5,color:"rgba(255,240,220,0.62)"});return a.add(o.sprite),{m:e,l:o}}),P=O.map(e=>{let o=new R({size:10});return a.add(o.sprite),{p:e,l:o,hit:-1}}),f=new R({size:10,color:"rgba(255,226,180,0.95)"});a.add(f.sprite);let X=S*n/i/d+3,F=new h,l=new h,q=new h(0,1,0);return{object:a,update(e){let o=G(e.camera),p=e.fade,M=e.locale==="zh",B=v(S);r.uniforms.uExtent.value=c.uniforms.uExtent.value=B,r.uniforms.uOpacity.value=p*o;let m=e.elapsed%X*d,_=m*i/n,C=1-k.smoothstep(_,S*.86,S),T=v(_);c.uniforms.uFront.value=T,c.uniforms.uTrail.value=4+T*.05,c.uniforms.uOpacity.value=p*C*(.35+.65*o),e.camera.getWorldDirection(F),l.crossVectors(F,q).normalize(),l.lengthSq()<1e-6&&l.set(1,0,0),A.forEach(({m:t,l:u},b)=>{let w=v(t.au);r.uniforms.uRadii.value[b]=w,u.setText([M?t.zh:t.en]),u.sprite.position.set(l.x*w,0,l.z*w),u.update(e.size.height,p*o*.85,e.camera)}),f.setText([`${M?"\u5149 +":"LIGHT +"}${ee(m)}`]),f.sprite.position.set(-l.x*T,0,-l.z*T),f.setAlign("right"),f.update(e.size.height,p*C*o,e.camera);let J=N(W());for(let t of P){let u=J.planets.get(t.p.id);if(!u){t.l.sprite.visible=!1;continue}let b=K(t.p,e.year),y=t.p.elements.a*b.ratio*n/i,Q=m>=y&&m-y<4*d?1-(m-y)/(4*d):0;t.l.setText([U(y,M)]),t.l.sprite.position.copy(u.position).add(new h(0,-u.planet.radius*1.6-1.2,0)),t.l.setAlign("center"),t.l.update(e.size.height,p*(.45+.55*Q),e.camera)}},dispose(){s.dispose(),r.dispose(),c.dispose();for(let{l:e}of A)e.dispose();for(let{l:e}of P)e.dispose();f.dispose()},legend:()=>({title:{zh:"\u5149\u901F\u7B49\u65F6\u5708",en:"Light-time shells"},items:[{color:"#fff0d6",label:{zh:"\u7B49\u65F6\u5708\uFF1A\u5149\u4ECE\u592A\u9633\u51FA\u53D1\u540E\u5230\u8FBE\u7684\u8DDD\u79BB",en:"Distance light travels from the Sun"}},{color:"#ffd18c",label:{zh:`\u5149\u8109\u51B2\uFF08\u771F\u5B9E\u5149\u901F \xD7 ${d}\uFF09`,en:`Light pulse (true speed \xD7 ${d})`}}],note:{zh:"\u884C\u661F\u4E0B\u65B9\u8BFB\u6570\uFF1A\u6B64\u523B\u770B\u5230\u7684\u592A\u9633\u5149\u662F\u591A\u4E45\u4E4B\u524D\u53D1\u51FA\u7684\u3002",en:"Under each planet: how long ago the sunlight you see there left the Sun."}})}}function ee(g){let a=Math.floor(g/3600),s=Math.floor(g%3600/60),r=Math.floor(g%60);return a>0?`${a}:${String(s).padStart(2,"0")}:${String(r).padStart(2,"0")}`:`${s}:${String(r).padStart(2,"0")}`}export{fe as create};
