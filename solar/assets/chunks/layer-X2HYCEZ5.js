import"./chunk-ZDM4Q356.js";import{a as ot}from"./chunk-ITRPRZX5.js";import{c as _}from"./chunk-WX3DJW2N.js";import{a as rt}from"./chunk-TN4236LJ.js";import{a as nt}from"./chunk-L4VCOKHO.js";import{Aa as Q,D as L,Ha as V,I as Y,Ka as D,Q as H,R as $,T as x,da as W,db as tt,ea as P,ga as y,i as F,ja as X,l as q,mb as et,nb as at,ra as N,sa as Z}from"./chunk-HKSC2AC5.js";import{k as K}from"./chunk-ARVNNNMU.js";function st(d){let n=new DataView(d),f=Math.floor(d.byteLength/13),l=new Float32Array(f*6),m=new Uint8Array(f),r=Math.PI/180;for(let e=0;e<f;e++){let s=e*13;l[e*6]=n.getUint16(s,!0)/1e4,l[e*6+1]=n.getUint16(s+2,!0)/65535,l[e*6+2]=n.getUint16(s+4,!0)/65535*180*r,l[e*6+3]=n.getUint16(s+6,!0)/65535*360*r,l[e*6+4]=n.getUint16(s+8,!0)/65535*360*r,l[e*6+5]=n.getUint16(s+10,!0)/65535*360*r,m[e]=n.getUint8(s+12)}return{count:f,elements:l,cls:m}}var vt=5.2026,it=(d,n)=>vt*Math.pow(n/d,2/3),ut=[{p:4,q:1,kind:"gap"},{p:3,q:1,kind:"gap"},{p:5,q:2,kind:"gap"},{p:7,q:3,kind:"gap"},{p:2,q:1,kind:"gap"},{p:3,q:2,kind:"group",zh:"\u5E0C\u5C14\u8FBE\u7FA4",en:"Hildas"},{p:1,q:1,kind:"group",zh:"\u7279\u6D1B\u4F0A\u7FA4",en:"Trojans"}];function lt(d,n,f,l){let m=new Float32Array(n);for(let e=0;e<d.count;e++){let s=d.elements[e*6];d.cls[e]===5||s<f||s>=l||(m[Math.floor((s-f)/(l-f)*n)]+=1)}let r=0;for(let e of m)r=Math.max(r,e);for(let e=0;e<n;e++)m[e]=r>0?Math.sqrt(m[e]/r):0;return m}var T=[[0,0],[.387,16],[.723,28],[1,40],[1.524,55],[5.203,88],[9.537,122]],ct=2,Rt=`
attribute vec3 aA;   // a, e, i
attribute vec3 aB;   // \u03A9, \u03C9, M0
attribute float aClass;
attribute float aPick;      // 0..1 \u968F\u673A\u6570\uFF1A\u6309\u5C4F\u5E55\u5BC6\u5EA6\u51B3\u5B9A\u8FD9\u9897\u663E\u4E0D\u663E\u793A
uniform float uDays;        // \u8DDD\u6839\u6570\u5386\u5143\u7684\u5929\u6570
uniform float uSpacing;
uniform float uTrueScale;
uniform float uTrueAu;
uniform float uDpr;
uniform float uKeepMain;    // \u4E3B\u5E26\u663E\u793A\u6BD4\u4F8B\uFF08\u8FDC\u666F\u5C11\u3001\u8FD1\u666F\u591A\uFF09
uniform float uStopsAu[7];
uniform float uStopsR[7];
uniform float uSlope;
varying vec3 vColor;
varying float vAlpha;

float mapAu(float au) {
  for (int k = 1; k < 7; k++) {
    if (au <= uStopsAu[k]) {
      float t = (au - uStopsAu[k - 1]) / (uStopsAu[k] - uStopsAu[k - 1]);
      return mix(uStopsR[k - 1], uStopsR[k], t);
    }
  }
  return uStopsR[6] + (au - uStopsAu[6]) * uSlope;
}

void main() {
  float a = aA.x, e = aA.y, inc = aA.z;
  float node = aB.x, argp = aB.y;
  float n = 0.01720209895 / (a * sqrt(a));        // rad / day\uFF08\u9AD8\u65AF\u5F15\u529B\u5E38\u6570\uFF09
  float M = mod(aB.z + n * uDays, 6.2831853);
  float E = M + e * sin(M);
  for (int k = 0; k < 5; k++) E -= (E - e * sin(E) - M) / (1.0 - e * cos(E));
  float nu = 2.0 * atan(sqrt(1.0 + e) * sin(E * 0.5), sqrt(1.0 - e) * cos(E * 0.5));
  float r = a * (1.0 - e * cos(E));
  float u = nu + argp;
  vec3 h = r * vec3(cos(node) * cos(u) - sin(node) * sin(u) * cos(inc),
                    sin(node) * cos(u) + cos(node) * sin(u) * cos(inc),
                    sin(u) * sin(inc));
  float k = mapAu(a) / a;
  // \u56FE\u8C31\u7EA6\u5B9A\uFF1A\u9EC4\u9053 (X, Y, Z) \u2192 \u573A\u666F (X, Z, +Y)\uFF0C\u6A2A\u5411\u7D27\u51D1\u53EA\u538B x / z
  vec3 p = mix(vec3(h.x * k * uSpacing, h.z * k, h.y * k * uSpacing), h.xzy * uTrueAu, uTrueScale);
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;

  int c = int(aClass + 0.5);
  vColor = c == 3 ? vec3(0.46, 0.86, 1.0)
         : c == 4 ? vec3(1.0, 0.74, 0.40)
         : c == 5 ? vec3(1.0, 0.56, 0.52)
         : c == 0 ? vec3(0.92, 0.86, 0.76)
         : vec3(0.86, 0.78, 0.66);
  /**
   * 2026-10-26\uFF08\u7528\u6237\uFF1A"\u592A\u591A\u592A\u5BC6"\uFF09\uFF1A\u4E3B\u5E26 / \u5185\u5916\u4E3B\u5E26\u6309 uKeepMain \u62BD\u7A00\uFF0C\u8FDC\u666F\u53EA\u7559\u7EA6 12%\uFF0C\u63A8\u8FD1\u9010\u6B65\u8865\u9F50\uFF1B
   * \u5E0C\u5C14\u8FBE\u3001\u7279\u6D1B\u4F0A\u3001\u8FD1\u5730\u5C0F\u884C\u661F\u662F\u7ED3\u6784\u7684\u4E3B\u89D2\uFF0C\u5168\u90E8\u4FDD\u7559\u5E76\u63D0\u4EAE\u3002\u4E3B\u5E26\u7C92\u5B50\u7F29\u5C0F\u3001\u538B\u6697\uFF0C\u53EA\u5F53\u80CC\u666F\u5C18\u3002
   */
  bool main_ = c <= 2;
  float keep = main_ ? step(aPick, uKeepMain) : 1.0;
  vAlpha = (c == 3 ? 0.95 : c == 4 ? 0.85 : c == 5 ? 0.9 : c == 1 ? 0.46 : 0.52) * keep;
  gl_PointSize = (c >= 3 ? 2.1 : 1.35) * uDpr;
  if (keep < 0.5) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
}
`,gt=`
uniform float uOpacity;
varying vec3 vColor;
varying float vAlpha;
void main() {
  vec2 q = gl_PointCoord * 2.0 - 1.0;
  float d = dot(q, q);
  if (d > 1.0) discard;
  float a = (1.0 - d) * vAlpha * uOpacity;
  gl_FragColor = vec4(vColor * a, a);
}
`,pt=`
varying vec2 vPlane;
void main() { vPlane = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
`,At=`
uniform sampler2D uHist;
uniform float uOpacity;
uniform float uStopsAu[7];
uniform float uStopsR[7];
uniform vec2 uRange;     // \u76F4\u65B9\u56FE\u8986\u76D6\u7684 AU \u8303\u56F4
uniform float uSpacing;
varying vec2 vPlane;
float unmap(float r) {
  for (int k = 1; k < 7; k++) {
    if (r <= uStopsR[k]) {
      float t = (r - uStopsR[k - 1]) / (uStopsR[k] - uStopsR[k - 1]);
      return mix(uStopsAu[k - 1], uStopsAu[k], t);
    }
  }
  return uStopsAu[6];
}
void main() {
  float r = length(vPlane / vec2(uSpacing, uSpacing));
  float au = unmap(r);
  float t = (au - uRange.x) / (uRange.y - uRange.x);
  if (t < 0.0 || t > 1.0) discard;
  float h = texture2D(uHist, vec2(t, 0.5)).r;
  float edge = smoothstep(0.0, 0.04, t) * (1.0 - smoothstep(0.96, 1.0, t));
  float a = h * edge * 0.26 * uOpacity;
  gl_FragColor = vec4(vec3(0.96, 0.84, 0.66) * a, a);
}
`,St=`
uniform float uOpacity;
uniform float uRadius;
uniform vec3 uColor;
varying vec2 vPlane;
void main() {
  float r = length(vPlane);
  float w = fwidth(r);
  float line = 1.0 - smoothstep(0.0, w * 0.9, abs(r - uRadius));
  float ang = atan(vPlane.y, vPlane.x);
  // \u7EC6\u5BC6\u70B9\u5212\uFF1A\u6BCF\u5708 420 \u6BB5\uFF0C\u5B9E\u90E8\u53EA\u5360 30%
  float dash = step(0.7, fract(ang * 420.0 / 6.2831853));
  float a = line * dash * uOpacity;
  if (a < 0.003) discard;
  gl_FragColor = vec4(uColor, a);
}
`;function Pt(d){let n=new W;n.name="layer:L16.kirkwood";let f=T.map(t=>t[0]),l=T.map(t=>t[1]*ct),m=(T[6][1]-T[5][1])/(T[6][0]-T[5][0])*ct,r=new D({vertexShader:Rt,fragmentShader:gt,uniforms:{uDays:{value:0},uSpacing:{value:1},uTrueScale:{value:0},uTrueAu:{value:K},uDpr:{value:d.dpr},uOpacity:{value:0},uKeepMain:{value:.12},uStopsAu:{value:f},uStopsR:{value:l},uSlope:{value:m}},transparent:!0,depthWrite:!1,depthTest:!0,blending:q}),e=new X,s=new Q(e,r);s.frustumCulled=!1,s.raycast=()=>null,n.add(s);let B=512,b=[1.78,4.4],R=new Z(new Uint8Array(B*4),B,1,Y);R.magFilter=L,R.minFilter=L;let z=new V(_(b[0])*.98,_(b[1])*1.02,256,1);z.rotateX(-Math.PI/2);let C=new D({vertexShader:pt,fragmentShader:At,uniforms:{uHist:{value:R},uOpacity:{value:0},uRange:{value:new $(...b)},uStopsAu:{value:f},uStopsR:{value:l},uSpacing:{value:1}},transparent:!0,depthWrite:!1,depthTest:!0,blending:q,side:F}),g=new N(z,C);g.raycast=()=>null,g.visible=!1,n.add(g);let w=ut.map(t=>{let i=it(t.p,t.q),u=_(i),c=new V(u*.97,u*1.03,256,1);c.rotateX(-Math.PI/2);let p=new D({vertexShader:pt,fragmentShader:St,uniforms:{uOpacity:{value:0},uRadius:{value:u},uColor:{value:t.kind==="gap"?new P(1,.9,.78):t.p===3?new P(.5,.86,1):new P(1,.76,.44)}},transparent:!0,depthWrite:!1,depthTest:!0,side:F,extensions:{derivatives:!0}}),h=new N(c,p);h.raycast=()=>null,h.userData.sceneLayer=!0;let E=new nt({size:10,color:t.kind==="gap"?"rgba(255,236,214,0.86)":"rgba(170,226,255,0.9)"});return n.add(h,E.sprite),{res:t,a:i,R:u,mesh:h,mat:p,geo:c,label:E}}),G=!1,I=!1;fetch(ot("/solar-atlas/data/smallbodies/belt.bin")).then(t=>{if(!t.ok)throw new Error(`HTTP ${t.status}`);return t.arrayBuffer()}).then(t=>{if(I)return;let i=st(t),u=i.elements,c=new Float32Array(i.count*3),p=new Float32Array(i.count*3),h=new Float32Array(i.count),E=new Float32Array(i.count),v=625341585;for(let a=0;a<i.count;a++)v^=v<<13,v^=v>>>17,v^=v<<5,E[a]=(v>>>0)%1e5/1e5,c[a*3]=u[a*6],c[a*3+1]=u[a*6+1],c[a*3+2]=u[a*6+2],p[a*3]=u[a*6+3],p[a*3+1]=u[a*6+4],p[a*3+2]=u[a*6+5],h[a]=i.cls[a];e.setAttribute("position",new y(new Float32Array(i.count*3),3)),e.setAttribute("aA",new y(c,3)),e.setAttribute("aB",new y(p,3)),e.setAttribute("aClass",new y(h,1)),e.setAttribute("aPick",new y(E,1));let O=lt(i,B,b[0],b[1]),A=R.image.data;for(let a=0;a<B;a++){let o=Math.round(O[a]*255);A[a*4]=o,A[a*4+1]=o,A[a*4+2]=o,A[a*4+3]=255}R.needsUpdate=!0,g.visible=!0,G=!0}).catch(t=>console.error("[L16] \u5C0F\u884C\u661F\u6570\u636E\u52A0\u8F7D\u5931\u8D25",t));let ft=24612005e-1,U=new x,k=new x,j=new x(0,1,0);return{object:n,update(t){let i=tt();r.uniforms.uDays.value=t.jd-ft,r.uniforms.uSpacing.value=i,r.uniforms.uTrueScale.value=et(),r.uniforms.uDpr.value=t.dpr,C.uniforms.uSpacing.value=i,t.camera.getWorldDirection(U);let u=H.smoothstep(Math.abs(U.y),.06,.32),c=t.fade*(G?1:0);r.uniforms.uOpacity.value=c*(.3+.7*u);let p=t.camera,h=p.isOrthographicCamera?(p.top-p.bottom)/(p.zoom||1):200;r.uniforms.uKeepMain.value=H.clamp(.16*Math.pow(400/Math.max(h,1),1.15),.16,1),C.uniforms.uOpacity.value=0,g.visible=!1,g.scale.set(1,1,1),k.crossVectors(U,j).normalize(),k.lengthSq()<1e-6&&k.set(1,0,0);let E=new x().crossVectors(j,k).normalize(),v=k.clone().multiplyScalar(Math.cos(.52)).addScaledVector(E,-Math.sin(.52)),O=rt(t,w[0].mesh.position),A=t.locale==="zh",a=w.map(o=>at(o.a));w.forEach((o,M)=>{let S=a[M];o.mesh.scale.set(S/o.R,1,S/o.R);let J=H.smoothstep(400/Math.max(h,1),1.4,2.6);o.mat.uniforms.uOpacity.value=c*u*J*(o.res.kind==="gap"?.16:.22);let dt=`${o.res.p}:${o.res.q}`,mt=`${o.a.toFixed(2)} AU${o.res.kind==="group"?" \xB7 "+(A?o.res.zh:o.res.en):""}`;o.label.setText([dt,mt]),o.label.sprite.position.set(v.x*S,0,v.z*S);let ht=Math.min(M>0?Math.abs(S-a[M-1]):1/0,M<w.length-1?Math.abs(a[M+1]-S):1/0)*O;o.label.update(t.size.height,c*u*J*.9*H.smoothstep(ht,44,60),t.camera)})},dispose(){I=!0,e.dispose(),r.dispose(),z.dispose(),C.dispose(),R.dispose();for(let t of w)t.geo.dispose(),t.mat.dispose(),t.label.dispose()},legend:()=>({title:{zh:"\u5C0F\u884C\u661F\u5E26\u7684\u5171\u632F\u7ED3\u6784",en:"Resonant structure of the asteroid belt"},items:[{color:"#dbc7a8",label:{zh:"\u4E3B\u5E26\uFF0816 \u4E07\u9897\u5DF2\u7F16\u53F7\u5C0F\u884C\u661F\uFF09",en:"Main belt (160k numbered asteroids)"}},{color:"#75dbff",label:{zh:"\u5E0C\u5C14\u8FBE\u7FA4\uFF083:2\uFF09",en:"Hildas (3:2)"}},{color:"#ffbd66",label:{zh:"\u6728\u661F\u7279\u6D1B\u4F0A\u7FA4\uFF081:1\uFF09",en:"Jupiter Trojans (1:1)"}},{color:"#ff8f85",label:{zh:"\u8FD1\u5730\u5C0F\u884C\u661F",en:"Near-Earth asteroids"}},{color:"#ffe6c8",label:{zh:"\u67EF\u514B\u4F0D\u5FB7\u7A7A\u9699\uFF08\u865A\u7EBF\uFF0C4:1 / 3:1 / 5:2 / 7:3 / 2:1\uFF09",en:"Kirkwood gaps (dashed: 4:1 / 3:1 / 5:2 / 7:3 / 2:1)"},dashed:!0}],note:{zh:"\u771F\u5B9E\u8F68\u9053\u6839\u6570\uFF08JPL SBDB\uFF09\uFF0C\u4E8C\u4F53\u4F20\u64AD\uFF1B\u9EC4\u9053\u9762\u5BC6\u5EA6\u73AF\u5E26\u6309\u534A\u957F\u8F74\u7EDF\u8BA1\u3002\u8DDD\u79BB\u4E3A\u56FE\u8C31\u53D9\u4E8B\u6BD4\u4F8B\u3002",en:"Real elements (JPL SBDB), two-body propagation; ecliptic density band is a semi-major-axis histogram."}})}}export{Pt as create};
