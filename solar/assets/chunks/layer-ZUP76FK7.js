import{a as Y}from"./chunk-WDMY4SIC.js";import{b as V}from"./chunk-ZVRS4AOH.js";import"./chunk-ATBI7YAE.js";import"./chunk-TJUFS7EA.js";import"./chunk-BH45R7QB.js";import"./chunk-E4AEFDIB.js";import{f as H}from"./chunk-TY7GD2TP.js";import{a as F}from"./chunk-L4VCOKHO.js";import{Aa as L,Ka as N,Q as A,R as O,T as P,da as S,db as x,ea as z,ga as E,ja as B,l as M,nb as C,xa as U,za as G}from"./chunk-HKSC2AC5.js";import"./chunk-ARVNNNMU.js";var k=[{a:"venus",b:"earth",years:8,lines:260,color:new z(1,.78,.48),zh:"\u5730\u7403 \xB7 \u91D1\u661F  13 : 8",en:"EARTH \xB7 VENUS  13 : 8",sub:["8 \u5E74 \xB7 5 \u6B21\u4F1A\u5408 = \u4E94\u74E3\u73AB\u7470","8 years \xB7 5 conjunctions"],synodic:1.5987},{a:"neptune",b:"pluto",years:495,lines:300,color:new z(.78,.66,1),zh:"\u6D77\u738B\u661F \xB7 \u51A5\u738B\u661F  3 : 2",en:"NEPTUNE \xB7 PLUTO  3 : 2",sub:["495 \u5E74 \xB7 \u5171\u632F\u9501\u5B9A","495 years \xB7 locked resonance"],synodic:495}],w=14,W=`
attribute float aAge;
attribute float aT;
attribute vec2 aOuter;
uniform vec2 uRadius;
uniform float uHead;
varying float vAge;
varying float vT;
void main() {
  vAge = aAge; vT = aT;
  vec2 a = position.xz * uRadius.x;
  vec2 b = aOuter * uRadius.y;
  vec2 point = mix(a, b, aT);
  float lift = length(b - a) * 0.16 + uRadius.y * 0.12 * aAge;
  vec3 p = vec3(point.x, sin(3.14159265 * aT) * lift, point.y);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}
`,Z=`
uniform vec3 uColor;
uniform float uOpacity;
uniform float uHead;    // \u6700\u65B0\u4E00\u6839\u5F26\u4E0A\u7684\u6D41\u5149\u4F4D\u7F6E 0\u20131
varying float vAge;
varying float vT;
void main() {
  // \u65E7\u5F26\u5F88\u6DE1\u3001\u65B0\u5F26\u8F83\u4EAE\uFF1B\u4E24\u7AEF\uFF08\u843D\u5728\u884C\u661F\u8F68\u9053\u4E0A\u7684\u5730\u65B9\uFF09\u6BD4\u5F27\u9876\u4EAE\uFF0C\u8BFB\u5F97\u51FA"\u4ECE\u8FD9\u9897\u8FDE\u5230\u90A3\u9897"
  float ends = 0.55 + 0.45 * pow(abs(vT * 2.0 - 1.0), 2.0);
  float a = (0.075 + 0.3 * pow(1.0 - vAge, 5.0)) * ends;
  // \u6700\u65B0\u90A3\u6839\u5F26\uFF1A\u4E00\u4E2A\u6CBF\u5F27\u79FB\u52A8\u7684\u4EAE\u70B9
  float head = vAge < 0.006 ? exp(-pow((vT - uHead) * 9.0, 2.0)) * 1.6 : 0.0;
  a = (a + head) * uOpacity;
  gl_FragColor = vec4(mix(uColor, vec3(1.0, 0.97, 0.9), head * 0.6) * a, a);
}
`;function $(n){let g=H.get(n.a),h=H.get(n.b),r=n.lines*w,T=new Float32Array(r*2*3),e=new Float32Array(r*2*2),s=new Float32Array(r*2),p=new Float32Array(r*2),o=new B;o.setAttribute("position",new E(T,3)),o.setAttribute("aOuter",new E(e,2)),o.setAttribute("aAge",new E(s,1)),o.setAttribute("aT",new E(p,1));let c=new N({vertexShader:W,fragmentShader:Z,uniforms:{uColor:{value:n.color},uOpacity:{value:0},uRadius:{value:new O},uHead:{value:0}},transparent:!0,depthWrite:!1,depthTest:!0,blending:M}),l=new U(o,c);l.frustumCulled=!1,l.raycast=()=>null;let u=new B;u.setAttribute("position",new E(new Float32Array(24),3));let b=new G({color:n.color,size:5,sizeAttenuation:!1,transparent:!0,depthWrite:!1,blending:M}),t=new L(u,b);t.frustumCulled=!1;let a=new F({size:11,color:`rgba(${Math.round(n.color.r*255)},${Math.round(n.color.g*255)},${Math.round(n.color.b*255)},0.95)`});return a.setAlign("center"),{pair:n,pa:g,pb:h,geo:o,pos:T,outer:e,age:s,tt:p,mat:c,lines:l,nodeGeo:u,nodeMat:b,nodes:t,title:a,lastYear:Number.NaN,weight:0}}function Q(n){let g=new S;g.name="layer:L06.resonance";let h=k.map($);for(let e of h)g.add(e.lines,e.nodes,e.title.sprite);let r=(e,s)=>A.degToRad(e.l0+360/e.period*(s-2e3)*365.25),T=(e,s)=>{let p=e.pair.years/e.pair.lines,o=0,c=0,l=0;for(let t=0;t<e.pair.lines;t++){let a=s-(e.pair.lines-1-t)*p,d=r(e.pa.elements,a),f=r(e.pb.elements,a),i=Math.cos(d),m=Math.sin(d),y=Math.cos(f),v=Math.sin(f),j=1-t/(e.pair.lines-1);for(let R=0;R<w;R++)for(let _ of[R/w,(R+1)/w])e.pos[o++]=i,e.pos[o++]=0,e.pos[o++]=m,e.outer[l++]=y,e.outer[l++]=v,e.age[c]=j,e.tt[c]=_,c++}e.geo.attributes.position.needsUpdate=!0,e.geo.attributes.aOuter.needsUpdate=!0,e.geo.attributes.aAge.needsUpdate=!0,e.geo.attributes.aT.needsUpdate=!0;let u=e.nodeGeo.attributes.position,b=Math.min(8,Math.round(e.pair.years/e.pair.synodic));for(let t=0;t<8;t++){if(t>=b){u.setXYZ(t,0,-1e5,0);continue}let a=s-t*e.pair.synodic;for(let f=0;f<6;f++){let i=r(e.pa.elements,a)-r(e.pb.elements,a);i=Math.atan2(Math.sin(i),Math.cos(i));let m=A.degToRad(360/e.pa.elements.period-360/e.pb.elements.period)*365.25;a-=i/m}let d=r(e.pa.elements,a);u.setXYZ(t,Math.cos(d),0,Math.sin(d))}u.needsUpdate=!0};return{object:g,update(e){let s=x(),p=e.locale==="zh",o=e.camera,c=o.isOrthographicCamera?(o.top-o.bottom)/(o.zoom||1):400,l=A.smoothstep(c/s,420,560),u=Y(V());for(let[b,t]of h.entries()){let a=b===0?1-l:l;t.weight+=(a-t.weight)*.12;let d=t.weight>.01;if(t.lines.visible=t.nodes.visible=d,!d){t.title.sprite.visible=!1;continue}let f=t.pair.years/t.pair.lines;Math.abs(e.year-t.lastYear)<f*.25||(t.lastYear=e.year,T(t,e.year));let i=C(t.pa.elements.a),m=C(t.pb.elements.a);t.mat.uniforms.uRadius.value.set(i,m),t.nodes.scale.set(i,1,i),t.mat.uniforms.uHead.value=e.elapsed*.35%1;let y=e.fade*t.weight;t.mat.uniforms.uOpacity.value=y,t.nodeMat.opacity=y*.85,t.title.setText([p?t.pair.zh:t.pair.en,p?t.pair.sub[0]:t.pair.sub[1]]);let v=u.planets.get(t.pair.b);v&&t.title.sprite.position.copy(v.position).add(new P(0,m*.3+4,0)),t.title.update(e.size.height,y*.92,e.camera)}},dispose(){for(let e of h)e.geo.dispose(),e.mat.dispose(),e.nodeGeo.dispose(),e.nodeMat.dispose(),e.title.dispose()},legend:()=>({title:{zh:"\u8F68\u9053\u5171\u632F\u51E0\u4F55\u7F51",en:"Orbital resonance patterns"},items:[{color:"#ffc77a",label:{zh:"\u5730\u7403 \xB7 \u91D1\u661F\uFF1A\u6BCF\u9694\u51E0\u5929\u8FDE\u4E00\u6761\u5F26\uFF0C8 \u5E74\u7EC7\u6210\u4E94\u74E3\u73AB\u7470",en:"Earth \xB7 Venus: a chord every few days, an 8-year rose"}},{color:"#ffc77a",label:{zh:"\u91D1\u8272\u4EAE\u70B9\uFF1A\u4F1A\u5408\u4F4D\u7F6E\uFF08\u4E94\u89D2\u661F\u7684\u9876\u70B9\uFF09",en:"Gold dots: conjunction points"}},{color:"#c7a8ff",label:{zh:"\u62C9\u8FDC\u5230\u5916\u592A\u9633\u7CFB\uFF1A\u6D77\u738B\u661F \xB7 \u51A5\u738B\u661F 3:2",en:"Zoom out: Neptune \xB7 Pluto 3:2"}}],note:{zh:"\u5F27\u7684\u9AD8\u5EA6\u53EA\u662F\u4E3A\u4E86\u770B\u51FA\u5148\u540E\u4E0E\u7ACB\u4F53\u7ED3\u6784\uFF0C\u4E0D\u4EE3\u8868\u8F68\u9053\u503E\u89D2\u3002\u5E73\u9EC4\u7ECF + \u5706\u8F68\u9053\u8FD1\u4F3C\u3002",en:"Arc height only separates time; it is not orbital inclination. Mean longitudes, circular orbits."}})}}export{Q as create};
