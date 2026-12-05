import{b as Bt,c as de,g as co}from"./chunk-XWIKYQC2.js";import{b as Mu,c as Xo}from"./chunk-G46HQSF7.js";import{a as vt,c as gt}from"./chunk-Y73TUGSO.js";import{a as Y}from"./chunk-QSCSGXVX.js";import{a as Pe,b as Ot,c as Ji,e as Su}from"./chunk-5LFNJCW4.js";import{b as wu}from"./chunk-ZVRS4AOH.js";import{e as $e}from"./chunk-TJUFS7EA.js";import{a as Je}from"./chunk-ITRPRZX5.js";import{a as Eu}from"./chunk-XYCK7MYG.js";import{a as Oe,s as Fe}from"./chunk-E4AEFDIB.js";import{a as N,c as jo}from"./chunk-TY7GD2TP.js";import{$ as Be,Aa as lo,Ba as _a,C as ja,D as Ko,E as Xi,Ga as xu,H as pt,Ia as Zi,Ja as Ke,K as _i,Ka as F,L as so,La as yu,Ma as bu,N as du,Q as L,R as X,S as Lr,Sa as Tu,T as M,U as qi,V as hu,X as dt,Y as Ka,Z as ht,da as Yi,ea as j,g as iu,ga as ie,h as Ua,ha as Ze,i as Qe,ia as Xa,j as nu,ja as Ae,k as au,l as $,mb as uo,qa as vu,ra as Ht,t as su,u as lu,v as uu,w as cu,x as mu,xa as Qi,y as fu,z as pu,za as gu}from"./chunk-HKSC2AC5.js";import{c as D,m as ao}from"./chunk-ARVNNNMU.js";var Ft={renderer:null,scene:null,activePostPasses:0,renderWidth:0,renderHeight:0,drawCalls:0,points:0,frameMs:16.6},kt=new Map;var qa=new WeakMap,Au={},Ya=[],Pu=[],Cu=[],Du=[],$i,Vr,et="atlas",Lu="unknown",_o="startup",Vu=null,me=t=>Math.round(t*10)/10;function Qa(t,e,o){t.length===o&&t.shift(),t.push(e)}function Ce(t,e={},o=performance.now()){Qa(Pu,{atMs:me(o),kind:t,view:_o,details:e},120)}function mo(t){if(t)try{let e=new URL(t,location.origin),{pathname:o}=e;if(e.origin!==location.origin&&Je(o)!==e.origin+o||o.length>180||!/^\/[\w./-]+$/.test(o))return;if(e.origin===location.origin&&/^\/(?:src|@vite|@fs)\//.test(o))return o.split("/").pop();if(/^\/(?:solar\/)?(?:assets|sky|textures|data|models|fonts|exo|planets|earth-svs|weather)\//.test(o)||o==="/solar-atlas/texture-packs.json")return o}catch{}}function Za(t,e="",o="",r,i){let n=t instanceof Error?t.name:"",a=/^(?:Error|TypeError|RangeError|ReferenceError|SyntaxError|URIError|EvalError|AggregateError|NetworkError|AbortError|SecurityError|NotSupportedError)$/.test(n)?n:"unknown",s=(t instanceof Error?t.message:e).slice(0,512),l=/webgl|context lost|shader/i.test(s)?"webgl":/fetch|network|load|chunk/i.test(s)?"loading":/memory|allocation/i.test(s)?"memory":"runtime",u=t instanceof Error?(t.stack??"").slice(0,4096).split(`
`).slice(1,9).flatMap(c=>{let m=c.match(/(https?:\/\/[^\s()]+):(\d+):(\d+)/),f=m&&mo(m[1]);return f?[`${f}:${m[2]}:${m[3]}`]:[]}).join(" | "):void 0;return{code:a,category:l,asset:mo(o),line:r,column:i,locations:u||void 0}}function Kd(t,e){Ce(t,Za(e))}function gx(t,e,o){Ce(t,{...Za(o),asset:mo(e)})}function Ru(t,e){if(!globalThis.PerformanceObserver?.supportedEntryTypes?.includes(t))return!1;try{let o=new PerformanceObserver(r=>r.getEntries().forEach(e));return o.observe({type:t,buffered:!0}),Du.push({observer:o,consume:e}),!0}catch{return!1}}function xx(t,e){t===et&&e===_o||(en(),Ce("view-changed",{to:e}),et=t,_o=e)}function yx(t,e){if(!$i){$i=e,Lu=mo(t)?.split("/").pop()??"unknown",window.addEventListener("error",o=>{if(o instanceof ErrorEvent)Ce("javascript-error",Za(o.error,o.message,o.filename,o.lineno,o.colno));else if(o.target instanceof Element){let r=o.target,i=mo(r.getAttribute("src")??r.getAttribute("href")??"");i&&Ce("asset-element-error",{asset:i,tag:r.tagName})}},!0),window.addEventListener("unhandledrejection",o=>Kd("unhandled-rejection",o.reason)),document.addEventListener("visibilitychange",()=>{en(),Ce("visibility",{state:document.visibilityState})});for(let o of["long-animation-frame","longtask"])if(Ru(o,r=>{let i=r,n=i.scripts?.reduce((a,s)=>!a||s.duration>a.duration?s:a,void 0);Ce(o,{durationMs:me(i.duration),blockingMs:i.blockingDuration,script:n&&mo(n.sourceURL),scriptMs:n&&me(n.duration)},i.startTime)})){Vu=o;break}Ru("resource",o=>{let r=o,i=r.responseStatus||void 0,n=i!==void 0&&i>=400;if(!n&&r.duration<1e3)return;let a=mo(r.name);Qa(Cu,{atMs:me(r.startTime),kind:n?"http-error":"slow-resource",view:_o,details:{asset:a,initiator:r.initiatorType,status:i,durationMs:me(r.duration),transferBytes:r.transferSize||void 0}},80)})}}function bx(t,e,o){if(!$i||t!==et||document.hidden)return;let r=performance.now();Au[t]??=me(r);let i=Vr;if(!i||i.renderer!==e||t==="deep-sky"&&r-i.last>=500){en(),Vr={start:r,last:r,frames:0,worst:0,slow:0,renderer:e};return}if(r>i.last){let n=r-i.last;i.last=r,i.frames++,i.worst=Math.max(i.worst,n),n>=50&&i.slow++}i.last-i.start<2e3||(en(o),Vr={start:r,last:r,frames:0,worst:0,slow:0,renderer:e})}function Hu(t){let e=Vr;if(!e||e.frames<2)return;let o=e.last-e.start,{renderer:r}=e;if(!qa.has(r)){let a=null;try{let s=r.getContext(),l=s.getExtension("WEBGL_debug_renderer_info"),u=s.getParameter(l?.UNMASKED_RENDERER_WEBGL??s.RENDERER);typeof u=="string"&&(a=u.slice(0,180))}catch{}qa.set(r,a)}let{render:i,memory:n}=r.info;return{atMs:me(e.start),scene:et,view:_o,durationMs:me(o),frameIntervals:e.frames,fps:me(1e3*e.frames/o),averageFrameMs:me(o/e.frames),worstFrameMs:me(e.worst),intervalsAtLeast50Ms:e.slow,canvasWidth:r.domElement.width,canvasHeight:r.domElement.height,canvasDpr:r.getPixelRatio(),renderWidth:(et==="atlas"||et==="black-hole")&&Ft.renderWidth||void 0,renderHeight:(et==="atlas"||et==="black-hole")&&Ft.renderHeight||void 0,activePostPasses:et==="atlas"||et==="black-hole"?Ft.activePostPasses:void 0,lastRenderCalls:i.calls,lastRenderTriangles:i.triangles,lastRenderPoints:i.points,textures:n.textures,geometries:n.geometries,gpuFrameMs:t,gpuRenderer:qa.get(r)}}function en(t){let e=Hu(t);e&&Qa(Ya,e,150),Vr=void 0}function Tx(t,e){let o=()=>Ce("webgl-context-lost",{scene:e}),r=()=>Ce("webgl-context-restored",{scene:e});return t.domElement.addEventListener("webglcontextlost",o),t.domElement.addEventListener("webglcontextrestored",r),()=>{t.domElement.removeEventListener("webglcontextlost",o),t.domElement.removeEventListener("webglcontextrestored",r)}}function Xd(){for(let{observer:a,consume:s}of Du)a.takeRecords().forEach(s);let t=performance.getEntriesByType("navigation")[0],e=Object.fromEntries(performance.getEntriesByType("paint").map(a=>[a.name,me(a.startTime)])),o=performance.memory,{deviceMemory:r,connection:i}=navigator,n=Hu();return{schemaVersion:1,app:"Solar Atlas",build:Lu,exportedAt:new Date().toISOString(),elapsedMs:me(performance.now()),environment:{userAgent:navigator.userAgent,logicalCores:navigator.hardwareConcurrency,approximateDeviceMemoryGiB:r,viewport:{width:innerWidth,height:innerHeight,devicePixelRatio},heap:o&&{usedBytes:o.usedJSHeapSize,limitBytes:o.jsHeapSizeLimit},network:i&&{type:i.effectiveType,rttMs:i.rtt,downlinkMbps:i.downlink,saveData:i.saveData}},navigation:t&&{type:t.type,responseStartMs:me(t.responseStart),responseEndMs:me(t.responseEnd),domContentLoadedMs:me(t.domContentLoadedEventEnd),loadMs:me(t.loadEventEnd),paint:e},context:{view:_o,settings:$i?.()},firstFrameMs:Au,longFrameSource:Vu,frames:n?[...Ya,n].slice(-150):Ya,events:Pu,resources:Cu}}async function Ex(){let t=Xd(),e=`solar-atlas-diagnostics-${t.exportedAt.replace(/[:.]/g,"-")}.json`,o=new Blob([JSON.stringify(t,null,2)],{type:"application/json"}),r=window.showSaveFilePicker,i;if(r&&window.isSecureContext)try{i=await r.call(window,{suggestedName:e,types:[{description:"Solar Atlas diagnostics",accept:{"application/json":[".json"]}}]})}catch(s){if(s instanceof DOMException&&s.name==="AbortError")return"cancelled"}if(i){let s=await i.createWritable();try{await s.write(o),await s.close()}catch(l){throw await s.abort().catch(()=>{}),l}return"saved"}let n=URL.createObjectURL(o),a=document.createElement("a");a.href=n,a.download=e,document.body.append(a);try{a.click()}finally{a.remove(),window.setTimeout(()=>URL.revokeObjectURL(n),3e4)}return"downloaded"}var Ja=0,Ou=0;function Mx(t){Ja=t}function Rx(t){Ja>0&&(Ou+=Math.max(0,t-Ja))}function Ax(){return Ou}var Nt={supported:!1,ms:null,renderTargetBytes:0};function Px(t){let e=t.getExtension("EXT_disjoint_timer_query_webgl2");if(!e)return{begin:()=>{},end:()=>{}};Nt.supported=!0;let o=t.QUERY_RESULT_AVAILABLE??e.QUERY_RESULT_AVAILABLE,r=t.QUERY_RESULT??e.QUERY_RESULT,i=[],n=()=>t.createQuery();for(let m=0;m<3;m++){let f=n();f&&i.push(f)}let a=null,s=null,l=0,u=-1/0,c=()=>{if(!s)return;l++;let m=!!t.getQueryParameter(s,o);if(!m&&l<20)return;let f=t.getParameter(e.GPU_DISJOINT_EXT);if(f&&(Nt.ms=null),m&&!f){let h=t.getQueryParameter(s,r);Number.isFinite(h)&&(Nt.ms=Math.round(h/1e6*100)/100)}i.push(s),s=null,l=0};return{begin(){c();let m=performance.now();if(a||s||m-u<120)return;let f=i.pop();f&&(a=f,u=m,t.beginQuery(e.TIME_ELAPSED_EXT,f))},end(){a&&(t.endQuery(e.TIME_ELAPSED_EXT),s=a,a=null)}}}function _d(t){let e=t.image;if(e&&e.data&&typeof e.data.length=="number"){let o=e.data.BYTES_PER_ELEMENT??1;return e.data.length*o}return!e||!e.width||!e.height?0:Math.round(e.width*e.height*4*1.33)}function qd(t){let e=0;for(let r of Object.keys(t.attributes)){let i=t.attributes[r],a=i.array??i.data?.array;if(!a)continue;let s=a.BYTES_PER_ELEMENT??4;e+=a.length*s}let o=t.index?.array;if(o){let r=o.BYTES_PER_ELEMENT??4;e+=o.length*r}return e}function Cx(){let t=Ft.scene;if(!t)return Nt.renderTargetBytes;let e=new Set,o=new Set,r=new Set,i=0,n=(a,s)=>{if(s>3||!a)return;if(a instanceof dt){e.add(a);return}if(Array.isArray(a)){for(let u of a)n(u,s+1);return}if(typeof a!="object")return;let l=a;for(let u of Object.keys(l))u==="defines"||u==="userData"||u==="extensions"||n(l[u],s+1)};t.traverse(a=>{let s=a;s.geometry&&!o.has(s.geometry)&&(o.add(s.geometry),i+=qd(s.geometry));let l=s.material?Array.isArray(s.material)?s.material:[s.material]:[];for(let u of l)r.has(u)||(r.add(u),n(u,0))});for(let a of e)i+=_d(a);return i+Nt.renderTargetBytes}var Lx={scale:1,fps:0,degraded:!1};var tn=1.5;function Yd(t){switch(t){case"mobile-portrait":case"mobile-landscape":return 1.35;case"tablet-portrait":case"tablet-landscape":return 1.6;default:return tn}}var qo=["ULTRA","HIGH","MEDIUM","LOW","SAFE"],Fu=[{name:"bloom-quality",apply:t=>{t.bloomResolution=.35}},{name:"star-count",apply:t=>{t.starScale*=.72}},{name:"asteroid-detail",apply:t=>{t.beltDensity*=.7}},{name:"bloom-strength",apply:t=>{t.bloomStrength*=.85}},{name:"label-count",apply:t=>{t.labelDensity*=.75}},{name:"texture-quality",apply:t=>{t.textureAnisotropy=4}},{name:"star-count-2",apply:t=>{t.starScale*=.7}},{name:"corona-detail",apply:t=>{t.coronaDetail*=.7}},{name:"postfx-off",apply:t=>{t.postFx=!1}},{name:"dpr-1",apply:t=>{t.dprScale*=.88}},{name:"belt-density-2",apply:t=>{t.beltDensity*=.6}},{name:"dpr-2",apply:t=>{t.dprScale*=.8}},{name:"label-count-2",apply:t=>{t.labelDensity*=.6}},{name:"texture-low",apply:t=>{t.textureAnisotropy=1,t.textureMipmaps=!1}},{name:"star-safe",apply:t=>{t.starScale*=.6,t.coronaDetail*=.6,t.bloomStrength*=.5}}],$a={ULTRA:0,HIGH:1,MEDIUM:4,LOW:8,SAFE:Fu.length};function ku(t){return $a[t]}function Qd(t){return{level:t,steps:$a[t],starScale:1,beltDensity:1,labelDensity:1,bloomStrength:1,bloomResolution:.5,postFx:!0,coronaDetail:1,textureAnisotropy:8,textureMipmaps:!0,dprScale:1}}var Bu=new Map,Zd=t=>Object.freeze(t);function on(t){let e=Bu.get(t);if(e)return e;let o=Qd(t);for(let i=0;i<$a[t];i++)Fu[i]?.apply(o);let r=Zd(o);return Bu.set(t,r),r}function rn(t){return t==="desktop"?"ULTRA":"HIGH"}var Nu=1e3/60,Jd=1e3,$d=1.25,eh=.8,th=2,oh=5,rh=1800;function ih(){if(typeof window>"u")return"auto";let t=new URLSearchParams(window.location.search).get("quality");if(!t)return"auto";let e=t.toLowerCase();return e==="auto"?"auto":e==="low"?"LOW":e==="medium"?"MEDIUM":e==="high"?"HIGH":e==="ultra"?"ULTRA":e==="safe"?"SAFE":"auto"}var es=class{level;mode="auto";metrics={fps:0,frameTime:0,p95FrameTime:0,windows:0,badStreak:0,goodStreak:0,cooldownLeft:0};listeners=new Set;samples=[];windowStart=0;lastChange=0;started=!1;constructor(){this.level=rn(vt(gt()))}get active(){return vt(gt())!=="desktop"}get settings(){return on(this.level)}get steps(){return ku(this.level)}subscribe=e=>(this.listeners.add(e),()=>{this.listeners.delete(e)});start(){if(this.started)return;this.started=!0;let e=ih();e!=="auto"?(this.mode="fixed",this.level=e,this.emit()):this.mode="auto"}reportFrame(e){let o=performance.now();if(document.hidden){this.samples=[],this.windowStart=o;return}this.windowStart===0&&(this.windowStart=o),this.samples.push(e),!(o-this.windowStart<Jd)&&this.closeWindow(o)}setLevel(e,o="fixed"){e===this.level&&o===this.mode||(this.level=e,this.mode=o,this.lastChange=performance.now(),this.metrics.badStreak=0,this.metrics.goodStreak=0,this.emit())}debugInfo(){let o=Ft.renderer?.info;return{level:this.level,steps:this.steps,mode:this.mode,active:this.active,metrics:{...this.metrics,cooldownLeft:this.cooldownLeft()},settings:this.settings,render:o?{calls:o.render.calls,triangles:o.render.triangles,points:o.render.points,lines:o.render.lines,geometries:o.memory.geometries,textures:o.memory.textures,programs:o.programs?.length??null}:null,gpu:{timerSupported:Nt.supported,gpuMs:Nt.ms,cpuUtilization:"N/A",gpuUtilization:"N/A",vramActual:"N/A"}}}cooldownLeft(){return this.lastChange?Math.max(0,Math.round(rh-(performance.now()-this.lastChange))):0}closeWindow(e){let o=this.samples;if(this.samples=[],this.windowStart=e,o.length<10)return;let i=o.reduce((u,c)=>u+c,0)/o.length,n=[...o].sort((u,c)=>u-c),a=n[Math.min(n.length-1,Math.floor(n.length*.95))]??i;if(this.metrics={...this.metrics,fps:Math.round(1e3/Math.max(i,.001)),frameTime:Math.round(i*100)/100,p95FrameTime:Math.round(a*100)/100,windows:this.metrics.windows+1},!this.active||this.mode!=="auto"||this.cooldownLeft()>0)return;let s=i>Nu*$d,l=i<Nu*eh;if(this.metrics.badStreak=s?this.metrics.badStreak+1:0,this.metrics.goodStreak=l?this.metrics.goodStreak+1:0,this.metrics.badStreak>=th){let u=qo.indexOf(this.level),c=qo[Math.min(qo.length-1,u+1)];c&&c!==this.level&&this.setLevel(c,"auto");return}if(this.metrics.goodStreak>=oh){let u=qo.indexOf(this.level),c=qo[Math.max(0,u-1)];c&&c!==this.level&&this.setLevel(c,"auto")}}emit(){this.listeners.forEach(e=>e())}},be=new es;var Iu="solar-atlas:graphics:v3",nh="solar-atlas:graphics:v2",ah="solar-atlas:graphics",zt={preset:"auto",resolution:null,particleDensity:1,textureQuality:"ultra",smaa:!0,bloomEnabled:!0,bloom:1,solarHalo:.8,tiltShift:!1,tiltAmount:.62,tiltFocus:.5,tiltBand:.22,tiltSaturation:1.18,vignette:!0,vignetteStrength:1,grain:!0,fps:!0},sh={ULTRA:{resolution:1,smaa:!0,particleDensity:1,textureQuality:"ultra",bloomEnabled:!0,bloom:1,vignette:!0,grain:!0},HIGH:{resolution:.9,smaa:!0,particleDensity:.8,textureQuality:"high",bloomEnabled:!0,bloom:1,vignette:!0,grain:!0},MEDIUM:{resolution:.9,smaa:!1,particleDensity:.65,textureQuality:"balanced",bloomEnabled:!1,vignette:!0,grain:!1},LOW:{resolution:.8,smaa:!1,particleDensity:.4,textureQuality:"eco",bloomEnabled:!1,tiltShift:!1,vignette:!1,grain:!1}};function lh(){try{let t=localStorage.getItem(Iu),e=t??localStorage.getItem(nh)??localStorage.getItem(ah);if(!e)return{...zt};let o=JSON.parse(e),r={...zt,...o};return t||(r.solarHalo=typeof o.solarHalo=="number"&&o.solarHalo!==.35?o.solarHalo*.8:zt.solarHalo),r.solarHalo=Number.isFinite(r.solarHalo)?Math.min(1,Math.max(0,r.solarHalo)):zt.solarHalo,r.vignetteStrength=Number.isFinite(r.vignetteStrength)?Math.min(1,Math.max(0,r.vignetteStrength)):zt.vignetteStrength,o.bloomEnabled===void 0&&typeof o.bloom=="number"&&o.bloom<=.001&&(r.bloomEnabled=!1,r.bloom=1),r.particleDensity=Math.min(1,Math.max(.25,Number(r.particleDensity)||1)),r.textureQuality!=="ultra"&&r.textureQuality!=="high"&&r.textureQuality!=="balanced"&&r.textureQuality!=="eco"&&(r.textureQuality="ultra"),r}catch{return{...zt}}}function ts(t){try{localStorage.setItem(Iu,JSON.stringify(t))}catch{}}function zu(t){let{set:e,applyPreset:o,reset:r,...i}=t;return i}function Hr(t){t==="auto"?be.setLevel(rn(vt(gt())),"auto"):be.setLevel(t,"fixed")}var ke=jo((t,e)=>({...lh(),set(o){t(o);let r=zu(e());"preset"in o&&Hr(r.preset),ts(r)},applyPreset(o){if(o==="auto")t({preset:"auto",resolution:null,particleDensity:1,textureQuality:"ultra",smaa:!0,bloomEnabled:!0,bloom:1,vignette:!0,grain:!0}),Hr("auto");else{let r=sh[o];t({preset:o,...r}),Hr(o)}ts(zu(e()))},reset(){t({...zt}),Hr("auto"),ts(zt)}}));function nn(t){return t==="ultra"?{anisotropy:8,mipmaps:!0,allowUltra16k:!0,allowHero8k:!0}:t==="high"?{anisotropy:6,mipmaps:!0,allowUltra16k:!1,allowHero8k:!0}:t==="balanced"?{anisotropy:4,mipmaps:!0,allowUltra16k:!1,allowHero8k:!1}:{anisotropy:2,mipmaps:!0,allowUltra16k:!1,allowHero8k:!1}}function os(){return ke.getState().solarHalo/.8}function qx(){let{preset:t}=ke.getState();t!=="auto"&&Hr(t)}var Or="solar-atlas.texture-packs.v1",rs;function uh(t=!1){return t&&(rs=void 0),rs??=fetch("/solar-atlas/texture-packs.json",{cache:"no-store",signal:AbortSignal.timeout(15e3)}).then(async e=>{if(!e.ok)throw new Error("Texture manifest unavailable");let o=await e.json();if(["ULTRA","HIGH","MEDIUM","LOW"].some(r=>!o.packs?.[r]?.paths.length))throw new Error("Empty texture manifest");return o}).catch(e=>{throw rs=void 0,e})}async function Zx(t){try{if("serviceWorker"in navigator){let e=await navigator.serviceWorker.getRegistrations();await Promise.all(e.map(o=>o.unregister().catch(()=>!1)))}}catch{}try{if(!globalThis.caches)return;let e=await caches.keys();if(await Promise.all(e.filter(o=>o!==Or).map(o=>caches.delete(o).catch(()=>!1))),t){let o=await caches.open(Or),r=new Set(Object.entries(t.files).map(([n,a])=>an(n,a))),i=await o.keys();await Promise.all(i.filter(n=>!r.has(n.url)).map(n=>o.delete(n)))}}catch{}}async function Jx(t,e){let{paths:o,bytes:r}=t.packs[e];if(!globalThis.caches)return{missingCount:o.length,missingBytes:r,totalBytes:r};let i=await caches.open(Or),n=0,a=0;return await Promise.all(o.map(async s=>{let l=t.files[s];if(!l)return;await i.match(an(s,l))||(n++,a+=l.bytes)})),{missingCount:n,missingBytes:a,totalBytes:r}}function an(t,e){let o=new URL(t,location.origin);return o.searchParams.set("texture",e.hash),o.href}async function $x(t,e,o,r){let i=await caches.open(Or),{paths:n}=t.packs[e],a=0,s=0,u=Array.from({length:6},async()=>{for(;a<n.length;){o.signal.throwIfAborted();let c=n[a++],m=t.files[c],f=an(c,m);if(!await i.match(f)){let h=null,p;for(let d=0;d<3;d++){o.signal.throwIfAborted();try{let v=AbortSignal.any([o.signal,AbortSignal.timeout(12e4)]),x=await fetch(Je(c),{signal:v,cache:"no-cache"}),y=x.headers.get("Content-Type")??"",T=c.endsWith(".json")?y.includes("json"):c.endsWith(".bin")?!y.includes("text/html"):y.startsWith("image/");if(!x.ok||!T)throw new Error(`Texture unavailable: ${c} (${x.status} ${y})`);let S=await x.arrayBuffer();if(S.byteLength===0)throw new Error(`Empty body: ${c}`);h=new Response(S,{status:200,headers:{"Content-Type":y||(c.endsWith(".bin"),"application/octet-stream")}});break}catch(v){if(p=v,o.signal.aborted||d===2)throw v;await new Promise(x=>setTimeout(x,700*(d+1)))}}if(!h)throw p??new Error(`Texture unavailable: ${c}`);await i.put(f,h);let g=await i.keys(f,{ignoreSearch:!0});await Promise.all(g.filter(d=>d.url!==f).map(d=>i.delete(d)))}o.signal.throwIfAborted(),s+=m.bytes,r(s)}});try{await Promise.all(u)}catch(c){throw o.abort(),await Promise.allSettled(u),c}}async function Br(t,e){let o=new URL(t,location.href).pathname;if(globalThis.caches&&(/^\/(planets|earth-svs|exo\/tex|exo\/catalogs)\//.test(o)||o==="/solar-atlas/exo/exo.json"||o.startsWith("/solar-atlas/sky/milky-way"))){let r=await uh().then(i=>{let n=i.files[o];if(n&&new URL(t,location.href).href===new URL(Je(o),location.href).href)return caches.match(an(o,n),{cacheName:Or})}).catch(()=>{});if(e?.signal?.throwIfAborted(),r)return r}return fetch(t,e)}var Wu="/solar-atlas/sky/milky-way-12k.jpg",Gu="/solar-atlas/sky/milky-way-8k.jpg",ch="/solar-atlas/sky/milky-way.jpg";function mh(){if(typeof document>"u")return 8192;try{let t=document.createElement("canvas"),e=t.getContext("webgl2")??t.getContext("webgl");if(!e)return 8192;let o=e.getParameter(e.MAX_TEXTURE_SIZE);return e.getExtension("WEBGL_lose_context")?.loseContext(),Number.isFinite(o)&&o>0?o:8192}catch{return 8192}}function iy(t=mh()){let e=ke.getState().textureQuality;return t>=12288&&(e==="ultra"||e==="high")?Wu:t>=8192&&e!=="eco"?Gu:ch}var ny=`
vec2 skyEquirectUv(vec3 dir){
  vec3 eq=vec3(dir.x,-dir.z,dir.y);
  return vec2(fract(.5-atan(eq.y,eq.x)/6.28318530718),.5-asin(clamp(eq.z,-1.,1.))/3.14159265359);
}`,is=new Map;function ay(t,e=8){let o=is.get(t);if(o)return o;let r=fh(t,e).catch(i=>{throw is.delete(t),i});return is.set(t,r),r}async function fh(t,e){let o=await Br(Je(t)).catch(()=>null);if((!o||!o.ok)&&t===Wu&&(o=await Br(Je(Gu))),!o||!o.ok)throw new Error(`sky map ${t} -> ${o?.status??"network"}`);let r=await o.blob(),i=await createImageBitmap(r,{colorSpaceConversion:"none",premultiplyAlpha:"none"}),n=new dt(i);return n.colorSpace=so,n.flipY=!1,n.minFilter=Xi,n.magFilter=Ko,n.anisotropy=e,n.needsUpdate=!0,n}var Yo={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var fo=class extends Pe{constructor(e,o="tDiffuse"){super(),this.textureID=o,this.uniforms=null,this.material=null,e instanceof F?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ke.clone(e.uniforms),this.material=new F({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Ot(this.material)}render(e,o,r){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=r.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(o),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Fr=class extends Pe{constructor(e,o){super(),this.scene=e,this.camera=o,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,o,r){let i=e.getContext(),n=e.state;n.buffers.color.setMask(!1),n.buffers.depth.setMask(!1),n.buffers.color.setLocked(!0),n.buffers.depth.setLocked(!0);let a,s;this.inverse?(a=0,s=1):(a=1,s=0),n.buffers.stencil.setTest(!0),n.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),n.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),n.buffers.stencil.setClear(s),n.buffers.stencil.setLocked(!0),e.setRenderTarget(r),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(o),this.clear&&e.clear(),e.render(this.scene,this.camera),n.buffers.color.setLocked(!1),n.buffers.depth.setLocked(!1),n.buffers.color.setMask(!0),n.buffers.depth.setMask(!0),n.buffers.stencil.setLocked(!1),n.buffers.stencil.setFunc(i.EQUAL,1,4294967295),n.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),n.buffers.stencil.setLocked(!0)}},sn=class extends Pe{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Uu=class{constructor(e,o){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),o===void 0){let r=e.getSize(new X);this._width=r.width,this._height=r.height,o=new ht(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:pt}),o.texture.name="EffectComposer.rt1"}else this._width=o.width,this._height=o.height;this.renderTarget1=o,this.renderTarget2=o.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new fo(Yo),this.copyPass.material.blending=nu,this.timer=new Tu}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,o){this.passes.splice(o,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let o=this.passes.indexOf(e);o!==-1&&this.passes.splice(o,1)}isLastEnabledPass(e){for(let o=e+1;o<this.passes.length;o++)if(this.passes[o].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let o=this.renderer.getRenderTarget(),r=!1;for(let i=0,n=this.passes.length;i<n;i++){let a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,r),a.needsSwap){if(r){let s=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(s.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(s.EQUAL,1,4294967295)}this.swapBuffers()}Fr!==void 0&&(a instanceof Fr?r=!0:a instanceof sn&&(r=!1))}}this.renderer.setRenderTarget(o)}reset(e){if(e===void 0){let o=this.renderer.getSize(new X);this._pixelRatio=this.renderer.getPixelRatio(),this._width=o.width,this._height=o.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,o){this._width=e,this._height=o;let r=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(r,i),this.renderTarget2.setSize(r,i);for(let n=0;n<this.passes.length;n++)this.passes[n].setSize(r,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var ju=class extends Pe{constructor(e,o,r=null,i=null,n=null){super(),this.scene=e,this.camera=o,this.overrideMaterial=r,this.clearColor=i,this.clearAlpha=n,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new j}render(e,o,r){let i=e.autoClear;e.autoClear=!1;let n,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(n=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:r),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(n),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=i}};var kr={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var Ku=class extends Pe{constructor(){super(),this.isOutputPass=!0,this.uniforms=Ke.clone(kr.uniforms),this.material=new yu({name:kr.name,uniforms:this.uniforms,vertexShader:kr.vertexShader,fragmentShader:kr.fragmentShader}),this._fsQuad=new Ot(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,o,r){this.uniforms.tDiffuse.value=r.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},hu.getTransfer(this._outputColorSpace)===du&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===su?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===lu?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===uu?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===cu?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===fu?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===pu?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===mu&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(o),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Xu=t=>({uniforms:{tDiffuse:{value:null},uTexel:{value:new X(1,1)},uAmount:{value:.5},uFocus:{value:.5},uBand:{value:.22},uSaturation:{value:1.18}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
uniform sampler2D tDiffuse;uniform vec2 uTexel;uniform float uAmount,uFocus,uBand,uSaturation;
varying vec2 vUv;
void main(){
  /**
   * 2026-10-24\uFF1A\u56DB\u8FB9\u90FD\u865A\uFF08\u7528\u6237\uFF1A"\u4E3A\u4EC0\u4E48\u53EA\u6709\u4E0A\u4E0B\u4E24\u4E2A\u5730\u65B9\u6709\u6A21\u7CCA"\uFF09\u3002
   * \u65E7\u7248\u53EA\u6309 |y \u2212 \u7126\u70B9| \u7B97\uFF0C\u5DE6\u53F3\u8FB9\u7F18\u6C38\u8FDC\u6E05\u695A\u3002\u73B0\u5728\u6E05\u6670\u533A\u662F\u4EE5 (0.5, \u7126\u70B9) \u4E3A\u4E2D\u5FC3\u7684\u5706\u89D2\u77E9\u5F62\uFF1A
   * \u6A2A\u7AD6\u4E24\u4E2A\u65B9\u5411\u5404\u81EA\u6309"\u5360\u5C4F\u5E55\u7684\u6BD4\u4F8B"\u91CF\u8DDD\u79BB\uFF0C\u7528 4 \u6B21\u8D85\u692D\u5706\u5408\u6210\u2014\u2014\u8FB9\u4E2D\u70B9\u6309\u5355\u65B9\u5411\u8FC7\u6E21\uFF0C\u56DB\u89D2\u66F4\u865A\u3002
   * \u6E05\u6670\u533A\u6A2A\u5411\u534A\u5BBD\u53D6 uBand \u7684 1.4 \u500D\uFF1A\u753B\u9762\u6A2A\u5411\u672C\u6765\u5C31\u66F4\u5BBD\uFF0C\u7B49\u6BD4\u4F8B\u65F6\u5DE6\u53F3\u4F1A\u663E\u5F97\u865A\u5F97\u592A\u65E9\u3002
   */
  vec2 q=vec2(abs(vUv.x-.5)/1.4,abs(vUv.y-uFocus));
  float d=pow(pow(q.x,4.)+pow(q.y,4.),.25);
  float k=smoothstep(uBand*.5,uBand*.5+.32,d);
  float r=k*k*uAmount*26.;
  vec2 dir=${t?"vec2(0.,1.)":"vec2(1.,0.)"}*uTexel*r/6.;
  vec4 sum=vec4(0.);float wsum=0.;
  for(int i=-6;i<=6;i++){
    float t=float(i)/6.;float w=exp(-t*t*2.2);
    sum+=texture2D(tDiffuse,vUv+dir*float(i))*w;wsum+=w;
  }
  vec4 c=sum/wsum;
  ${t?`
  float l=dot(c.rgb,vec3(.2126,.7152,.0722));
  c.rgb=mix(vec3(l),c.rgb,uSaturation);
  c.rgb=max(c.rgb+(c.rgb-.18)*uAmount*.08,0.);`:""}
  gl_FragColor=c;
}`}),_u=class{horizontal=new fo(Xu(!1));vertical=new fo(Xu(!0));set enabled(e){this.horizontal.enabled=e,this.vertical.enabled=e}setSize(e,o){for(let r of[this.horizontal,this.vertical])r.uniforms.uTexel.value.set(1/Math.max(e,1),1/Math.max(o,1))}set(e,o,r,i=1.18){for(let n of[this.horizontal,this.vertical])n.uniforms.uAmount.value=e,n.uniforms.uFocus.value=1-o,n.uniforms.uBand.value=r,n.uniforms.uSaturation.value=i}dispose(){this.horizontal.dispose(),this.vertical.dispose()}};var Li=D(Y(),1),lt=D(N(),1);var qu=D(N(),1),Qo=(0,qu.createContext)({});var Yu=D(N(),1);function Zo(t){let e=(0,Yu.useRef)(null);return e.current===null&&(e.current=t()),e.current}var ln=D(N(),1);var Qu=typeof window<"u";var It=Qu?ln.useLayoutEffect:ln.useEffect;var wl=D(Y(),1),hf=D(N(),1),Zt=D(N(),1);var Zu=D(N(),1),xt=(0,Zu.createContext)(null);var pf=D(Y(),1);function po(t,e){t.indexOf(e)===-1&&t.push(e)}function Se(t,e){let o=t.indexOf(e);o>-1&&t.splice(o,1)}var ne=(t,e,o)=>o>e?e:o<t?t:o;var Xe=()=>{},ae=()=>{};var fe={};var ho=t=>/^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(t);var vo=t=>typeof t=="object"&&t!==null;var go=t=>/^0[^.\s]+$/u.test(t);function Nr(t){let e;return()=>(e===void 0&&(e=t()),e)}var ee=t=>t;var _e=(...t)=>t.reduce((e,o)=>r=>o(e(r)));var Ne=(t,e,o)=>{let r=e-t;return r?(o-t)/r:1};var tt=class{constructor(){this.subscriptions=[]}add(e){return po(this.subscriptions,e),()=>this.remove(e)}remove(e){Se(this.subscriptions,e)}notify(e,o,r){let i=this.subscriptions.length;if(i)if(i===1)this.subscriptions[0](e,o,r);else for(let n=0;n<i;n++){let a=this.subscriptions[n];a&&a(e,o,r)}}getSize(){return this.subscriptions.length}clear(){this.subscriptions.length=0}};var Z=t=>t*1e3,ue=t=>t/1e3;var zr=(t,e)=>e?t*(1e3/e):0;var Ju=(t,e,o)=>{let r=e-t;return((o-t)%r+r)%r+t};var $u=(t,e,o)=>(((1-3*o+3*e)*t+(3*o-6*e))*t+3*e)*t,ph=1e-7,dh=12;function hh(t,e,o,r,i){let n,a,s=0;do a=e+(o-e)/2,n=$u(a,r,i)-t,n>0?o=a:e=a;while(Math.abs(n)>ph&&++s<dh);return a}function Wt(t,e,o,r){if(t===e&&o===r)return ee;let i=n=>hh(n,0,1,t,o);return n=>n===0||n===1?n:$u(i(n),e,r)}var un=t=>e=>e<=.5?t(2*e)/2:(2-t(2*(1-e)))/2;var xo=t=>e=>1-t(1-e);var cn=Wt(.33,1.53,.69,.99),Jo=xo(cn),Ir=un(Jo);var Wr=t=>t>=1?1:(t*=2)<1?.5*Jo(t):.5*(2-Math.pow(2,-10*(t-1)));var Gr=t=>1-Math.sin(Math.acos(t)),Ur=xo(Gr),jr=un(Gr);var ns=Wt(.42,0,1,1),as=Wt(0,0,.58,1),$o=Wt(.42,0,.58,1);var Kr=t=>Array.isArray(t)&&typeof t[0]!="number";function Xr(t,e){return Kr(t)?t[Ju(0,t.length,e)]:t}var _r=t=>Array.isArray(t)&&typeof t[0]=="number";var ec={linear:ee,easeIn:ns,easeInOut:$o,easeOut:as,circIn:Gr,circInOut:jr,circOut:Ur,backIn:Jo,backInOut:Ir,backOut:cn,anticipate:Wr},vh=t=>typeof t=="string",mn=t=>{if(_r(t)){ae(t.length===4,"Cubic bezier arrays must contain four numerical values.","cubic-bezier-length");let[e,o,r,i]=t;return Wt(e,o,r,i)}else if(vh(t))return ae(ec[t]!==void 0,`Invalid easing type '${t}'`,"invalid-easing-type"),ec[t];return t};var _={delta:0,timestamp:0,isProcessing:!1};var fn;function gh(){fn=void 0}var K={now:()=>(fn===void 0&&K.set(_.isProcessing||fe.useManualTiming?_.timestamp:performance.now()),fn),set:t=>{fn=t,queueMicrotask(gh)}};var ot=t=>Math.round(t*1e5)/1e5;var tc=t=>e=>typeof e=="string"&&e.startsWith(t),pn=tc("--"),xh=tc("var(--"),er=t=>xh(t)?yh.test(t.split("/*")[0].trim()):!1,yh=/var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;function ss(t){return typeof t!="string"?!1:t.split("/*")[0].includes("var(--")}var rt={test:t=>typeof t=="number",parse:parseFloat,transform:t=>t},yt={...rt,transform:t=>ne(0,1,t)},qr={...rt,default:1};var tr=/-?(?:\d+(?:\.\d+)?|\.\d+)/gu;function oc(t){return t==null}var rc=/^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu;var or=(t,e)=>o=>!!(typeof o=="string"&&rc.test(o)&&o.startsWith(t)||e&&!oc(o)&&Object.prototype.hasOwnProperty.call(o,e)),dn=(t,e,o)=>r=>{if(typeof r!="string")return r;let[i,n,a,s]=r.match(tr);return{[t]:parseFloat(i),[e]:parseFloat(n),[o]:parseFloat(a),alpha:s!==void 0?parseFloat(s):1}};var bh=t=>ne(0,255,t),ls={...rt,transform:t=>Math.round(bh(t))},it={test:or("rgb","red"),parse:dn("red","green","blue"),transform:({red:t,green:e,blue:o,alpha:r=1})=>"rgba("+ls.transform(t)+", "+ls.transform(e)+", "+ls.transform(o)+", "+ot(yt.transform(r))+")"};function Th(t){let e="",o="",r="",i="";return t.length>5?(e=t.substring(1,3),o=t.substring(3,5),r=t.substring(5,7),i=t.substring(7,9)):(e=t.substring(1,2),o=t.substring(2,3),r=t.substring(3,4),i=t.substring(4,5),e+=e,o+=o,r+=r,i+=i),{red:parseInt(e,16),green:parseInt(o,16),blue:parseInt(r,16),alpha:i?parseInt(i,16)/255:1}}var Yr={test:or("#"),parse:Th,transform:it.transform};var Qr=t=>({test:e=>typeof e=="string"&&e.endsWith(t)&&e.split(" ").length===1,parse:parseFloat,transform:e=>`${e}${t}`}),ze=Qr("deg"),he=Qr("%"),P=Qr("px"),us=Qr("vh"),cs=Qr("vw"),hn={...he,parse:t=>he.parse(t)/100,transform:t=>he.transform(t*100)};var Gt={test:or("hsl","hue"),parse:dn("hue","saturation","lightness"),transform:({hue:t,saturation:e,lightness:o,alpha:r=1})=>"hsla("+Math.round(t)+", "+he.transform(ot(e))+", "+he.transform(ot(o))+", "+ot(yt.transform(r))+")"};var J={test:t=>it.test(t)||Yr.test(t)||Gt.test(t),parse:t=>it.test(t)?it.parse(t):Gt.test(t)?Gt.parse(t):Yr.parse(t),transform:t=>typeof t=="string"?t:t.hasOwnProperty("red")?it.transform(t):Gt.transform(t),getAnimatableNone:t=>{let e=J.parse(t);return e.alpha=0,J.transform(e)}};var ic=/(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;var ac=new RegExp(tr.source),sc=new RegExp(ic.source,"i");function Eh(t){return isNaN(t)&&typeof t=="string"&&(ac.test(t)||sc.test(t))}var lc="number",uc="color",Sh="var",wh="var(",nc="${}",Mh=/var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;function cc(t){let e=t.toString();return ac.test(e)||sc.test(e)}function rr(t){let e=t.toString(),o=[],r={color:[],number:[],var:[]},i=[],n=0,s=e.replace(Mh,l=>(J.test(l)?(r.color.push(n),i.push(uc),o.push(J.parse(l))):l.startsWith(wh)?(r.var.push(n),i.push(Sh),o.push(l)):(r.number.push(n),i.push(lc),o.push(parseFloat(l))),++n,nc)).split(nc);return{values:o,split:s,indexes:r,types:i}}function Rh(t){return rr(t).values}function mc({split:t,types:e}){let o=t.length;return r=>{let i="";for(let n=0;n<o;n++)if(i+=t[n],r[n]!==void 0){let a=e[n];a===lc?i+=ot(r[n]):a===uc?i+=J.transform(r[n]):i+=r[n]}return i}}function Ah(t){return mc(rr(t))}var Ph=t=>typeof t=="number"?0:J.test(t)?J.getAnimatableNone(t):t,Ch=(t,e)=>typeof t=="number"?e?.trim().endsWith("/")?t:0:Ph(t);function Dh(t){let e=rr(t);return mc(e)(e.values.map((r,i)=>Ch(r,e.split[i])))}var te={test:Eh,parse:Rh,createTransformer:Ah,getAnimatableNone:Dh};function ms(t,e,o){return o<0&&(o+=1),o>1&&(o-=1),o<1/6?t+(e-t)*6*o:o<1/2?e:o<2/3?t+(e-t)*(2/3-o)*6:t}function fc({hue:t,saturation:e,lightness:o,alpha:r}){t/=360,e/=100,o/=100;let i=0,n=0,a=0;if(!e)i=n=a=o;else{let s=o<.5?o*(1+e):o+e-o*e,l=2*o-s;i=ms(l,s,t+1/3),n=ms(l,s,t),a=ms(l,s,t-1/3)}return{red:Math.round(i*255),green:Math.round(n*255),blue:Math.round(a*255),alpha:r}}function ir(t,e){return o=>o>0?e:t}var H=(t,e,o)=>t+(e-t)*o;var fs=(t,e,o)=>{let r=t*t,i=o*(e*e-r)+r;return i<0?0:Math.sqrt(i)},Lh=[Yr,it,Gt],Vh=t=>Lh.find(e=>e.test(t));function pc(t){let e=Vh(t);if(!e)return Xe(!1,`'${t}' is not an animatable color. Use the equivalent color code instead.`,"color-not-animatable"),!1;let o=e.parse(t);return e===Gt&&(o=fc(o)),o}var ps=(t,e)=>{let o=pc(t),r=pc(e);if(!o||!r)return ir(t,e);let i={...o};return n=>(i.red=fs(o.red,r.red,n),i.green=fs(o.green,r.green,n),i.blue=fs(o.blue,r.blue,n),i.alpha=H(o.alpha,r.alpha,n),it.transform(i))};var vn=new Set(["none","hidden"]);function dc(t,e){return vn.has(t)?o=>o<=0?t:e:o=>o>=1?e:t}function Hh(t,e){return o=>H(t,e,o)}function gn(t){return typeof t=="number"?Hh:typeof t=="string"?er(t)?ir:J.test(t)?ps:Fh:Array.isArray(t)?hc:typeof t=="object"?J.test(t)?ps:Oh:ir}function hc(t,e){let o=[...t],r=o.length,i=t.map((n,a)=>gn(n)(n,e[a]));return n=>{for(let a=0;a<r;a++)o[a]=i[a](n);return o}}function Oh(t,e){let o={...t,...e},r={};for(let i in o)t[i]!==void 0&&e[i]!==void 0&&(r[i]=gn(t[i])(t[i],e[i]));return i=>{for(let n in r)o[n]=r[n](i);return o}}function Bh(t,e){let o=[],r={color:0,var:0,number:0};for(let i=0;i<e.values.length;i++){let n=e.types[i],a=t.indexes[n][r[n]],s=t.values[a]??0;o[i]=s,r[n]++}return o}var Fh=(t,e)=>{let o=te.createTransformer(e),r=rr(t),i=rr(e);return r.indexes.var.length===i.indexes.var.length&&r.indexes.color.length===i.indexes.color.length&&r.indexes.number.length>=i.indexes.number.length?vn.has(t)&&!i.values.length||vn.has(e)&&!r.values.length?dc(t,e):_e(hc(Bh(r,i),i.values),o):(Xe(!0,`Complex values '${t}' and '${e}' too different to mix. Ensure all colors are of the same type, and that each contains the same quantity of number and color values. Falling back to instant transition.`,"complex-values-different"),ir(t,e))};var vc=/^(-?(?:\d+(?:\.\d*)?|\.\d+))([a-z%]*)$/iu;function kh(t,e){let o=vc.exec(t);if(!o)return;let r=vc.exec(e);if(!r||o[2]!==r[2])return;let i=o[2],n=parseFloat(o[1]),a=parseFloat(r[1]);return s=>ot(H(n,a,s))+i}function nr(t,e,o){if(typeof t=="number"&&typeof e=="number"&&typeof o=="number")return H(t,e,o);if(typeof t=="string"&&typeof e=="string"){let i=kh(t,e);if(i)return i}return gn(t)(t,e)}var Zr=["setup","read","resolveKeyframes","preUpdate","update","preRender","render","postRender"];function gc(t){let e=new Set,o=new Set,r=!1,i=!1,n=new Set,a={delta:0,timestamp:0,isProcessing:!1};function s(u){n.has(u)&&(o.add(u),t()),u(a)}let l={schedule:(u,c=!1,m=!1)=>{let h=m&&r?e:o;return c&&n.add(u),h.add(u),u},cancel:u=>{o.delete(u),n.delete(u)},process:u=>{if(a=u,r){i=!0;return}r=!0;let c=e;e=o,o=c,e.forEach(s),e.clear(),r=!1,i&&(i=!1,l.process(u))}};return l}var Nh=40;function xn(t,e,o={delta:0,timestamp:0,isProcessing:!1}){let r=!1,i=!0,n=()=>r=!0,a=Zr.reduce((y,T)=>(y[T]=gc(n),y),{}),{setup:s,read:l,resolveKeyframes:u,preUpdate:c,update:m,preRender:f,render:h,postRender:p}=a,g=()=>{let y=fe.useManualTiming,T=y?o.timestamp:performance.now();r=!1,y||(o.delta=i?1e3/60:Math.max(Math.min(T-o.timestamp,Nh),1)),o.timestamp=T,o.isProcessing=!0,s.process(o),l.process(o),u.process(o),c.process(o),m.process(o),f.process(o),h.process(o),p.process(o),o.isProcessing=!1,r&&e&&(i=!1,t(g))},d=()=>{r=!0,i=!0,o.isProcessing||t(g)};return{schedule:Zr.reduce((y,T)=>{let S=a[T];return y[T]=(w,b=!1,E=!1)=>(r||d(),S.schedule(w,b,E)),y},{}),cancel:y=>{for(let T=0;T<Zr.length;T++)a[Zr[T]].cancel(y)},state:o,steps:a}}var{schedule:V,cancel:we,steps:Jr}=xn(typeof requestAnimationFrame<"u"?requestAnimationFrame:ee,!0,_);var xc=t=>{let e=({timestamp:o})=>t(o);return{start:(o=!0)=>V.update(e,o),stop:()=>we(e),now:()=>_.isProcessing?_.timestamp:K.now()}};var yn=(t,e,o=10)=>{let r="",i=Math.max(Math.round(e/o),2);for(let n=0;n<i;n++)r+=Math.round(t(n/(i-1))*1e4)/1e4+", ";return`linear(${r.substring(0,r.length-2)})`};function ar(t,e=50,o=2e4,r){let i=0,n=t.next(i);for(r?.push(n.value);!n.done&&i<o;)i+=e,n=t.next(i),r?.push(n.value);return i>=o?1/0:i}function $r(t,e=100,o){let r=o({...t,keyframes:[0,e]}),i=Math.min(ar(r),2e4);return{type:"keyframes",ease:n=>r.next(i*n).value/e,duration:ue(i)}}var ce={stiffness:100,damping:10,mass:1,duration:800,bounce:.3,visualDuration:.3,restSpeed:{granular:.01,default:2},restDelta:{granular:.005,default:.5},minDuration:.01,maxDuration:10,minDamping:.05},yc=t=>t<0?1/Math.max(1+t,ce.minDamping):Math.max(1-t,ce.minDamping);function bc(t,e){if(!(t>1))return 1;let o=Math.sqrt(t*t-1),r=t-o,i=t+o,n=2*o*Math.exp(-e)*(1+e);return Tc(a=>i*Math.exp(-r*a)-r*Math.exp(-i*a)-n,a=>Math.exp(-i*a)-Math.exp(-r*a),e)/e}function gs(t,e){return t*Math.sqrt(1-e*e)}var zh=12;function Tc(t,e,o){let r=o;for(let i=1;i<zh;i++)r=r-t(r)/e(r);return r}var hs=.001;function Ih({duration:t=ce.duration,bounce:e=ce.bounce}){let o,r;Xe(t<=Z(ce.maxDuration),"Spring duration must be 10 seconds or less","spring-duration-limit");let i=yc(e);t=ne(ce.minDuration,ce.maxDuration,ue(t)),i<1?(o=u=>{let c=u*i,m=c*t,f=gs(u,i),h=Math.exp(-m);return hs-c/f*h},r=u=>{let m=u*i*t,f=i*i*u*u*t,h=Math.exp(-m),p=gs(u*u,i);return(-o(u)+hs>0?-1:1)*-f*h/p}):(o=u=>{let c=Math.exp(-u*t),m=u*t+1;return-hs+c*m},r=u=>{let c=Math.exp(-u*t),m=-u*(t*t);return c*m});let n=5/t,a=Tc(o,r,n),s=a*bc(i,a*t),l=s*s;return{stiffness:l,damping:i*2*Math.sqrt(l),duration:Z(t)}}var xs=(t,e)=>(e?t>=0:t>0)&&t<1/0;function vs(t,e){if(xs(t,e))return t}function Wh(t){let e=vs(t.stiffness),o=vs(t.damping,!0),r=vs(t.mass),i={...t,stiffness:e??ce.stiffness,damping:o??ce.damping,mass:r??ce.mass,isResolvedFromDuration:!1,isTimeDefined:(e??o??r)===void 0&&(t.duration!==void 0||t.bounce!==void 0)};if(i.isTimeDefined){if(t.visualDuration){let n=yc(t.bounce||0),a=2*Math.PI/(t.visualDuration*1.2)*bc(n,2*Math.PI/1.2);i.stiffness=a*a,i.damping=2*n*Math.sqrt(i.stiffness)}else Object.assign(i,Ih(i)),i.isResolvedFromDuration=!0;(!xs(i.stiffness)||!xs(i.damping,!0))&&(i.stiffness=ce.stiffness,i.damping=ce.damping)}return i}function bt(t=ce.visualDuration,e=ce.bounce){let o=typeof t!="object"?{visualDuration:t,keyframes:[0,1],bounce:e}:t,r=o.keyframes[0],i=o.keyframes[o.keyframes.length-1],n={done:!1,value:r},{stiffness:a,damping:s,mass:l,duration:u,isResolvedFromDuration:c,isTimeDefined:m}=Wh({...o}),f=b=>m?0:-ue(b),h=s/(2*Math.sqrt(a*l)),p=ue(Math.sqrt(a/l)),g=h*p,d={target:i,delta:i-r,velocity:f(o.velocity||0)||0,restSpeed:0,restDelta:0},v=()=>{let b=Math.abs(d.delta)<5;d.restSpeed=o.restSpeed||(b?ce.restSpeed.granular:ce.restSpeed.default),d.restDelta=o.restDelta||(b?ce.restDelta.granular:ce.restDelta.default)};v();let x,y,T;if(h<1){let b=gs(p,h),E={A:0,sinC:0,cosC:0,t:-1,env:0,sin:0,cos:0};T=()=>{E.A=(d.velocity+g*d.delta)/b,E.sinC=g*E.A+d.delta*b,E.cosC=g*d.delta-E.A*b};let R=C=>{C!==E.t&&(E.t=C,E.env=Math.exp(-g*C),E.sin=Math.sin(b*C),E.cos=Math.cos(b*C))};x=C=>(R(C),d.target-E.env*(E.A*E.sin+d.delta*E.cos)),y=C=>(R(C),E.env*(E.sinC*E.sin+E.cosC*E.cos))}else if(h===1){x=E=>d.target-Math.exp(-p*E)*(d.delta+(d.velocity+p*d.delta)*E);let b={C:0};T=()=>{b.C=d.velocity+p*d.delta},y=E=>Math.exp(-p*E)*(p*b.C*E-d.velocity)}else{let b=p*Math.sqrt(h*h-1),E=g-b,R=g+b,C=m?1/0:300/b,O=(k,B)=>Math.exp(B>C?-k*C-g*(B-C):-k*B),G={S:0,F:0};T=()=>{let k=(d.velocity+g*d.delta)/b;G.S=(d.delta+k)/2,G.F=(d.delta-k)/2},x=k=>d.target-G.S*O(E,k)-G.F*O(R,k),y=k=>E*G.S*O(E,k)+R*G.F*O(R,k)}T();let S=c&&u||null,w={calculatedDuration:S,retarget:(b,E)=>{d.target=b[b.length-1],d.delta=d.target-b[0],d.velocity=f(E),o.restSpeed&&o.restDelta||v(),w.calculatedDuration=S,n.done=!1,T()},velocity:b=>Z(y(b)),next:b=>{let E=x(b);if(c)n.done=b>=u;else{let R=Z(y(b));n.done=Math.abs(R)<=d.restSpeed&&Math.abs(d.target-E)<=d.restDelta}return n.value=n.done?d.target:E,n},toString:()=>{let b=Math.min(ar(w),2e4),E=yn(R=>w.next(b*R).value,b,30);return b+"ms "+E},toTransition:()=>{}};return w}bt.applyToOptions=t=>{let e=$r(t,100,bt);return t.ease=e.ease,t.duration=Z(e.duration),t.type="keyframes",t};function ei({keyframes:t,velocity:e=0,power:o=.8,timeConstant:r=325,bounceDamping:i=10,bounceStiffness:n=500,modifyTarget:a,min:s,max:l,restDelta:u=.5,restSpeed:c}){let m=t[0],f={done:!1,value:m},h=b=>b<s||b>l,p=b=>s===void 0?l:l===void 0||Math.abs(s-b)<Math.abs(l-b)?s:l,g=o*e,d=m+g,v=a===void 0?d:a(d);v!==d&&(g=v-m);let x=b=>-g*Math.exp(-b/r),y=b=>{let E=x(b);f.done=Math.abs(E)<=u,f.value=f.done?v:v+E},T,S,w=b=>{h(f.value)&&(T=b,S=bt({keyframes:[f.value,p(f.value)],velocity:-x(b)/r*1e3,damping:i,stiffness:n,restDelta:u,restSpeed:c}))};return w(0),{calculatedDuration:null,next:b=>{let E=!1;return!S&&T===void 0&&(E=!0,y(b),w(b)),T!==void 0&&b>=T?S.next(b-T):(!E&&y(b),f)}}}function Gh(t,e,o){let r=[],i=o||fe.mix||nr,n=t.length-1;for(let a=0;a<n;a++){let s=i(t[a],t[a+1]);if(e){let l=Array.isArray(e)?e[a]||ee:e;s=_e(l,s)}r.push(s)}return r}function Ec(t,e,{clamp:o=!0,ease:r,mixer:i}={}){let n=t.length;if(ae(n===e.length,"Both input and output ranges must be the same length","range-length"),n===1)return()=>e[0];if(n===2&&e[0]===e[1])return()=>e[1];let a=t[0]===t[1];t[0]>t[n-1]&&(t=[...t].reverse(),e=[...e].reverse());let s=Gh(e,r,i),l=s.length,u=c=>{if(a&&c<t[0])return e[0];let m=0;if(l>1)for(;m<t.length-2&&!(c<t[m+1]);m++);let f=Ne(t[m],t[m+1],c);return s[m](f)};return o?c=>u(ne(t[0],t[n-1],c)):u}function ti(t,e){let o=t[t.length-1];for(let r=1;r<=e;r++){let i=Ne(0,e,r);t.push(H(o,1,i))}}function oi(t){let e=[0];return ti(e,t.length-1),e}function Sc(t,e){return t.map(o=>o*e)}function Uh(t,e){return t.map(()=>e||$o).splice(0,t.length-1)}function yo({duration:t=300,keyframes:e,times:o,ease:r="easeInOut"}){let i=Kr(r)?r.map(mn):mn(r)||$o,n={done:!1,value:e[0]};if(e.length===2&&!Array.isArray(i)&&(!o||o.length!==2||o[0]===0&&o[1]===1)){let[l,u]=e,c=l===u?void 0:(fe.mix||nr)(l,u);return{calculatedDuration:t,next:m=>(n.value=c?c(i(t>0?ne(0,1,m/t):1)):u,n.done=m>=t,n)}}let a=Sc(o&&o.length===e.length?o:oi(e),t),s=Ec(a,e,{ease:Array.isArray(i)?i:Uh(e,i)});return{calculatedDuration:t,next:l=>(n.value=s(l),n.done=l>=t,n)}}var jh=5;function Kh(t,e,o){let r=Math.max(e-jh,0);return zr(o-t(r),e-r)}function wc(t,e,o=0){return e<=0?o:t.velocity?t.velocity(e):Kh(r=>t.next(r).value,e,t.next(e).value)}var Xh=t=>t!==null;function Ut(t,{repeat:e,repeatType:o="loop"},r,i=1){let n=t.filter(Xh),s=i<0||e&&o!=="loop"&&e%2===1?0:n.length-1;return!s||r===void 0?n[s]:r}var _h={decay:ei,inertia:ei,tween:yo,keyframes:yo,spring:bt};function bn(t){typeof t.type=="string"&&(t.type=_h[t.type])}function Mc(t,e){return{kind:t,animation:e,timestamp:K.now(),frameTimestamp:_.timestamp,frameIsProcessing:_.isProcessing}}function Tn(t,e,o){let r=globalThis.__MOTION_INSPECT__;if(r)try{r({...Mc("animation-start",t),options:o?{...e,...o}:e})}catch{}}function Rc(t,e){let o=globalThis.__MOTION_INSPECT__;if(o)try{o({...Mc("layout-animation-start",t),node:e})}catch{}}var jt=class{constructor(){this.isResolved=!1}get finished(){return this._finished||(this._finished=this.isResolved?Promise.resolve():new Promise(e=>{this._resolve=e})),this._finished}updateFinished(){this._finished=this._resolve=void 0,this.isResolved=!1}notifyFinished(){this.isResolved=!0,this._resolve?.()}then(e,o){return this.finished.then(e,o)}};var qh=t=>t/100,Tt=class extends jt{constructor(e){super(),this.state="idle",this.startTime=null,this.isStopped=!1,this.currentTime=0,this.holdTime=null,this.playbackSpeed=1,this.delayState={done:!1,value:void 0},this.stop=()=>{let{motionValue:o}=this.options;o&&o.updatedAt!==K.now()&&this.tick(K.now()),this.isStopped=!0,this.state!=="idle"&&(this.teardown(),this.options.onStop?.())},this.options=e,this.initAnimation(),this.play(),e.autoplay===!1&&this.pause(),Tn(this,this.options)}initAnimation(){let{options:e}=this;bn(e);let{type:o=yo,repeat:r=0,repeatDelay:i=0,repeatType:n,velocity:a=0}=e,{keyframes:s}=e,l=o||yo;l!==yo&&typeof s[0]!="number"&&(this.mixKeyframes=_e(qh,nr(s[0],s[1])),s=[0,100]);let u=l(s===e.keyframes?e:{...e,keyframes:s});n==="mirror"&&(this.mirroredGenerator=l({...e,keyframes:[...s].reverse(),velocity:-a})),u.calculatedDuration===null&&(u.calculatedDuration=ar(u));let{calculatedDuration:c}=u;this.calculatedDuration=c,this.resolvedDuration=c+i,this.totalDuration=this.resolvedDuration*(r+1)-i,this.generator=u}updateTime(e){let o=Math.round(e-this.startTime)*this.playbackSpeed;this.holdTime!==null?this.currentTime=this.holdTime:this.currentTime=o}tick(e,o=!1){let{generator:r,totalDuration:i,mixKeyframes:n,mirroredGenerator:a,resolvedDuration:s,calculatedDuration:l}=this;if(this.startTime===null)return r.next(0);let{delay:u=0,keyframes:c,repeat:m,repeatType:f,repeatDelay:h,type:p,onUpdate:g,finalKeyframe:d}=this.options;this.speed>0?this.startTime=Math.min(this.startTime,e):this.speed<0&&(this.startTime=Math.min(e-i/this.speed,this.startTime)),o?this.currentTime=e:this.updateTime(e);let v=this.currentTime-u*(this.playbackSpeed>=0?1:-1),x=this.playbackSpeed>=0?v<0:v>i;this.currentTime=Math.max(v,0),this.state==="finished"&&this.holdTime===null&&(this.currentTime=i);let y=this.currentTime,T=r;if(m){let E=Math.min(this.currentTime,i)/s,R=Math.floor(E),C=E%1;!C&&E>=1&&(C=1),C===1&&R--,R=Math.min(R,m+1),R%2&&(f==="reverse"?(C=1-C,h&&(C-=h/s)):f==="mirror"&&(T=a)),y=ne(0,1,C)*s}let S;x?(this.delayState.value=c[0],S=this.delayState):S=T.next(y),n&&!x&&(S.value=n(S.value));let{done:w}=S;!x&&l!==null&&(w=this.playbackSpeed>=0?this.currentTime>=i:this.currentTime<=0);let b=this.holdTime===null&&(this.state==="finished"||this.state==="running"&&w);return b&&p!==ei&&(S.value=Ut(c,this.options,d,this.speed)),g&&g(S.value),b&&this.finish(),S}then(e,o){return this.finished.then(e,o)}get duration(){return ue(this.calculatedDuration)}get iterationDuration(){let{delay:e=0}=this.options||{};return this.duration+ue(e)}get time(){return ue(this.currentTime)}set time(e){e=Z(e),this.currentTime=e,this.startTime===null||this.holdTime!==null||this.playbackSpeed===0?this.holdTime=e:this.driver&&(this.startTime=this.driver.now()-e/this.playbackSpeed),this.driver?this.driver.start(!1):(this.startTime=0,this.state="paused",this.holdTime=e,this.tick(e))}getGeneratorVelocity(){return wc(this.generator,this.currentTime,this.options.velocity)}get speed(){return this.playbackSpeed}set speed(e){let o=this.playbackSpeed!==e;o&&this.driver&&this.updateTime(K.now()),this.playbackSpeed=e,o&&this.driver&&(this.time=ue(this.currentTime))}play(){if(this.isStopped)return;let{driver:e=xc,startTime:o}=this.options;this.driver||(this.driver=e(i=>this.tick(i))),this.options.onPlay?.();let r=this.driver.now();this.state==="finished"?(this.updateFinished(),this.startTime=r):this.holdTime!==null?this.startTime=r-this.holdTime:this.startTime||(this.startTime=o??r),this.state==="finished"&&this.speed<0&&(this.startTime+=this.calculatedDuration),this.holdTime=null,this.state="running",this.driver.start()}pause(){this.state="paused",this.updateTime(K.now()),this.holdTime=this.currentTime}complete(){this.state!=="running"&&this.play(),this.state="finished",this.holdTime=null}finish(){this.notifyFinished(),this.teardown(),this.state="finished",this.options.onComplete?.()}cancel(){this.holdTime=null,this.startTime=0,this.tick(0),this.teardown(),this.options.onCancel?.()}teardown(){this.state="idle",this.stopDriver(),this.startTime=this.holdTime=null}stopDriver(){this.driver&&(this.driver.stop(),this.driver=void 0)}sample(e){return this.startTime=0,this.tick(e,!0)}attachTimeline(e){return this.options.allowFlatten&&(this.options.type="keyframes",this.options.ease="linear",this.initAnimation()),this.driver?.stop(),e.observe(this)}};var Yh=new Set(["brightness","contrast","saturate","opacity"]);function Qh(t){let[e,o]=t.slice(0,-1).split("(");if(e==="drop-shadow")return t;let[r]=o.match(tr)||[];if(!r)return t;let i=o.replace(r,""),n=Yh.has(e)?1:0;return r!==o&&(n*=100),e+"("+n+i+")"}var Zh=/\b([a-z-]*)\(.*?\)/gu,ri={...te,getAnimatableNone:t=>{let e=t.match(Zh);return e?e.map(Qh).join(" "):t}};var ii={...te,getAnimatableNone:t=>{let e=te.parse(t);return te.createTransformer(t)(e.map(r=>typeof r=="number"?0:typeof r=="object"?{...r,alpha:1}:r))}};var ys={...rt,transform:Math.round};var ni={rotate:ze,pathRotation:ze,rotateX:ze,rotateY:ze,rotateZ:ze,scale:qr,scaleX:qr,scaleY:qr,scaleZ:qr,skew:ze,skewX:ze,skewY:ze,distance:P,translateX:P,translateY:P,translateZ:P,x:P,y:P,z:P,perspective:P,transformPerspective:P,opacity:yt,originX:hn,originY:hn,originZ:P};var ve={borderWidth:P,borderTopWidth:P,borderRightWidth:P,borderBottomWidth:P,borderLeftWidth:P,borderRadius:P,borderTopLeftRadius:P,borderTopRightRadius:P,borderBottomRightRadius:P,borderBottomLeftRadius:P,width:P,maxWidth:P,height:P,maxHeight:P,top:P,right:P,bottom:P,left:P,inset:P,insetBlock:P,insetBlockStart:P,insetBlockEnd:P,insetInline:P,insetInlineStart:P,insetInlineEnd:P,padding:P,paddingTop:P,paddingRight:P,paddingBottom:P,paddingLeft:P,paddingBlock:P,paddingBlockStart:P,paddingBlockEnd:P,paddingInline:P,paddingInlineStart:P,paddingInlineEnd:P,margin:P,marginTop:P,marginRight:P,marginBottom:P,marginLeft:P,marginBlock:P,marginBlockStart:P,marginBlockEnd:P,marginInline:P,marginInlineStart:P,marginInlineEnd:P,fontSize:P,backgroundPositionX:P,backgroundPositionY:P,...ni,zIndex:ys,fillOpacity:yt,strokeOpacity:yt,numOctaves:ys};var Jh={...ve,color:J,backgroundColor:J,outlineColor:J,fill:J,stroke:J,borderColor:J,borderTopColor:J,borderRightColor:J,borderBottomColor:J,borderLeftColor:J,filter:ri,WebkitFilter:ri,mask:ii,WebkitMask:ii},En=t=>Jh[t];var $h=new Set([ri,ii]);function sr(t,e){let o=En(t);return $h.has(o)||(o=te),o.getAnimatableNone?o.getAnimatableNone(e):void 0}function Ac(t){for(let e=1;e<t.length;e++)t[e]??(t[e]=t[e-1])}var bo=t=>t*180/Math.PI,bs=t=>{let e=bo(Math.atan2(t[1],t[0]));return Ts(e)},e0={x:4,y:5,translateX:4,translateY:5,scaleX:0,scaleY:3,scale:t=>(Math.abs(t[0])+Math.abs(t[3]))/2,rotate:bs,rotateZ:bs,skewX:t=>bo(Math.atan(t[1])),skewY:t=>bo(Math.atan(t[2])),skew:t=>(Math.abs(t[1])+Math.abs(t[2]))/2},Ts=t=>(t=t%360,t<0&&(t+=360),t),Pc=bs,Cc=t=>Math.sqrt(t[0]*t[0]+t[1]*t[1]),Dc=t=>Math.sqrt(t[4]*t[4]+t[5]*t[5]),t0={x:12,y:13,z:14,translateX:12,translateY:13,translateZ:14,scaleX:Cc,scaleY:Dc,scale:t=>(Cc(t)+Dc(t))/2,rotateX:t=>Ts(bo(Math.atan2(t[6],t[5]))),rotateY:t=>Ts(bo(Math.atan2(-t[2],t[0]))),rotateZ:Pc,rotate:Pc,skewX:t=>bo(Math.atan(t[4])),skewY:t=>bo(Math.atan(t[1])),skew:t=>(Math.abs(t[1])+Math.abs(t[4]))/2};function To(t){return t.includes("scale")?1:0}function Sn(t,e){if(!t||t==="none")return To(e);let o=t.match(/^matrix3d\(([-\d.e\s,]+)\)$/u),r,i;if(o)r=t0,i=o;else{let s=t.match(/^matrix\(([-\d.e\s,]+)\)$/u);r=e0,i=s}if(!i)return To(e);let n=r[e],a=i[1].split(",").map(o0);return typeof n=="function"?n(a):a[n]}var wn=(t,e)=>{let{transform:o="none"}=getComputedStyle(t);return Sn(o,e)};function o0(t){return parseFloat(t.trim())}var De=["transformPerspective","x","y","z","translateX","translateY","translateZ","scale","scaleX","scaleY","rotate","rotateX","rotateY","rotateZ","skew","skewX","skewY"],oe=new Set([...De,"pathRotation"]);var Es=t=>t===rt||t===P,r0=new Set(["x","y","z"]),i0=De.filter(t=>!r0.has(t));function Vc(t){let e=[];return i0.forEach(o=>{let r=t.getValue(o);if(r!==void 0){let i=r.get(),n=o.startsWith("scale")?1:0;if(i===n)return;e.push([o,i]),r.set(n)}}),e}var Hc=new Set(["bottom","right"]);function Lc(t,e,o,r,i,n){let a=parseFloat(t);if(!isNaN(a))return a;let{min:s,max:l}=e()[o],u=l-s;return n==="border-box"?u:u-parseFloat(r)-parseFloat(i)}var Kt={width:({width:t,paddingLeft:e="0",paddingRight:o="0",boxSizing:r},i)=>Lc(t,i,"x",e,o,r),height:({height:t,paddingTop:e="0",paddingBottom:o="0",boxSizing:r},i)=>Lc(t,i,"y",e,o,r),top:({top:t})=>parseFloat(t),left:({left:t})=>parseFloat(t),bottom:({top:t},e)=>{let{y:o}=e();return parseFloat(t)+(o.max-o.min)},right:({left:t},e)=>{let{x:o}=e();return parseFloat(t)+(o.max-o.min)},x:({transform:t})=>Sn(t,"x"),y:({transform:t})=>Sn(t,"y")};Kt.translateX=Kt.x;Kt.translateY=Kt.y;var Eo=new Set,Ss=!1,ws=!1,Ms=!1;function Oc(){if(ws){let t=[],e=new Set,o=new Set;Eo.forEach(i=>{i.needsMeasurement&&(t.push(i),e.add(i.element),Hc.has(i.name)&&o.add(i.element))});let r=new Map;o.forEach(i=>{let n=Vc(i);n.length&&(r.set(i,n),i.render())}),t.forEach(i=>i.measureInitialState()),e.forEach(i=>{i.render();let n=r.get(i);n&&n.forEach(([a,s])=>{i.getValue(a)?.set(s)})}),t.forEach(i=>i.measureEndState()),t.forEach(i=>{i.suspendedScrollY!==void 0&&window.scrollTo(0,i.suspendedScrollY)})}ws=!1,Ss=!1,Eo.forEach(t=>t.complete(Ms)),Eo.clear()}function Bc(){Eo.forEach(t=>{t.readKeyframes(),t.needsMeasurement&&(ws=!0)})}function Fc(){Ms=!0,Bc(),Oc(),Ms=!1}function n0(t,e,o){if(typeof t=="string"){if(ho(t)||go(t))return parseFloat(t);if(!te.test(t)&&te.test(o))return sr(e,o)}return t??void 0}var Xt=class{constructor(e,o,r,i,n,a=!1){this.state="pending",this.isAsync=!1,this.needsMeasurement=!1,this.unresolvedKeyframes=[...e],this.onComplete=o,this.name=r,this.motionValue=i,this.element=n,this.isAsync=a}scheduleResolve(){this.state="scheduled",this.isAsync?(Eo.add(this),Ss||(Ss=!0,V.read(Bc),V.resolveKeyframes(Oc))):(this.readKeyframes(),this.complete())}readKeyframes(){let{unresolvedKeyframes:e,name:o,element:r,motionValue:i}=this;if(e[0]===null){let n=i?.get(),a=e[e.length-1];if(n!==void 0)e[0]=n;else if(r&&o){let s=n0(r.readValue(o,a),o,a);s!==void 0&&(e[0]=s)}e[0]===void 0&&(e[0]=a),i&&n===void 0&&i.set(e[0])}Ac(e)}setFinalKeyframe(){}measureInitialState(){}renderEndStyles(){}measureEndState(){}complete(e=!1){this.state="complete",this.onComplete(this.unresolvedKeyframes,this.finalKeyframe,e),Eo.delete(this)}cancel(){this.state==="scheduled"&&(Eo.delete(this),this.state="pending")}resume(){this.state==="pending"&&this.scheduleResolve()}};var _t=t=>t.startsWith("--");function Mn(t,e,o){_t(e)?t.style.setProperty(e,o):t.style[e]=o}var kc={};function Rn(t,e){let o=Nr(t);return()=>kc[e]??o()}var Nc=Rn(()=>window.ScrollTimeline!==void 0,"scrollTimeline");var An=Rn(()=>{try{document.createElement("div").animate({opacity:0},{easing:"linear(0, 1)"})}catch{return!1}return!0},"linearEasing");var So=([t,e,o,r])=>`cubic-bezier(${t}, ${e}, ${o}, ${r})`;var Rs={linear:"linear",ease:"ease",easeIn:"ease-in",easeOut:"ease-out",easeInOut:"ease-in-out",circIn:So([0,.65,.55,1]),circOut:So([.55,0,1,.45]),backIn:So([.31,.01,.66,-.59]),backOut:So([.33,1.53,.69,.99])};function As(t,e){if(t)return typeof t=="function"?An()?yn(t,e):"ease-out":_r(t)?So(t):Array.isArray(t)?t.map(o=>As(o,e)||Rs.easeOut):Rs[t]}function zc(t,e,o,{delay:r=0,duration:i=300,repeat:n=0,repeatType:a="loop",ease:s="easeOut",times:l}={},u=void 0){let c={[e]:o};l&&(c.offset=l);let m=As(s,i);Array.isArray(m)&&(c.easing=m);let f={delay:r,duration:i,easing:Array.isArray(m)?"linear":m,fill:"both",iterations:n+1,direction:a==="reverse"?"alternate":"normal"};return u&&(f.pseudoElement=u),t.animate(c,f)}function wo(t){return typeof t=="function"&&"applyToOptions"in t}function Ic({type:t,...e}){return wo(t)&&An()?t.applyToOptions(e):(e.duration??(e.duration=300),e.ease??(e.ease="easeOut"),e)}var lr=class extends jt{constructor(e){if(super(),this.finishedTime=null,this.isStopped=!1,this.manualStartTime=null,!e)return;let{element:o,name:r,keyframes:i,pseudoElement:n,allowFlatten:a=!1,finalKeyframe:s,onComplete:l}=e;this.isPseudoElement=!!n,this.allowFlatten=a,this.options=e,ae(typeof e.type!="string",`Mini animate() doesn't support "type" as a string.`,"mini-spring");let u=Ic(e);this.animation=zc(o,r,i,u,n),u.autoplay===!1&&this.animation.pause(),this.animation.onfinish=()=>{if(this.finishedTime=this.time,!n){let c=Ut(i,this.options,s,this.speed);this.updateMotionValue&&this.updateMotionValue(c),Mn(o,r,c),this.animation.cancel()}l?.(),this.notifyFinished()},Tn(this,e,u)}play(){this.isStopped||(this.manualStartTime=null,this.animation.play(),this.state==="finished"&&this.updateFinished())}pause(){this.animation.pause()}complete(){this.animation.finish?.()}cancel(){try{this.animation.cancel()}catch{}}stop(){if(this.isStopped)return;this.isStopped=!0;let{state:e}=this;e==="idle"||e==="finished"||(this.updateMotionValue?this.updateMotionValue():this.commitStyles(),this.isPseudoElement||this.cancel())}commitStyles(){let e=this.options?.element;!this.isPseudoElement&&e?.isConnected&&this.animation.commitStyles?.()}get duration(){let e=this.animation.effect?.getComputedTiming?.().duration||0;return ue(Number(e))}get iterationDuration(){let{delay:e=0}=this.options||{};return this.duration+ue(e)}get time(){return ue(Number(this.animation.currentTime)||0)}set time(e){let o=this.finishedTime!==null;this.manualStartTime=null,this.finishedTime=null,this.animation.currentTime=Z(e),o&&this.animation.pause()}get speed(){return this.animation.playbackRate}set speed(e){e<0&&(this.finishedTime=null),this.animation.playbackRate=e}get state(){return this.finishedTime!==null?"finished":this.animation.playState}get startTime(){return this.manualStartTime??Number(this.animation.startTime)}set startTime(e){this.manualStartTime=this.animation.startTime=e}attachTimeline({timeline:e,onAttach:o,observe:r,...i}){return this.allowFlatten&&this.animation.effect?.updateTiming({easing:"linear"}),this.animation.onfinish=null,e&&Nc()?(this.animation.timeline=e,Object.assign(this.animation,i),o?.(this.animation),ee):r(this)}};var Wc={anticipate:Wr,backInOut:Ir,circInOut:jr};function a0(t){return t in Wc}function Gc(t){typeof t.ease=="string"&&a0(t.ease)&&(t.ease=Wc[t.ease])}var Ps=10,Pn=class extends lr{constructor(e){Gc(e),bn(e),super(e),e.startTime!==void 0&&e.autoplay!==!1&&(this.startTime=e.startTime),this.options=e}updateMotionValue(e){let{motionValue:o,onUpdate:r,onComplete:i,element:n,...a}=this.options;if(!o)return;if(e!==void 0){o.set(e);return}let s=new Tt({...a,autoplay:!1}),l=Math.max(Ps,K.now()-this.startTime),u=ne(0,Ps,l-Ps),c=s.sample(l).value,{name:m}=this.options;n&&m&&Mn(n,m,c),o.setWithVelocity(s.sample(Math.max(0,l-u)).value,c,u),s.stop()}};var Cs=(t,e)=>e==="zIndex"?!1:!!(typeof t=="number"||Array.isArray(t)||typeof t=="string"&&(te.test(t)||t==="0")&&!t.startsWith("url("));function s0(t){let e=t[0];if(t.length===1)return!0;for(let o=0;o<t.length;o++)if(t[o]!==e)return!0}function Uc(t,e,o,r){let i=t[0];if(i===null)return!1;if(e==="display"||e==="visibility")return!0;let n=t[t.length-1],a=Cs(i,e),s=Cs(n,e);return!a||!s?(a!==s&&Xe(!1,`You are trying to animate ${e} from "${i}" to "${n}". "${a?n:i}" is not an animatable value.`,"value-not-animatable"),!1):s0(t)||(o==="spring"||wo(o))&&r}function ai(t){t.duration=0,t.type="keyframes"}var si=new Set(["opacity","clipPath","filter","transform","backgroundColor"]);var l0=/^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/;function jc(t){for(let e=0;e<t.length;e++)if(typeof t[e]=="string"&&l0.test(t[e]))return!0;return!1}var Kc=new Set(["color","backgroundColor","outlineColor","fill","stroke","borderColor","borderTopColor","borderRightColor","borderBottomColor","borderLeftColor"]),u0=Nr(()=>Object.hasOwnProperty.call(Element.prototype,"animate"));function Xc(t){let{motionValue:e,name:o,repeatDelay:r,repeatType:i,damping:n,type:a,keyframes:s}=t;if(!o||!(si.has(o)||Kc.has(o)))return!1;let l=e?.owner?.current;if(!(l instanceof HTMLElement)&&!(l instanceof SVGElement))return!1;let{onUpdate:u,transformTemplate:c}=e.owner.getProps();return u0()&&(si.has(o)||Kc.has(o)&&jc(s))&&(o!=="transform"||!c)&&!u&&!r&&i!=="mirror"&&n!==0&&a!=="inertia"}var c0=40,Cn=class extends jt{constructor(e){super(),this.stop=()=>{this._animation&&(this._animation.stop(),this.stopTimeline?.()),this.keyframeResolver?.cancel()},this.createdAt=K.now();let{keyframes:o,name:r,motionValue:i,element:n}=e,a=e;a.autoplay??(a.autoplay=!0),a.delay??(a.delay=0),a.type??(a.type="keyframes"),a.repeat??(a.repeat=0),a.repeatDelay??(a.repeatDelay=0),a.repeatType??(a.repeatType="loop");let s=n?.KeyframeResolver||Xt;this.keyframeResolver=new s(o,(l,u,c)=>this.onKeyframesResolved(l,u,a,!c),r,i,n),this.keyframeResolver?.scheduleResolve()}onKeyframesResolved(e,o,r,i){this.keyframeResolver=void 0;let{name:n,type:a,velocity:s,delay:l,isHandoff:u,onUpdate:c}=r;this.resolvedAt=K.now();let m=!0;Uc(e,n,a,s)||(m=!1,(fe.instantAnimations||!l)&&c?.(Ut(e,r,o)),e[0]=e[e.length-1],ai(r),r.repeat=0);let f=i?this.resolvedAt?this.resolvedAt-this.createdAt>c0?this.resolvedAt:this.createdAt:this.createdAt:void 0,{onComplete:h}=r;r.startTime??(r.startTime=f),r.finalKeyframe=o,r.keyframes=e,r.onComplete=()=>{h?.(),this.notifyFinished()};let p=m&&!u&&Xc(r),g;if(p){r.element=r.motionValue?.owner?.current;try{g=new Pn(r)}catch{g=new Tt(r)}}else g=new Tt(r);this.pendingTimeline&&(this.stopTimeline=g.attachTimeline(this.pendingTimeline),this.pendingTimeline=void 0),this._animation=g}get finished(){return this._animation?this._animation.finished:super.finished}then(e,o){return this.finished.finally(e).then(()=>{})}get animation(){return this._animation||(this.keyframeResolver?.resume(),Fc()),this._animation}get duration(){return this.animation.duration}get iterationDuration(){return this.animation.iterationDuration}get time(){return this.animation.time}set time(e){this.animation.time=e}get speed(){return this.animation.speed}get state(){return this.animation.state}set speed(e){this.animation.speed=e}get startTime(){return this.animation.startTime}attachTimeline(e){return this._animation?this.stopTimeline=this.animation.attachTimeline(e):this.pendingTimeline=e,()=>this.stop()}play(){this.animation.play()}pause(){this.animation.pause()}complete(){this.animation.complete()}cancel(){this._animation&&this.animation.cancel(),this.keyframeResolver?.cancel()}};var Dn=class{constructor(e){this.stop=()=>this.runAll("stop"),this.animations=e.filter(Boolean)}get finished(){return Promise.all(this.animations.map(e=>e.finished))}getAll(e){return this.animations[0][e]}setAll(e,o){for(let r=0;r<this.animations.length;r++)this.animations[r][e]=o}attachTimeline(e){let o=this.animations.map(r=>r.attachTimeline(e));return()=>{o.forEach((r,i)=>{r&&r(),this.animations[i].stop()})}}get time(){return this.getAll("time")}set time(e){this.setAll("time",e)}get speed(){return this.getAll("speed")}set speed(e){this.setAll("speed",e)}get state(){return this.getAll("state")}get startTime(){return this.getAll("startTime")}get duration(){return _c(this.animations,"duration")}get iterationDuration(){return _c(this.animations,"iterationDuration")}runAll(e){this.animations.forEach(o=>o[e]())}play(){this.runAll("play")}pause(){this.runAll("pause")}cancel(){this.runAll("cancel")}complete(){this.runAll("complete")}};function _c(t,e){let o=0;for(let r=0;r<t.length;r++){let i=t[r][e];i!==null&&i>o&&(o=i)}return o}var li=class extends Dn{then(e,o){return this.finished.finally(e).then(()=>{})}};function Ln(t,e,o,r=0,i=1){let n=Array.from(t).sort((u,c)=>u.sortNodePosition(c)).indexOf(e),a=t.size,s=(a-1)*r;return typeof o=="function"?o(n,a):i===1?n*r:s-n*r}var qc=30,m0=t=>!isNaN(parseFloat(t)),Ds={current:void 0},nt=class{constructor(e,o={}){this.canTrackVelocity=null,this.events={},this.updateAndNotify=r=>{let i=K.now();if(this.updatedAt!==i&&this.setPrevFrameValue(),this.prev=this.current,this.setCurrent(r),this.current!==this.prev&&(this.notifyChange(),this.dependents))for(let n of this.dependents)n.dirty()},this.hasAnimated=!1,this.setCurrent(e),this.owner=o.owner}setCurrent(e){this.current=e,this.updatedAt=K.now(),this.canTrackVelocity===null&&e!==void 0&&(this.canTrackVelocity=m0(this.current))}setPrevFrameValue(e=this.current){this.prevFrameValue=e,this.prevUpdatedAt=this.updatedAt}onChange(e){return this.on("change",e)}on(e,o){var r;return e==="change"?this.onChangeSubscribe(o):((r=this.events)[e]||(r[e]=new tt)).add(o)}onChangeSubscribe(e){let{events:o}=this;return!o.change&&!this.changeSubscriber?this.changeSubscriber=e:(o.change||(o.change=new tt,o.change.add(this.changeSubscriber),this.changeSubscriber=void 0),o.change.add(e)),()=>{this.changeSubscriber===e?this.changeSubscriber=void 0:o.change?.remove(e),this.stopIfUnobserved()}}stopIfUnobserved(){V.read(()=>{!this.changeSubscriber&&!this.events.change?.getSize()&&this.stop()})}clearListeners(){this.changeSubscriber=void 0;for(let e in this.events)this.events[e].clear()}attach(e,o){this.passiveEffect=e,this.stopPassiveEffect=o}set(e){this.passiveEffect?this.passiveEffect(e,this.updateAndNotify):this.updateAndNotify(e)}setWithVelocity(e,o,r){this.set(o),this.prev=void 0,this.prevFrameValue=e,this.prevUpdatedAt=this.updatedAt-r}jump(e,o=!0){this.updateAndNotify(e),this.prev=e,this.prevUpdatedAt=this.prevFrameValue=void 0,o&&this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()}dirty(){this.notifyChange()}notifyChange(){let{current:e,changeSubscriber:o}=this;o?o(e):this.events.change?.notify(e)}addDependent(e){this.dependents||(this.dependents=new Set),this.dependents.add(e)}removeDependent(e){this.dependents&&this.dependents.delete(e)}get(){return Ds.current&&Ds.current.push(this),this.current}getPrevious(){return this.prev}getVelocity(){let e=K.now();if(!this.canTrackVelocity||this.prevFrameValue===void 0||e-this.updatedAt>qc)return 0;let o=Math.min(this.updatedAt-this.prevUpdatedAt,qc);return zr(parseFloat(this.current)-parseFloat(this.prevFrameValue),o)}start(e){return this.stop(),new Promise(o=>{this.hasAnimated=!0;let r=!1,i;i=e(()=>{r=!0,this.events.animationComplete?.notify(),this.animation===i&&this.clearAnimation(),o()}),r||(this.animation=i),this.events.animationStart?.notify()})}stop(){this.animation&&(this.animation.stop(),this.events.animationCancel&&this.events.animationCancel.notify()),this.clearAnimation()}isAnimating(){return!!this.animation}clearAnimation(){this.animation=void 0}destroy(){this.dependents?.clear(),this.events.destroy?.notify(),this.clearListeners(),this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()}};function ge(t,e){return new nt(t,e)}function Vn(t,e){if(t?.inherit&&e){let{inherit:o,...r}=t;return{...e,...r}}return t}function ur(t,e){let o=t?.[e]??t?.default??t;return o!==t?Vn(o,t):o}var f0={type:"spring",stiffness:500,damping:25,restSpeed:10},p0=t=>({type:"spring",stiffness:550,damping:t===0?2*Math.sqrt(550):30,restSpeed:10}),d0={type:"keyframes",duration:.8},h0={type:"keyframes",ease:[.25,.1,.35,1],duration:.3},Yc=(t,{keyframes:e})=>e.length>2?d0:oe.has(t)?t.startsWith("scale")?p0(e[1]):f0:h0;var v0=new Set(["when","delay","delayChildren","staggerChildren","staggerDirection","repeat","repeatType","repeatDelay","from","elapsed"]);function Qc(t){for(let e in t)if(!v0.has(e))return!0;return!1}var Et=(t,e,o,r={},i,n)=>a=>{let s=ur(r,t)||{},l=s.delay||r.delay||0,{elapsed:u=0}=r;u=u-Z(l);let c={keyframes:Array.isArray(o)?o:[null,o],ease:"easeOut",velocity:e.getVelocity(),...s,delay:-u,onUpdate:f=>{e.set(f),s.onUpdate&&s.onUpdate(f)},onComplete:()=>{a(),s.onComplete&&s.onComplete()},name:t,motionValue:e,element:n?void 0:i};Qc(s)||Object.assign(c,Yc(t,c)),c.duration&&(c.duration=Z(c.duration)),c.repeatDelay&&(c.repeatDelay=Z(c.repeatDelay)),c.from!==void 0&&(c.keyframes[0]=c.from);let m=!1;if((c.type===!1||c.duration===0&&!c.repeatDelay)&&(ai(c),c.delay===0&&(m=!0)),(fe.instantAnimations||fe.skipAnimations||i?.shouldSkipAnimations||s.skipAnimations)&&(m=!0,ai(c),c.delay=0),c.allowFlatten=!s.type&&!s.ease,m&&!n&&e.get()!==void 0){let f=Ut(c.keyframes,s);if(f!==void 0){V.update(()=>{c.onUpdate(f),c.onComplete()});return}}return s.isSync?new Tt(c):new Cn(c)};var g0=/^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;function x0(t){let e=g0.exec(t);if(!e)return[,];let[,o,r,i]=e;return[`--${o??r}`,i]}var y0=4;function Ls(t,e,o=1){ae(o<=y0,`Max CSS variable fallback depth detected in property "${t}". This may indicate a circular fallback dependency.`,"max-css-var-depth");let[r,i]=x0(t);if(!r)return;let n=window.getComputedStyle(e).getPropertyValue(r);if(n){let a=n.trim();return ho(a)?parseFloat(a):a}return er(i)?Ls(i,e,o+1):i}function b0(t){let e=[{},{}];return t?.values.forEach((o,r)=>{e[0][r]=o.get(),e[1][r]=o.getVelocity()}),e}function ui(t,e,o,r){let i=n=>typeof n=="function"?n(o!==void 0?o:t.custom,...b0(r)):n;return e=i(e),typeof e=="string"&&(e=t.variants&&t.variants[e]),i(e)}function Le(t,e,o){return ui(t.getProps(),e,o,t)}var Hn=(t,e)=>e==="exit"?t.presenceContext?.custom:void 0;var cr=new Set(["width","height","top","left","right","bottom",...De]);var Zc=t=>Array.isArray(t);function T0(t,e,o){t.hasValue(e)?t.getValue(e).set(o):t.addValue(e,ge(o))}function E0(t){return Zc(t)?t[t.length-1]||0:t}function Jc(t,e){let o=Le(t,e),{transitionEnd:r={},transition:i={},...n}=o||{};n={...n,...r};for(let a in n){let s=E0(n[a]);T0(t,a,s)}}var I=t=>!!(t&&t.getVelocity);function $c(t){return!!(I(t)&&t.add)}function mr(t,e){let o=t.getValue("willChange");if($c(o))return o.add(e);if(!o&&fe.WillChange){let r=new fe.WillChange("auto");t.addValue("willChange",r),r.add(e)}}function qe(t){return t.replace(/([A-Z])/g,e=>`-${e.toLowerCase()}`)}var em="framerAppearId",ci="data-"+qe(em);function On(t){return t.props[ci]}var S0=typeof window<"u";function w0({protectedKeys:t,needsAnimating:e},o){let r=o in t&&!e[o];return e[o]=!1,r}function Bn(t,e,{delay:o=0,transitionOverride:r,type:i}={}){let{transition:n,transitionEnd:a,...s}=e,l=t.getDefaultTransition();n=n?Vn(n,l):l;let u=n?.reduceMotion,c=n?.skipAnimations;r&&(n=r);let m=[],f=i&&t.animationState?.getState()[i],h=n?.path;h&&h.animateVisualElement(t,s,n,o,m);for(let p in s){let g=t.getValue(p,t.latestValues[p]??null),d=s[p];if(d===void 0||f&&w0(f,p))continue;let v={delay:o,...ur(n||{},p)};c&&(v.skipAnimations=!0);let x=g.get();if(x!==void 0&&!g.isAnimating()&&!Array.isArray(d)&&d===x&&!v.velocity){V.update(()=>g.set(d));continue}let y=!1;if(S0&&window.MotionHandoffAnimation){let w=On(t);if(w){let b=window.MotionHandoffAnimation(w,p,V);b!==null&&(v.startTime=b,y=!0)}}mr(t,p);let T=u??t.shouldReduceMotion;g.start(Et(p,g,d,T&&cr.has(p)?{type:!1}:v,t,y));let S=g.animation;S&&m.push(S)}if(a){let p=()=>V.update(()=>{a&&Jc(t,a)});m.length?Promise.all(m).then(p):p()}return m}function Fn(t,e,o={}){let r=Le(t,e,Hn(t,o.type)),i=o.transitionOverride||(r?.transition??(t.getDefaultTransition()||{})),n=()=>Promise.all(r?Bn(t,r,o):[]),a=(l=0)=>{let{variantChildren:u}=t,{delayChildren:c=0,staggerChildren:m,staggerDirection:f}=i,h=[];return u?.forEach(p=>{p.notify("AnimationStart",e),h.push(Fn(p,e,{...o,delay:l+(typeof c=="function"?0:c)+Ln(u,p,c,m,f)}).then(()=>p.notify("AnimationComplete",e)))}),Promise.all(h)},{when:s}=i;return s?s==="beforeChildren"?n().then(()=>a()):a().then(n):Promise.all([n(),a(o.delay)])}function tm(t,e,o={}){return t.notify("AnimationStart",e),(Array.isArray(e)?Promise.all(e.map(i=>Fn(t,i,o))):typeof e=="string"?Fn(t,e,o):Promise.all(Bn(t,Le(t,e,o.custom),o))).then(()=>{t.notify("AnimationComplete",e)})}var om={test:t=>t==="auto",parse:t=>t};var rm=t=>e=>e.test(t);var M0=[rt,P,he,ze,cs,us,om],Vs=t=>M0.find(rm(t));function im(t){return typeof t=="number"?t===0:t!==null?t==="none"||t==="0"||go(t):!0}var R0=new Set(["auto","none","0"]);function nm(t,e,o){let r=0,i;for(;r<t.length&&!i;){let n=t[r];typeof n=="string"&&!R0.has(n)&&cc(n)&&(i=t[r]),r++}if(i&&o)for(let n of e)t[n]!==i&&(t[n]=sr(o,i))}var fr=class extends Xt{constructor(e,o,r,i,n){super(e,o,r,i,n,!0)}readKeyframes(){let{unresolvedKeyframes:e,element:o,name:r}=this;if(!o||!o.current)return;super.readKeyframes();for(let c=0;c<e.length;c++){let m=e[c];if(typeof m=="string"&&(m=m.trim(),er(m))){let f=Ls(m,o.current);f!==void 0&&(e[c]=f),c===e.length-1&&(this.finalKeyframe=m)}}if(this.resolveNoneKeyframes(),!cr.has(r)||e.length!==2)return;let[i,n]=e;if(typeof i=="number"&&typeof n=="number")return;let a=Vs(i),s=Vs(n),l=ss(i),u=ss(n);if(l!==u&&Kt[r]){this.needsMeasurement=!0;return}if(a!==s)if(Es(a)&&Es(s))for(let c=0;c<e.length;c++){let m=e[c];typeof m=="string"&&(e[c]=parseFloat(m))}else Kt[r]&&(this.needsMeasurement=!0)}resolveNoneKeyframes(){let{unresolvedKeyframes:e,name:o}=this,r=[];for(let i=0;i<e.length;i++)(e[i]===null||im(e[i]))&&r.push(i);r.length&&nm(e,r,o)}measure(){let{element:e,name:o}=this;return Kt[o](window.getComputedStyle(e.current),()=>e.measureViewportBox())}measureInitialState(){let{element:e,unresolvedKeyframes:o,name:r}=this;if(!e||!e.current)return;r==="height"&&(this.suspendedScrollY=window.pageYOffset),this.measuredOrigin=this.measure(),o[0]=this.measuredOrigin;let i=o[o.length-1];i!==void 0&&this.motionValue?.jump(i,!1)}measureEndState(){let{element:e,unresolvedKeyframes:o}=this;if(!e||!e.current)return;this.motionValue?.jump(this.measuredOrigin,!1);let r=o.length-1,i=o[r];o[r]=this.measure(),i!==null&&this.finalKeyframe===void 0&&(this.finalKeyframe=i),this.removedTransforms?.length&&this.removedTransforms.forEach(([n,a])=>{e.getValue(n).set(a)}),this.resolveNoneKeyframes()}};var mi=["borderTopLeftRadius","borderTopRightRadius","borderBottomRightRadius","borderBottomLeftRadius"];var Hs=[];function Os(t){ae(typeof t.test=="function"&&typeof t.read=="function","Effects passed to animate.addEffect() need test() and read().","effect-missing-test"),kn(t),Hs.unshift(t)}function kn(t){Se(Hs,t)}function Bs(t){return Hs.find(e=>e.test(t))}function Nn(t,e,o={},r){let i=[],{velocity:n}=o,a=o.reduceMotion??r?.shouldReduceMotion;for(let l in e){if(l==="transition"||l==="transitionEnd")continue;let u=e[l];if(u===void 0)continue;let c=t(l),m=c.get();if(m!==void 0&&!c.isAnimating()&&!Array.isArray(u)&&u===m&&!n){V.update(()=>c.set(u));continue}c.start(Et(l,c,u,a&&cr.has(l)?{type:!1}:o,r)),c.animation&&i.push(c.animation)}let{transitionEnd:s}=e;if(s){let l=()=>V.update(()=>{for(let u in s)t(u).set(s[u])});i.length?Promise.all(i).then(l):l()}return i}function fi(t,e,o,r,i){return Nn(n=>{let a=t.get(e,n);if(!a){let s;if(!i){let l=o[n];s=A0(l)??t.read(e,n,l),ae(s!==void 0,`"${n}" can't be read from the animated subject. Provide [from, to] keyframes.`,"effect-unreadable-value")}a=ge(s,{owner:i}),t(e,{[n]:a})}return a},o,r,i)}function A0(t){let e=Array.isArray(t)?t[0]:void 0;return e===null?void 0:e}function at(t){return vo(t)&&"offsetHeight"in t&&!("ownerSVGElement"in t)}function Ie(t){return vo(t)&&"ownerSVGElement"in t}var Me=(t,e)=>e&&typeof t=="number"?e.transform(t):t;function Mo(t,e,o){if(t==null)return[];if(t instanceof EventTarget)return[t];if(typeof t=="string"){let r=document;e&&(r=e.current);let i=o?.[t]??r.querySelectorAll(t);return i?Array.from(i):[]}return Array.from(t).filter(r=>r!=null)}var zn=class{constructor(e=V.render){this.step=e,this.values=new Map,this.pending=[],this.numPending=0,this.flush=()=>{let{pending:o,numPending:r}=this;this.numPending=0;for(let i=0;i<r;i++)o[i]()}}set(e,o,r,i){if(this.values.get(e)?.onRemove(),i)for(let l of this.values.values())l.value===i&&(r=l.render);let n=()=>r&&this.schedule(r);o.get()!==void 0&&n();let a=o.on("change",n),s=()=>{a(),r&&!i&&this.cancel(r),this.values.get(e)?.onRemove===s&&this.values.delete(e)};return this.values.set(e,{value:o,render:i?void 0:r,onRemove:s}),s}get(e){return this.values.get(e)?.value}release(){let e=new Map;return this.values.forEach((o,r)=>{e.set(r,o.value),o.onRemove()}),this.transformKeys=this.transformValues=void 0,e}schedule(e){let{pending:o,numPending:r}=this;for(let i=0;i<r;i++)if(o[i]===e)return;r||this.step(this.flush),o[this.numPending++]=e}cancel(e){let{pending:o}=this;for(let r=0;r<this.numPending;r++)if(o[r]===e){o[r]=o[--this.numPending];return}}};function pr(t,{step:e,...o}={}){let r=new WeakMap;return Object.assign((n,a)=>{let s=r.get(n)??new zn(e);r.set(n,s);let l=[];for(let u in a){let c=a[u],m=t(n,s,u,c);l.push(m)}return()=>{for(let u of l)u()}},o,{get:(n,a)=>r.get(n)?.get(a),flush:n=>r.get(n)?.flush(),state:n=>r.get(n)})}var P0={x:"translateX",y:"translateY",z:"translateZ",transformPerspective:"perspective"},am={};function sm(t){let e="",{transformKeys:o=[],transformValues:r={}}=t;for(let n=0;n<o.length;n++){let a=o[n],s=r[a].get();if(s===void 0)continue;(typeof s=="number"?s:parseFloat(s))!==(a.startsWith("scale")?1:0)&&(e+=(e&&" ")+(am[a]||(am[a]=(P0[a]||a)+"("))+Me(s,ni[a])+")")}let i=t.get("pathRotation")?.get();return i&&(e+=(e&&" ")+"rotate("+Me(i,ni.pathRotation)+")"),e||"none"}var ks=new Set(["originX","originY","originZ"]),Fs=(t,e)=>Me(t.get(e)?.get(),ve[e]),In=(t,e,o,r)=>{let i,n;if(oe.has(o)){if(o!=="pathRotation"){let a=e.transformKeys??(e.transformKeys=[]);(e.transformValues??(e.transformValues={}))[o]=r,a.includes(o)||(a.push(o),a.sort((s,l)=>De.indexOf(s)-De.indexOf(l)))}e.get("transform")||(!at(t)&&!e.get("transformBox")&&In(t,e,"transformBox",new nt("fill-box")),e.set("transform",new nt("none"),()=>{t.style.transform=sm(e)})),n=e.get("transform")}else ks.has(o)?(e.get("transformOrigin")||e.set("transformOrigin",new nt(""),()=>{let a=Fs(e,"originX")??"50%",s=Fs(e,"originY")??"50%",l=Fs(e,"originZ")??0;t.style.transformOrigin=`${a} ${s} ${l}`}),n=e.get("transformOrigin")):_t(o)?i=()=>{t.style.setProperty(o,r.get())}:i=()=>{t.style[o]=Me(r.get(),ve[o])};return e.set(o,r,i,n)},C0=t=>at(t)||Ie(t),Ns=(t,e)=>{if(oe.has(e))return wn(t,e);let o=getComputedStyle(t),r=_t(e)?o.getPropertyValue(e):o[e];return typeof r=="string"&&r.trim()||0},lm=pr(In,{test:C0,read:Ns});var D0={x:"translateX",y:"translateY",z:"translateZ",transformPerspective:"perspective"},L0=De.length;function um(t,e,o){let r="",i=!0;for(let a=0;a<L0;a++){let s=De[a],l=t[s];if(l===void 0)continue;let u=!0;if(typeof l=="number")u=l===(s.startsWith("scale")?1:0);else{let c=parseFloat(l);u=s.startsWith("scale")?c===1:c===0}if(!u||o){let c=Me(l,ve[s]);if(!u){i=!1;let m=D0[s]||s;r+=`${m}(${c}) `}o&&(e[s]=c)}}let n=t.pathRotation;return n&&(i=!1,r+=`rotate(${Me(n,ve.pathRotation)}) `),r=r.trim(),o?r=o(e,i?"":r):i&&(r="none"),r}function Ro(t,e,o){let{style:r,vars:i,transformOrigin:n}=t,a=!1,s=!1;for(let l in e){let u=e[l];if(oe.has(l)){a=!0;continue}else if(pn(l)){i[l]=u;continue}else{let c=Me(u,ve[l]);l.startsWith("origin")?(s=!0,n[l]=c):r[l]=c}}if(e.transform||(a||o?r.transform=um(e,t.transform,o):r.transform&&(r.transform="none")),s){let{originX:l="50%",originY:u="50%",originZ:c=0}=n;r.transformOrigin=`${l} ${u} ${c}`}}var V0={offset:"stroke-dashoffset",array:"stroke-dasharray"},H0={offset:"strokeDashoffset",array:"strokeDasharray"};function cm(t,e,o=1,r=0,i=!0){t.pathLength=1;let n=i?V0:H0;t[n.offset]=`${-r}`,t[n.array]=`${e} ${o}`}var pi=["transform","opacity","offsetDistance","offsetPath","offsetRotate","offsetAnchor"];function di(t,{attrX:e,attrY:o,attrScale:r,pathLength:i,pathSpacing:n=1,pathOffset:a=0,...s},l,u,c){if(Ro(t,s,u),l){t.style.viewBox&&(t.attrs.viewBox=t.style.viewBox);return}t.attrs=t.style,t.style={};let{attrs:m,style:f}=t;for(let h of pi)m[h]!==void 0&&(f[h]=m[h],delete m[h]);(f.transform||m.transformOrigin)&&(f.transformOrigin=m.transformOrigin??"50% 50%",delete m.transformOrigin),f.transform&&(f.transformBox=c?.transformBox??"fill-box",delete m.transformBox),e!==void 0&&(m.x=e),o!==void 0&&(m.y=o),r!==void 0&&(m.scale=r),i!==void 0&&cm(m,i,n,a,!1)}function O0(t,e){if(!(e in t))return!1;let o=Object.getOwnPropertyDescriptor(Object.getPrototypeOf(t),e)||Object.getOwnPropertyDescriptor(t,e);return o&&typeof o.set=="function"}var zs=(t,e,o,r,i=o)=>{let n=O0(t,i);!n&&(i.startsWith("data")||i.startsWith("aria"))&&(i=qe(i));let a=ve[o]||ve[i],s=n?()=>{t[i]=Me(r.get(),ve[o])}:()=>{let l=Me(r.get(),a);l==null?t.removeAttribute(i):t.setAttribute(i,String(l))};return e.set(o,r,s)};function B0(t,e,o,r){return V.render(()=>t.setAttribute("pathLength","1")),o==="pathOffset"?e.set(o,r,()=>{let i=r.get();t.setAttribute("stroke-dashoffset",`${-i}`)}):(e.get("stroke-dasharray")||e.set("stroke-dasharray",new nt("1 1"),()=>{let i=e.get("pathLength")?.get()??1,n=e.get("pathSpacing")?.get();t.setAttribute("stroke-dasharray",`${i} ${n??1-Number(i)}`)}),e.set(o,r,void 0,e.get("stroke-dasharray")))}var F0=(t,e,o,r)=>o.startsWith("path")?B0(t,e,o,r):o.startsWith("attr")?zs(t,e,o,r,fm(o)):(oe.has(o)||ks.has(o)||_t(o)||o in t.style?In:zs)(t,e,o,r),k0=(t,e)=>oe.has(e)?ve[e]?.default||0:_t(e)||pi.includes(e)?Ns(t,e)||t.getAttribute(qe(e))||0:(e=fm(e),t.getAttribute(qe(e))??t.getAttribute(e)??void 0),mm=pr(F0,{test:Ie,read:k0});function fm(t){return t.replace(/^attr([A-Z])/,(e,o)=>o.toLowerCase())}function hi({top:t,left:e,right:o,bottom:r}){return{x:{min:e,max:o},y:{min:t,max:r}}}function Is({x:t,y:e}){return{top:e.min,right:t.max,bottom:e.max,left:t.min}}function Ws(t,e){if(!e)return t;let o=e({x:t.left,y:t.top}),r=e({x:t.right,y:t.bottom});return{top:o.y,left:o.x,bottom:r.y,right:r.x}}function Gs(t){return t===void 0||t===1}function Wn({scale:t,scaleX:e,scaleY:o}){return!Gs(t)||!Gs(e)||!Gs(o)}function St(t){return Wn(t)||Us(t)||t.z||t.rotate||t.rotateX||t.rotateY||t.skewX||t.skewY}function Us(t){return pm(t.x)||pm(t.y)}function pm(t){return t&&t!=="0%"}function vi(t,e,o){let r=t-o,i=e*r;return o+i}function dm(t,e,o,r,i){return i!==void 0&&(t=vi(t,i,r)),vi(t,o,r)+e}function js(t,e=0,o=1,r,i){t.min=dm(t.min,e,o,r,i),t.max=dm(t.max,e,o,r,i)}function Ks(t,{x:e,y:o}){js(t.x,e.translate,e.scale,e.originPoint),js(t.y,o.translate,o.scale,o.originPoint)}var hm=.999999999999,vm=1.0000000000001;function ym(t,e,o,r=!1){let i=o.length;if(!i)return;e.x=e.y=1;let n,a;for(let s=0;s<i;s++){n=o[s],a=n.projectionDelta;let{visualElement:l}=n.options;l&&l.props.style&&l.props.style.display==="contents"||(r&&n.options.layoutScroll&&n.scroll&&n!==n.root&&(We(t.x,-n.scroll.offset.x),We(t.y,-n.scroll.offset.y)),a&&(e.x*=a.x.scale,e.y*=a.y.scale,Ks(t,a)),r&&St(n.latestValues)&&gi(t,n.latestValues,n.layout?.layoutBox))}e.x<vm&&e.x>hm&&(e.x=1),e.y<vm&&e.y>hm&&(e.y=1)}function We(t,e){t.min+=e,t.max+=e}function gm(t,e,o,r,i=.5){let n=H(t.min,t.max,i);js(t,e,o,n,r)}function xm(t,e){return typeof t=="string"?parseFloat(t)/100*(e.max-e.min):t}function gi(t,e,o){let r=o??t;gm(t.x,xm(e.x,r.x),e.scaleX,e.scale,e.originX),gm(t.y,xm(e.y,r.y),e.scaleY,e.scale,e.originY)}function dr(t,e){return hi(Ws(t.getBoundingClientRect(),e))}function Xs(t,e,o){let r=dr(t,o),{scroll:i}=e;return i&&(We(r.x,i.offset.x),We(r.y,i.offset.y)),r}var N0={},z0=t=>Ie(t)?mm:lm,_s=class{constructor(e,o){this.effect=e,this.current=o,this.KeyframeResolver=fr}getValue(e){return this.effect.get(this.current,e)}readValue(e,o){return this.effect.read(this.current,e,o)}render(){this.effect.flush(this.current)}measureViewportBox(){return dr(this.current)}getProps(){return N0}};function qs(t,e,o,r){if(r)return Nn(n=>r.getValue(n,null),e,o,r);let i=z0(t);return fi(i,t,e,o,new _s(i,t))}var Ys=pr((t,e,o,r)=>e.set(o,r,()=>{t[o]=r.get()}),{test:t=>vo(t),read:(t,e)=>{let o=t[e];return typeof o=="string"||typeof o=="number"?o:void 0}});var{schedule:Ao,cancel:I0}=xn(queueMicrotask,!1);var Ge={x:!1,y:!1};function Gn(){return Ge.x||Ge.y}function Qs(t){return t==="x"||t==="y"?Ge[t]?null:(Ge[t]=!0,()=>{Ge[t]=!1}):Ge.x||Ge.y?null:(Ge.x=Ge.y=!0,()=>{Ge.x=Ge.y=!1})}function Un(t,e){let o=Mo(t),r=new AbortController,i={passive:!0,...e,signal:r.signal};return[o,i,()=>r.abort()]}function W0(t){return!(t.pointerType==="touch"||Gn())}function Zs(t,e,o={}){let[r,i,n]=Un(t,o);return r.forEach(a=>{let s=!1,l=!1,u,c=()=>{a.removeEventListener("pointerleave",p)},m=d=>{u&&(u(d),u=void 0),c()},f=d=>{s=!1,window.removeEventListener("pointerup",f),window.removeEventListener("pointercancel",f),l&&(l=!1,m(d))},h=()=>{s=!0,window.addEventListener("pointerup",f,i),window.addEventListener("pointercancel",f,i)},p=d=>{if(d.pointerType!=="touch"){if(s){l=!0;return}m(d)}},g=d=>{if(!W0(d))return;l=!1;let v=e(a,d);typeof v=="function"&&(u=v,a.addEventListener("pointerleave",p,i))};a.addEventListener("pointerenter",g,i),a.addEventListener("pointerdown",h,i)}),n}var Js=(t,e)=>e?t===e?!0:Js(t,e.parentElement):!1;var Po=t=>t.pointerType==="mouse"?typeof t.button!="number"||t.button<=0:t.isPrimary!==!1;var G0=new Set(["BUTTON","INPUT","SELECT","TEXTAREA","A"]);function $s(t){return G0.has(t.tagName)||t.isContentEditable===!0}var U0=new Set(["INPUT","SELECT","TEXTAREA"]);function el(t){return U0.has(t.tagName)||t.isContentEditable===!0}var hr=new WeakSet;function bm(t){return e=>{e.key==="Enter"&&t(e)}}function tl(t,e){t.dispatchEvent(new PointerEvent("pointer"+e,{isPrimary:!0,bubbles:!0}))}var Tm=(t,e)=>{let o=t.currentTarget;if(!o)return;let r=bm(()=>{if(hr.has(o))return;tl(o,"down");let i=bm(()=>{tl(o,"up")}),n=()=>tl(o,"cancel");o.addEventListener("keyup",i,e),o.addEventListener("blur",n,e)});o.addEventListener("keydown",r,e),o.addEventListener("blur",()=>o.removeEventListener("keydown",r),e)};function Em(t){return Po(t)&&!Gn()}var Sm=new WeakSet;function ol(t,e,o={}){let[r,i,n]=Un(t,o),a=s=>{let l=s.currentTarget;if(!Em(s)||Sm.has(s))return;hr.add(l),o.stopPropagation&&Sm.add(s);let u=e(l,s),c={...i,capture:!0},m=(p,g)=>{window.removeEventListener("pointerup",f,c),window.removeEventListener("pointercancel",h,c),hr.has(l)&&hr.delete(l),Em(p)&&typeof u=="function"&&u(p,{success:g})},f=p=>{m(p,l===window||l===document||o.useGlobalTarget||Js(l,p.target))},h=p=>{m(p,!1)};window.addEventListener("pointerup",f,c),window.addEventListener("pointercancel",h,c)};return r.forEach(s=>{(o.useGlobalTarget?window:s).addEventListener("pointerdown",a,i),at(s)&&(s.addEventListener("focus",u=>Tm(u,i)),!$s(s)&&!s.hasAttribute("tabindex")&&(s.tabIndex=0))}),n}var jn=new WeakMap,Kn,wm=(t,e,o)=>(r,i)=>i&&i[0]?i[0][t+"Size"]:Ie(r)&&"getBBox"in r?r.getBBox()[e]:r[o],j0=wm("inline","width","offsetWidth"),K0=wm("block","height","offsetHeight");function X0({target:t,borderBoxSize:e}){jn.get(t)?.forEach(o=>{o(t,{get width(){return j0(t,e)},get height(){return K0(t,e)}})})}function _0(t){t.forEach(X0)}function q0(){typeof ResizeObserver>"u"||(Kn=new ResizeObserver(_0))}function Mm(t,e){Kn||q0();let o=Mo(t);return o.forEach(r=>{let i=jn.get(r);i||(i=new Set,jn.set(r,i)),i.add(e),Kn?.observe(r)}),()=>{o.forEach(r=>{let i=jn.get(r);i?.delete(e),i?.size||Kn?.unobserve(r)})}}var Xn=new Set,vr;function Y0(){vr=()=>{let t={get width(){return window.innerWidth},get height(){return window.innerHeight}};Xn.forEach(e=>e(t))},window.addEventListener("resize",vr)}function Rm(t){return Xn.add(t),vr||Y0(),()=>{Xn.delete(t),!Xn.size&&typeof vr=="function"&&(window.removeEventListener("resize",vr),vr=void 0)}}function _n(t,e){return typeof t=="function"?Rm(t):Mm(t,e)}var Co={value:null,addProjectionMetrics:null};function Am(t){return Ie(t)&&t.tagName==="svg"}var rl=t=>typeof t=="number"?t:parseFloat(t);var il=()=>({translate:0,scale:1,origin:0,originPoint:0}),qt=()=>({x:il(),y:il()}),nl=()=>({min:0,max:0}),q=()=>({x:nl(),y:nl()});var xi=new WeakMap;function wt(t){return t!==null&&typeof t=="object"&&typeof t.start=="function"}function Mt(t){return typeof t=="string"||Array.isArray(t)}var qn=["animate","whileInView","whileFocus","whileHover","whileTap","whileDrag","exit"],al=["initial",...qn];function Yt(t){if(wt(t.animate))return!0;for(let e=0;e<al.length;e++)if(Mt(t[al[e]]))return!0;return!1}function yi(t){return!!(Yt(t)||t.variants)}function Pm(t,e,o){for(let r in e){let i=e[r],n=o[r];if(I(i))t.addValue(r,i);else if(I(n))t.addValue(r,ge(i,{owner:t}));else if(n!==i)if(t.hasValue(r)){let a=t.getValue(r);a.liveStyle===!0?a.jump(i):a.hasAnimated||a.set(i)}else{let a=t.getStaticValue(r);t.addValue(r,ge(a!==void 0?a:i,{owner:t}))}}for(let r in o)e[r]===void 0&&t.removeValue(r);return e}var Qt={current:null},Do={current:!1};var Q0=typeof window<"u";function bi(){if(Do.current=!0,!!Q0)if(window.matchMedia){let t=window.matchMedia("(prefers-reduced-motion)"),e=()=>Qt.current=t.matches;t.addEventListener("change",e),e()}else Qt.current=!1}var Cm=["AnimationStart","AnimationComplete","Update","BeforeLayoutMeasure","LayoutMeasure","LayoutAnimationStart","LayoutAnimationComplete"],Yn={};function Ei(t){Yn=t}function sl(){return Yn}var Ti=class{scrapeMotionValuesFromProps(e,o,r){return{}}constructor({parent:e,props:o,presenceContext:r,reducedMotionConfig:i,skipAnimations:n,blockInitialAnimation:a,visualState:s},l={}){this.current=null,this.children=new Set,this.isVariantNode=!1,this.isControllingVariants=!1,this.shouldReduceMotion=null,this.shouldSkipAnimations=!1,this.values=new Map,this.KeyframeResolver=Xt,this.features={},this.valueSubscriptions=new Map,this.prevMotionValues={},this.hasBeenMounted=!1,this.events={},this.propEventSubscriptions={},this.notifyUpdate=()=>this.notify("Update",this.latestValues),this.render=()=>{this.current&&(this.triggerBuild(),this.renderInstance(this.current,this.renderState,this.props.style,this.projection))},this.renderScheduledAt=0,this.scheduleRender=()=>{let h=K.now();this.renderScheduledAt<h&&(this.renderScheduledAt=h,V.render(this.render,!1,!0))};let{latestValues:u,renderState:c}=s;this.latestValues=u,this.baseTarget={...u},this.initialValues=o.initial?{...u}:{},this.renderState=c,this.parent=e,this.props=o,this.presenceContext=r,this.depth=e?e.depth+1:0,this.reducedMotionConfig=i,this.skipAnimationsConfig=n,this.options=l,this.blockInitialAnimation=!!a,this.isControllingVariants=Yt(o),this.isVariantNode=yi(o),this.isVariantNode&&(this.variantChildren=new Set),this.manuallyAnimateOnMount=!!(e&&e.current);let{willChange:m,...f}=this.scrapeMotionValuesFromProps(o,{},this);for(let h in f){let p=f[h];u[h]!==void 0&&I(p)&&p.set(u[h])}}mount(e){if(this.hasBeenMounted)for(let o in this.initialValues)this.values.get(o)?.jump(this.initialValues[o]),this.latestValues[o]=this.initialValues[o];if(this.current=e,xi.set(e,this),this.projection&&!this.projection.instance&&this.projection.mount(e),this.isVariantNode&&!this.isControllingVariants){let o=this;do o=o.props.inherit!==!1&&o.parent;while(o&&!o.isVariantNode);if(o){let{variantChildren:r}=o;r.add(this),this.removeFromVariantTree=()=>r.delete(this)}}this.values.forEach((o,r)=>this.bindToMotionValue(r,o)),this.reducedMotionConfig==="never"?this.shouldReduceMotion=!1:this.reducedMotionConfig==="always"?this.shouldReduceMotion=!0:(Do.current||bi(),this.shouldReduceMotion=Qt.current),this.shouldSkipAnimations=this.skipAnimationsConfig??!1,this.parent?.addChild(this),this.update(this.props,this.presenceContext),this.hasBeenMounted=!0}unmount(){this.projection&&this.projection.unmount(),we(this.notifyUpdate),we(this.render),this.valueSubscriptions.forEach(e=>e()),this.valueSubscriptions.clear(),this.removeFromVariantTree&&this.removeFromVariantTree(),this.parent?.removeChild(this);for(let e in this.events)this.events[e].clear();for(let e in this.features){let o=this.features[e];o&&(o.unmount(),o.isMounted=!1)}this.current=null}addChild(e){this.children.add(e),this.enteringChildren??(this.enteringChildren=new Set),this.enteringChildren.add(e)}removeChild(e){this.children.delete(e),this.enteringChildren&&this.enteringChildren.delete(e)}bindToMotionValue(e,o){if(this.valueSubscriptions.has(e)&&this.valueSubscriptions.get(e)(),o.accelerate&&si.has(e)&&this.current instanceof HTMLElement){let{factory:a,keyframes:s,times:l,ease:u,duration:c}=o.accelerate,m=new lr({element:this.current,name:e,keyframes:s,times:l,ease:u,duration:Z(c)}),f=a(m);this.valueSubscriptions.set(e,()=>{f(),m.cancel()});return}let r=oe.has(e);r&&this.onBindTransform&&this.onBindTransform();let i=o.on("change",a=>{this.latestValues[e]=a,this.props.onUpdate&&V.preRender(this.notifyUpdate),r&&this.projection&&(this.projection.isTransformDirty=!0),this.scheduleRender()}),n;typeof window<"u"&&window.MotionCheckAppearSync&&(n=window.MotionCheckAppearSync(this,e,o)),this.valueSubscriptions.set(e,()=>{i(),n&&n()})}sortNodePosition(e){return!this.current||!e.current||!this.sortInstanceNodePosition||this.type!==e.type?0:this.sortInstanceNodePosition(this.current,e.current)}updateFeatures(){let e="animation";for(e in Yn){let o=Yn[e];if(!o)continue;let{isEnabled:r,Feature:i}=o;if(!this.features[e]&&i&&r(this.props)&&(this.features[e]=new i(this)),this.features[e]){let n=this.features[e];n.isMounted?n.update():(n.mount(),n.isMounted=!0)}}}triggerBuild(){this.build(this.renderState,this.latestValues,this.props)}measureViewportBox(){return this.current?this.measureInstanceViewportBox(this.current,this.props):q()}getStaticValue(e){return this.latestValues[e]}setStaticValue(e,o){this.latestValues[e]=o}update(e,o){(e.transformTemplate||this.props.transformTemplate)&&this.scheduleRender(),this.prevProps=this.props,this.props=e,this.prevPresenceContext=this.presenceContext,this.presenceContext=o;for(let r=0;r<Cm.length;r++){let i=Cm[r];this.propEventSubscriptions[i]&&(this.propEventSubscriptions[i](),delete this.propEventSubscriptions[i]);let n="on"+i,a=e[n];a&&(this.propEventSubscriptions[i]=this.on(i,a))}this.prevMotionValues=Pm(this,this.scrapeMotionValuesFromProps(e,this.prevProps||{},this),this.prevMotionValues),this.handleChildMotionValue&&this.handleChildMotionValue()}getProps(){return this.props}getVariant(e){return this.props.variants?this.props.variants[e]:void 0}getDefaultTransition(){return this.props.transition}getTransformPagePoint(){return this.props.transformPagePoint}addValue(e,o){let r=this.values.get(e);if(o!==r){r&&this.removeValue(e),this.bindToMotionValue(e,o),this.values.set(e,o);let i=o.get();i!==void 0&&(this.latestValues[e]=i)}}removeValue(e){this.values.delete(e);let o=this.valueSubscriptions.get(e);o&&(o(),this.valueSubscriptions.delete(e)),delete this.latestValues[e],this.removeValueFromRenderState(e,this.renderState)}hasValue(e){return this.values.has(e)}getValue(e,o){if(this.props.values&&this.props.values[e])return this.props.values[e];let r=this.values.get(e);return r===void 0&&o!==void 0&&(r=ge(o??this.getDefaultValue?.(e),{owner:this}),this.addValue(e,r)),r}readValue(e,o){let r=this.latestValues[e]!==void 0||!this.current?this.latestValues[e]:this.getBaseTargetFromProps(this.props,e)??this.readValueFromInstance(this.current,e,this.options);return r!=null&&(typeof r=="string"&&(ho(r)||go(r))?r=parseFloat(r):typeof r!="number"&&!te.test(r)&&te.test(o)&&(r=sr(e,o)),this.setBaseTarget(e,I(r)?r.get():r)),I(r)?r.get():r}setBaseTarget(e,o){this.baseTarget[e]=o}on(e,o){return this.events[e]||(this.events[e]=new tt),this.events[e].add(o)}notify(e,...o){this.events[e]&&this.events[e].notify(...o)}scheduleRenderMicrotask(){Ao.render(this.render)}};var gr=class extends Ti{constructor(){super(...arguments),this.KeyframeResolver=fr}sortInstanceNodePosition(e,o){return e.compareDocumentPosition(o)&2?1:-1}getBaseTargetFromProps(e,o){let r=e.style;return r?r[o]:void 0}removeValueFromRenderState(e,{vars:o,style:r}){delete o[e],delete r[e]}handleChildMotionValue(){this.childSubscription&&(this.childSubscription(),delete this.childSubscription);let{children:e}=this.props;I(e)&&(this.childSubscription=e.on("change",o=>{this.current&&(this.current.textContent=`${o}`)}))}};var se=class{constructor(e){this.isMounted=!1,this.node=e}update(){}};function Qn(t,{style:e,vars:o},r,i){let n=t.style,a;for(a in e)n[a]=e[a];i?.applyProjectionStyles(n,r);for(a in o)n.setProperty(a,o[a])}var Lo={};function Si(t,{layout:e,layoutId:o}){return oe.has(t)||t.startsWith("origin")||(e||o!==void 0)&&(!!Lo[t]||t==="opacity")}function Vo(t,e,o){let r=t.style,i=e?.style,n={};if(!r)return n;for(let a in r)(I(r[a])||i&&I(i[a])||Si(a,t)||o?.getValue(a)?.liveStyle!==void 0)&&(n[a]=r[a]);return n}function Z0(t){return window.getComputedStyle(t)}var wi=class extends gr{constructor(){super(...arguments),this.type="html",this.renderInstance=Qn}mount(e){ae(!!e.style,"motion.create() components must forward their ref to a HTML or SVG element","custom-component-ref"),super.mount(e)}readValueFromInstance(e,o){if(oe.has(o))return this.projection?.isProjecting?To(o):wn(e,o);{let r=Z0(e),i=(pn(o)?r.getPropertyValue(o):r[o])||0;return typeof i=="string"?i.trim():i}}measureInstanceViewportBox(e,{transformPagePoint:o}){return dr(e,o)}build(e,o,r){Ro(e,o,r.transformTemplate)}scrapeMotionValuesFromProps(e,o,r){return Vo(e,o,r)}};var Zn=new Set(["baseFrequency","diffuseConstant","kernelMatrix","kernelUnitLength","keySplines","keyTimes","limitingConeAngle","markerHeight","markerWidth","numOctaves","targetX","targetY","surfaceScale","specularConstant","specularExponent","stdDeviation","tableValues","viewBox","gradientTransform","pathLength","startOffset","textLength","lengthAdjust"]);var Mi=t=>typeof t=="string"&&t.toLowerCase()==="svg";function Dm(t,e,o,r){Qn(t,e,void 0,r);for(let i in e.attrs)t.setAttribute(Zn.has(i)?i:qe(i),e.attrs[i])}function Ri(t,e,o){let r=Vo(t,e,o);for(let i in t)if(I(t[i])||I(e[i])){let n=De.indexOf(i)!==-1?"attr"+i.charAt(0).toUpperCase()+i.substring(1):i;r[n]=t[i]}return r}var Ai=class extends gr{constructor(){super(...arguments),this.type="svg",this.isSVGTag=!1,this.measureInstanceViewportBox=q}getBaseTargetFromProps(e,o){return oe.has(o)?super.getBaseTargetFromProps(e,o)??To(o):e[o]}getDefaultValue(e){return oe.has(e)?this.latestValues[e]??To(e):void 0}readValueFromInstance(e,o){if(oe.has(o)){let r=En(o);return r&&r.default||0}if(pi.includes(o)){let i=getComputedStyle(e)[o];if(typeof i=="string"&&i)return i.trim()}return o=Zn.has(o)?o:qe(o),e.getAttribute(o)}scrapeMotionValuesFromProps(e,o,r){return Ri(e,o,r)}build(e,o,r){di(e,o,this.isSVGTag,r.transformTemplate,r.style)}renderInstance(e,o,r,i){Dm(e,o,r,i)}mount(e){this.isSVGTag=Mi(e.tagName),super.mount(e)}};function ll(t,e){if(!Array.isArray(e))return!1;let o=e.length;if(o!==t.length)return!1;for(let r=0;r<o;r++)if(e[r]!==t[r])return!1;return!0}var J0=[...qn].reverse();function ul(t){let e=s=>Promise.all(s.map(({animation:l,options:u})=>tm(t,l,u))),o=Lm(),r=!0,i=!1;function n(s){let{props:l,parent:u,manuallyAnimateOnMount:c}=t,m=r||i,f=[],h=new Set,p={},g=1/0,d=t;do d=d.props.inherit!==!1&&d.parent;while(d&&!d.isControllingVariants);if(J0.forEach((x,y)=>{let T=o[x],S=l[x],w=d&&d.props[x],b=S!==void 0?S:Mt(w)||w===!1?w:void 0,E=Mt(b),R=x===s?T.isActive:null;R===!1&&(g=y);let C=E&&S===void 0&&!(m&&c);if(T.protectedKeys={...p},!T.isActive&&R===null||!b&&!T.prevProp||wt(b)||typeof b=="boolean")return;if(x==="exit"&&T.isActive&&R!==!0){p={...p,...T.prevResolvedValues};return}let O=Vm(T.prevProp,b),G=O||E&&(R&&!C||y>g),k=!1,B=Array.isArray(b)?b:[b],Q={};if(R!==!1)for(let z of B){let{transition:U,transitionEnd:ye,...He}=Le(t,z,Hn(t,x))||{};Q={...Q,...He,...ye}}let{prevResolvedValues:pe}=T;for(let z in{...pe,...Q}){if(z in p)continue;let U=Q[z],ye=pe[z],He=Array.isArray(U)&&Array.isArray(ye)?!ll(U,ye)||O:U!==ye;if(He&&U==null)h.add(z);else if(He||U!==void 0&&h.has(z)){G=!0,h.delete(z)&&(k=!0),T.needsAnimating[z]=!0;let io=t.getValue(z);io&&(io.liveStyle=!1)}else T.protectedKeys[z]=!0}if(T.prevProp=b,T.prevResolvedValues=Q,T.isActive&&(p={...p,...Q}),G&&(!(C&&O)||k))for(let z of B){let U={type:x};if(typeof z=="string"&&m&&c&&u?.enteringChildren){let ye=Le(u,z)?.transition?.delayChildren;U.delay=Ln(u.enteringChildren,t,ye)}f.push({animation:z,options:U})}}),h.size){let{initial:x}=l,y={},T=typeof x!="boolean"&&Le(t,Array.isArray(x)?x[0]:x,t.presenceContext?.custom);T&&T.transition&&(y.transition=T.transition),h.forEach(S=>{let w=t.getValue(S);w&&(w.liveStyle=!0);let b=T&&!Array.isArray(x)?T[S]:void 0,E=t.getBaseTargetFromProps(l,S);y[S]=(b!==void 0?b:E!==void 0&&!I(E)?E:t.initialValues[S]===void 0?t.baseTarget[S]:void 0)??null}),f.push({animation:y})}let v=m&&t.blockInitialAnimation||r&&!c&&(l.initial===!1||l.initial===l.animate);return r=i=!1,!v&&f.length?e(f):Promise.resolve()}function a(s,l){if(o[s].isActive===l)return Promise.resolve();t.variantChildren?.forEach(c=>c.animationState?.setActive(s,l)),o[s].isActive=l;let u=n(s);for(let c in o)o[c].protectedKeys={};return u}return{animateChanges:n,setActive:a,setAnimateFunction:s=>{e=s(t)},getState:()=>o,reset:()=>{o=Lm(),i=!0}}}function Vm(t,e){return typeof e=="string"?e!==t:Array.isArray(e)?!ll(e,t):!1}function Lm(){let t={};for(let e of qn)t[e]={isActive:e==="animate",protectedKeys:{},needsAnimating:{},prevResolvedValues:{}};return t}function Jn(t,e){t.min=e.min,t.max=e.max}function Ue(t,e){Jn(t.x,e.x),Jn(t.y,e.y)}function cl(t,e){t.translate=e.translate,t.scale=e.scale,t.originPoint=e.originPoint,t.origin=e.origin}var Hm=1e-4,$0=1-Hm,ev=1+Hm,Om=.01,tv=0-Om,ov=0+Om;function re(t){return t.max-t.min}function dl(t,e,o){return Math.abs(t-e)<=o}function ml(t,e,o,r=.5){t.origin=r,t.originPoint=H(e.min,e.max,t.origin),t.scale=re(o)/re(e),t.translate=H(o.min,o.max,t.origin)-t.originPoint,(t.scale>=$0&&t.scale<=ev||isNaN(t.scale))&&(t.scale=1),(t.translate>=tv&&t.translate<=ov||isNaN(t.translate))&&(t.translate=0)}function Ho(t,e,o,r){ml(t.x,e.x,o.x,r?r.originX:void 0),ml(t.y,e.y,o.y,r?r.originY:void 0)}function fl(t,e,o,r=0){let i=r?H(o.min,o.max,r):o.min;t.min=i+e.min,t.max=t.min+re(e)}function hl(t,e,o,r){fl(t.x,e.x,o.x,r?.x),fl(t.y,e.y,o.y,r?.y)}function pl(t,e,o,r=0){let i=r?H(o.min,o.max,r):o.min;t.min=e.min-i,t.max=t.min+re(e)}function xr(t,e,o,r){pl(t.x,e.x,o.x,r?.x),pl(t.y,e.y,o.y,r?.y)}function Bm(t,e,o,r,i){return t-=e,t=vi(t,1/o,r),i!==void 0&&(t=vi(t,1/i,r)),t}function rv(t,e=0,o=1,r=.5,i,n=t,a=t){if(he.test(e)&&(e=parseFloat(e),e=H(a.min,a.max,e/100)-a.min),typeof e!="number")return;let s=H(n.min,n.max,r);t===n&&(s-=e),t.min=Bm(t.min,e,o,s,i),t.max=Bm(t.max,e,o,s,i)}function Fm(t,e,[o,r,i],n,a){rv(t,e[o],e[r],e[i],e.scale,n,a)}var iv=["x","scaleX","originX"],nv=["y","scaleY","originY"];function vl(t,e,o,r){Fm(t.x,e,iv,o?o.x:void 0,r?r.x:void 0),Fm(t.y,e,nv,o?o.y:void 0,r?r.y:void 0)}function km(t){return t.translate===0&&t.scale===1}function gl(t){return km(t.x)&&km(t.y)}function Nm(t,e){return t.min===e.min&&t.max===e.max}function Im(t,e){return Nm(t.x,e.x)&&Nm(t.y,e.y)}function zm(t,e){return Math.round(t.min)===Math.round(e.min)&&Math.round(t.max)===Math.round(e.max)}function xl(t,e){return zm(t.x,e.x)&&zm(t.y,e.y)}function yl(t){return re(t.x)/re(t.y)}function bl(t,e){return t.translate===e.translate&&t.scale===e.scale&&t.originPoint===e.originPoint}function Ve(t){return[t("x"),t("y")]}function Wm(t,e){return e.max===e.min?0:t/(e.max-e.min)*100}var yr={correct:(t,e)=>{if(!e.target)return t;if(typeof t=="string")if(P.test(t))t=parseFloat(t);else return t;let o=Wm(t,e.target.x),r=Wm(t,e.target.y);return`${o}% ${r}%`}};var Gm={correct:(t,{treeScale:e,projectionDelta:o})=>{let r=t,i=te.parse(t);if(i.length>5)return r;let n=te.createTransformer(t),a=typeof i[0]!="number"?1:0,s=o.x.scale*e.x,l=o.y.scale*e.y;i[0+a]/=s,i[1+a]/=l;let u=H(s,l,.5);return typeof i[2+a]=="number"&&(i[2+a]/=u),typeof i[3+a]=="number"&&(i[3+a]/=u),n(i)}};function Um(t,e,o){let r="",i=t.x.translate/e.x,n=t.y.translate/e.y,a=o?.z||0;if((i||n||a)&&(r=`translate3d(${i}px, ${n}px, ${a}px) `),(e.x!==1||e.y!==1)&&(r+=`scale(${1/e.x}, ${1/e.y}) `),o){let{transformPerspective:u,rotate:c,pathRotation:m,rotateX:f,rotateY:h,skewX:p,skewY:g}=o;u&&(r=`perspective(${u}px) ${r}`),c&&(r+=`rotate(${c}deg) `),m&&(r+=`rotate(${m}deg) `),f&&(r+=`rotateX(${f}deg) `),h&&(r+=`rotateY(${h}deg) `),p&&(r+=`skewX(${p}deg) `),g&&(r+=`skewY(${g}deg) `)}let s=t.x.scale*e.x,l=t.y.scale*e.y;return(s!==1||l!==1)&&(r+=`scale(${s}, ${l})`),r||"none"}var av=mi.length,jm=t=>typeof t=="number"||P.test(t);function Xm(t,e,o,r,i,n){i?(t.opacity=H(0,o.opacity??1,sv(r)),t.opacityExit=H(e.opacity??1,0,lv(r))):n&&(t.opacity=H(e.opacity??1,o.opacity??1,r));for(let a=0;a<av;a++){let s=mi[a],l=Km(e,s),u=Km(o,s);if(l===void 0&&u===void 0)continue;l||(l=0),u||(u=0),l===0||u===0||jm(l)===jm(u)?(t[s]=Math.max(H(rl(l),rl(u),r),0),(he.test(u)||he.test(l))&&(t[s]+="%")):t[s]=u}(e.rotate||o.rotate)&&(t.rotate=H(e.rotate||0,o.rotate||0,r))}function Km(t,e){return t[e]!==void 0?t[e]:t.borderRadius}var sv=_m(0,.5,Ur),lv=_m(.5,.95,ee);function _m(t,e,o){return r=>r<t?0:r>e?1:o(Ne(t,e,r))}function Pi(t,e,o){let r=I(t)?t:ge(t);return r.start(Et("",r,e,o)),r.animation}function st(t,e,o,r={passive:!0}){return t.addEventListener(e,o,r),()=>t.removeEventListener(e,o,r)}var qm=(t,e)=>t.depth-e.depth;var $n=class{constructor(){this.children=[],this.isDirty=!1}add(e){po(this.children,e),this.isDirty=!0}remove(e){Se(this.children,e),this.isDirty=!0}forEach(e){this.isDirty&&this.children.sort(qm),this.isDirty=!1,this.children.forEach(e)}};function Ym(t,e){let o=K.now(),r=({timestamp:i})=>{let n=i-o;n>=e&&(we(r),t(n-e))};return V.setup(r,!0),()=>we(r)}function Oo(t){return I(t)?t.get():t}var ea=class{constructor(){this.members=[]}add(e){po(this.members,e);for(let o=this.members.length-1;o>=0;o--){let r=this.members[o];if(r===e||r===this.lead||r===this.prevLead)continue;let i=r.instance;(!i||i.isConnected===!1)&&!r.snapshot&&(Se(this.members,r),r.unmount())}e.scheduleRender()}remove(e){if(Se(this.members,e),e===this.prevLead&&(this.prevLead=void 0),e===this.lead){let o=this.members[this.members.length-1];o&&this.promote(o)}}relegate(e){for(let o=this.members.indexOf(e)-1;o>=0;o--){let r=this.members[o];if(r.isPresent!==!1&&r.instance?.isConnected!==!1)return this.promote(r),!0}return!1}promote(e,o){let r=this.lead;if(e!==r&&(this.prevLead=r,this.lead=e,e.show(),r)){r.updateSnapshot(),e.scheduleRender();let{layoutDependency:i}=r.options,{layoutDependency:n}=e.options;(i===void 0||i!==n)&&(e.resumeFrom=r,o&&(r.preserveOpacity=!0),r.snapshot&&(e.snapshot=r.snapshot,e.snapshot.latestValues=r.animationValues||r.latestValues),e.root?.isUpdating&&(e.isLayoutDirty=!0)),e.options.crossfade===!1&&r.hide()}}exitAnimationComplete(){this.members.forEach(e=>{e.options.onExitComplete?.(),e.resumingFrom?.options.onExitComplete?.()})}scheduleRender(){this.members.forEach(e=>e.instance&&e.scheduleRender(!1))}removeLeadSnapshot(){this.lead?.snapshot&&(this.lead.snapshot=void 0)}};var Qm={borderRadius:{...yr,applyTo:[...mi]},borderTopLeftRadius:yr,borderTopRightRadius:yr,borderBottomLeftRadius:yr,borderBottomRightRadius:yr,boxShadow:Gm};var Bo={hasAnimatedSinceResize:!0,hasEverUpdated:!1};Object.assign(Lo,{...Qm,...Lo});var Fo={nodes:0,calculatedTargetDeltas:0,calculatedProjections:0},Tl=["","X","Y","Z"],uv=1e3,cv=0;function El(t,e,o,r){let{latestValues:i}=e;i[t]&&(o[t]=i[t],e.setStaticValue(t,0),r&&(r[t]=0))}function af(t){if(t.hasCheckedOptimisedAppear=!0,t.root===t)return;let{visualElement:e}=t.options;if(!e)return;let o=On(e);if(window.MotionHasOptimisedAnimation(o,"transform")){let{layout:i,layoutId:n}=t.options;window.MotionCancelOptimisedAnimation(o,"transform",V,!(i||n))}let{parent:r}=t;r&&!r.hasCheckedOptimisedAppear&&af(r)}function ta({attachResizeListener:t,defaultParent:e,measureScroll:o,checkIsScrollRoot:r,resetTransform:i}){return class{constructor(a={},s=e?.()){this.id=cv++,this.animationId=0,this.animationCommitId=0,this.children=new Set,this.options={},this.isTreeAnimating=!1,this.isAnimationBlocked=!1,this.isLayoutDirty=!1,this.isProjectionDirty=!1,this.isSharedProjectionDirty=!1,this.isTransformDirty=!1,this.updateManuallyBlocked=!1,this.updateBlockedByResize=!1,this.isUpdating=!1,this.isSVG=!1,this.needsReset=!1,this.shouldResetTransform=!1,this.hasCheckedOptimisedAppear=!1,this.treeScale={x:1,y:1},this.eventHandlers=new Map,this.hasTreeAnimated=!1,this.updateScheduled=!1,this.scheduleUpdate=()=>this.update(),this.projectionUpdateScheduled=!1,this.checkUpdateFailed=()=>{this.isUpdating&&(this.isUpdating=!1,this.clearAllSnapshots())},this.updateProjection=()=>{this.projectionUpdateScheduled=!1,Co.value&&(Fo.nodes=Fo.calculatedTargetDeltas=Fo.calculatedProjections=0),this.nodes.forEach(pv),this.nodes.forEach(bv),this.nodes.forEach(Tv),this.nodes.forEach(dv),Co.addProjectionMetrics&&Co.addProjectionMetrics(Fo)},this.resolvedRelativeTargetAt=0,this.hasProjected=!1,this.isVisible=!0,this.animationProgress=0,this.sharedNodes=new Map,this.latestValues=a,this.root=s?s.root||s:this,this.path=s?[...s.path,s]:[],this.parent=s,this.depth=s?s.depth+1:0;for(let l=0;l<this.path.length;l++)this.path[l].shouldResetTransform=!0;this.root===this&&(this.nodes=new $n)}addEventListener(a,s){return this.eventHandlers.has(a)||this.eventHandlers.set(a,new tt),this.eventHandlers.get(a).add(s)}notifyListeners(a,...s){let l=this.eventHandlers.get(a);l&&l.notify(...s)}hasListeners(a){return this.eventHandlers.has(a)}mount(a){if(this.instance)return;this.isSVG=Ie(a)&&!Am(a),this.instance=a;let{layoutId:s,layout:l,visualElement:u}=this.options;if(u&&!u.current&&u.mount(a),this.root.nodes.add(this),this.parent&&this.parent.children.add(this),this.root.hasTreeAnimated&&(l||s)&&(this.isLayoutDirty=!0),t){let c,m=0,f=()=>this.root.updateBlockedByResize=!1;V.read(()=>{m=window.innerWidth}),t(a,()=>{let h=window.innerWidth;h!==m&&(m=h,this.root.updateBlockedByResize=!0,c&&c(),c=Ym(f,250),Bo.hasAnimatedSinceResize&&(Bo.hasAnimatedSinceResize=!1,this.nodes.forEach($m)))})}s&&this.root.registerSharedNode(s,this),this.options.animate!==!1&&u&&(s||l)&&this.addEventListener("didUpdate",({delta:c,hasLayoutChanged:m,hasRelativeLayoutChanged:f,layout:h})=>{if(this.isTreeAnimationBlocked()){this.target=void 0,this.relativeTarget=void 0;return}let p=this.options.transition||u.getDefaultTransition()||Rv,{onLayoutAnimationStart:g,onLayoutAnimationComplete:d}=u.getProps(),v=!this.targetLayout||!xl(this.targetLayout,h),x=!m&&f;if(this.options.layoutRoot||this.resumeFrom||x||m&&(v||!this.currentAnimation)){this.resumeFrom&&(this.resumingFrom=this.resumeFrom,this.resumingFrom.resumingFrom=void 0);let y={...ur(p,"layout"),onPlay:g,onComplete:d};(u.shouldReduceMotion||this.options.layoutRoot)&&(y.delay=0,y.type=!1),this.startAnimation(y),this.setAnimationOrigin(c,x,y.path)}else m||$m(this),this.isLead()&&this.options.onExitComplete&&this.options.onExitComplete();this.targetLayout=h})}unmount(){this.options.layoutId&&this.willUpdate(),this.root.nodes.remove(this);let a=this.getStack();a&&a.remove(this),this.parent&&this.parent.children.delete(this),this.instance=void 0,this.eventHandlers.clear(),we(this.updateProjection)}blockUpdate(){this.updateManuallyBlocked=!0}unblockUpdate(){this.updateManuallyBlocked=!1}isUpdateBlocked(){return this.updateManuallyBlocked||this.updateBlockedByResize}isTreeAnimationBlocked(){return this.isAnimationBlocked||this.parent&&this.parent.isTreeAnimationBlocked()||!1}startUpdate(){this.isUpdateBlocked()||(this.isUpdating=!0,this.nodes&&this.nodes.forEach(Ev),this.animationId++)}getTransformTemplate(){let{visualElement:a}=this.options;return a&&a.getProps().transformTemplate}willUpdate(a=!0){if(this.root.hasTreeAnimated=!0,this.root.isUpdateBlocked()){this.options.onExitComplete&&this.options.onExitComplete();return}if(window.MotionCancelOptimisedAnimation&&!this.hasCheckedOptimisedAppear&&af(this),!this.root.isUpdating&&this.root.startUpdate(),this.isLayoutDirty)return;this.isLayoutDirty=!0;for(let c=0;c<this.path.length;c++){let m=this.path[c];m.shouldResetTransform=!0,(typeof m.latestValues.x=="string"||typeof m.latestValues.y=="string")&&(m.isLayoutDirty=!0),m.updateScroll("snapshot"),m.options.layoutRoot&&m.willUpdate(!1)}let{layoutId:s,layout:l}=this.options;if(s===void 0&&!l)return;let u=this.getTransformTemplate();this.prevTransformTemplateValue=u?u(this.latestValues,""):void 0,this.updateSnapshot(),a&&this.notifyListeners("willUpdate")}update(){if(this.updateScheduled=!1,this.isUpdateBlocked()){let l=this.updateBlockedByResize;this.unblockUpdate(),this.updateBlockedByResize=!1,this.clearAllSnapshots(),l&&this.nodes.forEach(vv),this.nodes.forEach(Zm);return}if(this.animationId<=this.animationCommitId){this.nodes.forEach(Jm);return}this.animationCommitId=this.animationId,this.isUpdating?(this.isUpdating=!1,this.nodes.forEach(gv),this.nodes.forEach(xv),this.nodes.forEach(yv),this.nodes.forEach(mv),this.nodes.forEach(fv)):this.nodes.forEach(Jm),this.clearAllSnapshots();let s=K.now();_.delta=ne(0,1e3/60,s-_.timestamp),_.timestamp=s,_.isProcessing=!0,Jr.update.process(_),Jr.preRender.process(_),Jr.render.process(_),_.isProcessing=!1}didUpdate(){this.updateScheduled||(this.updateScheduled=!0,Ao.read(this.scheduleUpdate))}clearAllSnapshots(){this.nodes.forEach(hv),this.sharedNodes.forEach(Sv)}scheduleUpdateProjection(){this.projectionUpdateScheduled||(this.projectionUpdateScheduled=!0,V.preRender(this.updateProjection,!1,!0))}scheduleCheckAfterUnmount(){V.postRender(()=>{this.isLayoutDirty?this.root.didUpdate():this.root.checkUpdateFailed()})}updateSnapshot(){this.snapshot||!this.instance||(this.snapshot=this.measure(),this.snapshot&&!re(this.snapshot.measuredBox.x)&&!re(this.snapshot.measuredBox.y)&&(this.snapshot=void 0))}updateLayout(){if(!this.instance||(this.updateScroll(),!(this.options.alwaysMeasureLayout&&this.isLead())&&!this.isLayoutDirty))return;if(this.resumeFrom&&!this.resumeFrom.instance)for(let l=0;l<this.path.length;l++)this.path[l].updateScroll();let a=this.layout;this.layout=this.measure(!1),this.layoutCorrected||(this.layoutCorrected=q()),this.isLayoutDirty=!1,this.projectionDelta=void 0,this.notifyListeners("measure",this.layout.layoutBox);let{visualElement:s}=this.options;s&&s.notify("LayoutMeasure",this.layout.layoutBox,a?a.layoutBox:void 0)}updateScroll(a="measure"){let s=!!(this.options.layoutScroll&&this.instance);if(this.scroll&&this.scroll.animationId===this.root.animationId&&this.scroll.phase===a&&(s=!1),s&&this.instance){let l=r(this.instance);this.scroll={animationId:this.root.animationId,phase:a,isRoot:l,offset:o(this.instance),wasRoot:this.scroll?this.scroll.isRoot:l}}}resetTransform(){if(!i)return;let a=this.isLayoutDirty||this.shouldResetTransform||this.options.alwaysMeasureLayout,s=this.projectionDelta&&!gl(this.projectionDelta),l=this.getTransformTemplate(),u=l?l(this.latestValues,""):void 0,c=u!==this.prevTransformTemplateValue;a&&this.instance&&(s||St(this.latestValues)||c)&&(i(this.instance,u),this.shouldResetTransform=!1,this.scheduleRender())}measure(a=!0){let s=this.measurePageBox(),l=this.removeElementScroll(s);return a&&(l=this.removeTransform(l)),Av(l),{animationId:this.root.animationId,measuredBox:s,layoutBox:l,latestValues:{},source:this.id}}measurePageBox(){let{visualElement:a}=this.options;if(!a)return q();let s=a.measureViewportBox();if(!(this.scroll?.wasRoot||this.path.some(Pv))){let{scroll:u}=this.root;u&&(We(s.x,u.offset.x),We(s.y,u.offset.y))}return s}removeElementScroll(a){let s=q();if(Ue(s,a),this.scroll?.wasRoot)return s;for(let l=0;l<this.path.length;l++){let u=this.path[l],{scroll:c,options:m}=u;u!==this.root&&c&&m.layoutScroll&&(c.wasRoot&&Ue(s,a),We(s.x,c.offset.x),We(s.y,c.offset.y))}return s}applyTransform(a,s=!1,l){let u=l||q();Ue(u,a);for(let c=0;c<this.path.length;c++){let m=this.path[c];!s&&m.options.layoutScroll&&m.scroll&&m!==m.root&&(We(u.x,-m.scroll.offset.x),We(u.y,-m.scroll.offset.y)),St(m.latestValues)&&gi(u,m.latestValues,m.layout?.layoutBox)}return St(this.latestValues)&&gi(u,this.latestValues,this.layout?.layoutBox),u}removeTransform(a){let s=q();Ue(s,a);for(let l=0;l<this.path.length;l++){let u=this.path[l];if(!St(u.latestValues))continue;let c;u.instance&&(Wn(u.latestValues)&&u.updateSnapshot(),c=q(),Ue(c,u.measurePageBox())),vl(s,u.latestValues,u.snapshot?.layoutBox,c)}return St(this.latestValues)&&vl(s,this.latestValues),s}setTargetDelta(a){this.targetDelta=a,this.root.scheduleUpdateProjection(),this.isProjectionDirty=!0}setOptions(a){this.options={...this.options,...a,crossfade:a.crossfade!==void 0?a.crossfade:!0}}clearMeasurements(){this.scroll=void 0,this.layout=void 0,this.snapshot=void 0,this.prevTransformTemplateValue=void 0,this.targetDelta=void 0,this.target=void 0,this.isLayoutDirty=!1}forceRelativeParentToResolveTarget(){this.relativeParent&&this.relativeParent.resolvedRelativeTargetAt!==_.timestamp&&this.relativeParent.resolveTargetDelta(!0)}resolveTargetDelta(a=!1){let s=this.getLead();this.isProjectionDirty||(this.isProjectionDirty=s.isProjectionDirty),this.isTransformDirty||(this.isTransformDirty=s.isTransformDirty),this.isSharedProjectionDirty||(this.isSharedProjectionDirty=s.isSharedProjectionDirty);let l=!!this.resumingFrom||this!==s;if(!(a||l&&this.isSharedProjectionDirty||this.isProjectionDirty||this.parent?.isProjectionDirty||this.attemptToResolveRelativeTarget||this.root.updateBlockedByResize))return;let{layout:c,layoutId:m}=this.options;if(!this.layout||!(c||m))return;this.resolvedRelativeTargetAt=_.timestamp;let f=this.getClosestProjectingParent();!this.targetDelta&&!this.relativeTarget&&(this.options.layoutAnchor!==!1&&f&&f.layout?this.createRelativeTarget(f,this.layout.layoutBox,f.layout.layoutBox):this.removeRelativeTarget()),!(!this.relativeTarget&&!this.targetDelta)&&(this.target||(this.target=q(),this.targetWithTransforms=q()),this.relativeTarget&&this.relativeTargetOrigin&&this.relativeParent&&this.relativeParent.target?(this.forceRelativeParentToResolveTarget(),hl(this.target,this.relativeTarget,this.relativeParent.target,this.options.layoutAnchor||void 0)):this.targetDelta?(this.resumingFrom?this.applyTransform(this.layout.layoutBox,!1,this.target):Ue(this.target,this.layout.layoutBox),Ks(this.target,this.targetDelta)):Ue(this.target,this.layout.layoutBox),this.attemptToResolveRelativeTarget&&(this.attemptToResolveRelativeTarget=!1,this.options.layoutAnchor!==!1&&f&&!!f.resumingFrom==!!this.resumingFrom&&!f.options.layoutScroll&&f.target&&this.animationProgress!==1?this.createRelativeTarget(f,this.target,f.target):this.relativeParent=this.relativeTarget=void 0),Co.value&&Fo.calculatedTargetDeltas++)}getClosestProjectingParent(){if(!(!this.parent||Wn(this.parent.latestValues)||Us(this.parent.latestValues)))return this.parent.isProjecting()?this.parent:this.parent.getClosestProjectingParent()}isProjecting(){return!!((this.relativeTarget||this.targetDelta||this.options.layoutRoot)&&this.layout)}createRelativeTarget(a,s,l){this.relativeParent=a,this.forceRelativeParentToResolveTarget(),this.relativeTarget=q(),this.relativeTargetOrigin=q(),xr(this.relativeTargetOrigin,s,l,this.options.layoutAnchor||void 0),Ue(this.relativeTarget,this.relativeTargetOrigin)}removeRelativeTarget(){this.relativeParent=this.relativeTarget=void 0}calcProjection(){let a=this.getLead(),s=!!this.resumingFrom||this!==a,l=!0;if((this.isProjectionDirty||this.parent?.isProjectionDirty)&&(l=!1),s&&(this.isSharedProjectionDirty||this.isTransformDirty)&&(l=!1),this.resolvedRelativeTargetAt===_.timestamp&&(l=!1),l)return;let{layout:u,layoutId:c}=this.options;if(this.isTreeAnimating=!!(this.parent&&this.parent.isTreeAnimating||this.currentAnimation||this.pendingAnimation),this.isTreeAnimating||(this.targetDelta=this.relativeTarget=void 0),!this.layout||!(u||c))return;Ue(this.layoutCorrected,this.layout.layoutBox);let m=this.treeScale.x,f=this.treeScale.y;ym(this.layoutCorrected,this.treeScale,this.path,s),a.layout&&!a.target&&(this.treeScale.x!==1||this.treeScale.y!==1)&&(a.target=a.layout.layoutBox,a.targetWithTransforms=q());let{target:h}=a;if(!h){this.prevProjectionDelta&&(this.createProjectionDeltas(),this.scheduleRender());return}!this.projectionDelta||!this.prevProjectionDelta?this.createProjectionDeltas():(cl(this.prevProjectionDelta.x,this.projectionDelta.x),cl(this.prevProjectionDelta.y,this.projectionDelta.y)),Ho(this.projectionDelta,this.layoutCorrected,h,this.latestValues),(this.treeScale.x!==m||this.treeScale.y!==f||!bl(this.projectionDelta.x,this.prevProjectionDelta.x)||!bl(this.projectionDelta.y,this.prevProjectionDelta.y))&&(this.hasProjected=!0,this.scheduleRender(),this.notifyListeners("projectionUpdate",h)),Co.value&&Fo.calculatedProjections++}hide(){this.isVisible=!1}show(){this.isVisible=!0}scheduleRender(a=!0){if(this.options.visualElement?.scheduleRender(),a){let s=this.getStack();s&&s.scheduleRender()}this.resumingFrom&&!this.resumingFrom.instance&&(this.resumingFrom=void 0)}createProjectionDeltas(){this.prevProjectionDelta=qt(),this.projectionDelta=qt(),this.projectionDeltaWithTransform=qt()}setAnimationOrigin(a,s=!1,l){let u=this.snapshot,c=u?u.latestValues:{},m={...this.latestValues},f=qt();(!this.relativeParent||!this.relativeParent.options.layoutRoot)&&(this.relativeTarget=this.relativeTargetOrigin=void 0),this.attemptToResolveRelativeTarget=!s;let h=q(),p=u?u.source:void 0,g=this.layout?this.layout.source:void 0,d=p!==g,v=this.getStack(),x=!v||v.members.length<=1,y=!!(d&&!x&&this.options.crossfade===!0&&!this.path.some(Mv));this.animationProgress=0;let T,S=l?.interpolateProjection(a);this.mixTargetDelta=w=>{let b=w/1e3,E=S?.(b);E?(f.x.translate=E.x,f.x.scale=H(a.x.scale,1,b),f.x.origin=a.x.origin,f.x.originPoint=a.x.originPoint,f.y.translate=E.y,f.y.scale=H(a.y.scale,1,b),f.y.origin=a.y.origin,f.y.originPoint=a.y.originPoint):(ef(f.x,a.x,b),ef(f.y,a.y,b)),this.setTargetDelta(f),this.relativeTarget&&this.relativeTargetOrigin&&this.layout&&this.relativeParent&&this.relativeParent.layout&&(xr(h,this.layout.layoutBox,this.relativeParent.layout.layoutBox,this.options.layoutAnchor||void 0),wv(this.relativeTarget,this.relativeTargetOrigin,h,b),T&&Im(this.relativeTarget,T)&&(this.isProjectionDirty=!1),T||(T=q()),Ue(T,this.relativeTarget)),d&&(this.animationValues=m,Xm(m,c,this.latestValues,b,y,x)),E&&E.rotate!==void 0&&(this.animationValues||(this.animationValues=m),this.animationValues.pathRotation=E.rotate),this.root.scheduleUpdateProjection(),this.scheduleRender(),this.animationProgress=b},this.mixTargetDelta(this.options.layoutRoot?1e3:0)}startAnimation(a){this.notifyListeners("animationStart"),this.currentAnimation?.stop(),this.resumingFrom?.currentAnimation?.stop(),this.pendingAnimation&&(we(this.pendingAnimation),this.pendingAnimation=void 0),this.pendingAnimation=V.update(()=>{Bo.hasAnimatedSinceResize=!0,this.motionValue||(this.motionValue=ge(0)),this.motionValue.jump(0,!1),this.currentAnimation=Pi(this.motionValue,[0,1e3],{...a,velocity:0,isSync:!0,onUpdate:s=>{this.mixTargetDelta(s),a.onUpdate&&a.onUpdate(s)},onComplete:()=>{a.onComplete&&a.onComplete(),this.completeAnimation()}}),Rc(this.currentAnimation,this),this.resumingFrom&&(this.resumingFrom.currentAnimation=this.currentAnimation),this.pendingAnimation=void 0})}completeAnimation(){this.resumingFrom&&(this.resumingFrom.currentAnimation=void 0,this.resumingFrom.preserveOpacity=void 0);let a=this.getStack();a&&a.exitAnimationComplete(),this.resumingFrom=this.currentAnimation=this.animationValues=void 0,this.notifyListeners("animationComplete")}finishAnimation(){this.currentAnimation&&(this.mixTargetDelta&&this.mixTargetDelta(uv),this.currentAnimation.stop()),this.completeAnimation()}applyTransformsToTarget(){let a=this.getLead(),{targetWithTransforms:s,layout:l,latestValues:u}=a,{target:c}=a;if(!(!s||!c||!l)){if(this!==a&&this.layout&&l&&sf(this.options.animationType,this.layout.layoutBox,l.layoutBox)){c=this.target||q();let m=re(this.layout.layoutBox.x);c.x.min=a.target.x.min,c.x.max=c.x.min+m;let f=re(this.layout.layoutBox.y);c.y.min=a.target.y.min,c.y.max=c.y.min+f}Ue(s,c),gi(s,u),Ho(this.projectionDeltaWithTransform,this.layoutCorrected,s,u)}}registerSharedNode(a,s){this.sharedNodes.has(a)||this.sharedNodes.set(a,new ea),this.sharedNodes.get(a).add(s);let u=s.options.initialPromotionConfig;s.promote({transition:u?u.transition:void 0,preserveFollowOpacity:u&&u.shouldPreserveFollowOpacity?u.shouldPreserveFollowOpacity(s):void 0})}isLead(){let a=this.getStack();return a?a.lead===this:!0}getLead(){let{layoutId:a}=this.options;return a?this.getStack()?.lead||this:this}getPrevLead(){let{layoutId:a}=this.options;return a?this.getStack()?.prevLead:void 0}getStack(){let{layoutId:a}=this.options;if(a)return this.root.sharedNodes.get(a)}promote({needsReset:a,transition:s,preserveFollowOpacity:l}={}){let u=this.getStack();u&&u.promote(this,l),a&&(this.projectionDelta=void 0,this.needsReset=!0),s&&this.setOptions({transition:s})}relegate(){let a=this.getStack();return a?a.relegate(this):!1}resetSkewAndRotation(){let{visualElement:a}=this.options;if(!a)return;let s=!1,{latestValues:l}=a;if((l.z||l.rotate||l.rotateX||l.rotateY||l.rotateZ||l.skewX||l.skewY)&&(s=!0),!s)return;let u={};l.z&&El("z",a,u,this.animationValues);for(let c=0;c<Tl.length;c++)El(`rotate${Tl[c]}`,a,u,this.animationValues),El(`skew${Tl[c]}`,a,u,this.animationValues);a.render();for(let c in u)a.setStaticValue(c,u[c]),this.animationValues&&(this.animationValues[c]=u[c]);a.scheduleRender()}applyProjectionStyles(a,s){if(!this.instance||this.isSVG)return;if(!this.isVisible){a.visibility="hidden";return}let l=this.getTransformTemplate();if(this.needsReset){this.needsReset=!1,a.visibility="",a.opacity="",a.pointerEvents=Oo(s?.pointerEvents)||"",a.transform=l?l(this.latestValues,""):"none";return}let u=this.getLead();if(!this.projectionDelta||!this.layout||!u.target){this.options.layoutId&&(a.opacity=this.latestValues.opacity!==void 0?this.latestValues.opacity:1,a.pointerEvents=Oo(s?.pointerEvents)||""),this.hasProjected&&!St(this.latestValues)&&(a.transform=l?l({},""):"none",this.hasProjected=!1);return}a.visibility="";let c=u.animationValues||u.latestValues;this.applyTransformsToTarget();let m=Um(this.projectionDeltaWithTransform,this.treeScale,c);l&&(m=l(c,m)),a.transform=m;let{x:f,y:h}=this.projectionDelta;a.transformOrigin=`${f.origin*100}% ${h.origin*100}% 0`,u.animationValues?a.opacity=u===this?c.opacity??this.latestValues.opacity??1:this.preserveOpacity?this.latestValues.opacity:c.opacityExit:a.opacity=u===this?c.opacity!==void 0?c.opacity:"":c.opacityExit!==void 0?c.opacityExit:0;for(let p in Lo){if(c[p]===void 0)continue;let{correct:g,applyTo:d,isCSSVariable:v}=Lo[p],x=m==="none"?c[p]:g(c[p],u);if(d){let y=d.length;for(let T=0;T<y;T++)a[d[T]]=x}else v?this.options.visualElement.renderState.vars[p]=x:a[p]=x}this.options.layoutId&&(a.pointerEvents=u===this?Oo(s?.pointerEvents)||"":"none")}clearSnapshot(){this.resumeFrom=this.snapshot=void 0}resetTree(){this.root.nodes.forEach(a=>a.currentAnimation?.stop()),this.root.nodes.forEach(Zm),this.root.sharedNodes.clear()}}}function mv(t){t.updateLayout()}function fv(t){let e=t.resumeFrom?.snapshot||t.snapshot;if(t.isLead()&&t.layout&&e&&t.hasListeners("didUpdate")){let{layoutBox:o,measuredBox:r}=t.layout,{animationType:i}=t.options,n=e.source!==t.layout.source;if(i==="size")Ve(c=>{let m=n?e.measuredBox[c]:e.layoutBox[c],f=re(m);m.min=o[c].min,m.max=m.min+f});else if(i==="x"||i==="y"){let c=i==="x"?"y":"x";Jn(n?e.measuredBox[c]:e.layoutBox[c],o[c])}else sf(i,e.layoutBox,o)&&Ve(c=>{let m=n?e.measuredBox[c]:e.layoutBox[c],f=re(o[c]);m.max=m.min+f,t.relativeTarget&&!t.currentAnimation&&(t.isProjectionDirty=!0,t.relativeTarget[c].max=t.relativeTarget[c].min+f)});let a=qt();Ho(a,o,e.layoutBox);let s=qt();n?Ho(s,t.applyTransform(r,!0),e.measuredBox):Ho(s,o,e.layoutBox);let l=!gl(a),u=!1;if(!t.resumeFrom){let c=t.getClosestProjectingParent();if(c&&!c.resumeFrom){let{snapshot:m,layout:f}=c;if(m&&f){let h=t.options.layoutAnchor||void 0,p=q();xr(p,e.layoutBox,m.layoutBox,h);let g=q();xr(g,o,f.layoutBox,h),xl(p,g)||(u=!0),c.options.layoutRoot&&(t.relativeTarget=g,t.relativeTargetOrigin=p,t.relativeParent=c)}}}t.notifyListeners("didUpdate",{layout:o,snapshot:e,delta:s,layoutDelta:a,hasLayoutChanged:l,hasRelativeLayoutChanged:u})}else if(t.isLead()){let{onExitComplete:o}=t.options;o&&o()}t.options.transition=void 0}function pv(t){Co.value&&Fo.nodes++,t.parent&&(t.isProjecting()||(t.isProjectionDirty=t.parent.isProjectionDirty),t.isSharedProjectionDirty||(t.isSharedProjectionDirty=!!(t.isProjectionDirty||t.parent.isProjectionDirty||t.parent.isSharedProjectionDirty)),t.isTransformDirty||(t.isTransformDirty=t.parent.isTransformDirty))}function dv(t){t.isProjectionDirty=t.isSharedProjectionDirty=t.isTransformDirty=!1}function hv(t){t.clearSnapshot()}function Zm(t){t.clearMeasurements()}function vv(t){t.isLayoutDirty=!0,t.updateLayout()}function Jm(t){t.isLayoutDirty=!1}function gv(t){t.isAnimationBlocked&&t.layout&&!t.isLayoutDirty&&(t.snapshot=t.layout,t.isLayoutDirty=!0)}function xv(t){t.relativeTarget&&t.relativeParent?.isLayoutDirty&&(t.currentAnimation?t.isLayoutDirty=!0:(t.targetDelta=void 0,t.removeRelativeTarget()))}function yv(t){let{visualElement:e}=t.options;e&&e.getProps().onBeforeLayoutMeasure&&e.notify("BeforeLayoutMeasure"),t.resetTransform()}function $m(t){t.finishAnimation(),t.targetDelta=t.relativeTarget=t.target=void 0,t.isProjectionDirty=!0}function bv(t){t.resolveTargetDelta()}function Tv(t){t.calcProjection()}function Ev(t){t.resetSkewAndRotation()}function Sv(t){t.removeLeadSnapshot()}function ef(t,e,o){t.translate=H(e.translate,0,o),t.scale=H(e.scale,1,o),t.origin=e.origin,t.originPoint=e.originPoint}function tf(t,e,o,r){t.min=H(e.min,o.min,r),t.max=H(e.max,o.max,r)}function wv(t,e,o,r){tf(t.x,e.x,o.x,r),tf(t.y,e.y,o.y,r)}function Mv(t){return t.animationValues&&t.animationValues.opacityExit!==void 0}var Rv={duration:.45,ease:[.4,0,.1,1]},of=t=>typeof navigator<"u"&&navigator.userAgent&&navigator.userAgent.toLowerCase().includes(t),rf=of("applewebkit/")&&!of("chrome/")?Math.round:ee;function nf(t){t.min=rf(t.min),t.max=rf(t.max)}function Av(t){nf(t.x),nf(t.y)}function sf(t,e,o){return t==="position"||t==="preserve-aspect"&&!dl(yl(e),yl(o),.2)}function Pv(t){return t!==t.root&&t.scroll?.wasRoot}var lf=ta({attachResizeListener:(t,e)=>st(t,"resize",e),measureScroll:()=>({x:document.documentElement.scrollLeft||document.body?.scrollLeft||0,y:document.documentElement.scrollTop||document.body?.scrollTop||0}),checkIsScrollRoot:()=>!0});var oa={current:void 0},Ci=ta({measureScroll:t=>({x:t.scrollLeft,y:t.scrollTop}),defaultParent:()=>{if(!oa.current){let t=new lf({});t.mount(window),t.setOptions({layoutScroll:!0}),oa.current=t}return oa.current},resetTransform:(t,e)=>{t.style.transform=e!==void 0?e:"none"},checkIsScrollRoot:t=>window.getComputedStyle(t).position==="fixed"});var ra=D(N(),1),Rt=D(N(),1);var uf=D(N(),1),br=(0,uf.createContext)({transformPagePoint:t=>t,isStatic:!1,reducedMotion:"never"});var mf=D(N(),1);function cf(t,e){if(typeof t=="function")return t(e);t!=null&&(t.current=e)}function Cv(...t){return e=>{let o=!1,r=t.map(i=>{let n=cf(i,e);return!o&&typeof n=="function"&&(o=!0),n});if(o)return()=>{for(let i=0;i<r.length;i++){let n=r[i];typeof n=="function"?n():cf(t[i],null)}}}}function ff(...t){return mf.useCallback(Cv(...t),t)}var Sl=class extends ra.Component{getSnapshotBeforeUpdate(e){let o=this.props.childRef.current;if(at(o)&&e.isPresent&&!this.props.isPresent&&this.props.pop!==!1){let r=o.offsetParent,i=at(r)&&r.offsetWidth||0,n=at(r)&&r.offsetHeight||0,a=getComputedStyle(o),s=this.props.sizeRef.current;s.height=parseFloat(a.height),s.width=parseFloat(a.width),s.top=o.offsetTop,s.left=o.offsetLeft,s.right=i-s.width-s.left,s.bottom=n-s.height-s.top,s.direction=a.direction}return null}componentDidUpdate(){}render(){return this.props.children}};function df({children:t,isPresent:e,anchorX:o,anchorY:r,root:i,pop:n}){let a=(0,Rt.useId)(),s=(0,Rt.useRef)(null),l=(0,Rt.useRef)({width:0,height:0,top:0,left:0,right:0,bottom:0,direction:"ltr"}),{nonce:u}=(0,Rt.useContext)(br),c=n!==!1?t.props?.ref??t?.ref:void 0,m=ff(s,c);return(0,Rt.useInsertionEffect)(()=>{let{width:f,height:h,top:p,left:g,right:d,bottom:v,direction:x}=l.current;if(e||n===!1||!s.current||!f||!h)return;let y=x==="rtl",T=o==="left"?y?`right: ${d}`:`left: ${g}`:y?`left: ${g}`:`right: ${d}`,S=r==="bottom"?`bottom: ${v}`:`top: ${p}`;s.current.dataset.motionPopId=a;let w=document.createElement("style");u&&(w.nonce=u);let b=i??document.head;return b.appendChild(w),w.sheet&&w.sheet.insertRule(`
          [data-motion-pop-id="${a}"] {
            position: absolute !important;
            width: ${f}px !important;
            height: ${h}px !important;
            ${T}px !important;
            ${S}px !important;
          }
        `),()=>{s.current?.removeAttribute("data-motion-pop-id"),b.contains(w)&&b.removeChild(w)}},[e]),(0,pf.jsx)(Sl,{isPresent:e,childRef:s,sizeRef:l,pop:n,children:n===!1?t:ra.cloneElement(t,{ref:m})})}var vf=({children:t,initial:e,isPresent:o,onExitComplete:r,custom:i,presenceAffectsLayout:n,mode:a,anchorX:s,anchorY:l,root:u})=>{let c=Zo(Dv),m=(0,Zt.useId)(),f=(0,Zt.useRef)(o),h=(0,Zt.useRef)(r);It(()=>{f.current=o,h.current=r});let p=!0,g=(0,Zt.useMemo)(()=>(p=!1,{id:m,initial:e,isPresent:o,custom:i,onExitComplete:d=>{c.set(d,!0);for(let v of c.values())if(!v)return;r&&r()},register:d=>(c.set(d,!1),()=>{c.delete(d),!f.current&&!c.size&&h.current?.()})}),[o,c,r]);return n&&p&&(g={...g}),(0,Zt.useMemo)(()=>{c.forEach((d,v)=>c.set(v,!1))},[o]),hf.useEffect(()=>{!o&&!c.size&&r&&r()},[o]),t=(0,wl.jsx)(df,{pop:a==="popLayout",isPresent:o,anchorX:s,anchorY:l,root:u,children:t}),(0,wl.jsx)(xt.Provider,{value:g,children:t})};function Dv(){return new Map}var At=D(N(),1);function Di(t=!0){let e=(0,At.useContext)(xt);if(e===null)return[!0,null];let{isPresent:o,onExitComplete:r,register:i}=e,n=(0,At.useId)();(0,At.useEffect)(()=>{if(t)return i(n)},[t]);let a=(0,At.useCallback)(()=>t&&r&&r(n),[n,r,t]);return!o&&r?[!1,a]:[!0]}function Lv(){return Vv((0,At.useContext)(xt))}function Vv(t){return t===null?!0:t.isPresent}var ia=D(N(),1),Tr=t=>t.key||"";function Ml(t){let e=[];return ia.Children.forEach(t,o=>{(0,ia.isValidElement)(o)&&e.push(o)}),e}var Hv=({children:t,custom:e,initial:o=!0,onExitComplete:r,presenceAffectsLayout:i=!0,mode:n="sync",propagate:a=!1,anchorX:s="left",anchorY:l="top",root:u})=>{let[c,m]=Di(a),f=(0,lt.useMemo)(()=>Ml(t),[t]),h=a&&!c?[]:f.map(Tr),p=(0,lt.useRef)(!0),g=Zo(()=>new Map),d=(0,lt.useRef)(new Set),[v,x]=(0,lt.useState)(f),[y,T]=(0,lt.useState)(f);It(()=>{a&&!c&&!y.length&&m?.()},[c,a,y.length,m]),It(()=>{p.current=!1;for(let b=0;b<y.length;b++){let E=Tr(y[b]);h.includes(E)?(g.delete(E),d.current.delete(E)):g.get(E)!==!0&&g.set(E,!1)}},[y,h.length,h.join("-")]);let S=[];if(f!==v){let b=[...f],E=0;for(let R of y){let C=h.indexOf(Tr(R));C===-1?(b.splice(E++,0,R),S.push(R)):E=C+S.length+1}return S.every(R=>g.get(Tr(R)))?b=f:n==="wait"&&(b=S),T(Ml(b)),x(f),null}let{forceRender:w}=(0,lt.useContext)(Qo);return(0,Li.jsx)(Li.Fragment,{children:y.map(b=>{let E=Tr(b),R=a&&!c?!1:f===y||h.includes(E),C=()=>{if(d.current.has(E))return;if(g.has(E))d.current.add(E),g.set(E,!0);else return;let O=!0;g.forEach(G=>{G||(O=!1)}),O&&(w?.(),x([]),a&&m?.(),r&&r())};return(0,Li.jsx)(vf,{isPresent:R,initial:!p.current||o?void 0:!1,custom:e,presenceAffectsLayout:i,mode:n,root:u,onExitComplete:R?void 0:C,anchorX:s,anchorY:l,children:b},E)})})};var gf=D(N(),1),na=(0,gf.createContext)({strict:!1});var xf={animation:["animate","variants","whileHover","whileTap","exit","whileInView","whileFocus","whileDrag"],exit:["exit"],drag:["drag","dragControls"],focus:["whileFocus"],hover:["whileHover","onHoverStart","onHoverEnd"],tap:["whileTap","onTap","onTapStart","onTapCancel"],pan:["onPan","onPanStart","onPanSessionStart","onPanEnd"],inView:["whileInView","onViewportEnter","onViewportLeave"],layout:["layout","layoutId"]},yf=!1;function Ov(){if(yf)return;let t={};for(let e in xf)t[e]={isEnabled:o=>xf[e].some(r=>!!o[r])};Ei(t),yf=!0}function aa(){return Ov(),sl()}function bf(t){let e=aa();for(let o in t)e[o]={...e[o],...t[o]};Ei(e)}var ma=D(Y(),1);var Mr=D(N(),1);var Tf=D(N(),1),Jt=(0,Tf.createContext)({});var sa=D(N(),1);function Ef(t,e){if(Yt(t)){let{initial:o,animate:r}=t;return{initial:o===!1||Mt(o)?o:void 0,animate:Mt(r)?r:void 0}}return t.inherit!==!1?e:{}}function wf(t){let{initial:e,animate:o}=Ef(t,(0,sa.useContext)(Jt));return(0,sa.useMemo)(()=>({initial:e,animate:o}),[Sf(e),Sf(o)])}function Sf(t){return Array.isArray(t)?t.join(" "):t}var wr=D(N(),1);var Mf=D(N(),1);var Er=()=>({style:{},transform:{},transformOrigin:{},vars:{}});function Rl(t,e,o){for(let r in e)!I(e[r])&&!Si(r,o)&&(t[r]=e[r])}function Bv({transformTemplate:t},e){return(0,Mf.useMemo)(()=>{let o=Er();return Ro(o,e,t),Object.assign({},o.vars,o.style)},[e])}function Fv(t,e){let o=t.style||{},r={};return Rl(r,o,t),Object.assign(r,Bv(t,e)),r}function Rf(t,e){let o={},r=Fv(t,e);return t.drag&&t.dragListener!==!1&&(o.draggable=!1,r.userSelect=r.WebkitUserSelect=r.WebkitTouchCallout="none",r.touchAction=t.drag===!0?"none":`pan-${t.drag==="x"?"y":"x"}`),t.tabIndex===void 0&&(t.onTap||t.onTapStart||t.whileTap)&&(o.tabIndex=0),o.style=r,o}var Af=D(N(),1);var la=()=>({...Er(),attrs:{}});function Pf(t,e,o,r){let i=(0,Af.useMemo)(()=>{let n=la();return di(n,e,Mi(r),t.transformTemplate,t.style),{...n.attrs,style:{...n.style}}},[e]);if(t.style){let n={};Rl(n,t.style,t),i.style={...n,...i.style}}return i}var kv=new Set(["animate","exit","variants","initial","style","values","transition","transformTemplate","custom","inherit","onBeforeLayoutMeasure","onAnimationStart","onAnimationComplete","onUpdate","onDragStart","onDrag","onDragEnd","onMeasureDragConstraints","onDirectionLock","onDragTransitionEnd","_dragX","_dragY","onHoverStart","onHoverEnd","onViewportEnter","onViewportLeave","globalTapTarget","propagate","ignoreStrict","viewport"]);function Vi(t){return t.startsWith("while")||t.startsWith("drag")&&t!=="draggable"||t.startsWith("layout")||t.startsWith("onTap")||t.startsWith("onPan")||t.startsWith("onLayout")||kv.has(t)}function Nv(t,e){return t.startsWith("on")?!Vi(t):e?.(t)??!Vi(t)}function Cf(t,e,o,r){let i={};for(let n in t)n==="values"&&typeof t.values=="object"||I(t[n])||(Nv(n,r)||o===!0&&Vi(n)||!e&&!Vi(n)||t.draggable&&n.startsWith("onDrag"))&&(i[n]=t[n]);return i}var Df=["animate","circle","defs","desc","ellipse","g","image","line","filter","marker","mask","metadata","path","pattern","polygon","polyline","rect","stop","switch","symbol","svg","text","tspan","use","view"];function Sr(t){return typeof t!="string"||t.includes("-")?!1:!!(Df.indexOf(t)>-1||/[A-Z]/u.test(t))}function Lf(t,e,o,{latestValues:r},i,n=!1,a,s){let u=(a??Sr(t)?Pf:Rf)(e,r,i,t),c=Cf(e,typeof t=="string",n,s),m=t!==wr.Fragment?{...c,...u,ref:o}:{},{children:f}=e,h=(0,wr.useMemo)(()=>I(f)?f.get():f,[f]);return(0,wr.createElement)(t,{...m,children:h})}var Al=D(N(),1);function zv({scrapeMotionValuesFromProps:t,createRenderState:e},o,r,i){return{latestValues:Iv(o,r,i,t),renderState:e()}}function Iv(t,e,o,r){let i={},n=r(t,{});for(let f in n)i[f]=Oo(n[f]);let{initial:a,animate:s}=t,l=Yt(t),u=yi(t);e&&u&&!l&&t.inherit!==!1&&(a===void 0&&(a=e.initial),s===void 0&&(s=e.animate));let c=o?o.initial===!1:!1;c=c||a===!1;let m=c?s:a;if(m&&typeof m!="boolean"&&!wt(m)){let f=Array.isArray(m)?m:[m];for(let h=0;h<f.length;h++){let p=ui(t,f[h]);if(p){let{transitionEnd:g,transition:d,...v}=p;for(let x in v){let y=v[x];if(Array.isArray(y)){let T=c?y.length-1:0;y=y[T]}y!==null&&(i[x]=y)}for(let x in g)i[x]=g[x]}}}return i}var ua=t=>(e,o)=>{let r=(0,Al.useContext)(Jt),i=(0,Al.useContext)(xt),n=()=>zv(t,e,r,i);return o?n():Zo(n)};var Vf=ua({scrapeMotionValuesFromProps:Vo,createRenderState:Er});var Hf=ua({scrapeMotionValuesFromProps:Ri,createRenderState:la});var Of=Symbol.for("motionComponentSymbol");var ko=D(N(),1);function Bf(t,e,o){let r=(0,ko.useRef)(o);(0,ko.useInsertionEffect)(()=>{r.current=o});let i=(0,ko.useRef)(null);return(0,ko.useCallback)(n=>{n&&t.onMount?.(n),e&&(n?e.mount(n):e.unmount());let a=r.current;if(typeof a=="function")if(n){let s=a(n);typeof s=="function"&&(i.current=s)}else i.current?(i.current(),i.current=null):a(n);else a&&(a.current=n)},[e])}var Te=D(N(),1);var Ff=D(N(),1),ca=(0,Ff.createContext)({});function $t(t){return t&&typeof t=="object"&&Object.prototype.hasOwnProperty.call(t,"current")}function kf(t,e,o,r,i,n){let{visualElement:a}=(0,Te.useContext)(Jt),s=(0,Te.useContext)(na),l=(0,Te.useContext)(xt),u=(0,Te.useContext)(br),c=u.reducedMotion,m=u.skipAnimations,f=(0,Te.useRef)(null),h=(0,Te.useRef)(!1);r=r||s.renderer,!f.current&&r&&(f.current=r(t,{visualState:e,parent:a,props:o,presenceContext:l,blockInitialAnimation:l?l.initial===!1:!1,reducedMotionConfig:c,skipAnimations:m,isSVG:n}),h.current&&f.current&&(f.current.manuallyAnimateOnMount=!0));let p=f.current,g=(0,Te.useContext)(ca);p&&!p.projection&&i&&(p.type==="html"||p.type==="svg")&&Wv(f.current,o,i,g);let d=(0,Te.useRef)(!1);(0,Te.useInsertionEffect)(()=>{p&&d.current&&p.update(o,l)});let v=o[ci],x=(0,Te.useRef)(!!v&&typeof window<"u"&&!window.MotionHandoffIsComplete?.(v)&&window.MotionHasOptimisedAnimation?.(v));return It(()=>{!h.current||!p||(p.animationState?.animateChanges(),p.enteringChildren=void 0)},[]),It(()=>{h.current=!0,p&&(d.current=!0,window.MotionIsMounted=!0,p.updateFeatures(),p.scheduleRenderMicrotask(),x.current&&p.animationState&&p.animationState.animateChanges())}),(0,Te.useEffect)(()=>{p&&(!x.current&&p.animationState&&p.animationState.animateChanges(),x.current&&(queueMicrotask(()=>{window.MotionHandoffMarkAsComplete?.(v)}),x.current=!1),p.enteringChildren=void 0)}),p}function Wv(t,e,o,r){let{layoutId:i,layout:n,drag:a,dragConstraints:s,layoutScroll:l,layoutRoot:u,layoutAnchor:c,layoutCrossfade:m}=e;t.projection=new o(t.latestValues,e["data-framer-portal-id"]?void 0:Nf(t.parent)),t.projection.setOptions({layoutId:i,layout:n,alwaysMeasureLayout:!!a||s&&$t(s),visualElement:t,animationType:typeof n=="string"?n:"both",initialPromotionConfig:r,crossfade:m,layoutScroll:l,layoutRoot:u,layoutAnchor:c})}function Nf(t){if(t)return t.options.allowProjection!==!1?t.projection:Nf(t.parent)}function fa(t,{forwardMotionProps:e=!1,type:o}={},r,i){r&&bf(r);let n=o?o==="svg":Sr(t),a=n?Hf:Vf;function s(u,c){let m,f={...(0,Mr.useContext)(br),...u,layoutId:Gv(u)},{isStatic:h,isValidProp:p}=f,g=wf(u),d=a(u,h);if(!h&&typeof window<"u"){Uv(f,r);let v=jv(f);m=v.MeasureLayout,g.visualElement=kf(t,d,f,i,v.ProjectionNode,n)}return(0,ma.jsxs)(Jt.Provider,{value:g,children:[m&&g.visualElement?(0,ma.jsx)(m,{visualElement:g.visualElement,...f}):null,Lf(t,u,Bf(d,g.visualElement,c),d,h,e,n,p)]})}s.displayName=`motion.${typeof t=="string"?t:`create(${t.displayName??t.name??""})`}`;let l=(0,Mr.forwardRef)(s);return l[Of]=t,l}function Gv({layoutId:t}){let e=(0,Mr.useContext)(Qo).id;return e&&t!==void 0?e+"-"+t:t}function Uv(t,e){let o=(0,Mr.useContext)(na).strict}function jv(t){let e=aa(),{drag:o,layout:r}=e;if(!o&&!r)return{};let i={...o,...r};return{MeasureLayout:o?.isEnabled(t)||r?.isEnabled(t)?i.MeasureLayout:void 0,ProjectionNode:i.ProjectionNode}}function zf(t,e){if(typeof Proxy>"u")return fa;let o=new Map,r=(n,a)=>fa(n,a,t,e),i=(n,a)=>r(n,a);return new Proxy(i,{get:(n,a)=>a==="create"?r:(o.has(a)||o.set(a,fa(a,void 0,t,e)),o.get(a))})}var If=D(N(),1);var Wf=(t,e)=>e.isSVG??Sr(t)?new Ai(e):new wi(e,{allowProjection:t!==If.Fragment});var pa=class extends se{constructor(e){super(e),e.animationState||(e.animationState=ul(e))}updateAnimationControlsSubscription(){let{animate:e}=this.node.getProps();wt(e)&&(this.unmountControls=e.subscribe(this.node))}mount(){this.updateAnimationControlsSubscription()}update(){let{animate:e}=this.node.getProps(),{animate:o}=this.node.prevProps||{};e!==o&&this.updateAnimationControlsSubscription()}unmount(){this.node.animationState.reset(),this.unmountControls?.()}};var Kv=0,da=class extends se{constructor(){super(...arguments),this.id=Kv++}update(){let{presenceContext:e,prevPresenceContext:o,animationState:r}=this.node;if(!e||!r)return;let{isPresent:i,onExitComplete:n}=e,a=o?.isPresent;if(i===a)return;if(i&&a===!1){if(this.exit===!0){let{initial:l}=this.node.getProps();if(l&&!Array.isArray(l)){let{transition:u,transitionEnd:c,...m}=Le(this.node,l)||{};for(let f in m)this.node.getValue(f)?.jump(m[f])}this.node.blockInitialAnimation=!1,r.reset(),r.animateChanges()}else r.setActive("exit",!1);this.exit=void 0;return}let s=this.exit=r.setActive("exit",!i);n&&!i&&s.then(()=>{this.exit===s&&(this.exit=!0,n(this.id))})}mount(){let{register:e,onExitComplete:o}=this.node.presenceContext||{};o&&o(this.id),e&&(this.unmount=e(this.id))}unmount(){}};var Gf={animation:{Feature:pa},exit:{Feature:da}};function No(t){return{point:{x:t.pageX,y:t.pageY}}}var Uf=t=>e=>Po(e)&&t(e,No(e));function eo(t,e,o,r){return st(t,e,Uf(o),r)}var ha=({current:t})=>t?t.ownerDocument.defaultView:null;var jf=(t,e)=>Math.abs(t-e);function Kf(t,e){let o=jf(t.x,e.x),r=jf(t.y,e.y);return Math.sqrt(o**2+r**2)}var Xf=new Set(["auto","scroll"]),Rr=class{constructor(e,o,{transformPagePoint:r,contextWindow:i=window,dragSnapToOrigin:n=!1,distanceThreshold:a=3,element:s}={}){if(this.startEvent=null,this.lastMoveEvent=null,this.lastMoveEventInfo=null,this.lastRawMoveEventInfo=null,this.handlers={},this.contextWindow=window,this.scrollPositions=new Map,this.removeScrollListeners=null,this.onElementScroll=p=>{this.handleScroll(p.target)},this.onWindowScroll=()=>{this.handleScroll(window)},this.updatePoint=()=>{if(!(this.lastMoveEvent&&this.lastMoveEventInfo))return;this.hasPendingMove=!1,this.lastRawMoveEventInfo&&(this.lastMoveEventInfo=va(this.lastRawMoveEventInfo,this.transformPagePoint));let p=Pl(this.lastMoveEventInfo,this.history),g=this.startEvent!==null,d=Kf(p.offset,{x:0,y:0})>=this.distanceThreshold;if(!g&&!d)return;let{point:v}=p;this.history.push({...v,timestamp:K.now()});let{onStart:x,onMove:y}=this.handlers;g||(x&&x(this.lastMoveEvent,p),this.startEvent=this.lastMoveEvent),y&&y(this.lastMoveEvent,p)},this.handlePointerMove=(p,g)=>{this.lastMoveEvent=p,this.lastRawMoveEventInfo=g,this.lastMoveEventInfo=va(g,this.transformPagePoint),this.hasPendingMove=!0,V.update(this.updatePoint,!0)},this.handlePointerUp=(p,g)=>{this.hasPendingMove&&this.updatePoint(),this.end();let{onEnd:d,onSessionEnd:v,resumeAnimation:x}=this.handlers;if((this.dragSnapToOrigin||!this.startEvent)&&x&&x(),!(this.lastMoveEvent&&this.lastMoveEventInfo))return;let y=Pl(p.type==="pointercancel"?this.lastMoveEventInfo:va(g,this.transformPagePoint),this.history);this.startEvent&&d&&d(p,y),v&&v(p,y)},!Po(e))return;this.dragSnapToOrigin=n,this.handlers=o,this.transformPagePoint=r,this.distanceThreshold=a,this.contextWindow=i||window;let l=No(e),u=va(l,this.transformPagePoint),{point:c}=u,{timestamp:m}=_;this.history=[{...c,timestamp:m}];let{onSessionStart:f}=o;f&&f(e,Pl(u,this.history));let h={passive:!0,capture:!0};this.removeListeners=_e(eo(this.contextWindow,"pointermove",this.handlePointerMove,h),eo(this.contextWindow,"pointerup",this.handlePointerUp,h),eo(this.contextWindow,"pointercancel",this.handlePointerUp,h)),s&&this.startScrollTracking(s)}startScrollTracking(e){let o=e.parentElement;for(;o;){let r=getComputedStyle(o);(Xf.has(r.overflowX)||Xf.has(r.overflowY))&&this.scrollPositions.set(o,{x:o.scrollLeft,y:o.scrollTop}),o=o.parentElement}this.scrollPositions.set(window,{x:window.scrollX,y:window.scrollY}),window.addEventListener("scroll",this.onElementScroll,{capture:!0}),window.addEventListener("scroll",this.onWindowScroll),this.removeScrollListeners=()=>{window.removeEventListener("scroll",this.onElementScroll,{capture:!0}),window.removeEventListener("scroll",this.onWindowScroll)}}handleScroll(e){let o=this.scrollPositions.get(e);if(!o)return;let r=e===window,i=r?{x:window.scrollX,y:window.scrollY}:{x:e.scrollLeft,y:e.scrollTop},n={x:i.x-o.x,y:i.y-o.y};n.x===0&&n.y===0||(r?this.lastMoveEventInfo&&(this.lastMoveEventInfo.point.x+=n.x,this.lastMoveEventInfo.point.y+=n.y):this.history.length>0&&(this.history[0].x-=n.x,this.history[0].y-=n.y),this.scrollPositions.set(e,i),V.update(this.updatePoint,!0))}updateHandlers(e){this.handlers=e}end(){this.removeListeners&&this.removeListeners(),this.removeScrollListeners&&this.removeScrollListeners(),this.scrollPositions.clear(),we(this.updatePoint)}};function va(t,e){return e?{point:e(t.point)}:t}function _f(t,e){return{x:t.x-e.x,y:t.y-e.y}}function Pl({point:t},e){return{point:t,delta:_f(t,qf(e)),offset:_f(t,Xv(e)),velocity:_v(e,.1)}}function Xv(t){return t[0]}function qf(t){return t[t.length-1]}function _v(t,e){if(t.length<2)return{x:0,y:0};let o=t.length-1,r=null,i=qf(t);for(;o>=0&&(r=t[o],!(i.timestamp-r.timestamp>Z(e)));)o--;if(!r)return{x:0,y:0};r===t[0]&&t.length>2&&i.timestamp-r.timestamp>Z(e)*2&&(r=t[1]);let n=ue(i.timestamp-r.timestamp);if(n===0)return{x:0,y:0};let a={x:(i.x-r.x)/n,y:(i.y-r.y)/n};return a.x===1/0&&(a.x=0),a.y===1/0&&(a.y=0),a}function $f(t,{min:e,max:o},r){return e!==void 0&&t<e?t=r?H(e,t,r.min):Math.max(t,e):o!==void 0&&t>o&&(t=r?H(o,t,r.max):Math.min(t,o)),t}function Yf(t,e,o){return{min:e!==void 0?t.min+e:void 0,max:o!==void 0?t.max+o-(t.max-t.min):void 0}}function ep(t,{top:e,left:o,bottom:r,right:i}){return{x:Yf(t.x,o,i),y:Yf(t.y,e,r)}}function Qf(t,e){let o=e.min-t.min,r=e.max-t.max;return e.max-e.min<t.max-t.min&&([o,r]=[r,o]),{min:o,max:r}}function tp(t,e){return{x:Qf(t.x,e.x),y:Qf(t.y,e.y)}}function op(t,e){let o=.5,r=re(t),i=re(e);return i>r?o=Ne(e.min,e.max-r,t.min):r>i&&(o=Ne(t.min,t.max-i,e.min)),ne(0,1,o)}function rp(t,e){let o={};return e.min!==void 0&&(o.min=e.min-t.min),e.max!==void 0&&(o.max=e.max-t.min),o}var ga=.35;function ip(t=ga){return t===!1?t=0:t===!0&&(t=ga),{x:Zf(t,"left","right"),y:Zf(t,"top","bottom")}}function Zf(t,e,o){return{min:Jf(t,e),max:Jf(t,o)}}function Jf(t,e){return typeof t=="number"?t:t[e]||0}var qv=new WeakMap,ya=class{constructor(e){this.openDragLock=null,this.isDragging=!1,this.currentDirection=null,this.originPoint={x:0,y:0},this.constraints=!1,this.hasMutatedConstraints=!1,this.elastic=q(),this.latestPointerEvent=null,this.latestPanInfo=null,this.visualElement=e}start(e,{snapToCursor:o=!1,distanceThreshold:r}={}){let{presenceContext:i}=this.visualElement;if(i&&i.isPresent===!1)return;let n=m=>{o&&this.snapToCursor(m),this.stopAnimation()},a=(m,f)=>{let{drag:h,dragPropagation:p,onDragStart:g}=this.getProps();if(h&&!p&&(this.openDragLock&&this.openDragLock(),this.openDragLock=Qs(h),!this.openDragLock))return;this.latestPointerEvent=m,this.latestPanInfo=f,this.isDragging=!0,this.currentDirection=null,this.resolveConstraints(),this.visualElement.projection&&(this.visualElement.projection.isAnimationBlocked=!0,this.visualElement.projection.target=void 0),Ve(v=>{let x=this.getAxisMotionValue(v).get()||0;if(he.test(x)){let{projection:y}=this.visualElement;if(y&&y.layout){let T=y.layout.layoutBox[v];T&&(x=re(T)*(parseFloat(x)/100))}}this.originPoint[v]=x}),g&&V.update(()=>g(m,f),!1,!0),mr(this.visualElement,"transform");let{animationState:d}=this.visualElement;d&&d.setActive("whileDrag",!0)},s=(m,f)=>{this.latestPointerEvent=m,this.latestPanInfo=f;let{dragPropagation:h,dragDirectionLock:p,onDirectionLock:g,onDrag:d}=this.getProps();if(!h&&!this.openDragLock)return;let{offset:v}=f;if(p&&this.currentDirection===null){this.currentDirection=Qv(v),this.currentDirection!==null&&g&&g(this.currentDirection);return}this.updateAxis("x",f.point,v),this.updateAxis("y",f.point,v),this.visualElement.render(),d&&V.update(()=>d(m,f),!1,!0)},l=(m,f)=>{this.latestPointerEvent=m,this.latestPanInfo=f,this.stop(m,f),this.latestPointerEvent=null,this.latestPanInfo=null},u=()=>{let{dragSnapToOrigin:m}=this.getProps();(m||this.constraints)&&this.startAnimation({x:0,y:0})},{dragSnapToOrigin:c}=this.getProps();this.panSession=new Rr(e,{onSessionStart:n,onStart:a,onMove:s,onSessionEnd:l,resumeAnimation:u},{transformPagePoint:this.visualElement.getTransformPagePoint(),dragSnapToOrigin:c,distanceThreshold:r,contextWindow:ha(this.visualElement),element:this.visualElement.current})}stop(e,o){let r=e||this.latestPointerEvent,i=o||this.latestPanInfo,n=this.isDragging;if(this.cancel(),!n||!i||!r)return;let{velocity:a}=i;this.startAnimation(a);let{onDragEnd:s}=this.getProps();s&&V.postRender(()=>s(r,i))}cancel(){this.isDragging=!1;let{projection:e,animationState:o}=this.visualElement;e&&(e.isAnimationBlocked=!1),this.endPanSession();let{dragPropagation:r}=this.getProps();!r&&this.openDragLock&&(this.openDragLock(),this.openDragLock=null),o&&o.setActive("whileDrag",!1)}endPanSession(){this.panSession&&this.panSession.end(),this.panSession=void 0}updateAxis(e,o,r){let{drag:i}=this.getProps();if(!r||!xa(e,i,this.currentDirection))return;let n=this.getAxisMotionValue(e),a=this.originPoint[e]+r[e];this.constraints&&this.constraints[e]&&(a=$f(a,this.constraints[e],this.elastic[e])),n.set(a)}resolveConstraints(){let{dragConstraints:e,dragElastic:o}=this.getProps(),r=this.visualElement.projection&&!this.visualElement.projection.layout?this.visualElement.projection.measure(!1):this.visualElement.projection?.layout,i=this.constraints;e&&$t(e)?this.constraints||(this.constraints=this.resolveRefConstraints()):e&&r?this.constraints=ep(r.layoutBox,e):this.constraints=!1,this.elastic=ip(o),i!==this.constraints&&!$t(e)&&r&&this.constraints&&!this.hasMutatedConstraints&&Ve(n=>{this.constraints!==!1&&this.getAxisMotionValue(n)&&(this.constraints[n]=rp(r.layoutBox[n],this.constraints[n]))})}resolveRefConstraints(){let{dragConstraints:e,onMeasureDragConstraints:o}=this.getProps();if(!e||!$t(e))return!1;let r=e.current;ae(r!==null,"If `dragConstraints` is set as a React ref, that ref must be passed to another component's `ref` prop.","drag-constraints-ref");let{projection:i}=this.visualElement;if(!i||!i.layout)return!1;i.root&&(i.root.scroll=void 0,i.root.updateScroll());let n=Xs(r,i.root,this.visualElement.getTransformPagePoint()),a=tp(i.layout.layoutBox,n);if(o){let s=o(Is(a));this.hasMutatedConstraints=!!s,s&&(a=hi(s))}return a}startAnimation(e){let{drag:o,dragMomentum:r,dragElastic:i,dragTransition:n,dragSnapToOrigin:a,onDragTransitionEnd:s}=this.getProps(),l=this.constraints||{},u=Ve(c=>{if(!xa(c,o,this.currentDirection))return;let m=l&&l[c]||{};(a===!0||a===c)&&(m={min:0,max:0});let f=i?200:1e6,h=i?40:1e7,p={type:"inertia",velocity:r?e[c]:0,bounceStiffness:f,bounceDamping:h,timeConstant:750,restDelta:1,restSpeed:10,...n,...m};return this.startAxisValueAnimation(c,p)});return Promise.all(u).then(s)}startAxisValueAnimation(e,o){let r=this.getAxisMotionValue(e);return mr(this.visualElement,e),r.start(Et(e,r,0,o,this.visualElement,!1))}stopAnimation(){Ve(e=>this.getAxisMotionValue(e).stop())}getAxisMotionValue(e){let o=`_drag${e.toUpperCase()}`,i=this.visualElement.getProps()[o];return i||this.visualElement.getValue(e,this.visualElement.latestValues[e]??0)}snapToCursor({clientX:e,clientY:o}){let{drag:r}=this.getProps(),i={x:e,y:o},n=this.visualElement.getTransformPagePoint()?.(i)||i,a=this.visualElement.measureViewportBox();Ve(s=>{if(!xa(s,r,this.currentDirection))return;let l=this.getAxisMotionValue(s),{min:u,max:c}=a[s];l.set((l.get()||0)+n[s]-H(u,c,.5))})}scalePositionWithinConstraints(){if(!this.visualElement.current)return;let{drag:e,dragConstraints:o}=this.getProps(),{projection:r}=this.visualElement;if(!$t(o)||!r||!this.constraints)return;this.stopAnimation();let i=this.constraints,n={x:0,y:0};Ve(s=>{let l=this.getAxisMotionValue(s).get();n[s]=op({min:l,max:l},i[s])});let{transformTemplate:a}=this.visualElement.getProps();this.visualElement.current.style.transform=a?a({},""):"none",r.root&&r.root.updateScroll(),r.updateLayout(),this.constraints=!1,this.resolveConstraints(),Ve(s=>{let l=this.getAxisMotionValue(s);if(!xa(s,e,null)||!l.get())return;let{min:u,max:c}=this.constraints[s];l.set(H(u,c,n[s]))}),this.visualElement.render()}addListeners(){if(!this.visualElement.current)return;qv.set(this.visualElement,this);let e=this.visualElement.current,o=eo(e,"pointerdown",u=>{let{drag:c,dragListener:m=!0}=this.getProps(),f=u.target,h=f!==e&&el(f);c&&m&&!h&&this.start(u)}),r,i=()=>{let{dragConstraints:u}=this.getProps();$t(u)&&u.current&&(this.constraints=this.resolveRefConstraints(),r||(r=Yv(e,u.current,()=>this.scalePositionWithinConstraints())))},{projection:n}=this.visualElement,a=n.addEventListener("measure",i);n&&!n.layout&&(n.root&&n.root.updateScroll(),n.updateLayout()),V.read(i);let s=st(window,"resize",()=>this.scalePositionWithinConstraints()),l=n.addEventListener("didUpdate",(({delta:u,hasLayoutChanged:c})=>{this.isDragging&&c&&(Ve(m=>{let f=this.getAxisMotionValue(m);f&&(this.originPoint[m]+=u[m].translate,f.set(f.get()+u[m].translate))}),this.visualElement.render())}));return()=>{s(),o(),a(),l&&l(),r&&r()}}getProps(){let e=this.visualElement.getProps(),{drag:o=!1,dragDirectionLock:r=!1,dragPropagation:i=!1,dragConstraints:n=!1,dragElastic:a=ga,dragMomentum:s=!0}=e;return{...e,drag:o,dragDirectionLock:r,dragPropagation:i,dragConstraints:n,dragElastic:a,dragMomentum:s}}};function np(t){let e=!0;return()=>{if(e){e=!1;return}t()}}function Yv(t,e,o){let r=_n(t,np(o)),i=_n(e,np(o));return()=>{r(),i()}}function xa(t,e,o){return(e===!0||e===t)&&(o===null||o===t)}function Qv(t,e=10){let o=null;return Math.abs(t.y)>e?o="y":Math.abs(t.x)>e&&(o="x"),o}var ba=class extends se{constructor(e){super(e),this.removeGroupControls=ee,this.removeListeners=ee,this.controls=new ya(e)}mount(){let{dragControls:e}=this.node.getProps();e&&(this.removeGroupControls=e.subscribe(this.controls)),this.removeListeners=this.controls.addListeners()||ee}update(){let{dragControls:e}=this.node.getProps(),{dragControls:o}=this.node.prevProps||{};e!==o&&(this.removeGroupControls(),e&&(this.removeGroupControls=e.subscribe(this.controls)))}unmount(){this.removeGroupControls(),this.removeListeners(),this.controls.isDragging||this.controls.endPanSession()}};var Cl=t=>(e,o)=>{t&&V.update(()=>t(e,o),!1,!0)},Ta=class extends se{constructor(){super(...arguments),this.removePointerDownListener=ee}onPointerDown(e){this.session=new Rr(e,this.createPanHandlers(),{transformPagePoint:this.node.getTransformPagePoint(),contextWindow:ha(this.node)})}createPanHandlers(){let{onPanSessionStart:e,onPanStart:o,onPan:r,onPanEnd:i}=this.node.getProps();return{onSessionStart:Cl(e),onStart:Cl(o),onMove:Cl(r),onEnd:(n,a)=>{delete this.session,i&&V.postRender(()=>i(n,a))}}}mount(){this.removePointerDownListener=eo(this.node.current,"pointerdown",e=>this.onPointerDown(e))}update(){this.session&&this.session.updateHandlers(this.createPanHandlers())}unmount(){this.removePointerDownListener(),this.session&&this.session.end()}};var ap=D(Y(),1);var Hi=D(N(),1);var Dl=!1,Ll=class extends Hi.Component{componentDidMount(){let{visualElement:e,layoutGroup:o,switchLayoutGroup:r,layoutId:i}=this.props,{projection:n}=e;n&&(o.group&&o.group.add(n),r&&r.register&&i&&r.register(n),Dl&&n.root.didUpdate(),n.addEventListener("animationComplete",()=>{this.safeToRemove()}),n.setOptions({...n.options,layoutDependency:this.props.layoutDependency,onExitComplete:()=>this.safeToRemove()})),Bo.hasEverUpdated=!0}getSnapshotBeforeUpdate(e){let{layoutDependency:o,visualElement:r,drag:i,isPresent:n}=this.props,{projection:a}=r;return a&&(a.isPresent=n,e.layoutDependency!==o&&a.setOptions({...a.options,layoutDependency:o}),Dl=!0,i||e.layoutDependency!==o||o===void 0||e.isPresent!==n?a.willUpdate():this.safeToRemove(),e.isPresent!==n&&(n?a.promote():a.relegate()||V.postRender(()=>{let s=a.getStack();(!s||!s.members.length)&&this.safeToRemove()}))),null}componentDidUpdate(){let{visualElement:e,layoutAnchor:o}=this.props,{projection:r}=e;r&&(r.options.layoutAnchor=o,r.root.didUpdate(),Ao.postRender(()=>{!r.currentAnimation&&r.isLead()&&this.safeToRemove()}))}componentWillUnmount(){let{visualElement:e,layoutGroup:o,switchLayoutGroup:r}=this.props,{projection:i}=e;Dl=!0,i&&(i.scheduleCheckAfterUnmount(),o&&o.group&&o.group.remove(i),r&&r.deregister&&r.deregister(i))}safeToRemove(){let{safeToRemove:e}=this.props;e&&e()}render(){return null}};function Ea(t){let[e,o]=Di(),r=(0,Hi.useContext)(Qo);return(0,ap.jsx)(Ll,{...t,layoutGroup:r,switchLayoutGroup:(0,Hi.useContext)(ca),isPresent:e,safeToRemove:o})}var sp={pan:{Feature:Ta},drag:{Feature:ba,ProjectionNode:Ci,MeasureLayout:Ea}};function lp(t,e,o){let{props:r}=t;t.animationState&&r.whileHover&&t.animationState.setActive("whileHover",o==="Start");let i="onHover"+o,n=r[i];n&&V.postRender(()=>n(e,No(e)))}var Sa=class extends se{mount(){let{current:e}=this.node;e&&(this.unmount=Zs(e,(o,r)=>(lp(this.node,r,"Start"),i=>lp(this.node,i,"End"))))}unmount(){}};var wa=class extends se{constructor(){super(...arguments),this.isActive=!1}onFocus(){let e=!1;try{e=this.node.current.matches(":focus-visible")}catch{e=!0}!e||!this.node.animationState||(this.node.animationState.setActive("whileFocus",!0),this.isActive=!0)}onBlur(){!this.isActive||!this.node.animationState||(this.node.animationState.setActive("whileFocus",!1),this.isActive=!1)}mount(){this.unmount=_e(st(this.node.current,"focus",()=>this.onFocus()),st(this.node.current,"blur",()=>this.onBlur()))}unmount(){}};function up(t,e,o){let{props:r}=t;if(t.current instanceof HTMLButtonElement&&t.current.disabled)return;t.animationState&&r.whileTap&&t.animationState.setActive("whileTap",o==="Start");let i="onTap"+(o==="End"?"":o),n=r[i];n&&V.postRender(()=>n(e,No(e)))}var Ma=class extends se{mount(){let{current:e}=this.node;if(!e)return;let{globalTapTarget:o,propagate:r}=this.node.props;this.unmount=ol(e,(i,n)=>(up(this.node,n,"Start"),(a,{success:s})=>up(this.node,a,s?"End":"Cancel")),{useGlobalTarget:o,stopPropagation:r?.tap===!1})}unmount(){}};var Hl=new WeakMap,Vl=new WeakMap,Zv=t=>{let e=Hl.get(t.target);e&&e(t)},Jv=t=>{t.forEach(Zv)};function $v({root:t,...e}){let o=t||document;Vl.has(o)||Vl.set(o,{});let r=Vl.get(o),i=JSON.stringify(e);return r[i]||(r[i]=new IntersectionObserver(Jv,{root:t,...e})),r[i]}function cp(t,e,o){let r=$v(e);return Hl.set(t,o),r.observe(t),()=>{Hl.delete(t),r.unobserve(t)}}var eg={some:0,all:1},Ra=class extends se{constructor(){super(...arguments),this.hasEnteredView=!1,this.isInView=!1}startObserver(){this.stopObserver?.();let{viewport:e={}}=this.node.getProps(),{root:o,margin:r,amount:i="some",once:n}=e,a={root:o?o.current:void 0,rootMargin:r,threshold:typeof i=="number"?i:eg[i]},s=l=>{let{isIntersecting:u}=l;if(this.isInView===u||(this.isInView=u,n&&!u&&this.hasEnteredView))return;u&&(this.hasEnteredView=!0),this.node.animationState&&this.node.animationState.setActive("whileInView",u);let{onViewportEnter:c,onViewportLeave:m}=this.node.getProps(),f=u?c:m;f&&f(l)};this.stopObserver=cp(this.node.current,a,s)}mount(){this.startObserver()}update(){if(typeof IntersectionObserver>"u")return;let{props:e,prevProps:o}=this.node;["amount","margin","root"].some(tg(e,o))&&this.startObserver()}unmount(){this.stopObserver?.(),this.hasEnteredView=!1,this.isInView=!1}};function tg({viewport:t={}},{viewport:e={}}={}){return o=>t[o]!==e[o]}var mp={inView:{Feature:Ra},tap:{Feature:Ma},focus:{Feature:wa},hover:{Feature:Sa}};var fp={layout:{ProjectionNode:Ci,MeasureLayout:Ea}};var pp={...Gf,...mp,...sp,...fp};var Ol=zf(pp,Wf);var dp=D(N(),1);function og(){!Do.current&&bi();let[t]=(0,dp.useState)(Qt.current);return t}function Oi(t){return typeof t=="object"&&!Array.isArray(t)}function Aa(t,e,o,r){return t==null?[]:typeof t=="string"&&Oi(e)?Mo(t,o,r):t instanceof NodeList?Array.from(t):Array.isArray(t)?t.filter(i=>i!=null):[t]}function hp(t,e,o){return t*(e+1)+o*e}function Bl(t,e,o,r){return typeof e=="number"?e:e.startsWith("-")||e.startsWith("+")?Math.max(0,t+parseFloat(e)):e==="<"?o:e.startsWith("<")?Math.max(0,o+parseFloat(e.slice(1))):r.get(e)??t}function rg(t,e,o){for(let r=0;r<t.length;r++){let i=t[r];i.at>e&&i.at<o&&(Se(t,i),r--)}}function vp(t,e,o,r,i,n){rg(t,i,n);for(let a=0;a<e.length;a++)t.push({value:e[a],at:H(i,n,r[a]),easing:Xr(o,a)})}function gp(t,e,o=0){let r=e+1+e*o;for(let i=0;i<t.length;i++)t[i]=t[i]/r}function xp(t,e){return t.at===e.at?t.value===null?1:e.value===null?-1:0:t.at-e.at}var ig="easeInOut",Fl=20;function Tp(t,{defaultTransition:e={},...o}={},r,i){let n=e.duration||.3,a=new Map,s=new Map,l={},u=new Map,c=0,m=0,f=0;for(let h=0;h<t.length;h++){let p=t[h];if(typeof p=="string"){u.set(p,m);continue}else if(!Array.isArray(p)){u.set(p.name,Bl(m,p.at,c,u));continue}let[g,d,v={}]=p;v.at!==void 0&&(m=Bl(m,v.at,c,u));let x=0,y=(T,S,w,b=0,E=0)=>{let R=ng(T),{delay:C=0,times:O=oi(R),type:G=e.type||"keyframes",repeat:k,repeatType:B,repeatDelay:Q=0,...pe}=S,{ease:z=e.ease||"easeOut",duration:U}=S,ye=typeof C=="function"?C(b,E):C,He=R.length,io=wo(G)?G:i?.[G||"keyframes"];if(He<=2&&io){let Lt=100;if(He===2&&lg(R)){let Ye=R[1]-R[0];Lt=Math.abs(Ye)}let ft={...e,...pe};U!==void 0&&(ft.duration=Z(U));let no=$r(ft,Lt,io);z=no.ease,U=no.duration}U??(U=n);let ji=m+ye;O.length===1&&O[0]===0&&(O[1]=1);let Cr=O.length-R.length;if(Cr>0&&ti(O,Cr),R.length===1&&R.unshift(null),k&&Xe(k<Fl,`Sequence segments can't repeat ${k} times \u2014 ignoring repeat option. Use a value below ${Fl} or apply repeat at the sequence level instead.`),k&&k<Fl){let Lt=U>0?Q/U:0;U=hp(U,k,Q);let ft=[...R],no=[...O];z=Array.isArray(z)?[...z]:[z];let Ye=[...z],Jl=B==="reverse"||B==="mirror",$l=ft,eu=Ye;Jl&&($l=[...ft].reverse(),B==="reverse"&&(eu=[...Ye].reverse().map(Vt=>typeof Vt=="function"?xo(Vt):Vt)));for(let Vt=0;Vt<k;Vt++){let tu=Jl&&Vt%2===0,ou=tu?$l:ft,jd=tu?eu:Ye,ru=(Vt+1)*(1+Lt);Lt>0&&(R.push(R[R.length-1]),O.push(ru),z.push("linear")),R.push(...ou);for(let Dr=0;Dr<ou.length;Dr++)O.push(no[Dr]+ru),z.push(Dr===0?"linear":Xr(jd,Dr-1))}gp(O,k,Lt)}let Ki=ji+U;vp(w,R,z,O,ji,Ki),x=Math.max(ye+U,x),f=Math.max(Ki,f)};if(I(g)){let T=yp(g,s);y(d,v,bp("default",T))}else{let T=Aa(g,d,r,l),S=T.length;for(let w=0;w<S;w++){d=d,v=v;let b=T[w],E=yp(b,s);for(let R in d)y(d[R],ag(v,R),bp(R,E),w,S)}}c=m,m+=x}return s.forEach((h,p)=>{for(let g in h){let d=h[g];d.sort(xp);let v=[],x=[],y=[];for(let b=0;b<d.length;b++){let{at:E,value:R,easing:C}=d[b];v.push(R),x.push(Ne(0,f,E)),y.push(C||"easeOut")}x[0]!==0&&(x.unshift(0),v.unshift(v[0]),y.unshift(ig)),x[x.length-1]!==1&&(x.push(1),v.push(null)),a.has(p)||a.set(p,{keyframes:{},transition:{}});let T=a.get(p);T.keyframes[g]=v;let{type:S,...w}=e;T.transition[g]={...w,duration:f,ease:y,times:x,...o}}}),a}function yp(t,e){return!e.has(t)&&e.set(t,{}),e.get(t)}function bp(t,e){return e[t]||(e[t]=[]),e[t]}function ng(t){return Array.isArray(t)?t:[t]}function ag(t,e){return t&&t[e]?{...t,...t[e]}:{...t}}var sg=t=>typeof t=="number",lg=t=>t.every(sg);function ug(t,e){return I(t)||typeof t=="number"||typeof t=="string"&&!Oi(e)}function Pa(t,e,o,r){let i=[];if(ug(t,e))i.push(Pi(t,Oi(e)&&e.default||e,o&&(o.default||o)));else{if(t==null)return i;let n=Aa(t,e,r),a=n.length;ae(!!a,"No valid elements provided.","no-valid-elements");for(let s=0;s<a;s++){let l=n[s],u={...o};"delay"in u&&typeof u.delay=="function"&&(u.delay=u.delay(s,a)),l instanceof Element?i.push(...qs(l,e,u,xi.get(l))):i.push(...fi(Bs(l)??Ys,l,e,u))}}return i}function Ep(t,e,o){let r=[],i=t.map(a=>{if(Array.isArray(a)&&typeof a[0]=="function"){let s=a[0],l=ge(0);return l.on("change",s),a.length===1?[l,[0,1]]:a.length===2?[l,[0,1],a[1]]:[l,a[1],a[2]]}return a});return Tp(i,e,o,{spring:bt}).forEach(({keyframes:a,transition:s},l)=>{r.push(...Pa(l,a,s))}),r}function cg(t){return Array.isArray(t)&&t.some(Array.isArray)}function Sp(t={}){let{scope:e,reduceMotion:o,skipAnimations:r}=t;function i(n,a,s){let l=[],u,c={};if(o!==void 0&&(c.reduceMotion=o),r!==void 0&&(c.skipAnimations=r),cg(n)){let{onComplete:f,...h}=a||{};typeof f=="function"&&(u=f),l=Ep(n,{...c,...h},e)}else{let{onComplete:f,...h}=s||{};typeof f=="function"&&(u=f),l=Pa(n,a,{...c,...h},e)}let m=new li(l);return u&&m.finished.then(u),e&&(e.animations.push(m),m.finished.then(()=>{Se(e.animations,m)})),m}return i}var mg=Object.assign(Sp(),{addEffect:Os,removeEffect:kn});var wp=Ol;function pg(t,e){if(t==null&&e==null)return null;let o=t==null?0:Math.pow(Math.min(1,Math.max(0,(t-300)/480)),1/1.35),r=e==null||e>=0?0:Math.min(1,.55+.45*(-e/22));return Math.round(Math.max(o,r)*100)}var Ca=t=>typeof t=="number"&&Number.isFinite(t)?t:null;function dg(t,e,o){let r=t?.[0],i=e?.[0],n=o?.length?o[o.length-1]:void 0,a=[r?.time_tag,i?.time_tag].filter(Boolean).map(s=>Date.parse(s.endsWith("Z")?s:s+"Z")).filter(Number.isFinite);return{speed:Ca(r?.proton_speed),bt:Ca(i?.bt),bz:Ca(i?.bz_gsm),kp:Ca(n?.Kp),observedAt:a.length?Math.max(...a):null}}var kl,Nl=0;async function Mp(){let t=Nl;Pt.setState(s=>({status:s.wind?s.status:"loading"}));let e=s=>s.then(l=>l,()=>null),[o,r,i]=await Promise.all([e(Ji("noaa.summary.speed")),e(Ji("noaa.summary.mag")),e(Ji("noaa.kp.3h"))]);if(t!==Nl)return;if(!o&&!r){Pt.setState(s=>({status:"error",error:"NOAA SWPC \u6682\u4E0D\u53EF\u7528",wind:s.wind?{...s.wind,stale:!0}:null}));return}let a={...dg(o?.data??null,r?.data??null,i?.data??null),fetchedAt:Math.max(o?.fetchedAt??0,r?.fetchedAt??0),stale:!!(o?.stale||r?.stale)};Pt.setState({status:"ok",wind:a,error:null})}var Pt=jo(t=>({enabled:!1,status:"idle",wind:null,error:null,setEnabled:e=>{Nl++,t({enabled:e}),clearInterval(kl),kl=void 0,e&&(Mp(),kl=setInterval(()=>{Mp()},6e4))}}));function Rp(t,e=Pt.getState()){return e.enabled&&e.wind?pg(e.wind.speed,e.wind.bz)??t:t}function hg(t,e){return(10.22+1.29*Math.tanh(.184*(e+8.14)))*Math.pow(t,-1/6.6)}function vg(t,e){return(.58-.007*e)*(1+.024*Math.log(t))}function Cp(t){let e=Math.min(100,Math.max(0,t))/100,o=300+480*Math.pow(e,1.35),r=2.2*Math.exp(e*Math.log(11)),i=16726e-10*r*o*o,n=e>.55?-((e-.55)/.45)*22:(.55-e)/.55*3,a=hg(i,n);return{v:o,n:r,p:i,bz:n,earthR0:a,alpha:vg(i,n),level:e<.4?0:e<.62?1:e<.82?2:3}}var Ap=[.72,.36,1],Bi=[1,.72,.32],gg=[1,.5,.26],xg=[.52,.82,1],yg=[{id:"mercury",standoff:1.45,shock:1.35,pressureIndex:6,dipoleTilt:.5,surfaceNT:300,atlasNose:2.3,belts:[],source:"MESSENGER MAG\uFF08Winslow et al. 2013\uFF09"},{id:"venus",standoff:1.1,shock:1.36,pressureIndex:6,dipoleTilt:0,surfaceNT:0,atlasNose:1.75,induced:!0,belts:[],source:"Venus Express\uFF08Zhang et al. 2008\uFF09"},{id:"earth",standoff:10,shock:1.3,pressureIndex:6.6,dipoleTilt:11,surfaceNT:3e4,atlasNose:3.9,belts:[{species:"p",peak:1.55,width:.32,weight:.42,color:Ap},{species:"e",peak:4.4,width:.95,weight:.58,color:Bi}],source:"Shue 1998 \xB7 AE8/AP8 L \u58F3"},{id:"mars",standoff:1.25,shock:1.3,pressureIndex:6,dipoleTilt:0,surfaceNT:400,atlasNose:2.05,induced:!0,belts:[],source:"MAVEN \xB7 SVS #5502\uFF08\u5730\u58F3\u6B8B\u4F59\u78C1\u4F1E + \u611F\u5E94\u78C1\u5C3E\uFF09"},{id:"jupiter",standoff:63,shock:1.3,pressureIndex:4.4,dipoleTilt:9.6,surfaceNT:417e3,atlasNose:6.2,belts:[{species:"e",peak:1.7,width:.45,weight:.34,color:Bi},{species:"torus",peak:5.9,width:.38,weight:.42,color:gg},{species:"p",peak:9.5,width:2.6,weight:.24,color:Ap}],source:"Joy et al. 2002 \xB7 Galileo / Juno"},{id:"saturn",standoff:22,shock:1.3,pressureIndex:5,dipoleTilt:0,surfaceNT:21e3,atlasNose:5,belts:[{species:"torus",peak:4,width:.6,weight:.45,color:xg},{species:"e",peak:6.5,width:1.6,weight:.55,color:Bi}],source:"Cassini MAG / MIMI\uFF08Arridge et al. 2006\uFF09"},{id:"uranus",standoff:18,shock:1.3,pressureIndex:6.6,dipoleTilt:59,surfaceNT:23e3,atlasNose:4.6,belts:[{species:"e",peak:5.5,width:1.6,weight:1,color:Bi}],source:"Voyager 2\uFF08Ness et al. 1986\uFF09"},{id:"neptune",standoff:25,shock:1.3,pressureIndex:6.6,dipoleTilt:47,surfaceNT:14e3,atlasNose:4.6,belts:[{species:"e",peak:4.5,width:1.4,weight:1,color:Bi}],source:"Voyager 2\uFF08Ness et al. 1989\uFF09"}],kV=new Map(yg.map(t=>[t.id,t]));function NV(t,e){return t.id==="earth"?e.earthR0:Math.max(1.06,t.standoff*Math.pow(e.p/2,-1/t.pressureIndex))}var zV={magnetic:{shells:1,lines:.9,belts:.22,flow:.48,bowSilk:.78,corona:.4,wind:.35,potential:0},radiation:{shells:.32,lines:.42,belts:1,flow:.08,bowSilk:.12,corona:.2,wind:.15,potential:0},solarWind:{shells:1,lines:.48,belts:.1,flow:1,bowSilk:1,corona:1,wind:1,potential:0},potential:{shells:0,lines:0,belts:0,flow:0,bowSilk:0,corona:.12,wind:0,potential:1}};function bg(t,e){return Math.pow(2/(1+Math.max(t,-.9999)),e)}var Da=1,W=()=>(Da=Math.imul(Da,1664525)+1013904223>>>0,Da/4294967296);function to(t){Da=t>>>0||1}function zl(t,e,o,r,i){let n=(c,m,f,h)=>{let p=c*c+m*m+f*f,g=p*p*Math.sqrt(p),d=-m;i[0]+=h*3*d*c/g,i[1]+=h*(3*d*m+p)/g,i[2]+=h*3*d*f/g};i[0]=0,i[1]=0,i[2]=0,n(t,e,o,1),n(t-1.9*r,e,o,1);let a=Math.hypot(t,e,o),s=Pp(.15*r,-1.4*r,t),l=Pp(.32*r,.9*r,a),u=.55/(r*r*r)*Math.tanh(e/(.12*r))*s*l;i[0]+=u}function Pp(t,e,o){let r=Math.min(1,Math.max(0,(o-t)/(e-t)));return r*r*(3-2*r)}function Tg(t,e,o,r,i){let n=[],a=Math.cos(t)*Math.cos(e)*1.005,s=Math.sin(t)*1.005,l=Math.cos(t)*Math.sin(e)*1.005,u=[0,0,0],c=[0,0,0];zl(a,s,l,o,u);let m=u[0]*a+u[1]*s+u[2]*l>0?1:-1,f=!1,h=1;for(let p=0;p<1800;p++){n.push(a,s,l);let g=Math.hypot(a,s,l);h=Math.max(h,g);let d=.018*Math.max(g,1)*Math.min(1,.4+g*.25);zl(a,s,l,o,u);let v=Math.hypot(u[0],u[1],u[2])||1,x=a+m*u[0]/v*d*.5,y=s+m*u[1]/v*d*.5,T=l+m*u[2]/v*d*.5;zl(x,y,T,o,c),v=Math.hypot(c[0],c[1],c[2])||1,a+=m*c[0]/v*d,s+=m*c[1]/v*d,l+=m*c[2]/v*d;let S=Math.hypot(a,s,l);if(S<1&&p>3){f=!0,n.push(a/S,s/S,l/S);break}let w=a/S,b=bg(w,r)*o;if(S>b*.985||a<-i*o)break}return n.length<12?null:{pts:n,closed:f,apex:h}}function Dp(t,e,o,r,i=7){to(r);let n=[],a=t*2.4;for(let s=0;s<o;s++){let l=s%2===0,u=1.12*Math.pow(a/1.12,Math.pow(W(),.85)),c=Math.acos(Math.sqrt(1/u))*(l?1:-1),f=Math.floor(W()*24)/24*Math.PI*2+(W()-.5)*.18,h=Tg(c,f,t,e,i);h&&(!l&&h.closed||n.push(h))}return n}function Lp(t,e,o,r,i=6.2){to(r);let n=[],a=Math.round(o*.44),s=Math.max(24,o-a),l=[[-.58,.25,.34],[-.78,-.35,.42],[-.95,.92,.38],[-.46,1.55,.3],[-.7,-1.25,.36],[-.86,2.35,.4]];for(let u=0;u<a;u++){let[c,m,f]=l[u%l.length],h=W()*Math.PI*2,p=f*(.38+W()*.62),g=1+(.2+W()*.62)*Math.min(t-.85,.9),d=Math.max(-1.45,Math.min(-.12,c-Math.sin(h)*p*.5)),v=m-Math.cos(h)*p*.5,x=Math.max(-1.45,Math.min(-.12,c+Math.sin(h)*p*.5)),y=m+Math.cos(h)*p*.5,T=[],S=28;for(let w=0;w<=S;w++){let b=w/S,E=d+(x-d)*b,R=v+(y-v)*b,C=1.004+(g-1)*Math.sin(Math.PI*b),O=Math.cos(E)*Math.cos(R)*C-Math.sin(Math.PI*b)*.14,G=Math.sin(E)*C,k=Math.cos(E)*Math.sin(R)*C;T.push(O,G,k)}n.push({pts:T,closed:!0,apex:g})}for(let u=0;u<s;u++){let c=u%2===0?1:-1,m=(W()-.5)*Math.PI*1.45+(c>0?0:Math.PI),f=.25+Math.pow(W(),.78)*1.55,h=Math.max(1.06,t*(.88+W()*.24)),p=(W()-.5)*.45+c*.18,g=[],d=42;for(let v=0;v<=d;v++){let x=v/d,y=(x-.12)*Math.PI*.96,T=h*Math.cos(Math.min(y,Math.PI*.5))-Math.pow(Math.max(0,x-.14),1.38)*i*t,S=(.72+f*.65)*(.42+.85*Math.pow(x,.55))*t,w=m+p*x,b=Math.sin(w)*S,E=Math.cos(w)*S,R=Math.hypot(T,b,E);if(R<1.02){let C=1.03/Math.max(R,1e-4);g.push(T*C,b*C,E*C)}else g.push(T,b,E)}n.push({pts:g,closed:!1,apex:i*t})}return n}function La(t,e,o){let r=Math.hypot(t+o,e),i=Math.hypot(t-1+o,e);return(1-o)/Math.max(r,1e-4)+o/Math.max(i,1e-4)+.5*(t*t+e*e)}function Eg(t){let e=i=>{let n=i+t,a=i-1+t;return i-(1-t)*n/Math.abs(n)**3-t*a/Math.abs(a)**3},o=i=>{let n=i;for(let a=0;a<60;a++){let s=(e(n+1e-7)-e(n-1e-7))/2e-7,l=n-e(n)/s;if(!Number.isFinite(l))break;if(Math.abs(l-n)<1e-13){n=l;break}n=l}return n},r=Math.cbrt(t/3);return[[o(1-t-r),0],[o(1-t+r),0],[o(-1-5*t/12),0],[.5-t,Math.sqrt(3)/2],[.5-t,-Math.sqrt(3)/2]]}function Vp(t,e=360,o=1.6){let r=Eg(t),i=r.map(([p,g])=>La(p,g,t)),[n,a,s,l]=i,u=[n*1.32,n*1.16,n*1.07,n*1.025,n,a,s,l+(s-l)*.62,l+(s-l)*.3,l+(s-l)*.1,l+(s-l)*.025],c=new Float32Array((e+1)*(e+1)),m=2*o/e;for(let p=0;p<=e;p++)for(let g=0;g<=e;g++)c[p*(e+1)+g]=La(-o+g*m,-o+p*m,t);let f=[],h=[];return u.forEach((p,g)=>{for(let d=0;d<e;d++)for(let v=0;v<e;v++){let x=c[d*(e+1)+v],y=c[d*(e+1)+v+1],T=c[(d+1)*(e+1)+v+1],S=c[(d+1)*(e+1)+v],w=-o+v*m,b=-o+d*m,E=[],R=(C,O,G,k,B,Q)=>{if((C-p)*(O-p)<0){let pe=(p-C)/(O-C);E.push(G+(B-G)*pe,k+(Q-k)*pe)}};R(x,y,w,b,w+m,b),R(y,T,w+m,b,w+m,b+m),R(T,S,w+m,b+m,w,b+m),R(S,x,w,b+m,w,b);for(let C=0;C+3<E.length;C+=4)f.push(E[C],E[C+1],E[C+2],E[C+3]),h.push(g/(u.length-1))}}),{segs:f,segLevel:h,levels:u,lagrange:r,omegaL:i}}var Hp=`
const int NSTOP = 11;
float auStop(int i){ return i==0?0.:i==1?.387:i==2?.723:i==3?1.:i==4?1.524:i==5?5.203:i==6?9.537:i==7?19.19:i==8?30.07:i==9?39.48:80.; }
float visStop(int i){ return 2.*(i==0?0.:i==1?16.:i==2?28.:i==3?40.:i==4?55.:i==5?88.:i==6?122.:i==7?152.:i==8?175.:i==9?194.:194.+(80.-39.48)*(19./9.41)); }
float auToVis(float au){
  for(int i=1;i<NSTOP;i++){ if(au<=auStop(i)){ float k=(au-auStop(i-1))/(auStop(i)-auStop(i-1)); return mix(visStop(i-1),visStop(i),k);} }
  return visStop(NSTOP-1);
}
float visToAu(float v){
  for(int i=1;i<NSTOP;i++){ if(v<=visStop(i)){ float k=(v-visStop(i-1))/(visStop(i)-visStop(i-1)); return mix(auStop(i-1),auStop(i),k);} }
  return auStop(NSTOP-1);
}
`,Op={magnetic:{stops:["#efb779","#9aeeff","#4de1c7","#6574ee"],zh:"\u65E5\u4FA7\u538B\u7F29\u4E0E\u80CC\u65E5\u78C1\u5C3E",en:"Compressed dayside and antisolar tail",model:{zh:"\u5730\u7403\u78C1\u5C42\u9876 \xB7 Shue 1998\uFF1B\u5176\u4ED6\u884C\u661F \xB7 \u538B\u529B\u7F29\u653E\u8FD1\u4F3C",en:"Earth magnetopause \xB7 Shue 1998; other planets \xB7 pressure scaling"}},radiation:{stops:["#b45cff","#ff6fd0","#ffb84d","#fff1c9"],zh:"\u8D28\u5B50\u5185\u5E26 \u2192 \u69FD\u533A \u2192 \u7535\u5B50\u5916\u5E26",en:"Proton belt \u2192 slot \u2192 electron belt",model:{zh:"\u5076\u6781 L \u58F3 \xB7 \u5F39\u8DF3 + \u6F02\u79FB\uFF08AE8/AP8 \u91CF\u7EA7\uFF09",en:"Dipole L-shells \xB7 bounce + drift (AE8/AP8 scale)"}},solarWind:{stops:["#e49155","#f0c891","#81b6bd","#428ca6"],zh:"\u65E5\u5195\u7FBD\u6D41 \u2192 \u884C\u661F\u9645\u5BC6\u5EA6\u5E26",en:"Coronal plumes \u2192 interplanetary density bands",model:{zh:"Parker \u87BA\u65CB\u793A\u610F \xB7 \u629B\u7269\u9762\u6FC0\u6CE2\u4E0E\u53C2\u6570\u5316\u7ED5\u6D41",en:"Parker spiral \xB7 parabolic shock and schematic flow"}},potential:{stops:["#ffcf6b","#ff9a52","#6aa8ff","#2b3f9e"],zh:"\u52BF\u9631 \u2192 L1/L2 \u2192 L4/L5 \u5E73\u53F0",en:"Well \u2192 L1/L2 \u2192 L4/L5 plateau",model:{zh:"\u5706\u9650\u5236\u4E09\u4F53\u95EE\u9898 \xB7 \u6709\u6548\u52BF\u7B49\u503C\u7EBF\uFF08\u96F6\u901F\u5EA6\u66F2\u7EBF\uFF09",en:"Circular restricted 3-body \xB7 zero-velocity curves"}}};var A=D(Y(),1),Fp=t=>{Pt.getState().enabled&&Pt.getState().setEnabled(!1),Fe.getState().setScienceField({scienceFieldEnergy:t})},Sg=(t,e)=>{if(t==null)return"\u2014";let o=Math.max(0,Math.round((Date.now()-t)/6e4));return o<1?e?"\u521A\u521A":"just now":o<120?e?`${o} \u5206\u949F\u524D`:`${o} min ago`:new Date(t).toISOString().slice(5,16).replace("T"," ")+" UTC"};function kp({zh:t,compact:e=!1}){let o=Pt(),r=(n,a)=>t?n:a,i=o.wind;return(0,A.jsxs)("div",{className:"fx-live","data-on":o.enabled?"yes":"no","data-compact":e?"yes":"no",children:[(0,A.jsxs)("button",{type:"button",className:"fx-live__toggle","aria-pressed":o.enabled,onClick:()=>o.setEnabled(!o.enabled),children:[(0,A.jsx)("i",{"aria-hidden":"true"}),(0,A.jsx)("span",{children:r("\u5B9E\u65F6 \xB7 NOAA","LIVE \xB7 NOAA")})]}),o.enabled&&(0,A.jsx)("span",{className:"fx-live__read",children:o.status==="loading"&&!i?r("\u6B63\u5728\u8BFB\u53D6 L1 \u89C2\u6D4B\u2026","Reading L1\u2026"):o.status==="error"&&!i?r("\u6682\u4E0D\u53EF\u7528","Unavailable"):i?(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)("b",{children:i.speed!=null?Math.round(i.speed):"\u2014"}),(0,A.jsx)("em",{children:"km/s"}),(0,A.jsx)("b",{children:i.bz!=null?(i.bz>=0?"+":"\u2212")+Math.abs(i.bz).toFixed(0):"\u2014"}),(0,A.jsx)("em",{children:"nT Bz"}),i.kp!=null&&(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)("b",{children:i.kp.toFixed(1)}),(0,A.jsx)("em",{children:"Kp"})]}),(0,A.jsxs)("small",{children:[i.stale?r("\u79BB\u7EBF\u5FEB\u7167 \xB7 ","cached \xB7 "):"",Sg(i.observedAt,t)]})]}):null})]})}var Np=[["magnetic","\u78C1\u5C42","Magneto"],["radiation","\u8F90\u5C04\u5E26","Belts"],["solarWind","\u592A\u9633\u98CE","Wind"],["potential","\u52BF\u80FD\u573A","Potential"]],Bp=[["\u5E73\u9759","Quiet"],["\u589E\u5F3A","Elevated"],["\u9AD8\u6270\u52A8","High"],["\u6781\u7AEF\u6270\u52A8","Extreme"]],wg={type:"spring",stiffness:520,damping:40};function zp(t){let e=Fe(s=>s.scienceFieldEnergy),o=Pt(),r=Rp(e,o),i=Fe(s=>s.scienceFieldKind),n=Cp(r),a=(s,l)=>t?s:l;return{kind:i,energy:r,wind:n,level:a(Bp[n.level][0],Bp[n.level][1]),rows:[[a("\u901F\u5EA6","Speed"),`${Math.round(n.v)}`,"km/s"],[a("\u5BC6\u5EA6","Density"),n.n.toFixed(1),"cm\u207B\xB3"],[a("\u52A8\u538B","Pressure"),n.p.toFixed(2),"nPa"],["IMF Bz",`${n.bz>=0?"+":"\u2212"}${Math.abs(n.bz).toFixed(1)}`,"nT"],[a("\u5730\u7403\u78C1\u5C42\u9876","Earth nose"),n.earthR0.toFixed(1),"R\u2295"]]}}function Mg({kind:t,zh:e}){let o=Op[t],r=t==="magnetic"||t==="solarWind";return(0,A.jsxs)("div",{className:"fx-legend",children:[(0,A.jsx)("i",{style:{background:`linear-gradient(90deg, ${o.stops.join(", ")})`}}),(0,A.jsx)("span",{children:e?o.zh:o.en}),r&&(0,A.jsx)("div",{className:"fx-legend__keys",children:(e?["\u5165\u5C04\u98CE","\u5F13\u6FC0\u6CE2","\u78C1\u9798","\u78C1\u5C3E"]:["Upstream","Bow shock","Sheath","Tail"]).map((i,n)=>(0,A.jsx)("span",{style:{"--field-color":["#efb779","#9aeeff","#4de1c7","#6574ee"][n]},children:i},i))}),(0,A.jsxs)("small",{children:[(0,A.jsx)("b",{children:e?"\u6A21\u578B":"MODEL"}),e?o.model.zh:o.model.en]})]})}function qV({zh:t}){let e=Fe(),o=zp(t),r=(n,a)=>t?n:a,i=e.setScienceField;return(0,A.jsxs)("div",{className:"fx-panel",children:[(0,A.jsx)("div",{className:"sx-seg sx-seg--4",role:"group","aria-label":r("\u79D1\u5B66\u573A\u7C7B\u578B","Field type"),children:Np.map(([n,a,s])=>(0,A.jsxs)("button",{type:"button","aria-pressed":e.scienceFieldKind===n,onClick:()=>i({scienceFieldKind:n}),children:[e.scienceFieldKind===n&&(0,A.jsx)(wp.span,{className:"sx-seg__on",layoutId:"science-field-on",transition:wg}),(0,A.jsx)("span",{children:r(a,s)})]},n))}),(0,A.jsx)(Mg,{kind:e.scienceFieldKind,zh:t}),(0,A.jsxs)("label",{className:"sx-field-range",children:[(0,A.jsxs)("span",{children:[r("\u592A\u9633\u98CE\u60C5\u666F\u6307\u6570","Wind scenario index")," ",(0,A.jsxs)("b",{"data-level":o.wind.level,children:[o.level," \xB7 ",o.energy]})]}),(0,A.jsx)("input",{type:"range",min:"0",max:"100",value:o.energy,onChange:n=>Fp(Number(n.target.value))})]}),(0,A.jsx)(kp,{zh:t}),(0,A.jsx)("p",{className:"fx-read__title",children:r("1 AU \u60C5\u666F\u6A21\u578B \xB7 \u5730\u7403\u78C1\u5C42\u9876\u4E3A\u65E5\u4E0B\u70B9\u8DDD\u79BB","1 AU scenario model \xB7 Earth subsolar standoff")}),(0,A.jsx)("dl",{className:"fx-read",children:o.rows.map(([n,a,s])=>(0,A.jsxs)("div",{children:[(0,A.jsx)("dt",{children:n}),(0,A.jsxs)("dd",{children:[a,(0,A.jsx)("em",{children:s})]})]},n))}),(0,A.jsxs)("label",{className:"sx-field-range",children:[(0,A.jsxs)("span",{children:[r("\u56FE\u5C42\u900F\u660E\u5EA6","Layer opacity")," ",(0,A.jsxs)("b",{children:[Math.round(e.scienceFieldOpacity*100),"%"]})]}),(0,A.jsx)("input",{type:"range",min:"0.08",max:"1",step:"0.01",value:e.scienceFieldOpacity,onChange:n=>i({scienceFieldOpacity:Number(n.target.value)})})]}),(0,A.jsxs)("label",{className:"sx-field-range",children:[(0,A.jsxs)("span",{children:[r("\u7ED8\u5236\u7C92\u5B50\u5BC6\u5EA6","Rendered particle density")," ",(0,A.jsxs)("b",{children:[Math.round(e.scienceFieldDensity*100),"%"]})]}),(0,A.jsx)("input",{type:"range",min:"0.25",max:"1",step:"0.01",value:e.scienceFieldDensity,onChange:n=>i({scienceFieldDensity:Number(n.target.value)})})]}),(0,A.jsxs)("label",{className:"fx-check",children:[(0,A.jsx)("input",{type:"checkbox",checked:e.scienceFieldContours,onChange:n=>i({scienceFieldContours:n.target.checked})}),(0,A.jsxs)("span",{children:[r("\u7EC6\u8282\u6D41\u7EBF","Detail streamlines"),(0,A.jsx)("small",{children:r("\u78C1\u529B\u7EBF\u6392\u7EBF\u4E0E\u6D41\u52A8\u8109\u51B2","Field-line hatching and pulses")})]})]}),(0,A.jsx)("p",{className:"fx-note",children:r("\u989C\u8272\u533A\u5206\u7ED3\u6784\uFF0C\u660E\u6697\u4E3A\u663E\u793A\u6743\u91CD\u3002NOAA \u901F\u5EA6\u4E0E Bz \u53EF\u6620\u5C04\u5230\u60C5\u666F\u6307\u6570\u3002\u56FE\u8C31\u53EF\u538B\u7F29\u6BD4\u4F8B\u3002","Color identifies structures and brightness controls visibility. NOAA speed and Bz can drive the scenario index. Atlas scale may be compressed.")})]})}function YV({zh:t}){let e=Fe(),o=zp(t),r=(n,a)=>t?n:a,i=e.setScienceField;return(0,A.jsxs)("section",{className:"sim-card fx-sim","data-open":e.spaceWeatherOpen?"yes":"no",children:[(0,A.jsxs)("header",{children:[(0,A.jsxs)("small",{children:[r("\u591A\u7EF4\u79D1\u5B66\u573A","SCIENCE FIELDS")," \xB7 M"]}),(0,A.jsxs)("button",{type:"button",className:"sim-engage","data-on":e.spaceWeatherOpen?"yes":"no",onClick:()=>e.toggleSpaceWeather(),children:[(0,A.jsx)("i",{}),e.spaceWeatherOpen?r("\u5F00\u542F","ON"):r("\u5173\u95ED","OFF")]})]}),e.spaceWeatherOpen&&(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)("div",{className:"fx-sim__kinds",role:"group",children:Np.map(([n,a,s])=>(0,A.jsx)("button",{type:"button","data-on":e.scienceFieldKind===n?"yes":"no",onClick:()=>i({scienceFieldKind:n}),children:r(a,s)},n))}),(0,A.jsxs)("label",{className:"fx-sim__range",children:[(0,A.jsxs)("span",{children:[r("\u592A\u9633\u98CE\u60C5\u666F\u6307\u6570","WIND SCENARIO")," ",(0,A.jsx)("b",{children:o.level})]}),(0,A.jsx)("input",{type:"range",min:"0",max:"100",value:o.energy,onChange:n=>Fp(Number(n.target.value))})]}),(0,A.jsx)(kp,{zh:t,compact:!0}),(0,A.jsx)("dl",{className:"fx-sim__read",children:o.rows.map(([n,a,s])=>(0,A.jsxs)("div",{children:[(0,A.jsx)("dt",{children:n}),(0,A.jsxs)("dd",{children:[a,(0,A.jsx)("em",{children:s})]})]},n))}),(0,A.jsx)("p",{className:"fx-sim__note",children:r("1 AU \u60C5\u666F\u6A21\u578B \xB7 \u5730\u7403\u65E5\u4E0B\u70B9\u8DDD\u79BB \xB7 N \u5207\u6362\u573A\u7C7B\u578B","1 AU SCENARIO \xB7 EARTH SUBSOLAR STANDOFF \xB7 N NEXT FIELD")})]})]})}var Ip=new WeakMap,Wp=262144;async function Gp(t,e,o){let r=e.image;if(typeof ImageBitmap>"u"||!(r instanceof ImageBitmap)||r.width>t.capabilities.maxTextureSize||r.height>t.capabilities.maxTextureSize)return;let i=t.getContext(),n=()=>o.aborted||i.isContextLost(),a=u=>{let m=(Ip.get(t)??Promise.resolve()).then(async()=>{n()||(await new Promise(requestAnimationFrame),n()||u())});return Ip.set(t,m.catch(()=>{})),m};if(r.width*r.height<=Wp){await a(()=>t.initTexture(e));return}if(await a(()=>{e.source.dataReady=!1;try{t.initTexture(e)}finally{e.source.dataReady=!0}}),n())return;let{__webglTexture:s}=t.properties.get(e);if(!s)return;let l=Math.max(1,Math.floor(Wp/r.width));for(let u=0;u<r.height;u+=l){if(n())return;let c=await createImageBitmap(r,0,u,r.width,Math.min(l,r.height-u),{colorSpaceConversion:"none",premultiplyAlpha:"none"});try{await a(()=>{t.state.bindTexture(i.TEXTURE_2D,s),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.NONE),i.texSubImage2D(i.TEXTURE_2D,0,0,u,i.RGBA,i.UNSIGNED_BYTE,c)})}finally{c.close()}}e.generateMipmaps&&await a(()=>{t.state.bindTexture(i.TEXTURE_2D,s),i.generateMipmap(i.TEXTURE_2D)})}var Va=D(N(),1);var Wl=new Set,Xp=!1;function iH(){Xp=!0}function Rg(t){let e=navigator.deviceMemory;return(t?.capabilities?.maxTextureSize??16384)<=4096||Xp||typeof e=="number"&&e<=4?2048:null}var Il=0,Up=[];async function Ag(t){Il>=2&&await new Promise(e=>Up.push(e)),Il++;try{return await t()}finally{Il--,Up.shift()?.()}}function Pg(){let t=be.level,e=ke.getState().textureQuality;return t==="LOW"||t==="SAFE"?"-512":e==="eco"||vt(gt())==="mobile"?"-1k":""}function nH(t){let e=navigator.deviceMemory??8,o=ke.getState().textureQuality;return nn(o).allowUltra16k&&t.capabilities.maxTextureSize>=16384&&(be.level==="ULTRA"||be.level==="HIGH")&&e>=8}function aH(){let t=ke.getState().textureQuality;return nn(t).allowHero8k&&be.level!=="LOW"&&be.level!=="SAFE"}function Cg(t,e){if(!e)return null;let o=/^(.*?)(-(?:[248]|16)k)?(\.[a-z]+)$/i.exec(t);return o?`${o[1]}${e}${o[3]}`:null}function _p(t){let e=be.settings,o=nn(ke.getState().textureQuality),r=Math.min(e.textureAnisotropy,o.anisotropy),i=e.textureMipmaps&&o.mipmaps;t.anisotropy===r&&t.generateMipmaps===i||(t.anisotropy=r,t.generateMipmaps=i,t.minFilter=i?Xi:Ko,t.needsUpdate=!0)}function jp(){Wl.forEach(_p)}var Kp=!1;function Dg(){Kp||(Kp=!0,be.subscribe(jp),ke.subscribe((t,e)=>{t.textureQuality!==e.textureQuality&&jp()}))}function zo(t,e=so,o){let[r,i]=(0,Va.useState)(null),n=r&&r.url===t?r.texture:null,a=s=>i(s&&t?{url:t,texture:s}:null);return(0,Va.useEffect)(()=>{if(Dg(),!t){a(null);return}let s=!1,l=new AbortController,u=Je(t.startsWith("/")||t.startsWith("http")?t:`/solar-atlas/${t}`),c=null,m=g=>{if(s){g.dispose();return}c=g,Wl.add(g),a(g)},f=()=>{s||a(null)},h=async g=>{if(typeof createImageBitmap=="function"){let d=await Br(g,{mode:"cors",signal:l.signal});if(!d.ok)throw new Error(String(d.status));let v=await d.blob(),x=Rg(o),y=await Ag(()=>createImageBitmap(v,{imageOrientation:"flipY",colorSpaceConversion:"none",premultiplyAlpha:"none"}));if(x){let S=Math.max(y.width,y.height);if(S>x){let w=x/S,b=await createImageBitmap(y,{resizeWidth:Math.max(1,Math.round(y.width*w)),resizeHeight:Math.max(1,Math.round(y.height*w)),resizeQuality:"medium"});y.close(),y=b}}if(s)throw y.close(),new Error("cancelled");let T=new dt(y);return T.flipY=!1,T.needsUpdate=!0,T.addEventListener("dispose",()=>y.close()),T}return await new Promise((d,v)=>{let x=new bu;x.setCrossOrigin("anonymous"),x.load(g,d,void 0,v)})},p=Cg(u,Pg());return(async()=>{let g;try{g=p?await h(p).catch(()=>h(u)):await h(u),g.colorSpace=e,_p(g),o&&await Gp(o,g,l.signal),m(g)}catch{g?.dispose(),f()}})(),()=>{s=!0,l.abort(),c&&(Wl.delete(c),c.dispose())}},[t,e,o]),n}var Ha=`
const float CLOUD_BOTTOM = ${1.002.toFixed(3)};
const float CLOUD_TOP = ${1.012.toFixed(3)};
const float CLOUD_EXTINCTION = ${240 .toFixed(1)};
vec2 cloudUv(vec3 p){
  vec3 n = normalize(p);
  return vec2(fract(atan(n.z, -n.x) / 6.2831853 + uTime * .00012),
    .5 + asin(clamp(n.y, -1., 1.)) / 3.14159265);
}
float earthCloudDensity(vec3 p){
  float h = (length(p) - CLOUD_BOTTOM) / (CLOUD_TOP - CLOUD_BOTTOM);
  if(h <= 0. || h >= 1.) return 0.;
  float c = smoothstep(.055, .86, texture2D(uClouds, cloudUv(p)).r);
  if(c < .005) return 0.;
  float top = mix(.32, 1., smoothstep(.08, .85, c));
  float profile = smoothstep(0., .16, h) * (1. - smoothstep(top * .55, top, h));
  // Restrained 3D erosion adds depth without replacing satellite filaments with noise.
  float erosion = mix(.88, 1., noise3(p * 420.));
  return c * profile * erosion * 1.8;
}
// Positive exit of a ray from a concentric sphere. All distances are Earth radii.
float cloudExit(vec3 p, vec3 ray, float r){
  float b = dot(p, ray);
  return -b + sqrt(max(b*b + r*r - dot(p,p), 0.));
}
`;var Ct=`
float hash31(vec3 p){
  p = fract(p * 0.3183099 + vec3(0.11, 0.17, 0.13));
  p *= 17.0;
  return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
}
float noise3(vec3 x){
  vec3 i = floor(x);
  vec3 f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(mix(hash31(i + vec3(0.0,0.0,0.0)), hash31(i + vec3(1.0,0.0,0.0)), f.x),
        mix(hash31(i + vec3(0.0,1.0,0.0)), hash31(i + vec3(1.0,1.0,0.0)), f.x), f.y),
    mix(mix(hash31(i + vec3(0.0,0.0,1.0)), hash31(i + vec3(1.0,0.0,1.0)), f.x),
        mix(hash31(i + vec3(0.0,1.0,1.0)), hash31(i + vec3(1.0,1.0,1.0)), f.x), f.y),
    f.z);
}
float fbm3(vec3 p){
  float a = 0.5;
  float s = 0.0;
  for (int i = 0; i < 5; i++) { s += a * noise3(p); p *= 2.03; a *= 0.5; }
  return s;
}
`,Lg=`
// \u73AF\u5F62\u5C71\uFF1A\u591A\u5C3A\u5EA6\u5706\u73AF\u7ED3\u6784\uFF0C\u50CF\u79D1\u5B66\u63D2\u753B\u91CC\u7684\u649E\u51FB\u5751\uFF0C\u800C\u4E0D\u662F\u771F\u5B9E\u5730\u5F62
float craterField(vec3 p){
  float acc = 0.0;
  float scale = 5.0;
  for (int i = 0; i < 4; i++){
    vec3 q = p * scale;
    vec3 cell = floor(q);
    vec3 f = fract(q) - 0.5;
    float h = hash31(cell);
    vec3 offset = vec3(hash31(cell + 1.7), hash31(cell + 3.1), hash31(cell + 5.9)) - 0.5;
    float d = length(f - offset * 0.55);
    float r = 0.15 + h * 0.24;
    acc += (smoothstep(0.03, 0.0, abs(d - r)) - 0.35 * smoothstep(r, 0.0, d)) * (h - 0.45) * (2.2 / scale);
    scale *= 2.15;
  }
  return acc;
}

// \u6C14\u6001\u884C\u661F\u7EAC\u5411\u5E26\u7EB9\uFF1A\u7528\u7EAC\u5EA6 + \u6270\u52A8\u566A\u58F0\u9A71\u52A8
float bandPattern(vec3 p, float freq, float warp, float t){
  float lat = p.y;
  float w = (fbm3(p * 2.6 + vec3(0.0, t * 0.012, 0.0)) - 0.5) * warp;
  return fbm3(vec3(lat * freq + w, 0.4, 0.7) * 1.6);
}

// \u5927\u98CE\u66B4\uFF1A\u4E00\u9897\u692D\u5706\u5F62\u7684\u6DA1\u65CB
float stormSpot(vec3 p, float lon, float lat){
  vec2 d = vec2((lon - 0.55) * 1.25, (lat + 0.22) * 2.4);
  return smoothstep(0.24, 0.0, length(d));
}
`,Gl=`
uniform float uGeoidDisp;
uniform sampler2D uGeoidMap;
varying vec3 vWorldPos;
varying vec3 vNormalW;
varying vec2 vUv;
varying vec3 vLocal;
/* 2026-10-26\uFF1A\u4E1C / \u5317\u5207\u5411\uFF08\u4E16\u754C\u7A7A\u95F4\uFF09\uFF0C\u7ED9\u771F\u5B9E\u5730\u5F62\u6CD5\u7EBF\u8D34\u56FE\u7528\uFF08uRelief\uFF09\uFF1B\u4E0D\u7528\u65F6\u53EA\u662F\u4E24\u4E2A\u95F2\u7F6E\u7684 varying */
varying vec3 vEastW;
varying vec3 vNorthW;
void main(){
  vUv = uv;
  /* \u7269\u4F53\u7A7A\u95F4\u65B9\u5411\uFF1A\u7403\u9762\u8D34\u56FE\u7684 UV \u5C31\u5B9A\u4E49\u5728\u8FD9\u4E2A\u5750\u6807\u7CFB\u91CC\uFF0C\u4E91\u5F71\u7684\u6295\u5F71\u5FC5\u987B\u7528\u5B83 */
  vLocal = normalize(position);
  vec3 pos = position;
  vec3 normL = normal;
  /* E6\uFF1A\u5730\u7403\u91CD\u529B\u573A\u5927\u5730\u6C34\u51C6\u9762\u201C\u571F\u8C46\u5730\u7403\u201D\u5938\u5F20\u5F62\u53D8\uFF08\u5730\u7403\u9875\u4E0D\u8BBE uGeoidDisp\uFF0C\u9ED8\u8BA4 0 \u4E0D\u89E6\u53D1\uFF09 */
  if (uGeoidDisp > 0.001) {
    float h0 = texture2D(uGeoidMap, uv).r;
    float h = h0 - 0.52;
    float r = length(position);
    pos += vLocal * (h * uGeoidDisp * 0.22 * r);
    float eps = 0.005;
    float hx = texture2D(uGeoidMap, vec2(fract(uv.x + eps), uv.y)).r - h0;
    float hy = texture2D(uGeoidMap, vec2(uv.x, clamp(uv.y + eps, 0.001, 0.999))).r - h0;
    vec3 eL = cross(vec3(0.0, 1.0, 0.0), vLocal);
    eL = length(eL) > 1e-5 ? normalize(eL) : vec3(1.0, 0.0, 0.0);
    vec3 nL = cross(vLocal, eL);
    normL = normalize(normal - (eL * hx + nL * hy) * uGeoidDisp * 2.4);
  }
  vec4 worldPos = modelMatrix * vec4(pos, 1.0);
  vWorldPos = worldPos.xyz;
  vNormalW = normalize((modelMatrix * vec4(normL, 0.0)).xyz);
  /* SphereGeometry \u7684\u7EA6\u5B9A\uFF08utils/surfaceCoordinates\uFF09\uFF1A\u4E1C\u7ECF\u6307\u5411 \u2212Z\uFF0C\u6240\u4EE5\u4E1C\u5411 = cross(+Y, n) */
  vec3 eastL = cross(vec3(0.0, 1.0, 0.0), vLocal);
  eastL = length(eastL) > 1e-5 ? normalize(eastL) : vec3(1.0, 0.0, 0.0);
  vec3 northL = cross(vLocal, eastL);
  vEastW = normalize((modelMatrix * vec4(eastL, 0.0)).xyz);
  vNorthW = normalize((modelMatrix * vec4(northL, 0.0)).xyz);
  // \u4F7F\u7528 CPU Float64 \u9884\u4E58\u7684 modelViewMatrix\uFF0C\u675C\u7EDD\u7B49\u6BD4 1:1 \u6A21\u5F0F\u4E0B\u8FDC\u8DDD\u5929\u4F53\uFF08\u5982 39.5 AU \u51A5\u738B\u661F/\u5361\u620E\uFF09GPU Float32 \u4E16\u754C\u5750\u6807\u9876\u70B9\u91CF\u5316\u5D29\u574F
  gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
}
`,qp=`
precision highp float;

uniform vec3 uSunPosition;
uniform sampler2D uMap;
uniform float uHasMap;
uniform sampler2D uNight;
uniform sampler2D uClouds;
uniform float uHasClouds;
uniform float uTime;
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform vec3 uColorC;
uniform float uSurfaceMode;
uniform vec3 uAtmoColor;
uniform float uAtmoStrength;
uniform float uNightLights;
uniform float uDim;
/**
 * \u4E8C\u6B21\u5347\u7EA7\uFF082026-10-22\uFF09\uFF1A\u8FD9\u4E09\u9879\u53EA\u5F71\u54CD\u592A\u9633\u7CFB\u573A\u666F\uFF0C\u5730\u7403\u9875\uFF08src/components/globe\uFF09
 * \u4E0D\u8BBE\u7F6E\u5B83\u4EEC\uFF0C\u4E8E\u662F\u9ED8\u8BA4 0 = \u4FDD\u6301\u539F\u6709\u5916\u89C2\uFF0C\u516C\u5171\u7740\u8272\u5668\u4E0D\u4F1A\u88AB\u7275\u8FDE\u3002
 *
 *   uTermSoft    \u6668\u660F\u7EBF\u534A\u5F71\u5BBD\u5EA6\u30020 = \u65E7\u7248\u7684\u786C\u8FB9\uFF1B1 = \u6700\u67D4\u3002
 *   uOceanLight  \u6D77\u6D0B\u6DF1\u6D45\u30020 = \u65E7\u7248\u7684\u538B\u6697\u6D77\u519B\u84DD\uFF1B1 = \u63D0\u4EAE\u540E\u7684\u660E\u4EAE\u6D77\u9762\u3002
 *   uLift        \u663C\u591C\u7EBF\u4EE5\u5916\u6574\u4F53\u52A0\u7684\u5730\u57FA\u4EAE\u5EA6\uFF0C\u89E3\u51B3"\u6574\u9897\u7403\u53D1\u6697"\u3002
 */
uniform float uTermSoft;
uniform float uOceanLight;
uniform float uLift;
/**
 * \u4E91\u5F71\u6295\u5F71\uFF08\u5730\u7403\u4E13\u7528\uFF09\u3002
 *
 * uSunLocal      \u592A\u9633\u65B9\u5411\uFF0C\u6362\u7B97\u5230**\u7269\u4F53\u7A7A\u95F4**\u2014\u2014\u7403\u9762\u8D34\u56FE\u7684 UV \u5B9A\u4E49\u5728\u8FD9\u4E2A\u5750\u6807\u7CFB\u91CC\uFF0C
 *                \u592A\u9633\u5728\u7269\u4F53\u7A7A\u95F4\u91CC\u7684\u65B9\u5411\u4F1A\u968F\u81EA\u8F6C\u53D8\u5316\uFF0C\u4E91\u5F71\u56E0\u6B64\u4F1A\u8DDF\u7740\u4E00\u8D77\u8F6C\u3002
 * uCloudShadow   0 = \u5173\uFF08\u5730\u7403\u9875\u90A3\u4EFD\u6750\u8D28\u4E0D\u8BBE\uFF0C\u4FDD\u6301\u65E7\u5916\u89C2\uFF09\uFF0C1 = \u5F00\u3002
 */
uniform vec3 uSunLocal;
uniform float uCloudShadow;
/** 1 = cloud-free photographic surface; ocean-only reference grading. */
uniform float uPhotoSurface;
/**
 * \u73AF\u5F71\uFF08\u592A\u9633\u7CFB\u573A\u666F\u7684\u571F\u661F\u4E13\u7528\uFF09\uFF1A\u6CBF\u592A\u9633\u65B9\u5411\u4ECE\u8868\u9762\u70B9\u5C04\u5411\u73AF\u9762\uFF0C\u53D6\u73AF\u8D34\u56FE\u7684\u5149\u5B66\u539A\u5EA6\u906E\u6321\u76F4\u5C04\u5149\u3002
 * \u5730\u7403\u9875\u4E0D\u8BBE\u7F6E uRingShadow\uFF0C\u9ED8\u8BA4 0 = \u65E7\u884C\u4E3A\u3002\u534A\u5F84\u4E0E\u4E2D\u5FC3\u90FD\u662F\u4E16\u754C\u5750\u6807\u3002
 */
uniform float uRingShadow;
uniform sampler2D uRingShadowMap;
uniform vec3 uRingNormal;
uniform vec3 uRingCenter;
uniform float uRingInner;
uniform float uRingOuter;
uniform float uRingOpacity;
/**
 * \u771F\u5B9E\u5730\u5F62\u6CD5\u7EBF\uFF082026-10-26\uFF0C\u592A\u9633\u7CFB\u573A\u666F\u4E13\u7528\uFF1B\u5730\u7403\u9875\u4E0D\u8BBE\u7F6E = 0 = \u65E7\u884C\u4E3A\uFF09\u3002
 * uNormalMap\uFF1Apipeline/planet-tiles/dem_normals.py \u7531 LOLA / MOLA \u9AD8\u7A0B\u7B97\u51FA\u7684\u5761\u5EA6\u56FE\uFF08R \u4E1C\u5411\u3001G \u5317\u5411\uFF0C0.5 = \u5E73\uFF09\u3002
 * uReliefStrength\uFF1A\u5761\u5EA6\u653E\u5927\u500D\u6570\uFF08\u89C6\u89C9\u5938\u5F20\uFF0C\u6708\u9762 ~2.5\uFF0C\u706B\u661F ~4\uFF09\u3002
 */
uniform float uRelief;
uniform sampler2D uNormalMap;
uniform float uReliefStrength;
/**
 * 2026-10-27\uFF0C\u592A\u9633\u7CFB\u56FE\u8C31\u4E13\u7528\uFF08\u5730\u7403\u9875\u4E0D\u8BBE\uFF0C= 0 \u65F6\u5B8C\u5168\u662F\u65E7\u5916\u89C2\uFF09\uFF1A
 * uCinematic\uFF1A\u7535\u5F71\u6D77\u62A5\u5F0F\u5E03\u5149\uFF08\u7528\u6237\u53C2\u8003 \u571F\u661F\u53C2\u8003/5a0541\uFF09\u2014\u2014\u5305\u88F9\u5F0F\u6F2B\u53CD\u5C04\u8BA9\u660E\u6697\u8FC7\u6E21\u94FA\u6EE1\u534A\u4E2A\u7403\u9762\uFF0C
 *   \u6697\u9762\u7559\u4E00\u5C42\u6696\u8272\u7684\u73AF\u5883\u53CD\u5C04\uFF08\u4E0D\u518D\u662F\u7EAF\u9ED1\uFF09\uFF0C\u53D7\u5149\u4E00\u4FA7\u4E34\u8FB9\u6709\u4E00\u5708\u96FE\u72B6\u7684\u4EAE\u8FB9\u3002
 * uScience\uFF1A\u79D1\u5B66\u56FE\u5C42\uFF08\u4F2A\u5F69\u8272\u9AD8\u7A0B / \u77FF\u7269 / \u70ED\u7EA2\u5916\uFF09\u3002\u8D34\u56FE\u6309\u539F\u8272\u663E\u793A\u3001\u4E0D\u505A\u9010\u5929\u4F53\u8C03\u8272\uFF0C
 *   \u7167\u660E\u538B\u5E73\u5230"\u80FD\u770B\u6E05\u591C\u9762\u6570\u636E"\u7684\u7A0B\u5EA6\uFF0C\u540C\u65F6\u4FDD\u7559\u4E00\u70B9\u660E\u6697\u4EA4\u4EE3\u7403\u9762\u3002
 */
uniform float uCinematic;
uniform float uScience;
/* E7 \u6781\u5730\u6D77\u51B0 1979\u20132026 \u65F6\u95F4\u8F74\u7740\u8272\u5668\u53C2\u6570\uFF08\u9ED8\u8BA4 0 \u4E0D\u89E6\u53D1\uFF09 */
uniform float uSeaIceMode;
uniform float uSeaIceYearT;
uniform sampler2D uSeaIceMap;
/* E8 \u4EBA\u7C7B\u591C\u5149 2012\u20132026 \u5341\u5E74\u53D8\u8FC1\u7740\u8272\u5668\u53C2\u6570\uFF080=\u5173, 1=\u6F14\u53D8, 2=\u589E\u51CF\u5DEE\u503C\uFF09 */
uniform float uNightTrendMode;
uniform float uNightYearT;
uniform sampler2D uNightTrendMap;
/* P2 \u65E5\u5168\u98DF\u5730\u7403\u672C\u5F71\u5B9E\u65F6\u6295\u5F71\uFF08\u7269\u4F53\u7A7A\u95F4\u672C\u5F71\u4E2D\u5FC3\u65B9\u5411\uFF0C\u9ED8\u8BA4 0 \u4E0D\u89E6\u53D1\uFF09 */
uniform float uEclipseOn;
uniform vec3 uEclipseLocalDir;

varying vec3 vWorldPos;
varying vec3 vNormalW;
varying vec2 vUv;
varying vec3 vLocal;
varying vec3 vEastW;
varying vec3 vNorthW;

${Ct}
${Lg}
${Ha}

/**
 * \u771F\u5B9E\u8D34\u56FE\u4F18\u5148\uFF08NASA / Solar System Scope \u7684 2K \u8D34\u56FE\uFF09\u3002
 * \u6728\u661F\u7684\u5927\u7EA2\u6591\u3001\u571F\u661F\u7684\u5E26\u7EB9\u3001\u5730\u7403\u7684\u4E91\u4E0E\u6D77\u3001\u6C34\u661F\u7684\u73AF\u5F62\u5C71\u90FD\u5728\u8D34\u56FE\u91CC\uFF0C
 * \u4E0D\u9700\u8981\u4E5F\u4E0D\u5E94\u8BE5\u518D\u53E0\u4E00\u5C42\u7A0B\u5E8F\u5316\u7EB9\u7406\u2014\u2014\u90A3\u624D\u662F"\u5047"\u7684\u6765\u6E90\u3002
 */
vec3 mappedSurface(vec3 n, vec3 p, int mode){
  float cloudShade = 0.0;
  vec3 base = texture2D(uMap, vUv).rgb;
  if (mode == 5) {
    // Integrate the same satellite-driven density as the cloud volume along sunlight.
    // A sphere intersection naturally lengthens and offsets shadows near the terminator.
    if (uHasClouds > 0.5 && uCloudShadow > 0.5) {
      vec3 point = normalize(vLocal);
      vec3 sunL = normalize(uSunLocal);
      float start = cloudExit(point, sunL, CLOUD_BOTTOM);
      float span = cloudExit(point, sunL, CLOUD_TOP) - start;
      float opticalDepth = 0.;
      for(int i=0;i<4;i++){
        opticalDepth += earthCloudDensity(point + sunL * (start + (float(i)+.5)*span/4.))*span/4.;
      }
      cloudShade = (1.-exp(-opticalDepth*CLOUD_EXTINCTION))*.68;

    }
    float sea = smoothstep(0.12,0.50,(base.b-base.r)/(base.b+base.r+0.005));
    /**
     * \u4E0A\u9762\u8FD9\u6761\u6309"\u76F8\u5BF9\u5DEE"\u7B97\u7684\u6D77\u9646\u63A9\u7801\u5728\u6781\u6697\u7684\u6DF1\u6D77\u50CF\u7D20\u4E0A\u4F1A\u5931\u6548\uFF1A
     * \u5206\u6BCD\u91CC\u90A3\u4E2A +0.005 \u4E00\u65E6\u76D6\u8FC7\u50CF\u7D20\u81EA\u8EAB\u4EAE\u5EA6\uFF0C\u6BD4\u503C\u5C31\u6389\u56DE 0\uFF0C\u6D77\u9762\u4E0D\u518D\u88AB\u91CD\u6620\u5C04\uFF0C
     * \u4E8E\u662F\u592A\u5E73\u6D0B\u4E2D\u95F4\u7559\u4E0B\u4E00\u7247\u4E00\u7247\u7684\u7EAF\u9ED1\u6D1E\uFF08\u5B9E\u6D4B\u50CF\u7D20 (0,3,10)\uFF09\u3002
     * \u6539\u6210\u7528\u7EA2\u84DD**\u6BD4\u503C**\u5224\u65AD\u6C34\u4F53\uFF1A\u6DF1\u6D77 ~0.1\u3001\u9646\u5730 ~1.0\uFF0C\u4E0E\u4EAE\u5EA6\u65E0\u5173\u3002
     */
    float warmRatio = base.r / max(base.b, 1e-5);
    sea = max(sea, 1.0 - smoothstep(0.50, 1.85, warmRatio));
    /**
     * \u6D77\u5CB8\u7EBF\u7684"\u62A0\u56FE\u75D5\u8FF9"\uFF1A\u65E9\u671F\u7248\u672C\u7528\u9608\u503C\u628A\u6D77\u9762\u6574\u7247\u6362\u6210\u5E73\u8272\uFF0C\u4E8E\u662F\u9646\u5730\u4E0E\u6D77\u6D0B\u7684\u4EA4\u754C
     * \u51FA\u73B0\u4E00\u6761\u786C\u8FB9\u2014\u2014\u90A3\u4E0D\u662F\u8D34\u56FE\u7684\u95EE\u9898\uFF0C\u662F\u66FF\u6362\u989C\u8272\u65F6\u7684\u63A9\u7801\u592A\u9661\u3002
     * \u73B0\u5728\u63A9\u7801\u7528\u5F88\u5BBD\u7684\u8FC7\u6E21\u5E26\uFF080.50\u20131.85\uFF09\uFF0C\u5E76\u4E14\u628A\u8D34\u56FE\u81EA\u8EAB\u7684\u9AD8\u9891\u7EC6\u8282
     * \u6309\u6BD4\u4F8B\u4E58\u56DE\u53BB\uFF0C\u6D77\u5CB8\u7EBF\u56E0\u6B64\u662F"\u989C\u8272\u53D8\u4E86"\u800C\u4E0D\u662F"\u88AB\u526A\u5200\u526A\u8FC7"\u3002
     */
    float seaSoft = smoothstep(0.0, 1.0, sea);
    float luminance = dot(base,vec3(0.2126,0.7152,0.0722));
    // Photographic surface: keep warm land/ice, lift water into the reference grey-blue.
    if (uPhotoSurface > 0.5) {
      // Only blue-dominant water is lifted; neutral ice and warm land keep their albedo.
      float water = (1.-smoothstep(.48,.88,warmRatio)) * smoothstep(.003,.025,base.b-base.r);
      vec3 ocean = base * .35 + vec3(luminance) * .45 + vec3(.058,.062,.084);
      base = mix(base, ocean, water * uOceanLight);

      base *= 1.0 - cloudShade;
      return base;
    }
    // Muted land and a finite ocean reflectance, rather than crushed navy pixels.
    base = mix(base,vec3(luminance)*vec3(1.02,1.0,.98),.18 * (uPhotoSurface > 0.5 ? 0.45 : 1.0));
    /**
     * \u6D77\u6D0B\uFF1A\u65E7\u7248\u628A\u6D77\u9762\u538B\u5230 (0.026,0.040,0.065) \u8FD9\u79CD\u63A5\u8FD1\u9ED1\u7684\u6D77\u519B\u84DD\uFF0C
     * \u5728\u5927\u5C4F\u4E0A\u5C31\u662F"\u4E00\u5768\u6DF1\u5230\u770B\u4E0D\u89C1\u7EC6\u8282\u7684\u9ED1\u84DD"\u3002
     *
     * \u4E8C\u6B21\u5347\u7EA7\u6309\u7528\u6237\u7ED9\u7684 Blue Marble \u53C2\u8003\u56FE\u91CD\u65B0\u53D6\u8272\uFF1A\u90A3\u5F20\u56FE\u91CC\u6D77\u6D0B\u7684\u5B9E\u6D4B
     * \u5E73\u5747\u8272\u662F sRGB (59,66,87)\u2014\u2014**\u6697\u7070\u84DD**\uFF0C\u4E0D\u662F\u9971\u548C\u7684\u7687\u5BB6\u84DD\u3002\u6240\u4EE5\u8FD9\u91CC\u4E0D\u662F
     * \u63D0\u4EAE\uFF0C\u800C\u662F\u628A\u8D34\u56FE\u81EA\u8EAB\u7684\u6D77\u5E95\u5730\u5F62\uFF08\u6D0B\u4E2D\u810A\u3001\u6D77\u6C9F\u3001\u9646\u67B6\uFF09\u4FDD\u7559\u4E0B\u6765\uFF0C
     * \u53EA\u628A\u4EAE\u5EA6\u533A\u95F4\u62AC\u5230"\u80FD\u770B\u89C1\u6DF1\u6D45"\uFF0C\u518D\u628A\u9971\u548C\u5EA6\u538B\u56DE\u53BB\u3002
     * uOceanLight = 0 \u65F6\u4ECD\u7136\u662F\u539F\u6765\u7684\u7EAF\u538B\u9ED1\uFF0C\u5730\u7403\u9875\u4E0D\u53D7\u5F71\u54CD\u3002
     */
    float texel = 1.0 / 4096.0;
    float smoothLum = luminance;
    smoothLum += dot(texture2D(uMap, vUv + vec2(texel * 3.0, 0.0)).rgb, vec3(0.2126, 0.7152, 0.0722));
    smoothLum += dot(texture2D(uMap, vUv + vec2(0.0, texel * 3.0)).rgb, vec3(0.2126, 0.7152, 0.0722));
    smoothLum += dot(texture2D(uMap, vUv - vec2(texel * 2.0, texel * 2.0)).rgb, vec3(0.2126, 0.7152, 0.0722));
    smoothLum *= 0.25;
    float depth = 0.30 + 0.70 * smoothstep(0.004, 0.090, smoothLum);
    vec3 seaColor = mix(vec3(0.013, 0.020, 0.046), vec3(0.052, 0.080, 0.145), depth);
    // \u6D45\u6D77 / \u73CA\u745A\u6D77\uFF1A\u53EA\u5728\u8D34\u7740\u5927\u9646\u7684\u8FB9\u7F18\u9732\u4E00\u70B9\u9752\uFF0C\u4E0D\u505A\u6574\u7247\u7FE1\u7FE0\u8272
    seaColor = mix(seaColor, vec3(0.075, 0.150, 0.190), smoothstep(0.82, 1.0, depth) * 0.45);
    // \u628A\u8D34\u56FE\u81EA\u8EAB\u7684\u9AD8\u9891\u7EC6\u8282\u4E58\u56DE\u6D77\u9762\u989C\u8272\uFF1A\u6D77\u5E95\u5730\u5F62\u4E0D\u4F1A\u88AB\u5E73\u8272\u62B9\u6389\uFF0C
    // \u6D77\u5CB8\u7EBF\u4E5F\u4E0D\u4F1A\u51FA\u73B0"\u6362\u8272\u786C\u8FB9"
    seaColor *= 0.86 + 2.4 * luminance;
    vec3 legacySea = vec3(.026,.040,.065)+luminance*.12;
    base = mix(base, mix(legacySea, seaColor, uOceanLight), seaSoft*.85);
    /* \u4E91\u5F71\u653E\u5728\u6D77\u9762\u91CD\u6620\u5C04\u4E4B\u540E\uFF1A\u4E4B\u524D\u5728\u4E0A\u8272\u524D\u4E58\uFF0C\u5F71\u5B50\u88AB\u90A3\u7247\u5E73\u8272\u76D6\u6389\u4E86 */
    base *= 1.0 - cloudShade;
    return base;
  }
  if (mode == 6) {
    /**
     * \u706B\u661F\uFF1A\u771F\u5B9E\u989C\u8272\u662F\u8D6D\u7EA2 / \u68D5\u7EA2\uFF0C\u4E0D\u662F\u7EAF\u7EA2\uFF0C\u628A\u9971\u548C\u5EA6\u6536\u4E00\u6536\u3002
     * **\u4E0D\u518D\u53E0\u7A0B\u5E8F\u5316\u7684\u767D\u8272\u6781\u51A0**\u2014\u2014\u65E7\u7248\u8FD9\u91CC\u52A0\u4E86\u4E00\u5708 smoothstep(0.8, 0.97) \u7684\u767D\uFF0C
     * \u7ED3\u679C\u7403\u4F53\u4E0A\u4E0B\u5404\u7CCA\u51FA\u4E00\u7247"\u767D\u96FE"\uFF0C\u538B\u5728\u8D34\u56FE\u672C\u6765\u5C31\u6709\u7684\u6781\u51A0\u4E0A\u9762\uFF08v6 \xA71\uFF09\u3002
     */
    float luma = dot(base, vec3(0.299, 0.587, 0.114));
    base = mix(base, vec3(luma) * vec3(1.06, 0.98, 0.92), 0.3);
    return base * vec3(1.02, 1.0, 0.99);
  }
  if (mode == 2) {
    // \u6709\u771F\u5B9E\u4E91\u9876\u8D34\u56FE\uFF08\u91D1\u661F / \u571F\u536B\u516D\uFF09\u65F6\u4EE5\u8D34\u56FE\u4E3A\u51C6\uFF1A\u53EA\u505A\u5F88\u8F7B\u7684\u63D0\u4EAE\u4E0E\u53BB\u9971\u548C\u3002
    // \u4E4B\u524D"\u91D1\u661F\u662F\u767D\u7403"\u5C31\u662F\u56E0\u4E3A\u8FD9\u91CC\u628A\u8D34\u56FE\u6574\u9897\u66FF\u6362\u6210\u4E86\u63A5\u8FD1\u7EAF\u767D\u7684\u4E91\u8272\u3002
    float luma = dot(base, vec3(0.299, 0.587, 0.114));
    vec3 tinted = base * vec3(1.04, 1.0, 0.93);
    return mix(mix(base, tinted, 0.7), vec3(luma) * vec3(1.02, 0.99, 0.94), 0.12);
  }
  if (mode == 4) {
    // \u51B0\u5DE8\u661F\uFF1A\u8D34\u56FE\u672C\u8EAB\u5C31\u5F88\u6DE1\uFF0C\u7565\u5FAE\u63D0\u4EAE
    return base * 1.08;
  }
  return base;
}

vec3 proceduralSurface(vec3 n, vec3 p, int mode){
  // \u8D34\u56FE\u7F3A\u5931\u65F6\u7684\u515C\u5E95\uFF1A\u7A0B\u5E8F\u5316\u751F\u6210
  if (mode == 1) {
    // \u5CA9\u8D28 / \u73AF\u5F62\u5C71
    float base = fbm3(n * 3.4);
    float craters = craterField(n);
    vec3 col = mix(uColorA, uColorB, smoothstep(0.25, 0.8, base));
    col *= 0.82 + craters * 0.6;
    return col;
  }
  if (mode == 2) {
    // \u4E91\u5C42\uFF1A\u7FFB\u5377\u7684\u786B\u4E91
    float swirl = fbm3(n * 2.1 + vec3(0.0, uTime * 0.008, 0.0));
    float detail = fbm3(n * 6.0 - vec3(uTime * 0.004));
    vec3 col = mix(uColorA, uColorB, smoothstep(0.3, 0.75, swirl));
    col = mix(col, uColorC, smoothstep(0.55, 0.9, detail) * 0.5);
    return col;
  }
  if (mode == 3) {
    // \u6C14\u6001\u5E26\u7EB9
    float lon = atan(n.z, n.x) / 3.14159265;
    float latRaw = n.y;
    float b = bandPattern(n, 5.5, 0.55, uTime);
    float b2 = bandPattern(n, 13.0, 0.9, uTime * 1.4);
    vec3 col = mix(uColorA, uColorB, smoothstep(0.28, 0.72, b));
    col = mix(col, uColorC, smoothstep(0.6, 0.95, b2) * 0.65);
    col = mix(col, uColorC, stormSpot(n, lon, latRaw) * 0.55);
    return col;
  }
  if (mode == 4) {
    // \u51B0\u5DE8\u661F\uFF1A\u67D4\u548C\u7684\u7EAC\u5411\u6E10\u53D8 + \u6781\u6DE1\u7684\u4E91
    float lat = n.y;
    float tint = smoothstep(-0.9, 0.9, lat + fbm3(n * 2.2) * 0.18);
    vec3 col = mix(uColorA, uColorB, tint);
    col = mix(col, uColorC, smoothstep(0.62, 0.95, fbm3(n * 4.5)) * 0.25);
    return col;
  }
  if (mode == 5) {
    // \u5730\u7403\uFF1A\u771F\u5B9E\u8D34\u56FE + \u72EC\u7ACB\u4E91\u5C42\uFF08\u7F13\u6162\u65CB\u8F6C\uFF09
    if (uHasMap > 0.5) {
      vec3 base = texture2D(uMap, vUv).rgb;
      if (uHasClouds > 0.5) {
        vec2 cloudUv = vec2(fract(vUv.x + uTime * 0.0022), vUv.y);
        float clouds = texture2D(uClouds, cloudUv).r;
        base = mix(base, vec3(0.95, 0.97, 1.0), smoothstep(0.35, 0.85, clouds) * 0.7);
      }
      return base;
    }
    float land = fbm3(n * 2.2 + vec3(3.1));
    float coast = smoothstep(0.5, 0.56, land);
    vec3 ocean = mix(uColorB, uColorA, smoothstep(-0.2, 0.4, fbm3(n * 1.5)));
    vec3 ground = mix(vec3(0.24, 0.32, 0.18), vec3(0.45, 0.38, 0.24), fbm3(n * 4.0));
    vec3 col = mix(ocean, ground, coast);
    float ice = smoothstep(0.78, 0.95, abs(n.y));
    col = mix(col, vec3(0.92, 0.94, 0.96), ice * 0.9);
    float cloud = smoothstep(0.52, 0.72, fbm3(n * 3.2 + vec3(uTime * 0.012, 0.0, 0.0)));
    return mix(col, vec3(0.94, 0.96, 0.99), cloud * 0.55);
  }
  // \u706B\u661F
  if (uHasMap > 0.5) {
    vec3 base = texture2D(uMap, vUv).rgb;
    base *= vec3(1.06, 0.95, 0.88);
    float polar = smoothstep(0.82, 0.97, abs(n.y));
    return mix(base, vec3(0.88, 0.9, 0.92), polar * 0.65);
  }
  float dust = fbm3(n * 2.6);
  vec3 col = mix(uColorA, uColorB, smoothstep(0.25, 0.8, dust));
  col = mix(col, uColorC, smoothstep(0.62, 0.95, craterField(n) + 0.5) * 0.35);
  float polar = smoothstep(0.84, 0.98, abs(n.y));
  return mix(col, vec3(0.85, 0.87, 0.9), polar * 0.55);
}

// \u76F4\u5C04\u5149\u7A7F\u8FC7\u73AF\u9762\u540E\u5269\u4E0B\u7684\u6BD4\u4F8B\uFF081 = \u6CA1\u6709\u88AB\u73AF\u6321\u4F4F\uFF09
float ringTransmission(vec3 p, vec3 L){
  if (uRingShadow < 0.5) return 1.0;
  float facing = dot(L, uRingNormal);
  if (abs(facing) < 1e-4) return 1.0;
  float t = dot(uRingCenter - p, uRingNormal) / facing;
  if (t <= 0.0) return 1.0;
  float r = length(p + L * t - uRingCenter);
  float u = (r - uRingInner) / max(uRingOuter - uRingInner, 1e-4);
  if (u < 0.0 || u > 1.0) return 1.0;
  float opacity = texture2D(uRingShadowMap, vec2(u, 0.5)).a * uRingOpacity;
  return 1.0 - opacity * smoothstep(0.0, 0.03, u) * smoothstep(1.0, 0.97, u);
}

// \u591C\u666F\u706F\u5149\uFF1A\u53EA\u5728\u663C\u591C\u7EBF\u9644\u8FD1\u7684\u9646\u5730\u4E0A\u51FA\u73B0
float nightLights(vec3 n, float lambert){
  float land = smoothstep(0.52, 0.58, fbm3(n * 2.2 + vec3(3.1)));
  float band = smoothstep(0.35, -0.05, lambert);
  float dots = step(0.78, fbm3(n * 46.0));
  return land * band * dots;
}

void main(){
  vec3 N = normalize(vNormalW);
  vec3 V = normalize(cameraPosition - vWorldPos);
  vec3 L = normalize(uSunPosition-vWorldPos);
  int mode = int(uSurfaceMode + 0.5);

  vec3 albedo = uHasMap > 0.5 ? mappedSurface(N, vWorldPos, mode) : proceduralSurface(N, vWorldPos, mode);
  vec3 rawMap = uHasMap > 0.5 ? texture2D(uMap, vUv).rgb : albedo;

  // \u51E0\u4F55\u6CD5\u7EBF\uFF08\u5730\u5F62\u6270\u52A8\u4E4B\u524D\uFF09\uFF1A\u6668\u660F\u6563\u5C04\u5E26\u53EA\u770B\u5B83\u3002uRelief = 0 \u65F6 Ng == N\uFF0C\u65E7\u884C\u4E3A\u4E0D\u53D8
  vec3 Ng = N;
  // \u771F\u5B9E\u5730\u5F62\uFF1A\u5761\u5EA6\u6CBF\u4E1C / \u5317\u5207\u5411\u6270\u52A8\u6CD5\u7EBF\u2014\u2014\u73AF\u5F62\u5C71\u58C1\u3001\u706B\u5C71\u3001\u5CE1\u8C37\u5728\u63A0\u5C04\u5149\u4E0B\u7ACB\u4F53\u8D77\u6765
  if (uRelief > 0.5) {
    vec2 slope = (texture2D(uNormalMap, vUv).rg - 0.5) * 2.0 * uReliefStrength;
    // \u8D8A\u9760\u8FD1\u4E34\u8FB9\uFF0C\u9010\u50CF\u7D20\u6CD5\u7EBF\u8D8A\u5BB9\u6613\u4EA7\u751F\u952F\u9F7F\u95EA\u70C1\uFF1A\u6309\u89C6\u7EBF\u63A0\u5C04\u7A0B\u5EA6\u51CF\u5F31
    float limb = smoothstep(0.02, 0.25, dot(N, normalize(cameraPosition - vWorldPos)));
    N = normalize(N - (vEastW * slope.x + vNorthW * slope.y) * limb);
  }

  float ndl = dot(N, L);
  /**
   * 2026-10-26\uFF1A\u6668\u660F\u6563\u5C04\u5E26\u662F"\u5927\u6C14\u6CBF\u6668\u660F\u7EBF\u94FA\u5F00\u7684\u4E00\u5C42\u5149"\uFF0C\u5C5E\u4E8E\u6574\u9897\u7403\u7684\u51E0\u4F55\uFF0C\u4E0D\u5C5E\u4E8E\u5C40\u90E8\u5730\u5F62\u3002
   * \u65E7\u7248\u7528\u6270\u52A8\u540E\u7684\u6CD5\u7EBF\u7B97\uFF0C\u73AF\u5F62\u5C71\u80CC\u5149\u7684\u5185\u58C1\u88AB\u5F53\u6210"\u6668\u660F\u7EBF\u591C\u4FA7"\uFF0C\u67D3\u4E0A\u4E00\u5C42\u84DD\u7D2B\u8272\uFF08\u6708\u9762\u63A8\u8FD1\u65F6\u6700\u660E\u663E\uFF09\u3002
   */
  float ndlGeo = dot(Ng, L);
  // \u663C\u591C\u7EBF\u8981"\u786C"\uFF1A\u591C\u9762\u51E0\u4E4E\u662F\u9ED1\u7684\uFF0C\u53EA\u7559 3% \u7684\u73AF\u5883\u5E95\u566A\uFF0C
  // \u4E4B\u524D\u90A3\u5957 16% \u73AF\u5883\u5149\u5C31\u662F"\u6697\u9762\u50CF\u73BB\u7483\u4E00\u6837\u900F\u4EAE"\u7684\u6839\u6E90\uFF08\u65B9\u6848\u4E66 \xA79\uFF09\u3002
  // v6 \xA71\uFF1A\u53D7\u5149\u533A\u518D\u653E\u5F00\u4E00\u70B9\uFF08-0.12 \u2192 0.24\uFF09\uFF0C\u5426\u5219\u5730\u7403\u7684\u53EF\u89C1\u9762\u603B\u662F\u534A\u660E\u534A\u6697\uFF0C
  // "Blue Marble \u90A3\u79CD\u660E\u4EAE\u7684\u84DD"\u6839\u672C\u51FA\u4E0D\u6765\u3002
  float lambertHard = mode == 5 ? pow(max(ndl, 0.0), 0.72) : smoothstep(-0.12, 0.24, ndl);
  /**
   * \u4E8C\u6B21\u5347\u7EA7\uFF082026-10-22\uFF09\uFF1A\u7528\u6237\u53CD\u9988"\u6668\u660F\u7EBF\u8FC7\u6E21\u592A\u786C"\u2014\u2014\u53D7\u5149\u9762\u5230\u591C\u9762\u5728\u4E00\u4E24\u4E2A
   * \u50CF\u7D20\u5185\u76F4\u63A5\u65AD\u6389\uFF0C\u770B\u8D77\u6765\u50CF\u8D34\u7740\u4E00\u6761\u7EB8\u8FB9\u3002\u534A\u5F71\u7528 smoothstep \u62C9\u5BBD\u5230\u7EA6 25\u201335\xB0\uFF0C
   * uTermSoft = 0 \u65F6\u5B8C\u5168\u9000\u56DE\u65E7\u884C\u4E3A\u3002
   */
  float lambertSoft = mode == 5
    ? smoothstep(-0.30, 0.54, ndl)
    : smoothstep(-0.34, 0.50, ndl);
  float lambert = mix(lambertHard, lambertSoft, clamp(uTermSoft, 0.0, 1.0));
  float lift = uPhotoSurface > 0.5 ? uLift * 0.20 : uLift;
  float ambient = (mode == 5 ? 0.003 : 0.03) + lift;
  vec3 col = albedo * (ambient + (1.0 - ambient) * lambert * ringTransmission(vWorldPos, L));
  // \u592A\u9633\u7CFB\u56FE\u8C31\u91CC\u7684\u884C\u661F\u6697\u9762\u661F\u5149/\u9EC4\u9053\u5149\u5FAE\u5F31\u6F2B\u53CD\u5C04\uFF08\u6839\u8DEF\u7531\u5730\u7403\u9875 uLift == 0 \u4E0D\u89E6\u53D1\uFF09\uFF1A\u6D88\u9664\u6B7B\u9ED1\u526A\u5F71\u611F\uFF0C\u540C\u65F6\u4FDD\u7559\u6DF1\u9083\u7ACB\u4F53\u7403\u611F
  if (uLift > 0.005) {
    float nvNight = clamp(dot(Ng, V), 0.0, 1.0);
    float nightMask = 1.0 - smoothstep(-0.22, 0.14, ndlGeo);
    vec3 starBounce = (albedo * 0.018 + vec3(0.0026, 0.0034, 0.0052)) * (0.45 + 0.55 * pow(nvNight, 0.55)) * nightMask;
    col += starBounce;
  }
  /**
   * \u6668\u660F\u5E26\u7684\u5927\u6C14\u6563\u5C04\u3002
   *
   * \u53EA\u628A lambert \u7684\u659C\u5761\u62C9\u5BBD\u5E76\u4E0D\u80FD\u771F\u7684\u8BA9\u8FC7\u6E21\u53D8\u8F6F\u2014\u2014\u51E0\u4F55\u9634\u5F71\u8FD8\u662F\u90A3\u6761\u7EBF\uFF0C
   * \u53EA\u662F\u659C\u5761\u7F13\u4E86\u4E00\u70B9\u70B9\u3002\u771F\u5B9E\u89C2\u611F\u91CC"\u8F6F"\u6765\u81EA\u6CBF\u6668\u660F\u7EBF\u94FA\u5F00\u7684\u4E00\u5C42\u6563\u5C04\u5149\uFF1A
   * \u767D\u5929\u4E00\u4FA7\u504F\u6696\uFF08\u9633\u5149\u8D34\u7740\u5927\u6C14\u63A0\u8FC7\uFF09\uFF0C\u591C\u91CC\u4E00\u4FA7\u504F\u84DD\uFF08\u7A7A\u6C14\u8F89\u5149\uFF09\u3002
   * \u8FD9\u4E00\u5C42\u8DDF\u7740 albedo \u8D70\uFF0C\u6240\u4EE5\u6D77\u9762\u662F\u971E\u84DD\u3001\u9646\u5730\u662F\u571F\u6A59\uFF0C\u800C\u4E0D\u662F\u7CCA\u4E00\u5C42\u7070\u3002
   * uTermSoft = 0\uFF08\u5730\u7403\u9875\u90A3\u4EFD\u6750\u8D28\uFF09\u65F6\uFF0C\u8FD9\u4E00\u5C42\u5B8C\u5168\u4E0D\u52A0\u3002
   */
  float soft = clamp(uTermSoft, 0.0, 1.0);
  /**
   * \u5E26\u5BBD 0.16\uFF08\u7EA6 \xB118\xB0\uFF09\u800C\u4E0D\u662F\u66F4\u5BBD\uFF1A\u6C14\u6001\u884C\u661F\u7684\u591C\u9762\u672C\u6765\u5C31\u8BE5\u662F\u9ED1\u7684\uFF0C
   * \u65E9\u4E9B\u65F6\u5019\u628A\u8FD9\u6761\u5E26\u94FA\u5230 0.20 \u4E14\u5F3A\u5EA6\u4E0D\u6253\u6298\uFF0C\u6728\u661F/\u571F\u661F\u7684\u6697\u9762\u76F4\u63A5\u7CCA\u6210
   * \u4E00\u5C42\u7070\u7D2B\uFF0C\u6574\u9897\u7403\u50CF\u78E8\u7802\u73BB\u7483\u3002\u73B0\u5728\u5F3A\u5EA6\u6309 soft\xB2 \u9012\u51CF\uFF0C
   * \u4E8E\u662F\u5730\u7403\uFF080.85 \u2192 0.72\uFF09\u4FDD\u7559\u67D4\u548C\u7684\u6668\u660F\u5E26\uFF0C\u6C14\u6001\u884C\u661F\uFF080.35 \u2192 0.12\uFF09\u53EA\u6709\u6781\u6DE1\u4E00\u5C42\u3002
   */
  float band = soft * soft * (mode == 5 && uCloudShadow > .5 ? 0. : 1.);
  float twilight = exp(-pow(ndlGeo / 0.16, 2.0)) * band;
  vec3 twilightTint = mix(vec3(0.62, 0.27, 0.11), vec3(0.13, 0.30, 0.62), smoothstep(-0.32, 0.14, ndlGeo));
  col += albedo * twilight * twilightTint * 0.80;
  // \u4E0E\u53CD\u7167\u7387\u65E0\u5173\u7684\u4E00\u70B9\u70B9\u7A7A\u6C14\u8F89\u5149\uFF1A\u7D27\u8D34\u6668\u660F\u7EBF\u7684\u591C\u4FA7\u4E0D\u81F3\u4E8E\u76F4\u63A5\u6389\u8FDB\u7EAF\u9ED1
  col += twilight * vec3(0.022, 0.046, 0.098) * 0.85;
  // \u65E7\u7248\u7684\u7A84\u6696\u5E26\u4FDD\u7559\u4E00\u5C0F\u90E8\u5206\uFF0C\u8BA9\u5927\u89D2\u5EA6\u626B\u8FC7\u65F6\u7684\u8FC7\u6E21\u4ECD\u6709\u5C42\u6B21
  col += albedo * smoothstep(0.16, 0.0, abs(ndlGeo)) * vec3(0.06, 0.045, 0.032) * band;

  /**
   * \u6574\u9897\u7403\u7684\u5927\u6C14\u8584\u7EB1\uFF08\u5730\u7403\uFF09\u3002
   *
   * \u8FD9\u662F"\u50CF\u7167\u7247"\u548C"\u50CF CG \u7403"\u4E4B\u95F4\u6700\u5173\u952E\u7684\u4E00\u5C42\uFF1A\u771F\u5B9E\u7684\u5730\u7403\u7167\u7247\u91CC\uFF0C
   * \u4ECE\u5706\u9762\u4E2D\u5FC3\u5F80\u8FB9\u7F18\uFF0C\u5927\u6C14\u659C\u5411\u5149\u7A0B\u53D8\u957F\uFF0C\u6240\u6709\u5730\u7269\u90FD\u4F1A\u88AB\u4E00\u5C42\u84DD\u767D\u96FE\u6F2B\u8FC7\uFF0C
   * \u8D8A\u9760\u8FD1\u8FB9\u7F18\u8D8A\u660E\u663E\u3002\u6CA1\u6709\u8FD9\u4E00\u5C42\uFF0C\u7403\u4F53\u770B\u8D77\u6765\u5C31\u662F\u4E00\u5F20\u8D34\u56FE\u7EF7\u5728\u51E0\u4F55\u4F53\u4E0A\u3002
   * \u6309 Fresnel \u9879\u52A0\uFF0C\u5E76\u4E14\u53EA\u5728\u53D7\u5149\u4FA7\u2014\u2014\u591C\u9762\u4E0D\u8BE5\u6709\u8FD9\u5C42\u3002
   */
  if (mode == 5 && uCloudShadow < 0.5) {
    float airMass = pow(1.0 - clamp(dot(N, V), 0.0, 1.0), 2.4);
    float daylight = smoothstep(-0.06, 0.42, ndl);
    vec3 airTint = mix(vec3(0.16, 0.30, 0.52), vec3(0.30, 0.46, 0.68), clamp(lambert, 0.0, 1.0));
    col = mix(col, airTint * (0.35 + 0.65 * lambert) + albedo * 0.22, airMass * (uPhotoSurface > 0.5 ? 0.0 : 0.26) * daylight);
    // \u8F7B\u5FAE\u7684\u51B7\u8C03\uFF1A\u7167\u7247\u91CC\u7684\u5730\u7403\u6574\u4F53\u504F\u9752\u84DD\uFF0C\u800C\u4E0D\u662F\u7EAF\u6B63\u7684\u767D\u5E73\u8861
    col *= vec3(0.97, 1.0, 1.04);
  }

  // \u6D77\u9762\u9AD8\u5149
  if (mode == 5 && uHasMap < 0.5) {
    float land = smoothstep(0.5, 0.56, fbm3(N * 2.2 + vec3(3.1)));
    float spec = pow(max(dot(reflect(-L, N), V), 0.0), 48.0) * (1.0 - land);
    col += vec3(1.0, 0.96, 0.9) * spec * 0.5 * lambert;
  }
  // \u771F\u5B9E\u8D34\u56FE\u7684\u5730\u7403\uFF1A\u6D77\u6D0B\u7167\u6837\u8981\u6709\u955C\u9762\u53CD\u5149\uFF0C\u5426\u5219\u6574\u9897\u7403\u662F"\u54D1\u5149\u5851\u6599"
  if (mode == 5 && uHasMap > 0.5) {
    float ocean = smoothstep(0.0, 0.10, albedo.b - albedo.r);
    float glint = pow(max(dot(reflect(-L, N), V), 0.0), 110.0);
    float clearSky = uHasClouds > 0.5 ? exp(-texture2D(uClouds,vec2(fract(vUv.x+uTime*0.00012),vUv.y)).r*3.2) : 1.0;
    col += vec3(1.0, 0.97, 0.92) * glint * ocean * 0.15 * lambert * clearSky;
  }

  // \u591C\u666F\u706F\u5149\uFF1A\u6709\u591C\u9762\u8D34\u56FE\u65F6\u7528\u771F\u5B9E\u57CE\u5E02\u706F\u5149\uFF0C\u5426\u5219\u7A0B\u5E8F\u5316\u70B9\u9635
  if (uNightLights > 0.001) {
    // \u6709\u771F\u5B9E\u591C\u706F\u8D34\u56FE\u5C31\u7528\u5B83\uFF0C\u5426\u5219\u9000\u56DE\u7A0B\u5E8F\u5316\u70B9\u9635
    float lights = uHasMap > 0.5 ? texture2D(uNight, vUv).r : nightLights(N, ndl);
    col += vec3(1.0, 0.82, 0.55) * lights * uNightLights * (1.0 - smoothstep(-0.18, 0.02, ndl));
  }

  // \u5927\u6C14\u8FB9\u7F18\u5149\uFF08\u6536\u7D27\u5E42\u6307\u6570\uFF0C\u907F\u514D\u5728\u884C\u661F\u8FB9\u7F18\u5185\u4FA7\u7CCA\u51FA\u4E00\u5708\u5BBD\u5149\u58F3\uFF09
  float rim = pow(1.0 - clamp(dot(N, V), 0.0, 1.0), uCinematic > 0.5 ? 5.6 : 3.0);
  // \u53EA\u8BA9\u53D7\u5149\u4FA7\u7684\u5927\u6C14\u53D1\u5149\uFF1A\u591C\u9762\u7684\u5927\u6C14\u8F89\u5149\u5FC5\u987B\u6D88\u5931\uFF0C\u5426\u5219\u53C8\u53D8\u56DE"\u900F\u4EAE\u7684\u6697\u9762"
  if(mode==5){
    float path=pow(1.0-clamp(dot(N,V),0.0,1.0),2.6);
    float haze=(.065+.16*path)*smoothstep(-.16,.22,ndl);
    /* \u5B9E\u62CD\u56FE\u6A21\u5F0F\u8DF3\u8FC7\u8FD9\u5C42\u96FE\uFF1A\u7167\u7247\u672C\u8EAB\u5DF2\u7ECF\u5E26\u7740\u5927\u6C14\u989C\u8272\uFF0C\u518D\u7CCA\u4E00\u5C42\u5C31\u53D8\u7070 */
    if (uPhotoSurface < 0.5 && uCloudShadow < 0.5) col=mix(col,vec3(.12,.17,.24)*lambert,haze);
  }else{
    col += uAtmoColor * rim * uAtmoStrength * (uCinematic > 0.5 ? 0.45 : 1.0) * (0.04 + 0.96 * lambert * lambert);
  }

  // v8 \xA726\uFF1A\u805A\u7126\u67D0\u9897\u884C\u661F\u65F6\uFF0C\u5176\u4F59\u884C\u661F\u7531 uDim \u538B\u6697\uFF08\u4E0D\u662F\u5168\u5C4F\u53D8\u6697\uFF09
  if (uPhotoSurface > 0.5) {
    /* \u5B9E\u62CD\u56FE\u6536\u5C3E\uFF1A\u53EA\u505A\u4E00\u6B21\u5F88\u8F7B\u7684\u5BF9\u6BD4\u4E0E\u51B7\u8C03\uFF0C\u4E0D\u91CD\u6392\u8272\u9636 */
    col = pow(max(col, vec3(0.0)), vec3(1.06)) * vec3(0.985, 1.0, 1.055);
  }
  if (uCinematic > 0.001 && mode != 5) {
    /**
     * \u771F\u5B9E\u5929\u4F53\u7269\u7406\u9AD8\u53CD\u5DEE\u5DE8\u7269\u611F\u5E03\u5149\uFF082026-11-27 \u4FEE\u6B63\u7EBF\u6027\u4F3D\u9A6C\u80CC\u5149\u8FC7\u4EAE\u95EE\u9898\uFF09\uFF1A
     *   \xB7 \u4E25\u683C\u5355\u8C03\u9012\u51CF\u7684\u663C\u591C\u6EDA\u964D\uFF08Monotonic Chiaroscuro\uFF09\uFF1A\u4ECE\u53D7\u5149\u5CF0\u9876\u7ECF\u5BBD\u5E7F\u4E1D\u6ED1\u7684\u6668\u660F\u5E26\u5355\u8C03\u6C89\u5165\u6DF1\u9083\u6697\u9762\uFF0C
     *     \u7EDD\u65E0\u6668\u660F\u6697\u4FA7\u53CD\u4EAE\u9F13\u5305\uFF1B
     *   \xB7 \u514B\u5236\u771F\u5B9E\u7684\u6697\u90E8\u6F2B\u53CD\u5C04\u5E95\u5149\uFF1A\u5728\u7EBF\u6027\u7A7A\u95F4\u63A7\u5236\u5728 0.004 ~ 0.009\uFF08\u7ECF sRGB 2.2 \u4F3D\u9A6C\u540E\u6070\u4E3A\u6DF1\u6C89\u7EC6\u817B\u7684 7%~10% \u6697\u8C03\uFF0C
     *     \u65E2\u4E0D\u662F (0,0,0) \u6B7B\u9ED1\u526A\u7EB8\uFF0C\u4E5F\u7EDD\u4E0D\u4F1A\u6CDB\u4EAE\u6210\u68D5\u9EC4\u8272\u4EAE\u9762\uFF0C\u4FDD\u6301 ~140:1 \u7684\u6DF1\u7A7A\u5DE8\u7269\u660E\u6697\u53CD\u5DEE\uFF01\uFF09\uFF1B
     *   \xB7 \u5243\u5200\u7EA7\u7EA4\u8584\u5411\u9633\u63A0\u5C04\u4EAE\u5F27\uFF08pow(1-nv, 6.6)\uFF09\uFF0C\u8FDC\u8FD1\u7686\u65E0\u539A\u5149\u58F3\u3002
     */
    float nv = clamp(dot(Ng, V), 0.0, 1.0);
    float rt = ringTransmission(vWorldPos, L);

    // \u63A0\u5C04\u6668\u660F\u533A\u8868\u9762\u808C\u7406\u5FAE\u53CD\u5DEE\uFF08\u4EC5\u5728\u5411\u9633\u53D7\u5149\u4FA7 ndl > 0 \u5DE5\u4F5C\uFF0C\u7EDD\u4E0D\u6C61\u67D3\u6697\u9762\uFF09
    float luma = max(dot(albedo, vec3(0.299, 0.587, 0.114)), 1e-4);
    float microContrast = clamp((luma - 0.36) * 0.24, -0.10, 0.14);
    float termRake = exp(-pow((ndlGeo - 0.16) / 0.22, 2.0)) * smoothstep(-0.02, 0.12, ndlGeo);
    vec3 sculptedAlbedo = clamp(albedo * (1.0 + microContrast * (0.35 + 0.85 * termRake)), 0.0, 1.35);

    // \u5BBD\u5E7F\u5355\u8C03\u7684\u884C\u661F\u7EA7\u663C\u591C\u8FC7\u6E21\uFF08\u8DE8\u8D8A\u6668\u660F\u5E26\u5E73\u6ED1\u8870\u51CF\uFF0C\u5851\u9020\u5E9E\u5927\u7403\u4F53\u4F53\u79EF\u7EB5\u6DF1\uFF09
    float sunCurve = pow(smoothstep(-0.14, 0.90, ndl), 1.42);
    float horizonRoll = mix(0.74, 1.05, pow(nv, 0.34));
    float ls = mix(1.0, clamp(max(ndl, 0.0) / (max(ndl, 0.0) + 0.30 * nv + 0.10), 0.0, 1.26), 0.28);

    // \u6781\u5FAE\u5F31\u771F\u5B9E\u7684\u6697\u9762\u6F2B\u53CD\u5C04\uFF08\u7EBF\u6027 0.0045~0.0095 \u2192 sRGB \u7EA6 7%~10%\uFF0C\u9690\u7EA6\u900F\u6C14\u663E\u9732\u6697\u7403\u4F53\u91CF\u800C\u6DF1\u6C89\u5E7D\u6697\uFF01\uFF09
    float nightDecay = 0.35 + 0.65 * smoothstep(-1.0, 0.08, ndlGeo);
    float nightForm = mix(0.35, 1.0, pow(nv, 0.55));
    float ringShine = uRingShadow > 0.5
      ? (0.5 + 0.5 * (1.0 - abs(dot(Ng, uRingNormal)))) * 0.0045
      : 0.0;
    vec3 nightFloor = sculptedAlbedo * (vec3(0.0075, 0.0068, 0.0062) + vec3(1.0, 0.92, 0.78) * ringShine) * nightDecay * nightForm;

    vec3 warmSun = vec3(1.04, 0.985, 0.905);
    vec3 lit = pow(max(sculptedAlbedo, vec3(0.0)), vec3(1.06)) * warmSun * sunCurve * ls * horizonRoll * rt * 1.05;
    float thinRim = pow(1.0 - nv, 6.6) * smoothstep(0.02, 0.65, ndlGeo);
    vec3 rimLine = mix(sculptedAlbedo, vec3(1.05, 0.96, 0.82), 0.50) * thinRim * 0.20 * rt;

    // \u7528 max/\u5E73\u6ED1\u878D\u5408\u4FDD\u8BC1\u663C\u591C\u4E25\u683C\u5355\u8C03\u4E0D\u53E0\u52A0\u9F13\u5305
    vec3 cine = nightFloor * (1.0 - smoothstep(-0.08, 0.24, ndlGeo)) + lit + rimLine;
    col = mix(col, cine, clamp(uCinematic, 0.0, 1.0));
  }
  if (uScience > 0.001) {
    /* \u79D1\u5B66\u56FE\u5C42\uFF1A\u539F\u8272\u8D34\u56FE\uFF0C\u534A\u5305\u88F9\u7167\u660E + 0.38 \u5E95\u5149\uFF0C\u591C\u9762\u6570\u636E\u4E5F\u770B\u5F97\u6E05 */
    vec3 sciMap = rawMap;
    /* E7\uFF1A\u6781\u5730\u6D77\u51B0 1979\u20132026 \u5B9E\u65F6\u8FDE\u7EED\u9000\u7F29 + 1981\u20132010 \u5747\u503C\u91D1\u7EBF */
    if (uSeaIceMode > 0.5) {
      vec3 iceData = texture2D(uSeaIceMap, vUv).rgb;
      float persist = iceData.r;
      float medianLine = iceData.g;
      float grain = iceData.b;
      float thresh = mix(0.22, 0.64, clamp(uSeaIceYearT, 0.0, 1.0));
      float cover = smoothstep(thresh - 0.06, thresh + 0.14, persist);
      float multiYear = smoothstep(thresh + 0.10, thresh + 0.36, persist);
      vec3 iceCol = mix(vec3(0.54, 0.84, 0.98), vec3(0.93, 0.97, 1.0), multiYear) * (0.88 + 0.18 * grain);
      sciMap = mix(sciMap, iceCol, cover * 0.92);
      // 1981\u20132010 \u5E74\u5386\u53F2\u5747\u503C\u53C2\u8003\u8F6E\u5ED3\uFF08\u6696\u7425\u73C0\u91D1\u7EBF\uFF0C\u6E05\u6670\u5BF9\u6BD4\u5F53\u4EE3\u9000\u7F29\u5E45\u5EA6\uFF09
      sciMap = mix(sciMap, vec3(1.0, 0.74, 0.24), smoothstep(0.28, 0.78, medianLine) * 0.85);
    }
    /* E8\uFF1A\u4EBA\u7C7B\u591C\u5149 2012\u20132026 \u5341\u5E74\u53D8\u8FC1\uFF08\u6F14\u53D8 / \u589E\u51CF\u5DEE\u503C\u6A21\u5F0F\uFF09 */
    if (uNightTrendMode > 0.5) {
      vec3 tr = texture2D(uNightTrendMap, vUv).rgb;
      float growth = tr.r;
      float decline = tr.g;
      float baseRatio = tr.b;
      float lum = max(rawMap.r, max(rawMap.g, rawMap.b));
      float yt = clamp(uNightYearT, 0.0, 1.0);
      if (uNightTrendMode > 1.5) {
        // SVS #5475 \u589E\u51CF\u5DEE\u503C\u6A21\u5F0F\uFF1A\u6696\u91D1\u6A59=\u5341\u5E74\u9AD8\u901F\u589E\u957F\uFF0C\u51B7\u9752=\u5C40\u90E8\u6697\u5316\u8870\u9000\uFF0C\u67D4\u548C\u94F6\u767D=\u7A33\u5B9A
        vec3 baseGlobe = vec3(0.025, 0.032, 0.052) + rawMap * 0.24;
        float growSig = lum * smoothstep(0.26, 0.86, growth) * (0.35 + 0.95 * yt);
        float decSig = lum * smoothstep(0.18, 0.72, decline) * (0.35 + 0.95 * yt);
        float stableSig = lum * (1.0 - smoothstep(0.35, 0.85, growth)) * (1.0 - smoothstep(0.20, 0.70, decline));
        sciMap = baseGlobe
          + vec3(1.05, 0.58, 0.14) * growSig * 1.45
          + vec3(0.18, 0.82, 1.05) * decSig * 1.55
          + vec3(0.76, 0.80, 0.88) * stableSig * 0.72;
      } else {
        // \u9010\u5E74\u6F14\u53D8\u6A21\u5F0F\uFF1A\u4ECE 2012 \u57FA\u7EBF\u4E00\u8DEF\u6269\u5F20\u81F3 2026
        float scale = mix(baseRatio, 1.0 + growth * 0.42, yt) * (1.0 - decline * yt * 0.62);
        sciMap = rawMap * scale * vec3(1.04, 0.96, 0.84) + vec3(0.015, 0.020, 0.034);
      }
    }
    float even = 0.38 + 0.62 * pow(clamp((dot(Ng, L) + 0.6) / 1.6, 0.0, 1.0), 1.2);
    col = mix(col, sciMap * even, clamp(uScience, 0.0, 1.0));
  }
  /* P2\uFF1A2026-08-12 \u65E5\u5168\u98DF\u5730\u7403\u672C\u5F71 / \u534A\u5F71\u7269\u7406\u6295\u5C04\uFF08\u4EC5\u5728\u5730\u7403\u5F00\u542F\u65E5\u98DF\u5947\u89C2\u65F6\u53E0\u52A0\uFF09 */
  if (uEclipseOn > 0.5 && mode == 5) {
    vec3 pL = normalize(vLocal);
    float cosAng = clamp(dot(pL, normalize(uEclipseLocalDir)), -1.0, 1.0);
    float ang = acos(cosAng);
    float umbra = 1.0 - smoothstep(0.018, 0.056, ang);
    float penumbra = 1.0 - smoothstep(0.045, 0.28, ang);
    float daySide = smoothstep(-0.08, 0.18, ndlGeo);
    float shadow = clamp(penumbra * 0.54 + umbra * 0.44, 0.0, 0.95) * daySide;
    // \u672C\u5F71\u8FB9\u7F18\u5E26\u4E00\u70B9\u771F\u5B9E\u5927\u6C14\u7EA2\u8910\u6298\u5C04\u971E\u5149
    float rimWarm = exp(-pow((ang - 0.055) / 0.032, 2.0)) * daySide * 0.24;
    col = col * (1.0 - shadow) + vec3(0.32, 0.11, 0.04) * rimWarm;
  }
  gl_FragColor = vec4(col * uDim, 1.0);
  }
  `;var Vg={rocky:1,cratered:1,cloudy:2,gas:3,ice:4,earth:5,mars:6,star:0};function fH(t){let e=new F({vertexShader:Gl,fragmentShader:qp,uniforms:{uSunPosition:{value:new M(0,0,0)},uMap:{value:null},uHasMap:{value:0},uNight:{value:null},uClouds:{value:null},uHasClouds:{value:0},uTime:{value:0},uColorA:{value:new j(t.color)},uColorB:{value:new j(t.color).offsetHSL(.02,-.08,-.16)},uColorC:{value:new j(t.color).offsetHSL(-.04,.06,.14)},uSurfaceMode:{value:Vg[t.surface]??1},uAtmoColor:{value:new j(t.atmosphere?.color??"#ffffff")},uAtmoStrength:{value:t.atmosphere?.strength??.15},uNightLights:{value:t.id==="earth"?.26:0},uDim:{value:1},uTermSoft:{value:t.id==="earth"?.85:.5},uOceanLight:{value:t.id==="earth"?1:0},uLift:{value:t.id==="earth"?.014:.012},uSunLocal:{value:new M(1,0,0)},uCloudShadow:{value:t.id==="earth"?1:0},uPhotoSurface:{value:0},uRingShadow:{value:0},uRingShadowMap:{value:null},uRingNormal:{value:new M(0,1,0)},uRingCenter:{value:new M},uRingInner:{value:0},uRingOuter:{value:0},uRingOpacity:{value:1},uRelief:{value:0},uNormalMap:{value:null},uReliefStrength:{value:2.5},uCinematic:{value:t.id==="earth"?0:1},uScience:{value:0},uGeoidDisp:{value:0},uGeoidMap:{value:null},uSeaIceMode:{value:0},uSeaIceYearT:{value:1},uSeaIceMap:{value:null},uNightTrendMode:{value:0},uNightYearT:{value:1},uNightTrendMap:{value:null},uEclipseOn:{value:0},uEclipseLocalDir:{value:new M(0,1,0)}}});return t.id==="jupiter"&&(e.uniforms.uColorA.value.set("#8f5a3c"),e.uniforms.uColorB.value.set("#e2c39b"),e.uniforms.uColorC.value.set("#f2e2c8")),t.id==="saturn"&&(e.uniforms.uColorA.value.set("#b9925e"),e.uniforms.uColorB.value.set("#ecd8ab"),e.uniforms.uColorC.value.set("#f6ecd4")),t.id==="venus"&&(e.uniforms.uColorA.value.set("#c9a86a"),e.uniforms.uColorB.value.set("#f0dcb4"),e.uniforms.uColorC.value.set("#fbeed3")),t.id==="neptune"&&(e.uniforms.uColorA.value.set("#2f5c94"),e.uniforms.uColorB.value.set("#6f97c8"),e.uniforms.uColorC.value.set("#bcd4ea")),t.id==="uranus"&&(e.uniforms.uColorA.value.set("#6fb2bb"),e.uniforms.uColorB.value.set("#a9dde1"),e.uniforms.uColorC.value.set("#dff0f2")),{material:e,setMap:o=>{e.uniforms.uMap.value=o,e.uniforms.uHasMap.value=o?1:0,e.needsUpdate=!0},setNormalMap:(o,r)=>{e.uniforms.uNormalMap.value=o,e.uniforms.uRelief.value=o?1:0,r!==void 0&&(e.uniforms.uReliefStrength.value=r)}}}function pH(t,e,o,r){t.setMap(e),t.material.uniforms.uNight.value=o,t.material.uniforms.uClouds.value=r,t.material.uniforms.uHasClouds.value=r?1:0,t.material.needsUpdate=!0}var Hg=`
float hash1(float n){ return fract(sin(n) * 43758.5453123); }
`,Og=1/.294;function Yp(){let t=new F({vertexShader:Gl,fragmentShader:`
      precision highp float;
      uniform float uTime;
      uniform sampler2D uSunMap;
      uniform vec3 uStellarTint;
      uniform float uHasSunMap;
      uniform sampler2D uHalphaMap;
      uniform sampler2D uAiaMap;
      uniform float uHasAia;
      uniform float uAiaScale;
      uniform float uBand;
      uniform sampler2D uBandMap;
      uniform sampler2D uBandLut;
      uniform float uBandLimb;
      uniform float uBandMid;
      uniform float uBandContrast;
      uniform float uHalpha;
      uniform float uDetail;
      uniform float uExposureGain;
      varying vec3 vWorldPos;
      varying vec3 vNormalW;
      varying vec2 vUv;
      ${Ct}
      ${Hg}

      /**
       * \u7C73\u7C92\u7EC4\u7EC7\u7684\u7EC6\u80DE\u7ED3\u6784\uFF082026-10-26\uFF0C\u53C2\u8003\u56FE \u592A\u9633\u53C2\u8003/0bb5ac\uFF09\uFF1A3D Voronoi \u7684 F1 / F2\u3002
       * \u771F\u5B9E\u7C73\u7C92\u662F\u4E00\u683C\u4E00\u683C\u7684\u5BF9\u6D41\u5143\u80DE\u2014\u2014\u4E2D\u5FC3\u70ED\u3001\u4E0A\u6D8C\u3001\u4EAE\uFF1B\u8FB9\u7F18\u51B7\u3001\u4E0B\u6C89\u3001\u6210\u4E3A\u6697\u8272\u7684"\u7C92\u95F4\u6697\u9053"\u3002
       * fbm \u53EA\u80FD\u7ED9\u51FA\u67D4\u548C\u7684\u4E91\u7D6E\uFF0C\u8BFB\u4E0D\u51FA\u5143\u80DE\uFF1B\u8FD9\u91CC F2 \u2212 F1 \u5F88\u5C0F\u7684\u5730\u65B9\u5C31\u662F\u6697\u9053\u3002
       * \u80DE\u6838\u968F\u65F6\u95F4\u7F13\u6162\u6E38\u79FB\uFF08\u5BFF\u547D\u7EA6\u5341\u5206\u949F\u7684\u5143\u80DE\u5728\u53D9\u4E8B\u65F6\u95F4\u91CC"\u6CB8\u817E"\uFF09\u3002
       */
      vec3 cellHash(vec3 p){
        p = vec3(dot(p, vec3(127.1, 311.7, 74.7)), dot(p, vec3(269.5, 183.3, 246.1)), dot(p, vec3(113.5, 271.9, 124.6)));
        return fract(sin(p) * 43758.5453);
      }
      vec2 cells3(vec3 p, float t){
        vec3 i = floor(p), f = fract(p);
        float f1 = 8.0, f2 = 8.0;
        for (int z = -1; z <= 1; z++) for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
          vec3 g = vec3(float(x), float(y), float(z));
          vec3 h = cellHash(i + g);
          vec3 o = 0.5 + 0.42 * sin(t + 6.2831 * h);
          float d = length(g + o - f);
          if (d < f1) { f2 = f1; f1 = d; } else if (d < f2) { f2 = d; }
        }
        return vec2(f1, f2);
      }

      // \u9ED1\u5B50\u7FA4\uFF1A8 \u4E2A\u4F4E\u5BF9\u6BD4\u5EA6\u6697\u533A\uFF0C\u968F\u65F6\u95F4\u7F13\u6162\u6F02\u79FB\u4E0E\u6D88\u957F
      float sunspots(vec3 N){
        float acc = 0.0;
        for (int i = 0; i < 8; i++) {
          float fi = float(i) + 0.5;
          float lat = (hash1(fi * 1.37) - 0.5) * 1.15;
          float lon = hash1(fi * 2.71) * 6.2831 + uTime * 0.006;
          vec3 dir = normalize(vec3(cos(lat) * cos(lon), sin(lat), cos(lat) * sin(lon)));
          float r = 0.015 + hash1(fi * 5.11) * 0.034;
          float ang = acos(clamp(dot(N, dir), -1.0, 1.0));
          float life = 0.65 + 0.35 * sin(uTime * 0.05 + fi * 2.3);
          // \u534A\u5F71 + \u672C\u5F71\uFF1A\u672C\u5F71\u66F4\u6DF1\u3001\u66F4\u5C0F
          float penumbra = 1.0 - smoothstep(r * 0.55, r, ang);
          float umbra = 1.0 - smoothstep(r * 0.16, r * 0.42, ang);
          acc = max(acc, penumbra * 0.42 * life + umbra * 0.5 * life);
        }
        return clamp(acc, 0.0, 1.0);
      }

      /** SphereGeometry \u7684 UV \u2192 \u5355\u4F4D\u7403\u9762\u70B9\uFF08\u4E0E three \u7684\u751F\u6210\u516C\u5F0F\u4E00\u81F4\uFF09 */
      vec3 uvSphere(vec2 uv){
        float phi = uv.x * 6.2831853, th = (1.0 - uv.y) * 3.14159265;
        return vec3(-cos(phi) * sin(th), cos(th), sin(phi) * sin(th));
      }
      /** \u5BF9\u79F0\u4E2D\u5FC3\u5DEE\u5206\u7403\u9762\u5207\u5411\u68AF\u5EA6\uFF1A\u5F7B\u5E95\u6D88\u9664\u524D\u5411\u5DEE\u5206\u4E0E\u56FA\u5B9A\u5206\u91CF\u5E26\u6765\u7684\u5355\u5411\u659C\u68B3\u504F\u7F6E */
      vec3 symTangentGrad(vec3 P, float f, out float v){
        float e = 0.22 / f;
        v = noise3(P * f);
        vec3 g = vec3(
          noise3((P + vec3(e, 0.0, 0.0)) * f) - noise3((P - vec3(e, 0.0, 0.0)) * f),
          noise3((P + vec3(0.0, e, 0.0)) * f) - noise3((P - vec3(0.0, e, 0.0)) * f),
          noise3((P + vec3(0.0, 0.0, e)) * f) - noise3((P - vec3(0.0, 0.0, e)) * f)
        ) / (2.0 * e * f);
        return g - P * dot(g, P);
      }
      /**
       * \u5C40\u90E8\u6D3B\u52A8\u533A\u78C1\u7EA4\u7EF4\u5377\u79EF\uFF08\u4EC5\u5728\u8C31\u6591\u6D3B\u52A8\u533A\u5468\u56F4\u5C55\u5F00\u65CB\u6DA1\u7EC6\u4E1D\uFF0C\u5B81\u9759\u533A\u4FDD\u6301 360\xB0 \u5168\u65B9\u5411\u8702\u7A9D\u73AB\u7470\u82B1\u7ED3\uFF09
       */
      float activeFibrilLIC(vec3 P, vec3 dir, float F, float t){
        float acc = 0.0;
        float wsum = 0.0;
        for (int k = -3; k <= 3; k++) {
          float fk = float(k);
          float w = exp(-fk * fk * 0.22);
          acc += noise3((P + dir * (fk * 0.72 / F)) * F + vec3(0.0, t, -t * 0.5)) * w;
          wsum += w;
        }
        return clamp(0.5 + (acc / wsum - 0.5) * 3.6, 0.0, 1.0);
      }
      /**
       * NASA SDO / SVS \u5B98\u65B9\u592A\u9633\u9EC4\u91D1\u7425\u73C0\u8272\u9636\uFF08\u4E25\u683C\u5BF9\u9F50 SDO HMI \u5F69\u56FE\u4E0E AIA 171/193 \u5B9E\u6D4B RGB \u66F2\u7EBF\uFF09\uFF1A
       *   \xB7 \u4FEE\u6B63\u65E7\u7248\u7EA2\u7EFF\u6BD4\u5931\u8861\u5BFC\u81F4\u7684"\u6574\u9897\u6DF1\u7EA2\u5047\u7403"\u95EE\u9898\uFF08304 \xC5 \u4F2A\u5F69\u7EA2\u4FDD\u7559\u5728 EUV \u6CE2\u6BB5\u83DC\u5355\u4E2D\u72EC\u7ACB\u53EF\u9009\uFF09\uFF1B
       *   \xB7 \u6697\u6761\u4E0E\u7C73\u7C92\u6DF1\u9699\u91C7\u7528\u6E29\u6DA6\u6DF1\u53E4\u94DC\u91D1\u8910\uFF0C\u5B81\u9759\u7F51\u7EDC\u4E3B\u4F53\u5448\u73B0 NASA \u6807\u5FD7\u6027\u7684\u70BD\u70ED\u7194\u91D1\u7425\u73C0\u8272\uFF0C
       *   \xB7 \u5F3A\u78C1\u573A\u8C31\u6591\u5E73\u6ED1\u8FC7\u6E21\u81F3\u767D\u70BD\u6696\u5976\u6CB9\u91D1\uFF08\u5CF0\u503C\u7CBE\u51C6\u6F2B\u8FC7 1.04 Bloom \u95E8\u9650\uFF0C\u81EA\u7136\u67D4\u548C\u53D1\u5149\uFF09\u3002
       */
      /**
       * NASA SDO \u592A\u9633\u9EC4\u91D1\u7425\u73C0\u5B9E\u6D4B\u8272\u9636\uFF1A
       *   \xB7 \u5B81\u9759\u8272\u7403\u6697\u69FD\u4E0E\u6697\u6761\u901A\u9053\u5448\u6E29\u6DA6\u6DF1\u7425\u73C0\u8910\uFF0C\u4E3B\u4F53\u5448\u9971\u6EE1\u91D1\u6A59\uFF0C\u5F3A\u78C1\u573A\u8C31\u6591\u81EA\u7136\u8FC7\u6E21\u81F3\u6696\u8C61\u7259\u767D\uFF1B
       *   \xB7 \u914D\u5408\u771F\u5B9E\u5206\u6CE2\u957F\u4E34\u8FB9\u660F\u6697\uFF0C\u5448\u73B0\u6DF1\u9083\u7ACB\u4F53\u7684\u7403\u4F53\u4F53\u79EF\u611F\uFF0C\u7EDD\u4E0D\u53D1\u5E73\u53D1\u9EC4\u6216\u751F\u786C\u6D82\u7EA2\u3002
       */
      vec3 halphaPhotoRamp(float v, float limbGlow){
        vec3 deepDark    = vec3(0.055, 0.018, 0.002);
        vec3 bronzeShade = vec3(0.24,  0.095, 0.010);
        vec3 honeyAmber  = vec3(0.60,  0.295, 0.038);
        vec3 solarGold   = mix(vec3(0.95, 0.58, 0.125), vec3(1.08, 0.66, 0.16), limbGlow * 0.65);
        vec3 plageWarm   = vec3(1.22, 0.92, 0.40);
        vec3 plageCore   = vec3(1.48, 1.32, 0.86);
        vec3 c = mix(deepDark, bronzeShade, smoothstep(0.04, 0.24, v));
        c = mix(c, honeyAmber, smoothstep(0.20, 0.46, v));
        c = mix(c, solarGold,  smoothstep(0.42, 0.72, v));
        c = mix(c, plageWarm,  smoothstep(0.68, 0.95, v));
        c = mix(c, plageCore,  smoothstep(0.92, 1.24, v));
        return c;
      }

      void main(){
        vec3 N = normalize(vNormalW);
        vec3 V = normalize(cameraPosition - vWorldPos);
        float mu = clamp(dot(N, V), 0.0, 1.0);
        // \u5168\u90E8\u592A\u9633\u6CE2\u6BB5\uFF08EUV / \u8272\u7403 H\u03B1 / \u767D\u5149\uFF09\u4E0E CoronalLoops \u4E25\u683C\u5171\u7528\u540C\u4E00\u81EA\u8F6C\u89D2\u901F\u5EA6\u4E0E\u65B9\u5411\uFF0C\u5207\u6362\u6CE2\u6BB5\u96F6\u4F4D\u79FB
        vec2 suv = vec2(fract(vUv.x - uTime * 0.00028), vUv.y);

        /**
         * SDO \u591A\u6CE2\u6BB5\uFF082026-10-27\uFF09\uFF1A\u7EFC\u5408\u56FE\u4EAE\u5EA6\u76F4\u63A5\u67E5 NASA \u6D4F\u89C8\u56FE\u7EDF\u8BA1\u51FA\u7684\u8272\u8868\uFF08data/sunBands.ts\uFF09\u3002
         * \u7EFC\u5408\u56FE\u62FC\u63A5\u65F6\u53BB\u6389\u4E86\u4E34\u8FB9\u53D8\u5316\uFF0C\u8FD9\u91CC\u6309\u6CE2\u6BB5\u8865\u56DE\u6765\uFF1A\u5149\u5B66\u8584\u7684\u65E5\u5195\u7EBF\u8D8A\u9760\u8FB9\u8D8A\u4EAE\uFF08\u89C6\u7EBF\u7A7F\u8FC7\u66F4\u591A\u7B49\u79BB\u5B50\u4F53\uFF09\uFF0C
         * \u5149\u7403\u6CE2\u6BB5\uFF081600 / 1700\uFF09\u8D8A\u9760\u8FB9\u8D8A\u6697\uFF0C\u78C1\u56FE\u4E0D\u5904\u7406\u3002\u8FDC\u770B\u7531 mipmap \u81EA\u7136\u5E73\u5747\uFF0C\u4E0D\u53E6\u505A\u6DE1\u51FA\u3002
         */
        if (uBand > 0.5) {
          float v = texture2D(uBandMap, suv).r;
          /**
           * \u5BF9\u6BD4\u5EA6\u56F4\u7ED5\u65E5\u9762\u4E2D\u4F4D\u6570\u5C55\u5F00\uFF1A14 \u5F20\u56FE\u52A0\u6743\u5E73\u5747\u540E\uFF0C\u53D8\u5316\u5FEB\u7684\u5C0F\u5C3A\u5EA6\u7ED3\u6784\uFF081600 / 1700 \u7684\u78C1\u7F51\u7EDC\uFF09\u88AB\u62B9\u5E73\uFF0C
           * \u7EFC\u5408\u56FE\u6BD4\u5355\u5F20\u7167\u7247\u5E73\uFF1B\u6309\u6CE2\u6BB5\u62C9\u56DE\u6765\uFF08data/sunBands.ts \u7684 contrast / mid\uFF0C1 = \u4E0D\u5904\u7406\uFF09\u3002
           */
          v = uBandMid + (v - uBandMid) * uBandContrast;
          // \u4E34\u8FB9\u589E\u4EAE\u7528**\u52A0\u6027**\u7684\u4E00\u5C0F\u6BB5\uFF1A\u4E58\u6027\u4F1A\u628A\u4E34\u8FB9\u7684\u6D3B\u52A8\u533A\u63A8\u8FC7\u8272\u8868\u4E0A\u9650\uFF0C\u70E7\u6210\u4E00\u5757\u767D\uFF08211 \xC5 \u5B9E\u6D4B\uFF09
          v = uBandLimb >= 0.0 ? v + uBandLimb * 0.16 * pow(1.0 - mu, 3.0) : v * mix(1.0 + uBandLimb, 1.0, pow(mu, 0.5));
          v = v / (1.0 + 0.6 * max(v - 0.85, 0.0));                  // \u4EAE\u7AEF\u8F6F\u538B
          vec3 c = texture2D(uBandLut, vec2(clamp(v, 0.0, 1.0) * (255.0 / 256.0) + 0.5 / 256.0, 0.5)).rgb;
          // 0.8\uFF1A\u573A\u666F\u7684\u8272\u8C03\u6620\u5C04 + bloom \u4F1A\u628A\u8272\u8868\u989C\u8272\u518D\u63D0\u4EAE\uFF0C\u76F4\u63A5\u8F93\u51FA\u65F6 94 \xC5 \u662F\u4E00\u7247\u8367\u5149\u7EFF
          gl_FragColor = vec4(c * 0.8, 1.0);
          return;
        }

        if (uHalpha > 0.5) {
          /**
           * \u771F\u5B9E NASA SDO 304 \xC5 \u89C2\u6D4B\u5E95\u56FE\u9A71\u52A8\u7684\u8272\u7403\u5C42\uFF08\u5F7B\u5E95\u79FB\u9664\u751F\u786C\u5047\u6697\u6761\u866B\u7EB9\uFF0C\u5B8C\u5168\u5BF9\u9F50 SDO \u6781\u7D2B\u5916\u7ECF\u7EAC\u7F51\u683C\uFF09\uFF1A
           *   1) \u76F4\u63A5\u4EE5 SDO 304 \xC5 \u5168\u7403\u7EFC\u5408\u56FE\u7684\u771F\u5B9E\u8C31\u6591\u3001\u5195\u6D1E\u6697\u69FD\u4E0E\u5B9E\u6D4B\u6697\u6761\u901A\u9053\u4E3A\u552F\u4E00\u5927\u4E2D\u5C3A\u5EA6\u9AA8\u67B6\uFF0C
           *      \u5207\u6362\u300C\u8272\u7403 H\u03B1 \u21C4 304 \xC5 / 171 \xC5\u300D\u65F6\u6D3B\u52A8\u533A\u3001\u5195\u73AF\u4F4D\u7F6E 100% \u4E25\u4E1D\u5408\u7F1D\uFF1B
           *   2) \u53E0\u52A0\u4E0A\u6D8C\u5BF9\u6D41\u8D85\u7C73\u7C92\u8702\u7A9D\u4E0E\u8C31\u6591\u8FB9\u7F18\u5FAE\u7EC6\u78C1\u7EA4\u7EF4\uFF0C\u8D4B\u4E88\u7EC6\u817B\u771F\u5B9E\u7684\u7ED2\u6BDB\u8D28\u611F\uFF1B
           *   3) \u91C7\u7528\u7269\u7406\u592A\u9633\u4E34\u8FB9\u660F\u6697\u66F2\u7EBF\uFF08\u4E2D\u5FC3\u9971\u6EE1\u900F\u4EAE\u3001\u4E34\u8FB9\u6DF1\u9083\u6E29\u6DA6\uFF09\uFF0C\u5F7B\u5E95\u544A\u522B\u6241\u5E73\u53D1\u9EC4\u5706\u7247\u611F\u3002
           */
          vec3 P = uvSphere(suv);
          float rawTex = 0.52;
          float softTex = 0.52;
          vec2 aiaGradUv = vec2(0.0);
          if (uHasAia > 0.5) {
            vec2 texStep = vec2(0.0007, 0.0014);
            float c0 = texture2D(uAiaMap, suv).r * uAiaScale;
            float cx1 = texture2D(uAiaMap, suv + vec2(texStep.x, 0.0)).r * uAiaScale;
            float cx0 = texture2D(uAiaMap, suv - vec2(texStep.x, 0.0)).r * uAiaScale;
            float cy1 = texture2D(uAiaMap, suv + vec2(0.0, texStep.y)).r * uAiaScale;
            float cy0 = texture2D(uAiaMap, suv - vec2(0.0, texStep.y)).r * uAiaScale;
            rawTex = c0;
            softTex = (c0 * 2.0 + cx1 + cx0 + cy1 + cy0) / 6.0;
            aiaGradUv = vec2(cx1 - cx0, cy1 - cy0);
          } else {
            float lum = dot(texture2D(uHalphaMap, suv).rgb, vec3(0.299, 0.587, 0.114));
            rawTex = lum * 1.45;
            softTex = rawTex;
          }

          // \u4FDD\u7559 SDO \u5B9E\u6D4B\u56FE\u672C\u8EAB\u7684\u6697\u69FD\uFF08\u5195\u6D1E/\u6697\u6761\u901A\u9053 rawTex < 0.7\uFF09\u4E0E\u5F3A\u78C1\u573A\u4EAE\u8C31\u6591\uFF08rawTex > 1.15\uFF09
          float plage = smoothstep(0.98, 2.15, rawTex * 0.65 + softTex * 0.35);
          float activeZone = smoothstep(0.62, 1.32, softTex);
          float darkChannel = 1.0 - smoothstep(0.32, 0.82, rawTex);
          float obsTone = 0.24 + 0.42 * smoothstep(0.22, 1.35, rawTex) - 0.10 * darkChannel + 0.28 * pow(plage, 0.92);

          float fp = length(fwidth(P));
          float lodMeso  = 1.0 - smoothstep(0.45, 1.35, fp * 135.0);
          float lodFine  = 1.0 - smoothstep(0.45, 1.35, fp * 360.0);
          float lodMicro = 1.0 - smoothstep(0.45, 1.30, fp * 820.0);

          // 1) 360\xB0 \u5404\u5411\u540C\u6027\u8272\u7403\u8D85\u7C73\u7C92\u7F51\u7EDC\u4E0E\u7EC6\u5BC6\u9488\u72B6\u4F53\u7ED2\u4E1B
          vec3 warpP = P + vec3(
            noise3(P * 19.0 + 1.3) - 0.5,
            noise3(P * 19.0 + 7.9) - 0.5,
            noise3(P * 19.0 + 13.7) - 0.5
          ) * 0.016;
          vec2 cSuper = cells3(warpP * 54.0, uTime * 0.016);
          vec2 cMottle = cells3(warpP * 145.0 + 3.7, uTime * 0.028);
          vec2 cTuft = lodFine > 0.001 ? cells3(P * 340.0 + warpP * 7.0, uTime * 0.045) : vec2(0.35, 0.65);

          float superLane = smoothstep(0.0, 0.22, cSuper.y - cSuper.x);
          float mottleCell = smoothstep(0.0, 0.24, cMottle.y - cMottle.x);
          float tuftGrain = smoothstep(0.0, 0.25, cTuft.y - cTuft.x);

          float potA, potB;
          vec3 gCellA = symTangentGrad(P, 42.0, potA);
          vec3 gCellB = symTangentGrad(P * 1.07 + 5.1, 88.0, potB);
          vec3 radialIso = normalize(gCellA + gCellB * 0.7 + cross(P, gCellA) * 0.25 + P.yzx * 1e-5);
          float isoSpicules = lodFine > 0.001
            ? (1.0 - abs(noise3(P * 440.0 + radialIso * 0.50 + vec3(0.0, uTime * 0.035, 0.0)) * 2.0 - 1.0))
            : 0.5;
          float microFuzz = lodMicro > 0.001
            ? (1.0 - abs(noise3(P * 940.0 - radialIso * 0.42 - vec3(uTime * 0.05, 0.0, 0.0)) * 2.0 - 1.0))
            : 0.5;

          float quietNetwork = 0.50
            + (superLane - 0.56) * 0.22
            + (mottleCell - 0.55) * lodMeso * 0.28
            + (tuftGrain - 0.55) * lodFine * 0.22
            + (pow(isoSpicules, 1.6) - 0.38) * lodFine * 0.24
            + (pow(microFuzz, 1.7) - 0.36) * lodMicro * 0.16;

          // 2) \u6D3B\u52A8\u533A\u5C40\u90E8\u78C1\u7EA4\u7EF4\u534E\u76D6\uFF08\u987A\u7740 SDO \u6D3B\u52A8\u533A\u771F\u5B9E\u68AF\u5EA6\u67D4\u548C\u5C55\u5F00\uFF09
          vec3 eastT = normalize(cross(vec3(0.0, 1.0, 0.0), P) + vec3(1e-5, 0.0, 0.0));
          vec3 northT = cross(P, eastT);
          float swirlPot;
          vec3 localDipole = symTangentGrad(P + 2.3, 18.0, swirlPot);
          vec3 aiaDir = eastT * aiaGradUv.x - northT * aiaGradUv.y;
          vec3 canopyDir = normalize(localDipole * 0.55 + cross(P, localDipole) * 0.65 + aiaDir * 9.0 + radialIso * 0.25);
          float canopyFibril = (activeZone > 0.02 && lodMeso > 0.01)
            ? (activeFibrilLIC(P, canopyDir, 260.0, uTime * 0.022) * 0.55
             + activeFibrilLIC(P * 1.02, canopyDir, 580.0, uTime * 0.04 + 4.1) * 0.45)
            : 0.5;

          float texDetail = mix(quietNetwork, mix(quietNetwork, canopyFibril, 0.62), activeZone * (1.0 - plage * 0.55));

          // 3) SpaceEngine \u7EA7\u8272\u7403\u5149\u5B66\u539A\u5EA6\u4E34\u8FB9\u53D1\u5149\u4E0E\u81EA\u9002\u5E94\u66DD\u5149\u54CD\u5E94\uFF08\u6D88\u9664\u65E7\u7248\u5916\u5708\u53D1\u9ED1\u53D1\u810F\u5047\u8C61\uFF01\uFF09\uFF1A
          //    \u8272\u7403\u7B49\u79BB\u5B50\u4F53\u5728\u89C6\u7EBF\u63A0\u8FC7\u8FB9\u7F18\uFF08mu \u2192 0\uFF09\u65F6\u5149\u7A0B\u6025\u5267\u589E\u52A0\uFF0C\u8FB9\u7F18\u81EA\u7136\u6CDB\u8D77\u70BD\u70ED\u91D1\u6A59\u8272\u7403\u4EAE\u73AF\uFF1B
          //    \u8FDC\u79BB\u592A\u9633\u65F6 uExposureGain \u81EA\u52A8\u62C9\u9AD8\uFF0C\u6574\u9897\u6052\u661F\u5316\u4E3A\u8000\u773C\u767D\u70BD\u91D1\u6838\uFF1B\u63A8\u8FD1\u592A\u9633\u65F6\u66DD\u5149\u5E73\u6ED1\u538B\u4F4E\uFF0C\u6CB8\u817E\u7C73\u7C92\u4E0E\u78C1\u7EA4\u7EF4\u6E05\u6670\u6D6E\u73B0\uFF01
          float limbBalance = mix(0.84, 1.02, pow(mu, 0.34));
          float limbChromGlow = pow(1.0 - mu, 2.85);
          float detailGain = (0.62 + 0.26 * activeZone) * mix(0.82, 1.10, mu);
          float v = (obsTone + detailGain * (texDetail - 0.50) * 0.58) * limbBalance + limbChromGlow * 0.18;
          v += pow(plage, 1.15) * 0.36 * mix(0.75, 1.0, mu);

          vec3 halpha = halphaPhotoRamp(v, limbChromGlow);
          halpha += vec3(0.42, 0.22, 0.045) * pow(1.0 - mu, 3.8);
          halpha = mix(vec3(1.18, 0.96, 0.62) * (0.90 + 0.22 * limbChromGlow), halpha, uDetail);
          // \u81EA\u9002\u5E94\u76F8\u673A\u66DD\u5149\uFF1A\u8FDC\u666F\u9AD8\u589E\u76CA\u65F6\u5411\u767D\u70BD\u661F\u6838\u8F90\u5C04\u8FC7\u6E21\uFF0C\u8FD1\u666F\u538B\u4F4E\u66DD\u5149\u65F6100%\u8FD8\u539F\u7EC6\u817B\u8868\u9762
          float overExp = clamp((uExposureGain - 1.0) / 1.55, 0.0, 1.0);
          vec3 starBlaze = mix(halpha, vec3(1.25, 1.12, 0.88) * max(dot(halpha, vec3(0.333)), 0.78), overExp * 0.68);
          gl_FragColor = vec4(starBlaze * uExposureGain, 1.0);
          return;
        }

        /**
         * \u767D\u5149\u5149\u7403\u5C42\uFF08SpaceEngine \u7EA7\u771F\u5B9E 5778 K \u6052\u661F\u8F90\u5C04 + \u9AD8\u5C42\u8272\u7403\u5FAE\u4EAE\u4E34\u8FB9 + \u76F8\u673A\u81EA\u9002\u5E94\u66DD\u5149\u54CD\u5E94\uFF09\uFF1A
         *   \xB7 \u4FEE\u6B63\u65E7\u7248\u8FB9\u7F18\u538B\u6697\u8FC7\u731B\u5BFC\u81F4\u7684"\u9ED1\u8910\u8272\u810F\u5708"\uFF0C\u4FDD\u6301\u6052\u661F\u70BD\u70ED\u901A\u900F\u7684\u53D1\u5149\u4F53\u8FB9\u7F18\uFF1B
         *   \xB7 \u8FDC\u666F\u9AD8\u66DD\u5149\u65F6\u5448\u593A\u76EE\u6696\u767D\u6052\u661F\u5149\u8292\uFF0C\u63A8\u8FD1\u538B\u4F4E\u66DD\u5149\u540E\u9010\u7EA7\u663E\u9732\u5BF9\u6D41\u7C73\u7C92\u3001\u5149\u6591\u4E0E\u9ED1\u5B50\u534A\u5F71\u8F90\u5C04\u7EA4\u7EF4\u3002
         */
        vec3 core;
        vec2 cA = cells3(N * 150.0 + fbm3(N * 40.0) * 0.6, uTime * 0.05);
        float lane = smoothstep(0.0, 0.16, cA.y - cA.x);
        float body = 1.0 - smoothstep(0.05, 0.85, cA.x);
        float granule = lane * (0.55 + 0.45 * body);
        vec2 cB = cells3(N * 340.0, uTime * 0.09 + 3.1);
        float fineGranule = smoothstep(0.0, 0.2, cB.y - cB.x) * (0.7 + 0.3 * fbm3(N * 260.0 + vec3(uTime * 0.016)));
        float footprint = length(fwidth(N)) * 150.0;
        float granules = mix(granule * 0.68 + fineGranule * 0.32, 0.5, smoothstep(0.3, 1.6, footprint));
        float superGran = fbm3(N * 14.0 - vec3(uTime * 0.018));
        float photo = 0.5;
        if (uHasSunMap > 0.5) {
          photo = dot(texture2D(uSunMap, suv).rgb, vec3(0.299, 0.587, 0.114));
        }
        float l = clamp(photo * 0.55 + granules * 0.32 + superGran * 0.13, 0.0, 1.0);
        vec3 coreWarm = mix(vec3(0.92, 0.78, 0.54), vec3(1.12, 1.01, 0.84), smoothstep(0.20, 0.82, l));
        core = coreWarm * (0.76 + 0.24 * l);
        core *= 0.78 + 0.38 * granules;
        // \u4E34\u8FB9\u5149\u6591\u7F51\u7EDC\uFF08faculae\uFF09\u4E0E\u8584\u8272\u7403\u70ED\u8F90\u5C04\u4EAE\u7F18\uFF1A\u8BA9\u5916\u5708\u6E29\u6696\u901A\u900F\u7EDD\u4E0D\u53D1\u9ED1
        core += vec3(0.24, 0.18, 0.09) * smoothstep(0.68, 0.96, l) * (0.45 + 0.75 * (1.0 - mu));
        float spot = sunspots(N);
        core = mix(core, vec3(0.14, 0.085, 0.038), spot);
        vec3 limbProfile = vec3(
          1.0 - 0.22 * (1.0 - pow(mu, 0.52)),
          1.0 - 0.30 * (1.0 - pow(mu, 0.46)),
          1.0 - 0.40 * (1.0 - pow(mu, 0.40))
        );
        core = core * limbProfile + vec3(0.32, 0.20, 0.07) * pow(1.0 - mu, 3.6);

        core = mix(vec3(1.22, 1.12, 0.90) * limbProfile, core, uDetail);
        float overExpW = clamp((uExposureGain - 1.0) / 1.55, 0.0, 1.0);
        vec3 whiteBlaze = mix(core, vec3(1.26, 1.18, 1.02), overExpW * 0.58);
        gl_FragColor = vec4(whiteBlaze * uStellarTint * uExposureGain, 1.0);
      }
    `,uniforms:{uTime:{value:0},uSunMap:{value:null},uHasSunMap:{value:0},uStellarTint:{value:new j(1,1,1)},uHalphaMap:{value:null},uAiaMap:{value:null},uHasAia:{value:0},uAiaScale:{value:Og},uBand:{value:0},uBandMap:{value:null},uBandLut:{value:null},uBandLimb:{value:0},uBandMid:{value:.3},uBandContrast:{value:1},uHalpha:{value:0},uDetail:{value:1},uExposureGain:{value:1}}});return{material:t,setMap:e=>{t.uniforms.uSunMap.value=e,t.uniforms.uHasSunMap.value=e?1:0,t.needsUpdate=!0},setAiaMap:e=>{t.uniforms.uAiaMap.value=e,t.uniforms.uHasAia.value=e?1:0},setBand:(e,o,r)=>{let i=t.uniforms;i.uBandMap.value=e,i.uBandLut.value=o,i.uBandLimb.value=r?.limb??0,i.uBandMid.value=r?.mid??.3,i.uBandContrast.value=r?.contrast??1,i.uBand.value=e&&o?1:0}}}function Qp(){return new F({vertexShader:`
      varying vec3 vWorldPos;
      varying vec3 vNormalW;
      varying vec3 vViewDir;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        vNormalW = normalize(mat3(modelMatrix) * normal);
        // \u6B63\u4EA4\u76F8\u673A\u5728\u9876\u70B9\u7740\u8272\u5668\u8BFB projectionMatrix[3][3] \u4E0E viewMatrix \u7B2C\u4E09\u884C\uFF0C\u900F\u89C6\u76F8\u673A\u53D6 cameraPosition \u65B9\u5411
        vViewDir = projectionMatrix[3][3] > 0.5
          ? normalize(vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]))
          : normalize(cameraPosition - wp.xyz);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      precision highp float;
      uniform float uTime;
      uniform float uIntensity;
      uniform float uShell;
      uniform float uSpicules;
      varying vec3 vWorldPos;
      varying vec3 vNormalW;
      varying vec3 vViewDir;
      ${Ct}
      void main(){
        vec3 N = normalize(vNormalW);
        vec3 V = normalize(vViewDir);
        float mu = clamp(dot(N, V), 0.0, 1.0);
        // \u58F3\u4E0A\u50CF\u7D20\u5BF9\u5E94\u7684\u771F\u5B9E\u51B2\u51FB\u53C2\u6570 b\uFF08\u4EE5\u5149\u7403\u534A\u5F84 R\u2609 \u4E3A 1.0\uFF09\uFF1Ahgt = 0 \u6B63\u597D\u662F\u5149\u7403\u51E0\u4F55\u8FB9\u7F18
        float b = uShell * sqrt(max(0.0, 1.0 - mu * mu));
        float hgt = b - 1.0;

        // \u65E5\u9762\u5185\u90E8\uFF08b < 0.985\uFF09\u5B8C\u5168\u900F\u660E\uFF0C\u4E0D\u7CCA\u4F4F\u65E5\u9762\u4E2D\u5FC3\u7EC6\u8282\uFF1B\u53EA\u5728\u4E34\u8FB9\u5185\u5916\uFF080.985..1.052\uFF09\u5DE5\u4F5C
        if (hgt < -0.015) discard;

        vec3 limbDir = normalize(N - V * mu + 1e-5);
        float fp = max(fwidth(hgt), 1e-5);

        // \u57FA\u7840\u8272\u7403\u67D4\u5149\u57AB\uFF08H\u03B1 \u6253\u5F00\u9488\u72B6\u4F53\u65F6\u5927\u5E45\u6536\u655B\u5149\u6ED1\u5E95\u57AB\uFF0C\u907F\u514D\u628A\u8FB9\u7F18\u7CCA\u6210\u4E00\u6761\u5E73\u6ED1\u767D\u5708\uFF09
        float baseCushion = smoothstep(-0.014, -0.001, hgt) * exp(-max(hgt, 0.0) * 105.0);
        float gentleWaviness = 0.82 + 0.18 * fbm3(limbDir * 36.0 + vec3(0.0, 0.0, uTime * 0.08));
        float smoothWeight = 1.0 - 0.82 * clamp(uSpicules, 0.0, 1.0);
        float alpha = baseCushion * 0.32 * gentleWaviness * uIntensity * smoothWeight;
        vec3 rgb = mix(vec3(1.0, 0.78, 0.34), vec3(0.95, 0.56, 0.16), smoothstep(-0.004, 0.018, hgt)) * alpha;

        if (uSpicules > 0.001) {
          // \u653E\u5BBD\u5C4F\u5E55\u50CF\u7D20\u7387\u95E8\u9650\uFF1A\u8BA9\u4E2D\u666F\u5230\u7279\u5199\uFF08\u65E5\u9762\u534A\u5F84 150px \u4EE5\u4E0A\uFF09\u90FD\u80FD\u6E05\u6670\u5448\u73B0\u5C16\u9510\u5206\u660E\u7684\u9488\u72B6\u4F53\u6BDB\u523A\uFF0C\u7EDD\u4E0D\u88AB\u63D0\u524D\u62B9\u6210\u5149\u5708
          float fineVis = 1.0 - smoothstep(0.0032, 0.0085, fp);
          float ultraVis = 1.0 - smoothstep(0.0016, 0.0045, fp);

          // \u5C40\u90E8\u7F51\u7EDC\u78C1\u573A\u659C\u503E\u89D2\uFF1A\u8BA9\u6BCF\u4E00\u4E1B\u8349\u5C16\u5448\u81EA\u7136\u7684\u659C\u5411\u706B\u82D7/\u9EA6\u8292\u503E\u4F0F\u59FF\u6001\uFF08\u5BF9\u7167\u56FE\u4E94\u53F3\u4FA7\u4E34\u8FB9\uFF09
          float tiltField = (noise3(limbDir * 26.0 + 3.7) - 0.5) * 1.65;
          vec3 tang = normalize(cross(V, limbDir) + 1e-5);
          vec3 slantedDir = normalize(limbDir + tang * tiltField * (max(hgt, -0.004) + 0.006) * 1.55);

          // \u5C16\u9510\u810A\u72B6\u6BDB\u523A\u51FD\u6570\uFF081 - |2n - 1|\uFF09\uFF1A\u4EA7\u751F\u4E00\u6839\u6839\u6839\u7C97\u68A2\u5C16\u3001\u5F7C\u6B64\u6709\u6697\u9699\u5206\u9694\u7684\u8272\u7403\u9488\u72B6\u4F53\u8349\u53F6\uFF0C\u800C\u975E\u5706\u949D\u566A\u70B9
          float ridgeCoarse = 1.0 - abs(noise3(slantedDir * 145.0 + vec3(0.0, uTime * 0.14, 1.3)) * 2.0 - 1.0);
          float ridgeMed = 1.0 - abs(noise3(slantedDir * 340.0 - vec3(uTime * 0.20, 0.0, 2.7)) * 2.0 - 1.0);
          float ridgeFine = 1.0 - abs(noise3(slantedDir * 740.0 + vec3(2.1, uTime * 0.28, 0.0)) * 2.0 - 1.0);

          float stalks = pow(ridgeMed, 2.1) * 0.58 + mix(0.25, pow(ridgeFine, 2.4), ultraVis) * 0.52;
          stalks = mix(0.48, stalks, fineVis);

          // \u6210\u7C07\u8D77\u4F0F\u5305\u7EDC\uFF1A\u6A21\u4EFF\u8D85\u7C73\u7C92\u78C1\u7F51\u7EDC\u4E0A\u6D8C\u51FA\u7684\u9AD8\u4F4E\u9519\u843D\u8349\u4E1B\u56E2\u5757\uFF08\u56FE\u4E94\u4E34\u8FB9\u6709\u9AD8\u7A81\u706B\u820C\u4E5F\u6709\u4F4E\u77EE\u7ED2\u57AB\uFF09
          float bushCluster = pow(smoothstep(0.22, 0.84, noise3(limbDir * 32.0 + 7.1)), 1.35);
          float microClump = 0.45 + 0.55 * pow(ridgeCoarse, 1.5);

          // \u7B2C\u4E00\u5C42\uFF1A\u8D34\u5408 r=1.000 \u7684\u7D27\u81F4\u8272\u7403\u7ED2\u6839\uFF08\u6D88\u6389\u51E0\u4F55\u5706\u5207\u8FB9\uFF0C\u540C\u65F6\u4FDD\u6301\u4E0E EUV \u4E34\u8FB9\u534A\u5F84\u4E25\u683C\u4E00\u81F4\uFF09
          float rimReach = 0.0025 + 0.0055 * microClump * (0.45 + 0.75 * stalks);
          float furRim = smoothstep(-0.010, -0.0015, hgt) * (1.0 - smoothstep(rimReach * 0.35, rimReach + fp * 1.1, hgt));

          // \u7B2C\u4E8C\u5C42\uFF1A\u5BC6\u96C6\u77ED\u7ED2\u6BDB\u8349\u576A\uFF080 \u2192 0.012 R\u2609\uFF09
          float shortLen = (0.0035 + 0.0095 * microClump) * (0.35 + 0.95 * stalks);
          float plushLayer = smoothstep(-0.004, 0.0004 + fp, hgt)
                           * pow(clamp(1.0 - max(hgt, 0.0) / max(shortLen, 1e-4), 0.0, 1.0), 1.35)
                           * (0.30 + 0.95 * stalks);

          // \u7B2C\u4E09\u5C42\uFF1A\u5411\u5916\u523A\u7834\u8F6E\u5ED3\u7684\u7EA4\u7EC6\u9488\u72B6\u4F53\u7C07\uFF080 \u2192 0.024 R\u2609\uFF09
          float needleMask = smoothstep(0.48, 0.88, stalks);
          float longLen = 0.006 + 0.018 * bushCluster * (0.40 + 0.85 * needleMask);
          float bladeLayer = smoothstep(-0.0025, 0.0012 + fp, hgt)
                           * pow(clamp(1.0 - max(hgt, 0.0) / max(longLen, 1e-4), 0.0, 1.0), 1.25)
                           * needleMask * (0.35 + 0.85 * bushCluster);

          vec3 goldRoot = vec3(1.02, 0.68, 0.18);
          vec3 amberMid = vec3(0.90, 0.50, 0.085);
          vec3 fieryTip = vec3(0.74, 0.34, 0.038);
          vec3 spcCol = mix(goldRoot, amberMid, smoothstep(-0.001, 0.008, hgt));
          spcCol = mix(spcCol, fieryTip, smoothstep(0.007, 0.022, hgt));

          float spcAlpha = clamp((furRim * 0.36 * (0.65 + 0.55 * stalks) + plushLayer * 0.50 + bladeLayer * 0.64) * uSpicules * uIntensity, 0.0, 0.88);
          vec3 spcOut = spcCol * spcAlpha;
          float spcPeak = max(spcOut.r, max(spcOut.g, spcOut.b));
          if (spcPeak > 0.48) spcOut *= (0.48 + 0.14 * (1.0 - exp(-(spcPeak - 0.48) * 2.8))) / spcPeak;
          rgb = spcOut + rgb;
          alpha = max(alpha, spcAlpha);
        }

        gl_FragColor = vec4(rgb, alpha);
      }
    `,uniforms:{uTime:{value:0},uIntensity:{value:1},uShell:{value:1.032},uSpicules:{value:0}},transparent:!0,depthWrite:!1,depthTest:!0,blending:$,side:iu})}function dH(t,e,o=!1){let r=e*t.inner,i=e*t.outer;return new F({vertexShader:`
      uniform float uInner;
      uniform float uOuter;
      varying vec2 vRingPlane;
      varying float vRadial;
      varying vec3 vWorldPos;
      varying vec3 vNormalW;
      void main(){
        vRingPlane = position.xy / uOuter;
        float r = length(position.xy);
        vRadial = clamp((r - uInner) / max(uOuter - uInner, 0.0001), 0.0, 1.0);
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vWorldPos = worldPos.xyz;
        vNormalW = normalize((modelMatrix * vec4(normal, 0.0)).xyz);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      precision highp float;
      uniform float uParticleView;
      uniform float uTime;
      uniform vec3 uColor;
      uniform float uOpacity;
      uniform float uBands;
      uniform float uPlanetRadius;
      uniform vec3 uPlanetCenter;
      uniform vec3 uSunPos;
      uniform float uDim;
      uniform sampler2D uRingMap;
      uniform float uHasRingMap;
      uniform float uInner;
      uniform float uOuter;
      // \u5B9E\u6D4B\u7A84\u73AF\uFF1Ax = \u534A\u5F84\u3001y = \u5BBD\u5EA6\uFF08\u884C\u661F\u534A\u5F84\u4E3A\u5355\u4F4D\uFF09\u3001z = \u6CD5\u5411\u5149\u5B66\u539A\u5EA6
      uniform vec3 uRinglets[12];
      uniform int uRingletCount;
      varying vec2 vRingPlane;
      varying float vRadial;
      varying vec3 vWorldPos;
      varying vec3 vNormalW;
      ${Ct}
      void main(){
        float r = vRadial;
        vec3 col;
        float alpha;
        float density = 0.5;
        if (uHasRingMap > 0.5) {
          // \u771F\u5B9E\u73AF\u8D34\u56FE\uFF1Aalpha \u5C31\u662F\u73AF\u7684\u5149\u5B66\u539A\u5EA6\uFF0C\u5929\u7136\u5E26\u51FA\u5361\u897F\u5C3C\u7F1D\u4E0E\u5404\u5C42\u73AF
          vec4 ringSample = texture2D(uRingMap, vec2(r, 0.5));
          col = ringSample.rgb * uColor * 2.6;
          alpha = uOpacity * ringSample.a;
          density = ringSample.a;
        } else if (uRingletCount > 0) {
          /**
           * \u5929\u738B\u661F\uFF1A\u6309\u5B9E\u6D4B\u534A\u5F84\u753B\u7EC6\u73AF\u3002\u591A\u6570\u73AF\u53EA\u6709\u51E0\u516C\u91CC\u5BBD\uFF0C\u8FDC\u5C0F\u4E8E\u4E00\u4E2A\u50CF\u7D20\uFF0C
           * \u6240\u4EE5\u6BCF\u6761\u73AF\u7684\u5BBD\u5EA6\u4E0D\u5C0F\u4E8E\u7EA6\u4E00\u4E2A\u50CF\u7D20\uFF0C\u5E76\u6309"\u771F\u5B9E\u5BBD\u5EA6 / \u663E\u793A\u5BBD\u5EA6"\u7F29\u5C0F\u4E0D\u900F\u660E\u5EA6\uFF0C
           * \u50CF\u7D20\u91CC\u7684\u8986\u76D6\u7387\u56E0\u6B64\u4FDD\u6301\u6B63\u786E\u2014\u2014\u7F29\u653E\u65F6\u7EC6\u73AF\u65E2\u4E0D\u95EA\u70C1\uFF0C\u4E5F\u4E0D\u4F1A\u51ED\u7A7A\u53D8\u7C97\u53D8\u4EAE\u3002
           */
          float rr = mix(uInner, uOuter, r) / uPlanetRadius;
          float pixel = max(fwidth(rr), 1e-6);
          float clear = 1.0;
          for (int i = 0; i < 12; i++) {
            if (i >= uRingletCount) break;
            vec3 g = uRinglets[i];
            float halfWidth = g.y * 0.5;
            float sigma = max(halfWidth, pixel * 0.6);
            float cover = exp(-0.5 * pow((rr - g.x) / sigma, 2.0)) * (halfWidth / sigma);
            clear *= 1.0 - cover * (1.0 - exp(-g.z));
          }
          // \u66DD\u5149\u62C9\u4F38\uFF1A\u771F\u5B9E\u53CD\u7167\u7387\u7EA6 0.03\uFF0C\u6309\u7269\u7406\u4EAE\u5EA6\u51E0\u4E4E\u770B\u4E0D\u89C1\uFF1B
          // \u8FD9\u91CC\u50CF Voyager / JWST \u7684\u516C\u5F00\u56FE\u50CF\u4E00\u6837\u6574\u4F53\u63D0\u4EAE\uFF0C\u5404\u73AF\u4E4B\u95F4\u7684\u76F8\u5BF9\u4EAE\u5EA6\u4FDD\u6301\u5B9E\u6D4B\u6BD4\u4F8B\u3002
          col = uColor * 1.7;
          alpha = uOpacity * min(1.0, (1.0 - clear) * 1.6);
          density = 1.0 - clear;
        } else {
          float bands = 0.55 + 0.45 * sin(r * uBands * 6.2831);
          float fine = 0.75 + 0.25 * fbm3(vec3(r * 90.0, 0.0, 0.0));
          float gap = smoothstep(0.02, 0.0, abs(r - 0.62)) + smoothstep(0.012, 0.0, abs(r - 0.34));
          col = uColor;
          alpha = uOpacity * bands * fine * (1.0 - gap * 0.85);
        }
        ${o?`// Adapted from renderRingFar, Planet Shadertoy by Reinder Nijhoff (2015).
        // https://www.shadertoy.com/view/4tjGRh \u2014 CC BY-NC-SA 4.0
        // Local ring coordinates, filtered procedural detail over the atlas texture.
        vec2 plane = vRingPlane * 2300.0;
        float l = length(plane);
        float band = noise3(vec3(l * 0.07, 0., 0.)) * 2.0 - 1.0;
        float grain = mix(noise3(vec3(plane, 0.)), 0.5, smoothstep(0.2, 1.0, length(fwidth(plane))));
        float dens = 0.5 + 0.5 * (0.2 + 0.8 * band) * grain;
        float tint = abs(noise3(vec3(l * 0.2, 0., 0.)) * 2.0 - 1.0);
        float detail = 1.0 - smoothstep(0.3, 1.2, fwidth(l) * 0.2);
        col *= mix(vec3(1.0), mix(vec3(1.10, 0.97, 0.84), vec3(0.86, 1.03, 1.12), tint), detail);
        alpha *= mix(1.0, 0.72 + 0.5 * dens, detail);
        if (uParticleView > 0.5) {
          // Simulation world units are 1000 km. Resolve the nearby sheet into grains.
          alpha *= smoothstep(0.000012, 0.000055, length(vWorldPos));
        }`:""}
        alpha *= smoothstep(0.0, 0.03, r) * smoothstep(1.0, 0.97, r);

        // \u5149\u7167\uFF1A\u53D7\u5149\u9762\u9999\u69DF\u6696\u91D1 + \u80CC\u5149\u9762\u51B0\u6676\u900F\u5C04\u6563\u5C04\uFF08\u907F\u514D\u80CC\u5149\u4FA7\u4E0E\u884C\u661F\u672C\u5F71\u8FDE\u4E58\u538B\u6210\u7EAF\u9ED1\u7A7A\u6D1E\uFF09
        vec3 toSun = normalize(uSunPos - vWorldPos);
        vec3 N = normalize(vNormalW);
        float sunLit = 0.64 + 0.38 * abs(dot(N, toSun));
        vec3 toCam = normalize(cameraPosition - vWorldPos);
        if (dot(N, toSun) * dot(N, toCam) < 0.0) sunLit *= mix(1.05, 0.42, smoothstep(0.15, 0.85, density));

        // \u884C\u661F\u672C\u4F53\u6295\u5C04\u5728\u661F\u73AF\u4E0A\u7684\u771F\u5B9E\u5BBD\u534A\u5F71\uFF08\u592A\u9633\u89C6\u76F4\u5F84 + \u571F\u661F\u9AD8\u5C42\u5927\u6C14\u6298\u5C04\u8F6F\u8FB9\uFF09+ \u884C\u661F\u53CD\u7167\u5149\uFF08Planetshine\uFF09\uFF1A
        // \u9634\u5F71\u8FB9\u7F18\u67D4\u548C\u81EA\u7136\uFF0C\u9634\u5F71\u5185\u90E8\u4ECD\u9690\u7EA6\u900F\u51FA\u7EC6\u5FAE\u7684\u540C\u5FC3\u51B0\u73AF\u7EB9\u7406\uFF0C\u7EDD\u4E0D\u51FA\u73B0\u751F\u786C\u6B7B\u9ED1\u5207\u5757\uFF01
        vec3 toPlanet = uPlanetCenter - vWorldPos;
        float along = dot(toPlanet, toSun);
        vec3 perp = toPlanet - toSun * along;
        float perpRatio = length(perp) / max(uPlanetRadius, 1e-5);
        float shadow = along > 0.0
          ? smoothstep(0.87, 1.12, perpRatio)
          : 1.0;
        // \u571F\u661F\u663C\u9762\u53CD\u7167\u6F2B\u5C04\u5149\uFF08\u79BB\u884C\u661F\u8D8A\u8FD1\u7684\u5185\u4E2D\u73AF\u53D7\u884C\u661F\u53CD\u7167\u8D8A\u660E\u663E\uFF0C\u5411\u5916\u81EA\u7136\u6E10\u6697\uFF09
        float distInR = length(toPlanet) / max(uPlanetRadius, 1e-5);
        float planetShine = 0.026 + 0.048 * exp(-max(distInR - 1.25, 0.0) * 1.15);
        float lit = mix(planetShine, sunLit, shadow);
        // \u5927\u6C14\u6298\u5C04\u7EA2\u5316\u5FAE\u6696\u8FB9\uFF1A\u534A\u5F71\u4EA4\u754C\u5904\u5E26\u6781\u6DE1\u7425\u73C0\u6298\u5C04\u6696\u8C03
        float penumbraEdge = shadow * (1.0 - shadow) * 4.0;
        col *= mix(vec3(1.0), vec3(1.08, 0.90, 0.72), penumbraEdge * 0.35);

        col = pow(max(col, vec3(0.0)), vec3(1.04)) * vec3(1.04, 0.98, 0.89);
        float ringDim = 0.55 + 0.45 * uDim;
        gl_FragColor = vec4(col * lit * uDim, alpha * ringDim);
      }
    `,uniforms:{uParticleView:{value:0},uTime:{value:0},uColor:{value:new j(t.color)},uOpacity:{value:t.opacity},uBands:{value:t.bands},uDim:{value:1},uInner:{value:r},uOuter:{value:i},uPlanetRadius:{value:e},uPlanetCenter:{value:new M},uSunPos:{value:new M},uRingMap:{value:null},uHasRingMap:{value:0},uRinglets:{value:Array.from({length:12},(n,a)=>new M(...t.ringlets?.[a]??[0,0,0]))},uRingletCount:{value:Math.min(t.ringlets?.length??0,12)}},transparent:!0,depthWrite:!1,depthTest:!0,side:Qe})}function hH(){return new F({vertexShader:`
      attribute float aScale;
      attribute vec3 aTint;
      uniform float uPixelRatio;
      // v8 \xA78\uFF1A\u80CC\u666F\u5931\u7126\u3002\u661F\u70B9\u53D8\u5927\u3001\u53D8\u6DE1\uFF0C\u4E8E\u662F\u8BFB\u6210"\u6CA1\u5BF9\u4E0A\u7126\u7684\u6DF1\u7A7A"\uFF0C
      // \u800C\u524D\u666F\u7684\u884C\u661F / \u8F68\u9053\u4E0D\u53D7\u5F71\u54CD\uFF08\u5B83\u4EEC\u4E0D\u662F\u8FD9\u4EFD\u6750\u8D28\u753B\u7684\uFF09\u3002
      uniform float uDefocus;
      varying vec3 vTint;
      varying float vAlpha;
      void main(){
        vTint = aTint;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = aScale * uPixelRatio * uDefocus;
        vAlpha = (0.16 + 0.44 * aScale) / max(uDefocus * 0.72, 1.0);
      }
    `,fragmentShader:`
      precision highp float;
      uniform float uBrightness;
      varying vec3 vTint;
      varying float vAlpha;
      void main(){
        vec2 c = gl_PointCoord - 0.5;
        float d = length(c);
        float a = smoothstep(0.5, 0.1, d) * vAlpha;
        if (a < 0.01) discard;
        gl_FragColor = vec4(vTint * uBrightness, a * uBrightness);
      }
    `,uniforms:{uPixelRatio:{value:1},uBrightness:{value:1},uDefocus:{value:1}},transparent:!0,depthWrite:!1,blending:$})}function vH(){return new F({vertexShader:`
      attribute float aSize;
      attribute vec3 aColor;
      attribute float aState;   // 0 \u666E\u901A / 1 hover / 2 \u9009\u4E2D
      attribute float aWeight;  // 0..1 \u65F6\u95F4\u8F74\u4E0E\u7B5B\u9009\u6743\u91CD
      attribute float aReveal;  // 0..1 LOD\uFF1A\u8FDC\u666F\u4E0B\u9000\u6210\u80CC\u666F\u5BC6\u5EA6
      attribute float aGlyph;   // \u6807\u8BB0\u526A\u5F71\u79CD\u7C7B
      uniform float uPixelRatio;
      uniform float uTime;
      varying vec3 vColor;
      varying float vAlpha;
      varying float vState;
      varying float vGlyph;
      varying float vReveal;
      // \u7247\u5143\u91CC\u4E0D\u80FD\u8BFB gl_PointSize\uFF08\u9876\u70B9\u9636\u6BB5\u624D\u5B58\u5728\uFF09\uFF0C\u5FC5\u987B\u7528 varying \u4F20\u4E0B\u6765
      varying float vPointSize;
      void main(){
        vState = aState;
        vGlyph = aGlyph;
        vReveal = aReveal;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mv;
        // \u6B63\u4EA4\u76F8\u673A\uFF1A\u6807\u8BB0\u5FC5\u987B\u662F\u5C4F\u5E55\u7A7A\u95F4\u6052\u5B9A\u5927\u5C0F\uFF0C\u4E0D\u80FD\u6309\u89C6\u6DF1\u5EA6\u7F29\u653E
        float boost = aState > 1.5 ? 1.7 : (aState > 0.5 ? 1.34 : 1.0);
        float pulse = 1.0 + 0.05 * sin(uTime * 2.0 + position.x * 0.6);
        gl_PointSize = clamp(
          aSize * boost * pulse * uPixelRatio * mix(0.5, 1.0, aReveal),
          3.0 * uPixelRatio,
          40.0 * uPixelRatio
        );
        vPointSize = gl_PointSize;
        vColor = aColor;
        // \u603B\u89C8\u91CC\u540C\u4E00\u7247\u7A7A\u57DF\u53EF\u80FD\u53E0\u7740\u51E0\u5341\u4E2A\u8282\u70B9\u3002\u900F\u660E\u5EA6\u538B\u4F4E + \u6539\u7528\u666E\u901A\u6DF7\u5408
        // \uFF08\u4E0D\u518D\u53E0\u52A0\u53D1\u5149\uFF09\uFF0C\u5426\u5219\u5730\u7403\u9644\u8FD1\u4F1A\u7CCA\u6210\u4E00\u56E2\u523A\u773C\u7684\u767D\u5149\uFF08v5 \xA76\uFF09\u3002
        vAlpha = aWeight * mix(0.12, 0.62, aReveal);
      }
    `,fragmentShader:`
      precision highp float;
      varying vec3 vColor;
      varying float vAlpha;
      varying float vState;
      varying float vGlyph;
      varying float vReveal;
      varying float vPointSize;
      uniform float uDim;

      float sdBox(vec2 p, vec2 b){
        vec2 d = abs(p) - b;
        return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0);
      }
      float sdHexagon(vec2 p, float r){
        const vec2 k = vec2(-0.866025404, 0.5);
        p = abs(p);
        p -= 2.0 * min(dot(k, p), 0.0) * k;
        p -= vec2(clamp(p.x, -k.y * r, k.y * r), r);
        return length(p) * sign(p.y);
      }
      // \u6BCF\u79CD\u9020\u7269\u4E00\u4E2A\u6781\u7B80\u526A\u5F71\uFF1A\u770B\u5F97\u61C2\uFF0C\u4F46\u4E0D\u662F\u7784\u51C6\u955C
      float glyphDistance(float g, vec2 c){
        if (g > 0.5 && g < 1.5) {              // \u6841\u67B6\u7A7A\u95F4\u7AD9
          return min(sdBox(c, vec2(0.9, 0.09)), sdBox(c, vec2(0.09, 0.62)));
        }
        if (g > 1.5 && g < 2.5) {              // \u671B\u8FDC\u955C\u955C\u7B52
          return sdBox(c, vec2(0.72, 0.26));
        }
        if (g > 2.5 && g < 3.5) {              // \u6DF1\u7A7A\u63A2\u6D4B\u5668\uFF1A\u5929\u7EBF + \u8231\u4F53
          vec2 q = c - vec2(0.2, 0.28);
          return min(sdBox(c - vec2(-0.1, -0.34), vec2(0.34, 0.2)), length(q) - 0.5);
        }
        if (g > 3.5 && g < 4.5) {              // \u516D\u8FB9\u4E3B\u955C
          return sdHexagon(c, 0.72);
        }
        if (g > 4.5 && g < 5.5) {              // \u592A\u9633\u89C2\u6D4B\u5668\uFF1A\u73AF + \u8F90\u6761
          float ring = abs(length(c) - 0.56) - 0.09;
          float spokes = abs(sin(atan(c.y, c.x) * 4.0)) * 0.5 - 0.06;
          return max(ring, -spokes - 0.0) + max(length(c) - 0.72, 0.0);
        }
        if (g > 5.5 && g < 6.5) {              // \u5DE1\u89C6\u5668 + \u8F66\u8F6E
          float body = sdBox(c - vec2(0.0, 0.16), vec2(0.5, 0.2));
          float wheel = length(c - vec2(-0.34, -0.36)) - 0.17;
          return min(body, wheel);
        }
        if (g > 6.5) {                          // \u8FD4\u56DE\u8231\uFF1A\u5706\u9525
          return max(max(abs(c.x) * 1.5 + c.y - 0.6, -c.y - 0.72), -1.2);
        }
        return length(c) - 0.52;                // \u4E00\u822C\u536B\u661F\uFF1A\u5B9E\u5FC3\u6838
      }

      void main(){
        vec2 c = (gl_PointCoord - 0.5) * 2.0;
        float d = length(c);
        float width = 2.4 / max(vPointSize, 6.0);
        // LOD\uFF1A\u8FDC\u8DDD\u79BB\u53EA\u662F\u4E00\u4E2A\u4F4E\u9971\u548C\u7684\u5C0F\u70B9\uFF08\u65E0 bloom\u3001\u4E0D\u95EA\u70C1\uFF09\uFF0C
        // \u63A8\u8FD1\u4E4B\u540E\u624D\u663E\u793A"\u592A\u9633\u80FD\u677F / \u5929\u7EBF / \u955C\u7B52"\u8FD9\u4E9B\u526A\u5F71\uFF08v5 \xA76\uFF09\u3002
        float glyph = glyphDistance(vGlyph, c);
        float simpleDot = length(c) - 0.34;
        float shape = mix(simpleDot, glyph, smoothstep(0.3, 0.75, vReveal));

        float body = smoothstep(width, -width, shape);
        float glow = exp(-max(shape, 0.0) * 3.6) * 0.28;
        // \u4E00\u5708\u6781\u7EC6\u7684\u8F68\u9053\u523B\u5EA6\uFF1A\u50CF\u5929\u6587\u89C2\u6D4B\u6807\u8BB0\uFF0C\u4E0D\u662F\u6309\u94AE\u8FB9\u6846
        float ring = smoothstep(0.06, 0.0, abs(d - 0.86));

        float alpha = (body + glow * 0.9 + ring * 0.35) * vAlpha;
        if (alpha < 0.012) discard;

        vec3 col = mix(vColor, vec3(1.0, 0.98, 0.94), body * 0.55);
        col = mix(col, vec3(1.0), glow * 0.3);
        if (vState > 0.5) col = mix(col, vec3(1.0, 0.94, 0.82), 0.35);
        if (vState > 1.5) col = mix(col, vec3(1.0, 0.82, 0.52), 0.5);
        gl_FragColor = vec4(col, alpha * uDim);
      }
    `,uniforms:{uPixelRatio:{value:1},uTime:{value:0},uDim:{value:1}},transparent:!0,depthWrite:!1,blending:au})}var Oa=D(N(),1);var td=D(Y(),1);function Bg(t){let e=t>>>0;return()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296)}var Ul=(t,e)=>new M(Math.cos(t)*Math.cos(e),Math.sin(t),Math.cos(t)*Math.sin(e));function Fg(t,e,o,r,i,n){let a=Ul(o,r),s=new M(0,1,0).cross(a).normalize(),l=new M().crossVectors(a,s).normalize(),u=s.clone().multiplyScalar(Math.cos(i)).addScaledVector(l,Math.sin(i)).normalize(),c=new M().crossVectors(a,u).normalize(),m=(.095+e()*.055)*n,f=(.115+e()*.095)*n,h=(e()-.5)*.34,p=(e()-.5)*.28,g=64;for(let d=0;d<5;d++){let v=d/4-.5,x=.72+.36*(1-Math.abs(v))+(e()-.5)*.12,y=d*1.25+e()*.8,T=[];for(let S=0;S<=g;S++){let w=S/g,b=(w-.5)*Math.PI,E=Math.pow(Math.cos(b),.72)*(1+h*Math.sin(b*1.4)),R=Math.sin(w*9.5+y)*.012*n*E,C=Math.sin(b)*m*(1+.18*E)+h*.025*n*E,O=v*.024*n+p*f*E+R,G=a.clone().addScaledVector(u,C).addScaledVector(c,O).normalize();T.push(G.multiplyScalar(1-.004+f*x*Math.max(0,E)))}t.push({kind:0,pts:T,width:(.028+.016*e())*n,intensity:.78+.42*e(),seed:e()*100,life:34+e()*28})}}function kg(t,e,o,r,i,n){let a=Ul(o,r),s=new M(0,1,0).cross(a).normalize(),l=new M().crossVectors(a,s).normalize(),u=s.clone().multiplyScalar(Math.cos(i)).addScaledVector(l,Math.sin(i)).normalize(),c=new M().crossVectors(a,u).normalize(),m=(.11+e()*.065)*n,f=(.065+e()*.048)*n,h=56;for(let p=0;p<4;p++){let g=(p/3-.5)*.02*n,d=e()*6.28,v=[];for(let x=0;x<=h;x++){let y=x/h,T=Math.pow(Math.sin(y*Math.PI),.46)*(.82+.18*Math.sin(y*9+d)),S=(y-.5)*2*m,w=g+Math.sin(y*5.2+d)*.008*n,b=a.clone().addScaledVector(u,S).addScaledVector(c,w).normalize();v.push(b.multiplyScalar(1-.003+f*T))}t.push({kind:1,pts:v,width:(.03+.014*e())*n,intensity:.85+.35*e(),seed:e()*100,life:42+e()*30})}}function Ng(t,e,o,r,i,n){let a=Ul(o,r),s=new M(0,1,0).cross(a).normalize(),l=new M().crossVectors(a,s).normalize(),u=s.clone().multiplyScalar(Math.cos(i)).addScaledVector(l,Math.sin(i)).normalize(),c=new M().crossVectors(a,u).normalize();for(let m=0;m<3;m++){let f=(.08+e()*.1)*n*(m%2===0?1:.75),h=(.09+e()*.085)*n,p=(m-1)*.01*n,g=[],d=36;for(let v=0;v<=d;v++){let x=v/d,y=f*Math.pow(x,1.35),T=a.clone().addScaledVector(u,y).addScaledVector(c,p).normalize();g.push(T.multiplyScalar(1-.003+h*Math.pow(x,.92)))}t.push({kind:2,pts:g,width:(.016+.01*e())*n,intensity:.82+.45*e(),seed:e()*100,life:22+e()*20})}}function zg(){let t=Bg(20261128),e=[];for(let o=0;o<7;o++){let i=(o%2===0?1:-1)*L.degToRad(11+o%3*9+t()*7),n=o/7*Math.PI*2+(t()-.5)*.25,a=Math.PI*.5*(o%2===0?1:-1)+(t()-.5)*.65;Fg(e,t,i,n,a,.82+t()*.36)}for(let o=0;o<7;o++){let i=(o%2===0?-1:1)*L.degToRad(20+t()*26),n=(o+.45)/7*Math.PI*2+(t()-.5)*.28,a=Math.PI*.5+(t()-.5)*.55;kg(e,t,i,n,a,.85+t()*.34)}for(let o=0;o<6;o++){let r=(t()-.5)*1.25,i=o/6*Math.PI*2+.32+(t()-.5)*.3,n=(t()-.5)*Math.PI;Ng(e,t,r,i,n,.8+t()*.35)}return e}var Ig=`
attribute vec3 aTangent;
attribute float aSide;
attribute vec4 aLoop;     // x: s (0..1), y: seed, z: life(s), w: kind (0..2)
attribute vec2 aStyle;    // x: width (in R_sun), y: intensity
uniform float uTime;
uniform float uRadius;
uniform float uPixel;
varying float vS;
varying float vA;
varying float vKind;
varying float vX;
varying float vFront;
varying float vSeed;

void main() {
  vS = aLoop.x;
  vSeed = aLoop.y;
  vKind = aLoop.w;
  vX = aSide; // -1 .. +1

  float cycle = fract(uTime / aLoop.z + fract(aLoop.y * 0.137));
  float lifeEnv = smoothstep(0.0, 0.18, cycle) * (1.0 - smoothstep(0.80, 1.0, cycle));
  float temporal = 0.55 + 0.45 * lifeEnv;

  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vec3 tv = (modelViewMatrix * vec4(position + aTangent * 0.01, 1.0)).xyz - mv.xyz;
  vec3 view = projectionMatrix[3][3] > 0.5 ? vec3(0.0, 0.0, 1.0) : normalize(-mv.xyz);
  vec3 perp = normalize(cross(tv, view) + 1e-6);

  float w = aStyle.x * uRadius;
  float wd = max(w, uPixel * 2.2);
  vA = temporal * aStyle.y * pow(clamp(w / wd, 0.0, 1.0), 0.5);

  mv.xyz += perp * aSide * wd;

  // \u65E5\u9762\u6B63\u524D\u65B9\u67D4\u548C\u6D88\u9690\uFF0C\u9760\u8FD1\u4E34\u8FB9\uFF08>0.90 R\u2609\uFF09\u968F\u89C6\u7EBF\u5207\u5411\u5149\u7A0B\u5267\u589E\u81EA\u7136\u71C3\u8D77\u7ACB\u4F53\u706B\u4E91\uFF01
  vec4 center = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
  vec2 d = mv.xy - center.xy;
  float onDisk = 1.0 - smoothstep(uRadius * 0.89, uRadius * 0.992, length(d));
  vFront = onDisk * step(center.z, mv.z);

  gl_Position = projectionMatrix * mv;
}
`,Wg=`
precision highp float;
uniform float uOpacity;
uniform float uTime;
uniform vec3 uCool;
uniform vec3 uHot;
uniform vec3 uFoot;
varying float vS;
varying float vA;
varying float vKind;
varying float vX;
varying float vFront;
varying float vSeed;

float h21(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
float n2(vec2 x) {
  vec2 i = floor(x), f = x - i;
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(h21(i), h21(i + vec2(1.0, 0.0)), u.x),
             mix(h21(i + vec2(0.0, 1.0)), h21(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm(vec2 p) {
  float s = 0.0, a = 0.54;
  for (int i = 0; i < 4; i++) {
    s += a * n2(p);
    p = p * 2.13 + vec2(3.7, 1.9);
    a *= 0.48;
  }
  return s;
}

void main() {
  if (vA < 0.002) discard;

  bool isHedgerow = vKind > 0.5 && vKind < 1.5;
  bool isSurge = vKind > 1.5;

  // \u57DF\u626D\u66F2\u6E4D\u6D41\u7B49\u79BB\u5B50\u4F53\u573A\uFF1A\u65E2\u6709\u5927\u56E2\u7FFB\u6D8C\u7684\u70ED\u4E91\u56E2\uFF08billows\uFF09\uFF0C\u53C8\u6709\u987A\u78C1\u529B\u7EBF\u62C9\u4E1D\u5782\u843D\u7684\u7EC6\u5BC6\u7B49\u79BB\u5B50\u4F53\u7EA4\u7EF4\uFF08fibril shreds\uFF09\uFF0C\u5F7B\u5E95\u544A\u522B\u7B80\u5355\u51E0\u4F55\u7EBF\u6761\uFF01
  float tFlow = uTime * 0.16;
  vec2 baseUV = vec2(vS * (isSurge ? 4.5 : 7.5) - tFlow * (isSurge ? 1.4 : 0.45) + vSeed, vX * 1.6 + vSeed * 0.37);
  float warpA = fbm(baseUV * 1.15);
  float warpB = fbm(baseUV * 2.4 + vec2(warpA * 1.6, -tFlow * 0.35));

  // \u6CBF\u78C1\u901A\u7EF3\u62C9\u957F\u7684\u745E\u5229\u2014\u6CF0\u52D2\u706B\u7130\u7EC6\u7F15\uFF081 - |2n - 1| \u5C16\u9510\u4E1D\u7F15\u810A\uFF09
  float shred1 = 1.0 - abs(n2(vec2(vS * 14.0 + warpA * 2.2 - tFlow * 0.6 + vSeed, vX * 5.8 + warpB * 1.8)) * 2.0 - 1.0);
  float shred2 = 1.0 - abs(n2(vec2(vS * 28.0 - warpB * 2.0 + tFlow * 0.4 - vSeed, vX * 12.5 - warpA * 2.1)) * 2.0 - 1.0);
  float fibrils = pow(shred1, 1.7) * 0.62 + pow(shred2, 2.3) * 0.48;

  // \u53C2\u5DEE\u7FFB\u817E\u7684\u4E0D\u89C4\u5219\u706B\u7130\u8FB9\u754C\u96D5\u523B\uFF1A\u8BA9\u5BBD\u5E26\u8FB9\u7F18\u7834\u88C2\u6210\u81EA\u7136\u7684\u706B\u820C\u3001\u7ED2\u6BDB\u4E0E\u9542\u7A7A\u78C1\u8154\uFF0C\u7EDD\u65E0\u5E26\u72B6\u786C\u8FB9\uFF01
  float centerShift = (warpA - 0.5) * 0.62;
  float distFromSpine = abs(vX - centerShift);
  float dynamicHalfWidth = 0.28 + 0.62 * warpB * (isHedgerow ? 1.12 : 0.95);
  float cloudEnvelope = 1.0 - smoothstep(dynamicHalfWidth * 0.25, dynamicHalfWidth, distFromSpine);

  // \u6811\u7BF1\u72B6\u60AC\u6D6E\u65E5\u73E5\uFF08hedgerow\uFF09\u5E95\u90E8\u591A\u6839\u5782\u76F4\u624E\u5165\u65E5\u9762\u7684\u706B\u67F1\u7EB9\u7406
  if (isHedgerow) {
    float pillars = 1.0 - abs(n2(vec2(vS * 22.0 + vSeed + warpA * 1.1, vX * 2.2 + tFlow * 0.25)) * 2.0 - 1.0);
    fibrils = mix(fibrils, pow(pillars, 1.6) * 0.85 + fibrils * 0.35, 0.58);
  }

  float alongEnv;
  float endDist = isSurge ? vS : min(vS, 1.0 - vS);
  if (isSurge) {
    alongEnv = smoothstep(0.0, 0.06, vS) * pow(1.0 - vS, 1.35 + 0.5 * (1.0 - warpB));
  } else {
    // \u62F1\u72B6\u4E0E\u60AC\u6D6E\u65E5\u73E5\uFF1A\u4E24\u7AEF\u624E\u5165\u8272\u7403\uFF0C\u4E2D\u6BB5\u5448\u56E2\u5757\u72B6\u51DD\u7ED3\u4E0E\u65AD\u88C2\u4E91\u7D6E\uFF08\u771F\u5B9E\u65E5\u73E5\u5E76\u975E\u5747\u5300\u8FDE\u901A\u5B9E\u7EBF\uFF0C\u800C\u662F\u65AD\u7EED\u6D53\u5BC6\u7684\u7B49\u79BB\u5B50\u4F53\u56E2\uFF01\uFF09
    float clumpiness = smoothstep(0.24, 0.78, warpB * 0.68 + warpA * 0.32);
    alongEnv = smoothstep(0.0, 0.055, endDist) * (0.28 + 0.92 * clumpiness);
  }

  float plasmaDensity = cloudEnvelope * alongEnv * (0.32 + 0.92 * fibrils) * (0.55 + 0.65 * warpB);
  float diskMask = mix(1.0, 0.06, vFront);
  float a = vA * plasmaDensity * diskMask * uOpacity;
  if (a < 0.002) discard;

  // \u6E29\u5EA6\u4E0E\u5149\u5B66\u539A\u5EA6\u8272\u9636\uFF1A\u5916\u7F18\u7A00\u8584\u706B\u7FBD\u5448\u6DF1\u9083\u8D64\u7425\u73C0\u7EA2\u6A59 \u2192 \u4E3B\u4F53\u6D53\u5BC6\u7B49\u79BB\u5B50\u4F53\u5448\u70BD\u91D1\u6A59 \u2192 \u81F4\u5BC6\u51DD\u7ED3\u6838\u4E0E\u78C1\u6839\u5448\u767D\u70BD\u4EAE\u91D1
  float coreHeat = clamp(plasmaDensity * 0.85 + (1.0 - smoothstep(0.0, 0.08, endDist)) * 0.38, 0.0, 1.2);
  vec3 col = mix(uCool, uHot, smoothstep(0.10, 0.68, coreHeat));
  col = mix(col, uFoot, smoothstep(0.66, 1.15, coreHeat));

  vec3 c = col * a * 0.68;
  float peak = max(c.r, max(c.g, c.b));
  if (peak > 0.46) c *= (0.46 + 0.22 * (1.0 - exp(-(peak - 0.46) * 2.6))) / peak;
  gl_FragColor = vec4(c, clamp(a, 0.0, 0.95));
}
`,Zp=new j(.88,.28,.035),Jp=new j(1.26,.68,.13),$p=new j(1.62,1.32,.64),Gg=new j(1,1,1);function ed({baseRadius:t=$e,sunWorldPos:e,stellarFocus:o}){let{mesh:r,material:i}=(0,Oa.useMemo)(()=>{let n=zg(),a=[],s=[],l=[],u=[],c=[],m=[],f=new M,h=0;for(let v of n){let x=v.pts.length-1;for(let y=0;y<=x;y++){let T=v.pts[y],S=v.pts[Math.max(0,y-1)],w=v.pts[Math.min(x,y+1)];f.subVectors(w,S).normalize();let b=y/x;for(let E of[-1,1])a.push(T.x,T.y,T.z),s.push(f.x,f.y,f.z),l.push(E),u.push(b,v.seed,v.life,v.kind),c.push(v.width,v.intensity);y<x&&m.push(h,h+1,h+2,h+1,h+3,h+2),h+=2}}let p=new Ae;p.setAttribute("position",new Ze(a,3)),p.setAttribute("aTangent",new Ze(s,3)),p.setAttribute("aSide",new Ze(l,1)),p.setAttribute("aLoop",new Ze(u,4)),p.setAttribute("aStyle",new Ze(c,2)),p.setIndex(m);let g=new F({vertexShader:Ig,fragmentShader:Wg,uniforms:{uTime:{value:0},uOpacity:{value:0},uRadius:{value:t},uPixel:{value:.01},uCool:{value:Zp.clone()},uHot:{value:Jp.clone()},uFoot:{value:$p.clone()}},transparent:!0,depthWrite:!1,depthTest:!0,blending:$,side:Qe}),d=new Ht(p,g);return d.scale.setScalar(t*1.001),d.frustumCulled=!1,d.raycast=()=>null,d.name="solar-loops",d.renderOrder=6,{mesh:d,material:g}},[t]);return(0,Oa.useEffect)(()=>()=>{r.geometry.dispose(),i.dispose()},[r,i]),de((n,a)=>{if(r.parent&&!r.parent.visible)return;let s=n.camera,l,u,c=!1;if(s.isPerspectiveCamera&&e){let x=s;l=2*Math.max(e.length(),1e-6)*Math.tan(L.degToRad(x.fov*.5)),u=t,c=!0}else{let x=s;l=(x.top-x.bottom)/(x.zoom||1),u=o===void 0?ao(uo()):t;let y=Fe.getState();c=o??(y.focusKind==="PLANET"&&y.focusId==="sun")}let m=u/Math.max(l,1e-6)*n.size.height,f=o===void 0?Xo():null,h=f?f.prom>0||f.loops>0?1:f.corona>.5?.45:0:1,p=o===void 0?Oe.getState().sunSpectrum:"white",g=!f&&p==="white"?.32:1,d=L.smoothstep(m,28,125)*(c?1:.65)*h*g,v=i.uniforms;f?(v.uCool.value.set(f.tint).multiplyScalar(.5),v.uHot.value.set(f.tint).multiplyScalar(.95),v.uFoot.value.set(f.tint).lerp(Gg,.48)):(v.uCool.value.copy(Zp),v.uHot.value.copy(Jp),v.uFoot.value.copy($p)),v.uRadius.value=u,v.uOpacity.value+=(d-v.uOpacity.value)*(1-Math.exp(-Math.min(a,.1)*3.8)),v.uTime.value=n.clock.elapsedTime,v.uPixel.value=l/Math.max(n.size.height,1),r.visible=v.uOpacity.value>.008,r.rotation.y=n.clock.elapsedTime*(28e-5*Math.PI*2)}),(0,td.jsx)("primitive",{object:r})}var Re=D(N(),1);var Ba={hidden:!1};var jl=4,Kl=`
float streakProfile(float y, float halfPixel, float falloff) {
  float a = y - halfPixel;
  float b = y + halfPixel;
  float integralA = sign(a) * (1.0 - exp(-abs(a) * falloff));
  float integralB = sign(b) * (1.0 - exp(-abs(b) * falloff));
  return (integralB - integralA) / (2.0 * halfPixel * falloff);
}
`,Ug=`precision highp float;
attribute float aGhost;
uniform vec2 uSource;
uniform float uAspect;
uniform float uGain;
uniform float uHaloBoost;
varying vec2 vUv;
varying float vGhost;
varying float vEcc;

void main() {
  vUv = position.xy;
  vGhost = aGhost;
  vec2 s = vec2(uSource.x * uAspect, uSource.y);
  vEcc = length(s);

  vec2 c = s;
  vec2 extent = vec2(0.14);

  if (aGhost < 0.5) {
    // 0: \u6781\u7EC6\u6696\u767D\u6C34\u5E73\u5FAE\u5149\uFF08\u8F7B\u5FAE\u4E0A\u626C 5\xB0 \u4E0E\u592A\u9633\u5FAE\u4E1D\u547C\u5E94\uFF09
    c = s;
    extent = vec2(0.46 * uAspect, 0.030) * mix(0.8, 1.05, uHaloBoost);
  } else if (aGhost < 1.5) {
    // 1: \u8FD1\u4E2D\u8F74\u67D4\u548C\u6696\u91D1\u67D4\u7126\u5706\u6591
    c = s * -0.32;
    extent = vec2(0.13);
  } else if (aGhost < 2.5) {
    // 2: \u67D4\u548C\u5FAE\u6696\u6A44\u6984\u67D4\u7126\u5706\u6591\uFF08\u7535\u5F71\u955C\u5934\u5E38\u89C1\u5185\u53CD\u5C04\uFF09
    c = s * -0.78;
    extent = vec2(0.17);
  } else {
    // 3: \u8FDC\u8F74\u4E00\u62B9\u6781\u6DE1\u67D4\u7126\u5FAE\u5F69\u96FE\u5149
    c = s * -1.18;
    extent = vec2(0.22);
  }

  vec2 p = c + position.xy * extent;
  gl_Position = vec4(p.x / max(uAspect, 0.001), p.y, 0.0, 1.0);
}`,jg=`precision highp float;
uniform float uGain;
uniform float uHaloBoost;
varying vec2 vUv;
varying float vGhost;
varying float vEcc;
${Kl}

void main() {
  if (uGain <= 0.0005) discard;
  vec2 uv = vUv;
  float halfPixel = max(0.001, 0.5 * fwidth(uv.y));
  float r = length(uv);
  vec3 col = vec3(0.0);

  // \u5149\u6E90\u5728\u753B\u9762\u6B63\u4E2D\u65F6\u67D4\u548C\u6536\u62E2\uFF1B\u5FAE\u504F\u65F6\u5C55\u73B0\u5C42\u6B21
  float axisFade = smoothstep(0.06, 0.30, vEcc);

  if (vGhost < 0.5) {
    // 0: \u6781\u7EC6\u6696\u767D\u6C34\u5E73\u5FAE\u5149\uFF08\u4E1D\u72B6\u67D4\u8FB9\uFF0C\u6781\u4F4E\u5B58\u5728\u611F\uFF09
    float ax = abs(uv.x);
    float horiz = exp(-ax * 4.8) * (1.0 - smoothstep(0.65, 1.0, ax));
    float vert = streakProfile(uv.y, halfPixel, 22.0) + streakProfile(uv.y, halfPixel, 7.0) * 0.14;
    vec3 tint = mix(vec3(1.0, 0.94, 0.84), vec3(0.92, 0.80, 0.66), smoothstep(0.05, 0.55, ax));
    col = tint * horiz * vert * 0.095 * mix(0.6, 1.0, uHaloBoost);
  } else if (vGhost < 1.5) {
    // 1: \u6696\u91D1\u67D4\u7126\u5706\u6591\uFF08\u7FBD\u5316\u8FB9\u7F18 + \u6781\u6DE1\u73AF\u611F\uFF09
    float softDisc = exp(-r * r * 4.2) * (1.0 - smoothstep(0.70, 1.0, r));
    float dr1 = (r - 0.58) * 5.2;
    float softRim = exp(-(dr1 * dr1)) * 0.38;
    col = vec3(0.95, 0.80, 0.56) * (softDisc * 0.036 + softRim * 0.022) * axisFade;
  } else if (vGhost < 2.5) {
    // 2: \u5FAE\u6A44\u6984\u91D1\u67D4\u7126\u5149\u6591\uFF08\u6781\u4F4E\u9971\u548C\u3001\u6E29\u6DA6\u6726\u80E7\uFF09
    float softDisc = exp(-r * r * 3.4) * (1.0 - smoothstep(0.72, 1.0, r));
    float dr2 = (r - 0.62) * 4.5;
    float softRim = exp(-(dr2 * dr2)) * 0.42;
    col = vec3(0.76, 0.78, 0.58) * (softDisc * 0.026 + softRim * 0.018) * axisFade;
  } else {
    // 3: \u8FDC\u7AEF\u4E00\u62B9\u6781\u6DE1\u7684\u67D4\u7126\u5FAE\u5F69\u96FE\u5149\uFF08\u65E0\u9510\u8FB9\u5F69\u8679\u5708\uFF09
    float dR = length(uv - vec2(0.06, 0.0)) * 2.6;
    float dG = length(uv) * 2.7;
    float dB = length(uv + vec2(0.06, 0.0)) * 2.6;
    float blobR = exp(-(dR * dR));
    float blobG = exp(-(dG * dG));
    float blobB = exp(-(dB * dB));
    float mask = 1.0 - smoothstep(0.65, 1.0, r);
    col = vec3(blobR * 0.88, blobG * 0.82, blobB * 0.76) * 0.024 * mask * axisFade;
  }

  col *= uGain;
  if (max(col.r, max(col.g, col.b)) < 0.0003) discard;
  gl_FragColor = vec4(col, 1.0);
}`;function od(t){let e=new Float32Array(jl*12),o=new Float32Array(jl*4),r=[],i=[-1,-1,1,-1,1,1,-1,1];for(let l=0;l<jl;l++){for(let c=0;c<4;c++){let m=(l*4+c)*3;e[m]=i[c*2],e[m+1]=i[c*2+1],e[m+2]=0,o[l*4+c]=l}let u=l*4;r.push(u,u+1,u+2,u,u+2,u+3)}let n=new Ae;n.setAttribute("position",new ie(e,3)),n.setAttribute("aGhost",new ie(o,1)),n.setIndex(r);let a=new F({uniforms:{uSource:{value:new X},uAspect:{value:1},uGain:{value:0},uHaloBoost:{value:0}},vertexShader:Ug,fragmentShader:jg,transparent:!0,depthWrite:!1,depthTest:!1,blending:$,toneMapped:!1}),s=new Ht(n,a);return s.name="solar-lens-ghosts",s.frustumCulled=!1,s.renderOrder=10,s.visible=!1,t&&queueMicrotask(t),s}function Xl(t,e){return 1-L.smoothstep(Math.max(Math.abs(t),Math.abs(e)),.88,1.24)}function rd(t,e,o,r,i,n=0){let a=i*Xl(e,o);if(t.visible=a>.003,!t.visible)return;let s=t.material.uniforms;s.uSource.value.set(e,o),s.uAspect.value=r,s.uGain.value=a,s.uHaloBoost.value=n}function id(t){t.geometry.dispose(),t.material.dispose()}var oo=D(Y(),1);function nd(t){return Math.min(1,t)+Math.max(0,t-1)*os()}function ad({radius:t,visibility:e,stellarTint:o}){let r=(0,Re.useRef)(null),i=(0,Re.useMemo)(()=>new M,[]),n=(0,Re.useMemo)(()=>new M,[]),a=(0,Re.useMemo)(()=>new M,[]),s=(0,Re.useMemo)(()=>new M,[]),l=(0,Re.useMemo)(()=>od(),[]),u=(0,Re.useMemo)(()=>new Lr,[]),c=(0,Re.useMemo)(()=>new Lr,[]),m=(0,Re.useRef)({halo:0,ghosts:0}),f=(0,Re.useMemo)(()=>new F({uniforms:{uGain:{value:1},uStreakGain:{value:1},uStreakAngle:{value:.0873},uCoreTint:{value:new j("#fffdf8")},uMidTint:{value:new j("#ffcf86")},uOuterTint:{value:new j("#c87632")}},vertexShader:`varying vec2 vP;
void main(){
  vP = position.xy;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,fragmentShader:`precision highp float;
varying vec2 vP;
uniform float uGain;
uniform float uStreakGain;
uniform float uStreakAngle;
uniform vec3 uCoreTint;
uniform vec3 uMidTint;
uniform vec3 uOuterTint;
${Kl}

void main(){
  float cs = cos(uStreakAngle), sn = sin(uStreakAngle);
  vec2 rp = vec2(vP.x * cs - vP.y * sn, vP.x * sn + vP.y * cs) * 14.0;
  float halfPixel = max(0.001, 0.5 * fwidth(rp.y));
  if (uGain <= 0.001) discard;
  float d = length(vP);
  if (d >= 1.0) discard;
  // \u9762\u677F\u534A\u5BBD 14 R\u2609\uFF0C\u5728 d=1 \u5904\u4E25\u683C\u5E73\u6ED1\u5F52\u96F6\uFF08\u9632 D3D11/ANGLE \u4E0B pow(0.0, x) \u4EA7\u751F NaN \u6C61\u67D3\u5168\u5C4F Bloom\uFF01\uFF09
  float r = d * 14.0;
  float edgeTaper = pow(max(1.0 - d, 1e-4), 2.5);

  // 1. \u70BD\u767D\u6838\u5FC3\u7D27\u81F4\u8F89\u5149\uFF08\u7D27\u8D34\u65E5\u9762\u5706\u76D8\uFF0C\u5E72\u51C0\u5229\u843D\uFF09
  float coreGlow = 0.56 / pow(1.0 + pow(max(r * 0.92, 1e-4), 2.2), 1.45);

  // 2. \u6696\u91D1\u2192\u6DF1\u7425\u73C0\u67D4\u548C\u6563\u5C04\u6655\uFF08\u65E0\u5C16\u523A\u3001\u65E0\u5F69\u8272\u786C\u73AF\u3001\u6781\u5176\u81EA\u7136\uFF09
  float innerAura = 0.24 * exp(-0.68 * r);
  float outerVeil = 0.075 * exp(-0.26 * r);

  // 3. \u6781\u7EA4\u7EC6\u514B\u5236\u7684\u6C34\u5E73\u5FAE\u5149\u7EC6\u4E1D\uFF08\u8F7B\u5FAE\u503E\u89D2 5\xB0\uFF0C\u7EC6\u5982\u53D1\u4E1D\uFF0C\u4E0D\u62A2\u753B\u9762\uFF09
  float ax = abs(rp.x);
  float thinStreak = streakProfile(rp.y, halfPixel, 5.8) * exp(-ax * 0.22) * smoothstep(0.6, 1.4, ax) * 0.12 * uStreakGain;
  float softStreak = streakProfile(rp.y, halfPixel, 1.9) * exp(-ax * 0.34) * smoothstep(0.7, 1.5, ax) * 0.032 * uStreakGain;

  vec3 auraCol = uCoreTint * coreGlow
    + mix(uMidTint, uOuterTint, smoothstep(1.1, 4.8, r)) * innerAura
    + uOuterTint * outerVeil
    + mix(uCoreTint, uMidTint, 0.55) * (thinStreak + softStreak);

  vec3 finalCol = auraCol * edgeTaper * uGain;
  if (max(finalCol.r, max(finalCol.g, finalCol.b)) < 0.0005) discard;
  gl_FragColor = vec4(finalCol, 1.0);
}`,transparent:!0,depthWrite:!1,depthTest:!1,blending:$,toneMapped:!1}),[]);return(0,Re.useEffect)(()=>()=>{f.dispose(),id(l)},[f,l]),de(({camera:h,size:p},g)=>{let d=r.current;if(!d)return;let v=os(),x=o?"white":Oe.getState().sunSpectrum,y=x==="euv"?Xo():null,T=e?e.current:Ba.hidden?0:1,S=v*T*(y?.36:x==="halpha"?.8:1);if(!(!(d.parent&&!d.parent.visible)&&S>.001)){d.visible=!1,l.visible=!1,m.current={halo:0,ghosts:0};return}y?(f.uniforms.uCoreTint.value.set("#ffffff").lerp(new j(y.tint),.45),f.uniforms.uMidTint.value.set(y.tint),f.uniforms.uOuterTint.value.set(y.tint).multiplyScalar(.6)):o?(f.uniforms.uCoreTint.value.set("#fffdf8"),f.uniforms.uMidTint.value.set(o),f.uniforms.uOuterTint.value.set(o).multiplyScalar(.44)):x==="halpha"?(f.uniforms.uCoreTint.value.set("#fff3e0"),f.uniforms.uMidTint.value.set("#f59a4a"),f.uniforms.uOuterTint.value.set("#b8441a")):(f.uniforms.uCoreTint.value.set("#fffdf8"),f.uniforms.uMidTint.value.set("#ffcf86"),f.uniforms.uOuterTint.value.set("#c47230")),h.updateMatrixWorld(),h.getWorldQuaternion(u),d.quaternion.copy(u),d.parent&&d.quaternion.premultiply(d.parent.getWorldQuaternion(c).invert());let b=t??$e,E=t??ao(uo());d.parent?d.parent.getWorldPosition(i):i.set(0,0,0),n.copy(i).project(h),s.set(1,0,0).applyQuaternion(u),a.copy(i).addScaledVector(s,E).project(h);let R=Math.hypot((a.x-n.x)*p.width*.5,(a.y-n.y)*p.height*.5);if(!Number.isFinite(n.x+n.y+n.z+R)){d.visible=!1,l.visible=!1,m.current.halo=0,m.current.ghosts=0;return}let C=p.width/Math.max(p.height,1),O=L.smoothstep(Math.hypot(n.x*C,n.y),.05,.72),G=L.smoothstep(R,.4,4),k=L.smoothstep(R,38,175),B=(1-k*.78)*(.68+O*.32),Q=n.z>-1&&n.z<1,pe=Q?Xl(n.x,n.y):0,z=Math.min(g,.12),U=S*G*pe*(1-k*.48)*(1-O*.24),ye=Q?S*G*(y?.18:.56)*(1-k*.64)*(.45+O*.55):0;m.current.halo=L.damp(m.current.halo,U,12,z),m.current.ghosts=L.damp(m.current.ghosts,ye,12,z),d.visible=Q&&m.current.halo>.001,d.scale.setScalar(b*14*(1-k*.42)*(1-O*.13)),f.uniforms.uGain.value=m.current.halo,f.uniforms.uStreakGain.value=B*(y?.25:1),f.uniforms.uStreakAngle.value=.0873+L.clamp(n.x*n.y,-.8,.8)*.42,Q?rd(l,n.x,n.y,C,m.current.ghosts,B):l.visible=!1}),(0,oo.jsxs)(oo.Fragment,{children:[(0,oo.jsx)("mesh",{ref:r,name:"solar-optical-halo",material:f,renderOrder:9,raycast:()=>null,children:(0,oo.jsx)("planeGeometry",{args:[2,2]})}),(0,oo.jsx)("primitive",{object:l})]})}var sd=class{currentStopDown=0;initialized=!1;update(e){let o=Math.max(e.viewportHeight,1),r=e.sunRadiusPx*2/o,i=Math.hypot(e.sunNdcX*.85,e.sunNdcY*.95),n=1-L.smoothstep(i,.68,1.42),a=L.smoothstep(Math.log2(Math.max(r,.002)),Math.log2(.032),Math.log2(.62)),s=L.clamp(a*n*L.clamp(e.sunVisible,0,1),0,1);if(!this.initialized)this.currentStopDown=s,this.initialized=!0;else{let u=s>this.currentStopDown?3.4:2.1,c=1-Math.exp(-Math.min(Math.max(e.dt,0),.1)*u);this.currentStopDown+=(s-this.currentStopDown)*c}let l=this.currentStopDown;return{toneExposure:L.lerp(1.08,.66,l),sunHdrGain:L.lerp(2.55,.8,Math.pow(l,.72)),bloomFactor:L.lerp(1.22,.56,l),stopDown:l}}},ld={state:{toneExposure:1.08,sunHdrGain:2.55,bloomFactor:1.22,stopDown:0}},NH={state:{toneExposure:1.08,sunHdrGain:2.55,bloomFactor:1.22,stopDown:0}};var le=D(N(),1);var ud=D(N(),1);function Fa(){let t=(0,ud.useSyncExternalStore)(be.subscribe,()=>be.level,()=>be.level);return on(t)}var xe=D(Y(),1);function Kg({count:t=260}){let e=(0,le.useRef)(null),o=(0,le.useMemo)(()=>new gu({color:"#ffd8a8",size:.16,sizeAttenuation:!0,transparent:!0,opacity:.24,depthWrite:!1,blending:$}),[]),r=(0,le.useMemo)(()=>{let i=new Float32Array(t*3),n=20260921,a=()=>(n=(n*1664525+1013904223)%4294967296,n/4294967296);for(let l=0;l<t;l++){let u=a()*2-1,c=a()*Math.PI*2,m=Math.sqrt(Math.max(0,1-u*u)),f=$e*(1.18+a()*1.5);i[l*3+0]=m*Math.cos(c)*f,i[l*3+1]=u*f,i[l*3+2]=m*Math.sin(c)*f}let s=new Ae;return s.setAttribute("position",new ie(i,3)),s},[t]);return de(i=>{e.current&&(e.current.rotation.y=i.clock.elapsedTime*.012)}),(0,xe.jsx)("points",{ref:e,geometry:r,material:o,frustumCulled:!1})}var Xg=new M,_g=new j("#ffffff"),cd=new M,qg=`varying vec3 vWorld;
  uniform float uScreen;
  uniform mat4 uInvProjection;
  uniform mat3 uCameraRotation;
  uniform vec3 uCameraPos;
  void main(){
    if(uScreen>.5){
      vec2 ndc=uv*2.-1.;
      vec3 viewRay=(uInvProjection*vec4(ndc,.5,1.)).xyz;
      vWorld=uCameraPos+uCameraRotation*viewRay;
      gl_Position=vec4(ndc,.5,1.);
    }else{
      vec4 wp=modelMatrix*vec4(position,1.);vWorld=wp.xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }
  }`,Yg=`precision highp float;
  varying vec3 vWorld;
  uniform vec3 uCameraPos;uniform vec3 uViewDir;
  uniform float uPerspective;uniform float uSunRadius;
  uniform float uTime;uniform float uDetail;uniform float uHalpha;
  uniform vec3 uSunCenter;                 // \u56FE\u8C31\u91CC\u4E3A 0\uFF1B\u771F\u5B9E\u6BD4\u4F8B\u6A21\u62DF\uFF08\u6D6E\u52A8\u539F\u70B9\uFF09\u91CC\u662F\u592A\u9633\u7684\u4E16\u754C\u5750\u6807
  uniform vec3 uBandTint;uniform float uBandMix;uniform float uBandGain;
  float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
  float vnoise(vec3 x){
    vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
    return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),
               mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);
  }
  /**
   * \u65E5\u5195\u4F53\u79EF\u6D41\u4E1D\uFF082026-11-25 \u4FEE\u6B63\u692D\u5706\u5149\u76D8\u4E0E 2.4R \u65AD\u5C42\u73AF\uFF09\u3002
   *
   * \u65E7\u7248\u5B58\u5728\u4E09\u4E2A\u95EE\u9898\u5BFC\u81F4\u4E09\u7EF4\u4FEF\u4EF0\u89C6\u89D2\u4E0B\u592A\u9633\u5916\u5708\u51FA\u73B0"\u7070\u9EC4\u8272\u692D\u5706\u76D8 + \u786C\u8FB9\u73AF"\uFF1A
   *   1) \u5BC6\u5EA6\u9879 belt = exp(-(sl/width)\xB2)*1.55 \u628A 90% \u4EE5\u4E0A\u7684\u4EAE\u5EA6\u538B\u5728 y\u22480 \u7684\u8584\u8D64\u9053\u76D8\u91CC\uFF0C
   *      \u4E00\u65E6\u955C\u5934\u5728\u4E09\u7EF4/\u805A\u7126\u4E0B\u5E26\u4FEF\u4EF0\u89D2\uFF0C\u8584\u5706\u76D8\u6295\u5F71\u5230\u5C4F\u5E55\u5C31\u6210\u4E86\u503E\u659C\u7684\u692D\u5706\uFF1B
   *   2) open = r>=2.4 ? 1. : smoothstep(0.467, 0.375, psi) \u540C\u65F6\u8E29\u4E86 GLSL smoothstep(\u5927, \u5C0F, x)
   *      \u5728 Direct3D11/ANGLE \u4E0B\u7684\u672A\u5B9A\u4E49\u884C\u4E3A\u4E0E r=2.4 \u5904\u7684\u9636\u8DC3\u8DF3\u53D8\uFF1Ar<2.4 \u5185\u662F\u5747\u5300\u5B9E\u5FC3\u96FE\uFF08hair=0.55\uFF09\uFF0C
   *      \u4E00\u8FC7 r=2.4 \u7A81\u7136\u5207\u6362\u6210\u5E26\u6697\u7F1D\u7684\u5C04\u7EBF\uFF0C\u5728\u8D64\u9053\u9762\u4E0A\u5207\u51FA\u4E00\u9053\u6E05\u6670\u7684 2.4 R\u2609 \u692D\u5706\u73AF\u8FB9\uFF1B
   *   3) H\u03B1 \u989C\u8272\u5728 rn\u21922.4 \u65F6\u6DF7\u5411\u51B7\u7070\u767D (.94,.95,1.0)\uFF0C\u4F4E\u900F\u660E\u5EA6\u4E0B\u5728\u9ED1\u5E95\u4E0A\u663E\u51FA\u7070\u96FE\u5708\u3002
   *
   * \u73B0\u6539\u4E3A\u5168\u65B9\u5411\u7403\u5BF9\u79F0\u7684\u5F84\u5411\u8870\u51CF\u57FA\u5E95 + \u4E09\u7EF4\u5404\u5411\u540C\u6027\u5206\u5E03\u7684\u5F84\u5411\u6D41\u4E1D\uFF1A
   *   \xB7 \u6D41\u4E1D\u65B9\u5411\u968F\u9AD8\u5EA6\u53EA\u505A\u8FDE\u7EED\u5FAE\u5F31\u7684\u78C1\u5076\u6781\u5F2F\u66F2\uFF081/(1+1.6*(r-1))\uFF0C\u5904\u5904\u5149\u6ED1\u65E0\u6298\u70B9\uFF09\uFF0C\u65E0 r=2.4 \u622A\u65AD\uFF1B
   *   \xB7 \u7EC6\u4E1D\u8C03\u5236\u56F4\u7ED5\u5747\u503C 1 \u5C55\u5F00\uFF0C\u8FDC\u8FD1\u4E0E\u5185\u5916\u8FC7\u6E21\u4E0D\u6539\u53D8\u5C40\u90E8\u5E73\u5747\u4EAE\u5EA6\uFF0C\u5F7B\u5E95\u6D88\u9664\u73AF\u72B6\u4EAE\u6697\u9636\u8DC3\uFF1B
   *   \xB7 \u65E0\u8BBA\u4ECE\u4FA7\u89C6\u3001\u659C\u89C6\u8FD8\u662F\u6781\u533A\u4FEF\u89C6\uFF0C\u65E5\u5195\u6574\u4F53\u8F6E\u5ED3\u59CB\u7EC8\u662F\u6B63\u5706\uFF0C\u540C\u65F6\u8F6C\u52A8\u89C6\u89D2\u4ECD\u6709\u771F\u5B9E\u4E09\u7EF4\u89C6\u5DEE\u3002
   */
  float fineFade=1.;
  vec3 fieldDir(vec3 dir,float r){
    // \u8D34\u8FD1\u65E5\u9762\u65F6\u573A\u7EBF\u6709\u8F7B\u5FAE\u5076\u6781\u5F2F\u66F2\uFF0C\u5411\u5916\u5E73\u6ED1\u8D8B\u8FD1\u7EAF\u5F84\u5411\uFF08C\u221E \u8FDE\u7EED\uFF0C\u65E0\u6E90\u8868\u9762\u786C\u622A\u65AD\uFF09
    float bend=.22/(1.+1.6*max(r-1.,0.));
    vec3 warped=normalize(vec3(dir.x,dir.y*(1.+bend),dir.z));
    float spin=uTime*.0035;
    float cs=cos(spin),sn=sin(spin);
    return vec3(warped.x*cs-warped.z*sn,warped.y,warped.x*sn+warped.z*cs);
  }
  float streamerAt(vec3 q,float r){
    vec3 dir=q/max(length(q),1e-4);
    vec3 fd=fieldDir(dir,r);
    // \u5927\u5C3A\u5EA6\u6D41\u675F\u56E2\u5757\uFF08\u5168\u65B9\u5411\u4E09\u7EF4\u5206\u5E03\uFF0C\u4E0D\u518D\u538B\u6241\u5230\u8D64\u9053\u5E73\u9762\uFF09
    float macro=.55*vnoise(fd*2.8+vec3(0.,1.7,3.1))+.45*vnoise(fd*5.6-vec3(2.3,0.,1.4));
    float plumes=.52+.95*smoothstep(.28,.82,macro);
    // \u987A\u7740\u573A\u7EBF\u65B9\u5411\u7684\u7EC6\u4E1D\uFF1A\u5728\u7403\u9762\u65B9\u5411 fd \u4E0A\u53D6\u9AD8\u9891\u4E09\u7EF4\u503C\u566A\u58F0\uFF0C\u56F4\u7ED5 1.0 \u505A\u5747\u503C\u5B88\u6052\u8C03\u5236
    float f1=vnoise(fd*26.+vec3(1.3,4.1,2.7));
    float f2=vnoise(fd*64.-vec3(3.7,1.9,5.3));
    float filRaw=.52+1.05*pow(max(f1,1e-4),2.2)+(f2-.5)*.55*uDetail;
    float radialOpen=smoothstep(1.0,1.45,r);
    float hair=mix(1.0,max(filRaw,0.08),fineFade*radialOpen*.78);
    // \u6781\u5FAE\u5F31\u7684\u6D3B\u52A8\u5E26\u6743\u91CD\uFF08\u4EC5 \xB110%\uFF0C\u4E0D\u7834\u574F\u6B63\u5706\u8F6E\u5ED3\uFF09
    float latWeight=.92+.12*(1.-dir.y*dir.y);
    return plumes*hair*latWeight*pow(max(r,1.),-3.15);
  }
  void main(){
    // \u89C6\u7EBF\uFF1A\u6B63\u4EA4\u76F8\u673A\u662F\u4E00\u675F\u5E73\u884C\u5149\uFF0C\u900F\u89C6\u76F8\u673A\u4ECE\u76F8\u673A\u4F4D\u7F6E\u51FA\u53D1
    vec3 d=uViewDir;vec3 p=vWorld-uSunCenter;
    if(uPerspective>.5){d=normalize(vWorld-uCameraPos);p=uCameraPos-uSunCenter;}
    float closest=-dot(p,d)/uSunRadius;
    vec3 perp=p+d*closest*uSunRadius;
    float b=max(length(perp),1e-5);
    vec3 n=perp/b;                        // \u89C6\u7EBF\u6700\u8FD1\u70B9\u7684\u65B9\u5411\uFF08\u4E16\u754C\u5750\u6807\uFF09
    float rn=max(b/max(uSunRadius,1e-5),1e-4); // \u4EE5\u592A\u9633\u534A\u5F84\u4E3A\u5355\u4F4D
    // Derivatives require adjacent fragments, including those inside the photosphere.
    float angularFootprint = min(length(fwidth(n)) * 64., 10.0);
    /**
     * \u65E5\u9762\u4E4B\u5185\uFF1A\u5149\u7403\u5C42\u81EA\u5DF1\u5C31\u662F\u5149\u6E90\u3002
     * 2026-10-27\uFF1A\u9608\u503C\u4ECE 1.0 \u653E\u5BBD\u5230 0.996\u2014\u2014\u7403\u4F53\u662F\u5185\u63A5\u591A\u8FB9\u5F62\uFF0896\xD764\uFF09\uFF0C\u591A\u8FB9\u5F62\u5F26\u548C\u771F\u5B9E\u5706\u4E4B\u95F4\u6709\u4E00\u9053\u9053\u7EC6\u7F1D\uFF0C
     * \u65E7\u7248\u4E24\u5C42\u90FD\u4E0D\u753B\uFF0C\u4E34\u8FB9\u9732\u51FA\u4E00\u5708\u5468\u671F\u6027\u7684\u5C0F\u9ED1\u70B9\u3002\u7F1D\u91CC\u6309 rn = 1 \u8865\u4E0A\u3002
     */
    bool forward=uPerspective<.5||closest>0.;
    if(forward&&rn<0.996)discard;
    rn=max(rn,1.0);
    // \u4ECE\u76F8\u673A\u5411\u524D\u79EF\u5206\u3002\u4F4D\u4E8E\u65E5\u5195\u5185\u65F6\uFF0C\u80CC\u5411\u65E5\u5FC3\u7684\u89C6\u7EBF\u4ECD\u53EF\u7ECF\u8FC7\u4E00\u6BB5\u6563\u5C04\u6C14\u4F53\u3002
    float rayRadius=forward?rn:length(p)/uSunRadius;
    if(rayRadius>=4.95)discard;
    float halfRay=uPerspective>.5
      ? .5+.5*closest/sqrt(closest*closest+rn*rn)
      : 1.;
    // ---- \u4F53\u79EF\u6D41\u5E26\uFF1A\u6CBF\u89C6\u7EBF\u786E\u5B9A\u6027\u9AD8\u65AF\u79EF\u5206\uFF08\u65E0\u5C4F\u5E55\u50CF\u7D20\u566A\u70B9\uFF0C\u65E0\u5468\u671F\u6027\u5047\u5C04\u7EBF\uFF09 ----
    float vol=0.;
    if(uDetail>.01){
      fineFade=1.-smoothstep(.35,.95,angularFootprint);
      const int STEPS=14;
      const float span=2.8;
      float start=uPerspective>.5?clamp(-closest,-span,span):-span;
      float width=span-start;
      for(int i=0;i<STEPS;i++){
        float s=start+(float(i)+.5)/float(STEPS)*width;
        vec3 q=perp+d*s*uSunRadius;
        float r=length(q)/uSunRadius;
        float x=s/span;
        float w=exp(-x*x*4.5);
        vol+=streamerAt(q,r)*w;
      }
      vol*=width/float(STEPS)*.22/.417*.34;
    }
    // \u4E09\u7EF4\u81EA\u7136\u4F4E\u9891\u7535\u5B50\u6563\u5C04\u4E0D\u5747\u5300\u6027\uFF08\u5F7B\u5E95\u79FB\u9664\u65E7\u7248 sin(az*7/13/23) \u8F66\u8F6E\u72B6\u5047\u5149\u523A\uFF09
    float softPlume=.82+.26*vnoise(n*3.2+vec3(uTime*.006,1.4,-uTime*.004));
    /**
     * \u6C64\u59C6\u5B59\u6563\u5C04\u5185\u5195\u4E0E\u4E2D\u5195\uFF1A\u5355\u8C03\u5E42\u5F8B\u5E73\u6ED1\u8870\u51CF\u5165\u6DF1\u9ED1\u592A\u7A7A\uFF0C\u5F7B\u5E95\u6D88\u9664\u7403\u4F53\u6C14\u6CE1\u8FB9\u7F18\u611F\u3002
     */
    float inner=mix(.52,.28,uHalpha)*pow(rn,mix(-7.2,-9.5,uHalpha*uDetail));
    float outer=mix(.058,mix(.034,.016,uHalpha),uDetail)*pow(rn,-2.85)*softPlume;
    float gain=uDetail*smoothstep(1.005,1.24,rn);
    float volWeight=mix(0.72,0.34,uHalpha*uDetail);
    float density=(inner+outer)*halfRay+vol*gain*volWeight;
    float fade=exp(-pow((rayRadius-1.0)/2.8,2.0))*(1.-smoothstep(3.8,4.95,rayRadius));
    vec3 nearColor=mix(vec3(1.0,.96,.88),vec3(1.0,.78,.34),uHalpha);
    vec3 farColor=mix(vec3(.98,.94,.88),vec3(.88,.56,.18),uHalpha);
    vec3 color=mix(nearColor,farColor,smoothstep(1.0,2.4,rn));
    color=mix(color,uBandTint,uBandMix);
    gl_FragColor=vec4(color,density*fade*uBandGain);
  }`;function Qg(t=$e){return new F({uniforms:{uCameraPos:{value:new M},uViewDir:{value:new M(0,0,-1)},uPerspective:{value:0},uScreen:{value:0},uInvProjection:{value:new Be},uCameraRotation:{value:new qi},uSunRadius:{value:t},uSunCenter:{value:new M},uTime:{value:0},uDetail:{value:1},uHalpha:{value:1},uBandTint:{value:new j(1,1,1)},uBandMix:{value:0},uBandGain:{value:1}},vertexShader:qg,fragmentShader:Yg,transparent:!0,depthWrite:!1,depthTest:!0,blending:$,side:Qe})}function Zg(t){let e=Xo(),o=t.uniforms;o.uBandMix.value=e?.85:0,o.uBandGain.value=e?e.corona*.3:1,e&&o.uBandTint.value.set(e.tint)}function Jg({coronaDetail:t,radius:e,tint:o}){let r=(0,le.useRef)(null),i=(0,le.useMemo)(()=>Qg(),[]);(0,le.useEffect)(()=>()=>i.dispose(),[i]);let n=(0,le.useMemo)(()=>matchMedia("(prefers-reduced-motion: reduce)").matches,[]);return de(a=>{if(r.current?.parent&&!r.current.parent.visible)return;let s=a.camera;r.current&&r.current.quaternion.copy(s.quaternion);let l=(s.top-s.bottom)/(s.zoom||1),u=e??ao(uo()),c=u/Math.max(l,1e-6)*a.size.height;i.uniforms.uSunRadius.value=u,i.uniforms.uTime.value=n?0:a.clock.elapsedTime,i.uniforms.uDetail.value=L.smoothstep(c*co(a.gl),6,46)*t,i.uniforms.uHalpha.value=e===void 0&&Oe.getState().sunSpectrum==="halpha"?1:0,e===void 0?Zg(i):r.current&&(r.current.getWorldPosition(i.uniforms.uSunCenter.value),o&&(i.uniforms.uBandTint.value.set(o),i.uniforms.uBandMix.value=.27,i.uniforms.uBandGain.value=.58)),s.getWorldPosition(i.uniforms.uCameraPos.value),s.getWorldDirection(i.uniforms.uViewDir.value),i.uniforms.uPerspective.value=s.isPerspectiveCamera?1:0}),(0,xe.jsx)("mesh",{ref:r,material:i,renderOrder:3,children:(0,xe.jsx)("planeGeometry",{args:[(e??$e)*10,(e??$e)*10]})})}function aO({star:t}={}){let e=Oe(B=>t?"white":B.sunSpectrum),o=e==="halpha",r=Oe(B=>B.context),i=(0,le.useMemo)(()=>Yp(),[]),n=(0,le.useMemo)(()=>Qp(),[]),a=zo("planets/sun_sss-4k.jpg"),s=zo(t?null:"planets/sun_halpha-2k.jpg"),l=Fe(B=>B.spaceWeatherOpen),u=Fe(B=>B.focusKind),c=Fe(B=>B.focusId),m=t?.focused??(u==="PLANET"&&c==="sun"),f=Bt(B=>B.size.width),h=ke(B=>B.textureQuality),p=zo(o&&m&&f>=900&&h==="ultra"?"planets/sun_aia0304-8k.jpg":null,_i),g=zo(o&&!p?"planets/sun_aia0304-4k.jpg":null,_i),d=p??g,v=Oe(B=>B.sunBand),x=e==="euv"?Mu.get(v)??null:null,y=zo(x?.map??null,_i),T=zo(x?.lut??null),S=!t&&!r&&(u==="PLANET"&&c!=="sun"||u==="MOON"),[w,b]=(0,le.useState)(!1),E=(0,le.useRef)(null),R=(0,le.useRef)(1),C=(0,le.useRef)(!0),O=t?.radius??$e,G=o?m||l?2.6:.75:m||l?3.6:1,k=Fa();return(0,le.useEffect)(()=>{i.setMap(a),i.material.uniforms.uHalphaMap.value=s,i.setAiaMap(d),i.setBand(y,T,x)},[a,i,s,d,y,T,x]),(0,le.useEffect)(()=>()=>{i.material.dispose(),n.dispose()},[i,n]),de((B,Q)=>{let pe=B.clock.elapsedTime;i.material.uniforms.uTime.value=pe,i.material.uniforms.uHalpha.value=!t&&(s||d)&&Oe.getState().sunSpectrum==="halpha"?1:0,n.uniforms.uTime.value=pe;let z=B.camera,U=(z.top-z.bottom)/(z.zoom||1),ye=t?.radius??ao(uo());E.current&&(E.current.scale.setScalar(ye/O),t&&E.current.position.copy(t.center));let He=ye/Math.max(U,1e-6)*B.size.height,io=L.smoothstep(He,7,26)*k.coronaDetail,ji=x?x.chromo:1;n.uniforms.uIntensity.value=(.5+.5*(G/3.6))*io*ji,n.uniforms.uSpicules.value=o||x&&x.chromo>0?L.smoothstep(He,28,110)*(x?.65:1):0,i.material.uniforms.uDetail.value=L.smoothstep(He,8,65);let Cr=nd(ld.state.sunHdrGain);i.material.uniforms.uExposureGain.value=x?1:t?Math.min(1.35,.88+(Cr-1)*.35):Cr,t&&i.material.uniforms.uStellarTint.value.set(t.tint).lerp(_g,.52);let Ki=B.camera.getWorldDirection(Xg),Lt=(t?cd.copy(t.center):cd.set(0,0,0)).sub(B.camera.position).normalize(),ft=Ki.dot(Lt)<-.1||!t&&Ba.hidden;if(R.current=L.damp(R.current,ft?0:t?.haloGain??1,8,Math.min(Q,.15)),t){let Ye=He*co(B.gl);C.current=Ye>(C.current?.28:.58)}let no=ft||!C.current;b(Ye=>Ye===no?Ye:no)}),(0,xe.jsxs)("group",{ref:E,name:t?.id??"sun",visible:!S&&!w,children:[(0,xe.jsxs)("mesh",{name:"sun-core",onUpdate:Su,children:[(0,xe.jsx)("sphereGeometry",{args:[O,96,64]}),(0,xe.jsx)("primitive",{object:i.material,attach:"material"})]}),(0,xe.jsxs)("mesh",{scale:1.032,renderOrder:2,children:[(0,xe.jsx)("sphereGeometry",{args:[O,96,72]}),(0,xe.jsx)("primitive",{object:n,attach:"material"})]}),(0,xe.jsx)(ed,{baseRadius:t?.radius,stellarFocus:t?.focused}),!t&&l?(0,xe.jsx)(Kg,{}):null,(0,xe.jsx)(Jg,{coronaDetail:k.coronaDetail,radius:t?.radius,tint:t?.tint}),(0,xe.jsx)(ad,{radius:t?.radius,visibility:t?R:void 0,stellarTint:t?.tint})]})}var uO=[{name:"D",inner:66900,outer:74491,tau:"0.00001\u20130.001",zh:"\u6700\u9760\u8FD1\u571F\u661F\u7684\u5F25\u6563\u5C18\u73AF\uFF0C\u5176\u4E2D\u8FD8\u80FD\u5206\u8FA8\u51FA\u51E0\u6761\u7A84\u73AF\u3002",en:"The innermost diffuse dust ring contains several narrow ringlets."},{name:"C",inner:74491,outer:91975,tau:"0.05\u20130.35",zh:"\u51B0\u7C92\u5206\u5E03\u8F83\u7A00\uFF0C\u53EF\u900F\u8FC7\u73AF\u9762\u770B\u5230\u571F\u661F\u3002\u5C40\u90E8\u8F83\u539A\u7684\u5E26\u72B6\u7ED3\u6784\u50CF\u4E00\u5EA7\u5EA7\u5E73\u53F0\u3002",en:"A translucent icy sheet with local plateaus of higher optical depth."},{name:"B",inner:91975,outer:117570,tau:"0.4\u20135",zh:"\u4E3B\u73AF\u4E2D\u6700\u4E0D\u900F\u5149\u7684\u4E00\u5E26\u3002\u51B0\u7C92\u805A\u96C6\u6210\u56E2\uFF0C\u76F8\u90BB\u7EC6\u73AF\u900F\u8FC7\u7684\u661F\u5149\u4E5F\u80FD\u76F8\u5DEE\u5F88\u5927\u3002",en:"The most opaque main ring. Ice particles form clumps, and neighbouring ringlets can transmit very different amounts of starlight."},{name:"Cassini",inner:117500,outer:122050,tau:"0\u20130.2",zh:"A \u73AF\u548C B \u73AF\u4E4B\u95F4\u7684\u6697\u5E26\u4ECD\u542B\u51B0\u7C92\u3002\u8FD1\u770B\u53EF\u4EE5\u5206\u51FA\u66F4\u7A84\u7684\u7A7A\u9699\uFF0C\u4EE5\u53CA\u5D4C\u5728\u5176\u4E2D\u7684\u7EC6\u73AF\u3002",en:"This dark division between B and A still contains icy particles, narrower gaps and embedded ringlets."},{name:"A",inner:122050,outer:136770,tau:"0.4\u20131",zh:"\u51B0\u8D28\u4E3B\u73AF\u4E2D\u53EF\u89C1\u536B\u661F\u5F15\u8D77\u7684\u5BC6\u5EA6\u6CE2\u3002\u571F\u536B\u5341\u516B\u5728\u6069\u514B\u73AF\u7F1D\u4E2D\u8FD0\u884C\uFF0C\u571F\u536B\u4E09\u5341\u4E94\u5728\u57FA\u52D2\u73AF\u7F1D\u4E2D\u8FD0\u884C\u3002",en:"Moon-driven density waves cross this icy ring. Pan orbits in the Encke gap and Daphnis in the Keeler gap."},{name:"F",inner:139826,outer:140612,tau:"0.01\u20130.2",zh:"\u72ED\u7A84\u7684\u6838\u5FC3\u5468\u56F4\u7F20\u7ED5\u7740\u591A\u80A1\u7EC6\u4E1D\uFF0C\u571F\u536B\u5341\u516D\u7684\u5F15\u529B\u4F7F\u73AF\u8FB9\u7F18\u4E0D\u65AD\u53D8\u5F62\u3002",en:"Multiple strands surround a narrow core. Gravitational encounters with Prometheus disturb its edges."},{name:"G",inner:166e3,outer:173200,tau:"\u2248 0.000001",zh:"\u4E3B\u73AF\u5916\u4FA7\u7684\u5FAE\u5F31\u5C18\u73AF\u3002\u7269\u8D28\u96C6\u4E2D\u5728\u4E00\u6BB5\u4EAE\u5F27\u4E2D\uFF0C\u5FAE\u5C0F\u536B\u661F Aegaeon \u4E5F\u5728\u5176\u4E2D\u8FD0\u884C\u3002",en:"A faint dust ring with a brighter arc that contains the moonlet Aegaeon."},{name:"E",inner:18e4,outer:48e4,tau:"\u2248 0.000005",zh:"\u571F\u536B\u4E8C\u5357\u6781\u55B7\u6D41\u628A\u5FAE\u5C0F\u51B0\u7C92\u9001\u5165\u8FD9\u7247\u5F25\u6563\u73AF\uFF0C\u5728\u571F\u536B\u4E8C\u8F68\u9053\u9644\u8FD1\u6700\u6D53\u3002\u6240\u793A\u4E3A\u5178\u578B\u8303\u56F4\uFF0C\u8FB9\u7F18\u9010\u6E10\u53D8\u6DE1\u3002",en:"Enceladus supplies tiny ice grains from its south polar jets. The ring peaks near its orbit and fades gradually beyond the illustrated range."}],cO=jo(()=>({on:!1,index:2}));var ro=D(N(),1);var Fi=D(Y(),1),$g=new M;function gO({radius:t,texture:e,sun:o,simulation:r=!1,bodyId:i="earth"}){let n=(0,ro.useRef)(null),a=(0,ro.useMemo)(()=>new Be,[]),s=(0,ro.useMemo)(()=>new F({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2,uniforms:{uClouds:{value:null},uTime:{value:0},uDim:{value:1},uRadius:{value:t},uSamples:{value:r?12:20},uRay:{value:new M},uCam:{value:new M},uPersp:{value:0},uSunLocal:{value:new M}},vertexShader:`uniform float uRadius; varying vec3 vLocal;
      void main(){vLocal=position/uRadius;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`precision highp float;
      uniform sampler2D uClouds;uniform float uTime;uniform float uDim;uniform int uSamples;
      uniform vec3 uRay;uniform vec3 uCam;uniform float uPersp;uniform vec3 uSunLocal;varying vec3 vLocal;
      ${Ct}
      ${Ha}
      void main(){
        vec3 ray=normalize(uPersp>.5?vLocal-uCam:uRay),sun=normalize(uSunLocal);
        vec3 start=normalize(vLocal)*CLOUD_TOP;
        float b=dot(start,ray);
        float disc=b*b+CLOUD_BOTTOM*CLOUD_BOTTOM-dot(start,start);
        float end=disc>0.?-b-sqrt(disc):-2.*b;
        float stepLength=max(end,0.)/float(uSamples);
        float trans=1.;vec3 scattered=vec3(0.);
        for(int i=0;i<uSamples;i++){
          vec3 p=start+ray*((float(i)+.5)*stepLength);
          float density=earthCloudDensity(p);
          if(density<.0015)continue;
          float ndl=dot(normalize(p),sun);
          // Keep the visual cloud height from shifting daylight far into the night side.
          float day=smoothstep(-.06,.18,ndl);
          float lightDepth=0.;
          if(day>.002){
            float sunDistance=cloudExit(p,sun,CLOUD_TOP);
            lightDepth=(earthCloudDensity(p+sun*(.30*sunDistance))+earthCloudDensity(p+sun*(.75*sunDistance)))*(sunDistance*.5);
          }
          float direct=exp(-lightDepth*CLOUD_EXTINCTION*.85);
          // Multiple scattering keeps dense sunlit clouds white; extinction shapes their bases.
          vec3 light=mix(vec3(.70,.78,.90),vec3(.99,.995,1.),direct)*(.48+.52*direct)*day;
          // A narrow, pale orange-red tint; only the last nightward edge turns cool.
          float dusk=1.-smoothstep(-.010,.035,ndl);
          vec3 sunset=mix(vec3(1.,.58,.32),vec3(1.,.38,.25),dusk);
          sunset=mix(sunset,vec3(.50,.34,.63),1.-smoothstep(-.025,-.010,ndl));
          sunset=mix(sunset,vec3(.25,.42,.72),1.-smoothstep(-.035,-.025,ndl));
          float twilight=exp(-pow((ndl-.012)/.030,2.));
          light*=mix(vec3(1.),sunset,twilight*.62);
          // Warm scattered skylight keeps the thin band readable as direct light fades.
          light+=vec3(.09,.022,.004)*twilight*(.25+.75*day)*(.60+.40*direct);
          light+=vec3(.003,.005,.009);
          float a=1.-exp(-density*CLOUD_EXTINCTION*stepLength);
          scattered+=trans*a*light;
          trans*=1.-a;
          if(trans<.015)break;
        }
        float alpha=1.-trans;
        if(alpha<.003)discard;
        gl_FragColor=vec4(scattered/max(alpha,.001)*uDim,alpha);
      }`}),[t,r]);return(0,ro.useEffect)(()=>{s.uniforms.uClouds.value=e},[s,e]),(0,ro.useEffect)(()=>()=>s.dispose(),[s]),de(({camera:l,clock:u})=>{s.uniforms.uTime.value=r?u.elapsedTime:wu(),s.uniforms.uDim.value=kt.get(i)??1,n.current&&(n.current.updateWorldMatrix(!0,!1),a.copy(n.current.matrixWorld).invert(),l.getWorldDirection(s.uniforms.uRay.value).transformDirection(a),s.uniforms.uPersp.value=l.isPerspectiveCamera?1:0,s.uniforms.uPersp.value&&s.uniforms.uCam.value.setFromMatrixPosition(l.matrixWorld).applyMatrix4(a).divideScalar(t),s.uniforms.uSunLocal.value.copy(o??$g).applyMatrix4(a).normalize())}),(0,Fi.jsxs)("mesh",{ref:n,name:"earth-cloud-volume",visible:!!e,renderOrder:1,raycast:()=>null,children:[(0,Fi.jsx)("sphereGeometry",{args:[t*1.012,96,64]}),(0,Fi.jsx)("primitive",{object:s,attach:"material"})]})}var Dt=D(N(),1);var Ni=D(Y(),1),ex=.024,tx=2,_l=1.6,ox=.9,md=new M(0,0,0),rx=new M;function MO({radius:t,sun:e,bodyId:o="earth"}){let r=(0,Dt.useRef)(null),i=Fa(),n=(0,Dt.useMemo)(()=>new Be,[]),a=(0,Dt.useMemo)(()=>new F({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,uniforms:{uRadius:{value:t},uInner:{value:1.012},uOuter:{value:1.012+.028},uRay:{value:new M},uCam:{value:new M},uPersp:{value:0},uSun:{value:new M},uDim:{value:1},uGlowStrength:{value:0},uBandScale:{value:1},uBandGain:{value:1}},vertexShader:`uniform float uRadius;varying vec3 vLocal;
      void main(){vLocal=position/uRadius;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`precision highp float;
      varying vec3 vLocal;uniform vec3 uRay;uniform vec3 uCam;uniform float uPersp;uniform vec3 uSun;uniform float uDim;
      uniform float uInner;uniform float uOuter;uniform float uGlowStrength;uniform float uBandScale;uniform float uBandGain;
      const vec3 BETA_R=vec3(37.,86.,205.);
      const vec3 BETA_M=vec3(24.);
      vec2 density(vec3 p){
        float h=length(p)-uInner;
        if(h<0.)return vec2(0.);
        vec2 air=exp(-h/vec2(10./6371.,1.5/6371.));
        // A dilute upper tail keeps orbital-scale scattering soft at native resolution.
        air.x+=.038*exp(-h/(18./6371.));
        return air*(1.-smoothstep(.018,.028,h));
      }
      float exitSphere(vec3 p,vec3 ray,float r){
        float b=dot(p,ray);return -b+sqrt(max(b*b+r*r-dot(p,p),0.));
      }
      void main(){
        // \u900F\u89C6\u76F8\u673A\uFF08\u771F\u5B9E\u6BD4\u4F8B\u6A21\u62DF\uFF09\uFF1A\u6BCF\u4E2A\u50CF\u7D20\u7528\u81EA\u5DF1\u7684\u89C6\u7EBF\u3002\u65E7\u7248\u7EDF\u4E00\u7528\u76F8\u673A\u671D\u5411\uFF0C\u5730\u7403\u5728\u753B\u9762\u8FB9\u7F18\u65F6\u5927\u6C14\u4E0E\u5730\u9762\u9519\u5F00
        vec3 ray=normalize(uPersp>.5?vLocal-uCam:uRay),sun=normalize(uSun);
        vec3 start=normalize(vLocal)*uOuter;
        float b=dot(start,ray),disc=b*b+uInner*uInner-dot(start,start);
        float end=disc>0.?-b-sqrt(disc):-2.*b;
        float ds=max(end,0.)/18.;
        float mu=dot(ray,sun);
        float phaseR=3./(16.*3.14159265)*(1.+mu*mu);
        float g=.76;
        float phaseM=(1.-g*g)/(4.*3.14159265*pow(1.+g*g-2.*g*mu,1.5));
        vec2 optical=vec2(0.);vec3 scatter=vec3(0.);
        for(int i=0;i<18;i++){
          vec3 p=start+ray*((float(i)+.5)*ds);
          vec2 local=density(p);
          optical+=local*ds*.5;
          float sunB=dot(p,sun);
          // The same inner boundary terminates view and solar paths.
          // A soft solar disk avoids marching-step bands at its horizon.
          float horizon=sunB+sqrt(max(dot(p,p)-uInner*uInner,0.));
          float sunlight=smoothstep(-.008,.008,horizon);
          if(sunlight>.001){
            float sunLength=exitSphere(p,sun,uOuter);
            vec2 sunDepth=vec2(0.);
            for(int j=0;j<4;j++)sunDepth+=density(p+sun*((float(j)+.5)*sunLength/4.))*sunLength/4.;
            vec3 attenuation=exp(-BETA_R*(optical.x+sunDepth.x)-BETA_M*(optical.y+sunDepth.y));
            scatter+=attenuation*(local.x*BETA_R*phaseR+local.y*BETA_M*phaseM)*ds*sunlight;
          }
          optical+=local*ds*.5;
        }
        vec3 trans=exp(-BETA_R*optical.x-BETA_M*optical.y);
        // Normal compositing approximates spectral transmittance by its luminance.
        float alpha=clamp(1.-dot(trans,vec3(.2126,.7152,.0722)),0.,.92);
        if(alpha<.0001)discard;
        vec3 light=scatter*4.6;
        vec3 base=min(light/max(alpha,.0001),vec3(1.));
        float impact=length(cross(start,ray));
        // Prefilter: when the band is narrower than the bloom high-pass can sample, widen it by
        // uBandScale (<=1.6) and scale it by uBandGain (>=0.9), so the peak stays within 10% of the original.
        // Without this the sub-texel HDR band pops in and out of bloom while zooming.
        float s=uBandScale;
        float rim=smoothstep(uInner-.002*s,uInner+.002*s,impact)*(1.-smoothstep(uInner+.008*s,uInner+.024*s,impact));
        float frontlit=smoothstep(-.15,.30,-dot(ray,sun));
        float luminance=dot(scatter,vec3(.2126,.7152,.0722));
        // Only computed, sunlit grazing scatter becomes HDR; bloom blurs those actual bright pixels.
        float source=2.*smoothstep(.015,.075,luminance)*rim*frontlit*uGlowStrength*uBandGain;
        vec3 hdr=min(scatter/max(luminance,.00001)*source,vec3(3.));
        gl_FragColor=vec4((base+hdr)*uDim,alpha);
      }`}),[t]),s=(0,Dt.useRef)(1),l=(0,Dt.useRef)(1);return(0,Dt.useEffect)(()=>()=>a.dispose(),[a]),de(({camera:u,size:c,gl:m})=>{a.uniforms.uDim.value=kt.get(o)??1;let f=Math.min(co(m),tn),h=Math.max(c.height*f,1),p=u,g=u.isPerspectiveCamera?2*Math.tan(L.degToRad(u.fov/2))*u.position.distanceTo(r.current?r.current.getWorldPosition(rx):md)/h:(p.top-p.bottom)/(p.zoom||1)/h,d=r.current?.parent?.scale.x??1,x=g/Math.max(t*d,1e-6)*2/Math.max(i.bloomResolution,.01),y=tx*x/ex,T=i.postFx?L.clamp(y,1,_l):1,S=i.postFx&&y>_l?Math.pow(_l/y,2):1,w=1-Math.exp(-8/60);if(s.current=L.lerp(s.current,T,w),l.current=L.lerp(l.current,Math.max(ox,1/T)*S,w),a.uniforms.uBandScale.value=s.current,a.uniforms.uBandGain.value=l.current,!r.current)return;r.current.updateWorldMatrix(!0,!1),n.copy(r.current.matrixWorld).invert(),u.getWorldDirection(a.uniforms.uRay.value).transformDirection(n);let b=u.isPerspectiveCamera;a.uniforms.uPersp.value=b?1:0,b&&a.uniforms.uCam.value.setFromMatrixPosition(u.matrixWorld).applyMatrix4(n).divideScalar(t),a.uniforms.uSun.value.copy(e??md).applyMatrix4(n).normalize()}),(0,Ni.jsxs)("mesh",{ref:r,name:"earth-atmospheric-scattering",renderOrder:3,raycast:()=>null,children:[(0,Ni.jsx)("sphereGeometry",{args:[t*(1.012+.028),96,64]}),(0,Ni.jsx)("primitive",{object:a,attach:"material"})]})}var ut=D(N(),1);var je={poleLatitude:80.79,poleLongitude:-72.76,bottomKm:100,topKm:300,minMagneticLatitude:64,maxMagneticLatitude:80,noonLatitude:75,midnightLatitude:68};function fd(){return new Lr().setFromUnitVectors(new M(0,1,0),Eu(je.poleLatitude,je.poleLongitude))}var pd=`
float auroraProfile(float x){return exp(-x*x);}

// The folded oval is shared by the emission and the cloud illumination.
vec2 auroraOval(vec3 n, vec3 sun, float latitude, float t){
  vec2 circle=normalize(n.xz+vec2(.000001));
  float lon=atan(circle.y,circle.x);
  float phase=n.y>0.?0.:2.3;
  float midnight=.5-.5*dot(circle,normalize(sun.xz+vec2(.00001)));
  float center=mix(${je.noonLatitude.toFixed(1)},${je.midnightLatitude.toFixed(1)},midnight);
  float travel=sin(lon*6.-t*.085+phase);
  float solarFold=1.19*sin(lon*4.+t*.082+phase)
    +.78*sin(lon*10.+1.5*travel+phase)
    +.28*sin(lon*24.+1.7*travel);
  float knot=noise3(vec3(circle*4.4,phase+t*.016));
  float activity=smoothstep(.24,.73,knot)*(.73+.27*midnight);
  return vec2(latitude-center-solarFold,activity);
}
`;var dd=D(Y(),1);function ix(t){return new Zi(t*(1+je.topKm/6371),96,64)}var nx=`
${pd}
vec4 auroraEmission(vec3 p,vec3 ray,float ds){
  float r=length(p),alt=(r-1.)*6371.;
  vec3 n=p/r;
  float night=1.-smoothstep(-.20,.045,dot(n,uSun));
  if(night<.001)return vec4(0.);
  vec2 circle=normalize(p.xz+vec2(1e-6));
  float lon=atan(circle.y,circle.x);
  float phase=p.y>0.?0.:2.3;
  float theta=asin(clamp(length(n.xz)*sqrt((1.+uAltitude.x/6371.)/r),0.,1.));
  float latitude=90.-degrees(theta);
  float polar= smoothstep(uLatitude.x-3.,uLatitude.x+1.,latitude)
    *(1.-smoothstep(uLatitude.y-1.,uLatitude.y+1.,latitude));
  if(polar<.001)return vec4(0.);
  vec2 oval=auroraOval(n,uSun,latitude,uTime);
  float arcActivity=oval.y;
  if(arcActivity<.008 || abs(oval.x)>6.)return vec4(0.);

  float elevation=clamp((alt-110.)/170.,0.,1.);
  float ripple=sin(lon*17.+phase+.92*sin(lon*5.-uTime*.09));
  float shear=elevation*(.32*ripple+.18*sin(lon*9.+uTime*.10));
  float offset=oval.x-shear;
  float edgeNoise=noise3(vec3(circle*19.,phase+uTime*.033));
  float fineNoise=noise3(vec3(circle*134.+vec2(elevation*.86,-elevation*.65),
    phase-uTime*.065+(edgeNoise-.5)*.5));

  // Finite ray spacing broadens very narrow sheets and preserves their energy.
  float latitudeRate=(sign(n.y)*ray.y-abs(n.y)*dot(n,ray))/max(length(n.xz),.14);
  float longitudeRate=(circle.x*ray.z-circle.y*ray.x)/max(length(p.xz),.14);
  float sampleSpread=min(.51,ds*(26.*abs(latitudeRate)+6.*abs(longitudeRate)));
  float width=.19+.16*edgeNoise;
  float band=auroraProfile(offset/(width+sampleSpread))*sqrt(width/(width+sampleSpread));

  // A second folded front sometimes separates, with broader weak light between.
  float split=.43+1.23*smoothstep(-.50,.68,ripple);
  float secondOffset=offset-split;
  float second=auroraProfile(secondOffset/(.32+sampleSpread))
    *smoothstep(.26,.61,edgeNoise)*(.24+.28*arcActivity);
  float open=auroraProfile((offset-.46)/1.46);
  float diffuse=auroraProfile((offset+.34)/2.54);
  float low=smoothstep(100.,111.,alt);
  float highFade=1.-smoothstep(270.,300.,alt);
  float tall=159.+47.*edgeNoise;
  float filament=mix(.54,1.16,smoothstep(.26,.76,fineNoise));

  float foot=auroraProfile((alt-116.)/12.)*(band+second*.66)*(.55+.78*edgeNoise);
  float greenBody=auroraProfile((alt-145.)/43.)*(band*.68+second*.88)*filament;
  greenBody+=auroraProfile((alt-tall)/37.)*(band+.56*second)*.22*filament;
  float greenVeil=auroraProfile((alt-147.)/46.)*(open*.075+diffuse*.020)*(.42+.58*edgeNoise);
  float grazing=1.-abs(dot(n,ray));
  float red=auroraProfile((alt-249.)/46.)*smoothstep(183.,217.,alt)
    *auroraProfile((offset-.46)/1.67)*(.031+.33*grazing*grazing*grazing)
    *smoothstep(.38,.78,arcActivity)*(.32+.68*smoothstep(.35,.75,edgeNoise));
  vec3 energy=vec3(.50,1.,.12)*foot+vec3(.21,1.,.073)*greenBody
    +vec3(.33,.84,.20)*greenVeil;
  return vec4(energy,red)*low*highFade*night*arcActivity*polar;
}
`,ax=new M(0,0,0),sx=new M,lx=new M;function BO({radius:t,sun:e}){let o=(0,ut.useRef)(null),r=Bt(c=>c.camera),i=Bt(c=>c.size.height),n=(0,ut.useMemo)(()=>matchMedia("(prefers-reduced-motion: reduce)"),[]),a=(0,ut.useMemo)(()=>ix(t),[t]),s=(0,ut.useMemo)(()=>new Be,[]),l=(0,ut.useMemo)(fd,[]),u=(0,ut.useMemo)(()=>new F({transparent:!0,side:Qe,forceSinglePass:!0,depthWrite:!1,depthTest:!0,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6,blending:$,uniforms:{uTime:{value:0},uOpacity:{value:0},uRadius:{value:t},uRay:{value:new M},uCam:{value:new M},uPersp:{value:0},uInside:{value:0},uSun:{value:new M},uAltitude:{value:new X(je.bottomKm,je.topKm)},uLatitude:{value:new X(je.minMagneticLatitude,je.maxMagneticLatitude)}},vertexShader:`uniform float uRadius;varying vec3 vLocal;
      void main(){vLocal=position/uRadius;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`precision highp float;
      varying vec3 vLocal;uniform vec3 uRay;uniform vec3 uCam;uniform float uPersp;uniform vec3 uSun;
      uniform float uTime;uniform float uOpacity;uniform float uInside;uniform vec2 uAltitude;uniform vec2 uLatitude;
      ${Ct}
      ${nx}
      vec4 integrateAurora(vec3 start,vec3 ray,float from,float to){
        if(to<=from)return vec4(0.);
        float ds=(to-from)/24.;vec4 energy=vec4(0.);
        for(int i=0;i<24;i++)energy+=auroraEmission(start+ray*(from+(float(i)+.5)*ds),ray,ds)*ds;
        return energy;
      }
      void main(){
        float outer=1.+uAltitude.y/6371.,inner=1.+uAltitude.x/6371.;
        vec3 ray=normalize(uPersp>.5?vLocal-uCam:uRay),start=normalize(vLocal)*outer;
        float b=dot(start,ray);
        float begin=0.;
        // Outside use the entry face; in low orbit the exit face projects the same shell.
        if(uInside>.5){
          if(gl_FrontFacing)discard;
          start-=2.*b*ray;
          b=-b;
          begin=max(0.,dot(uCam-start,ray));
        }else if(!gl_FrontFacing)discard;
        float end=-2.*b;
        float ground=b*b+1.-dot(start,start);
        bool blocked=ground>0. && -b-sqrt(max(ground,0.))>=begin;
        if(blocked)end=min(end,-b-sqrt(ground));
        if(end<=begin)discard;
        // Reject empty equatorial paths before evaluating the emission field.
        float closest=clamp(-dot(start.xz,ray.xz)/max(dot(ray.xz,ray.xz),.000001),begin,end);
        if(length(start.xz+ray.xz*closest)>outer*sin(radians(29.)))discard;
        if(max(abs(start.y),abs(start.y+ray.y*end))<inner*cos(radians(29.)))discard;
        float hole=b*b+inner*inner-dot(start,start);
        vec4 energy;
        if(hole>0.){
          float front=-b-sqrt(hole),back=-b+sqrt(hole);
          energy=integrateAurora(start,ray,begin,min(end,front));
          if(!blocked&&end>back)energy+=integrateAurora(start,ray,max(begin,back),end);
        }else energy=integrateAurora(start,ray,begin,end);
        // Use a common exposure curve so a bright green foot keeps its hue.
        float exposure=max(energy.r,energy.g)*30.;
        vec3 radiance=energy.rgb*(30./(1.+exposure*.95))*uOpacity;
        float oxygenRed=.24*(1.-exp(-energy.a*24.))*uOpacity;
        radiance+=vec3(1.,.042,.068)*oxygenRed;
        if(max(max(radiance.r,radiance.g),radiance.b)<.00005)discard;
        gl_FragColor=vec4(radiance,1.);
      }`}),[t]);return(0,ut.useEffect)(()=>()=>{a.dispose(),u.dispose()},[a,u]),de(({clock:c},m)=>{u.uniforms.uTime.value=n.matches?0:c.elapsedTime;let f=o.current?o.current.getWorldScale(lx).x:1,h=t*f,p=r.isPerspectiveCamera,g=240;if(p&&o.current){let x=r,y=Math.max(x.position.distanceTo(o.current.getWorldPosition(sx)),1e-5);g=h*2/(2*Math.tan(L.degToRad(x.fov*.5))*y)*i}else g=h*2/Math.max((r.top-r.bottom)/(r.zoom||1),1e-6)*i;let d=Oe.getState().aurora?L.smoothstep(g,65,220)*(kt.get("earth")??1)*.53:0;if(u.uniforms.uOpacity.value=L.damp(u.uniforms.uOpacity.value,d,7,m),!o.current)return;o.current.visible=u.uniforms.uOpacity.value>.002,o.current.updateWorldMatrix(!0,!1),s.copy(o.current.matrixWorld).invert(),r.getWorldDirection(u.uniforms.uRay.value).transformDirection(s),u.uniforms.uPersp.value=r.isPerspectiveCamera?1:0,u.uniforms.uPersp.value&&u.uniforms.uCam.value.setFromMatrixPosition(r.matrixWorld).applyMatrix4(s).divideScalar(t);let v=u.uniforms.uPersp.value===1&&u.uniforms.uCam.value.lengthSq()<=(1+je.topKm/6371)**2;u.uniforms.uInside.value=v?1:0,u.depthTest=!v,u.uniforms.uSun.value.copy(e??ax).applyMatrix4(s).normalize()}),(0,dd.jsx)("mesh",{ref:o,quaternion:l,name:"earth-aurora",geometry:a,material:u,renderOrder:4,raycast:()=>null})}var Io=D(N(),1);var zi=D(Y(),1),ux=new M,ql={width:.068,strength:.075},WO={color:"#8ebbf0",strength:.28,haze:.018};function GO({id:t,radius:e,color:o,strength:r,scaleHeight:i,sun:n}){let a=Bt(m=>m.camera),s=Bt(m=>m.size),l=(0,Io.useMemo)(()=>new F({transparent:!0,depthWrite:!1,depthTest:!0,blending:$,toneMapped:!1,uniforms:{uColor:{value:new j(o)},uDim:{value:1},uRadius:{value:e},uWidth:{value:i},uStrength:{value:r},uSunW:{value:new M},uExt:{value:i},uHalo:{value:0},uHaloW:{value:ql.width},uFarFade:{value:1}},vertexShader:`varying vec2 vUv;varying vec3 vLight;
      uniform float uRadius;uniform float uWidth;uniform vec3 uSunW;uniform float uExt;
      void main(){vUv=uv;vec3 world=(modelMatrix*vec4(0.,0.,0.,1.)).xyz;
        vec3 Lv=mat3(viewMatrix)*normalize(uSunW-world);vec3 center=(viewMatrix*vec4(world,1.)).xyz;
        bool persp=projectionMatrix[3][3]<.5;
        float D=length(center);
        vec3 back=persp?center/max(D,1e-9):vec3(0.,0.,-1.);
        vec3 ref=abs(back.y)<.99?vec3(0.,1.,0.):vec3(1.,0.,0.);
        vec3 right=normalize(cross(back,ref)),up=cross(right,back);
        vLight=vec3(dot(Lv,right),dot(Lv,up),dot(Lv,-back));
        float k=persp?(D+uRadius)/sqrt(max(D*D-uRadius*uRadius,1e-12)):1.;
        vec3 p=center+back*uRadius+(right*position.x+up*position.y)*uRadius*(1.+uExt)*k;
        gl_Position=projectionMatrix*vec4(p,1.);}`,fragmentShader:`varying vec2 vUv;varying vec3 vLight;
      uniform vec3 uColor;uniform float uDim;uniform float uWidth;uniform float uStrength;uniform float uExt;uniform float uHalo;uniform float uHaloW;uniform float uFarFade;
      void main(){vec2 p=(vUv-.5)*2.;float d=length(p);
        float edge=d*(1.+uExt)-1.;
        float aa=max(fwidth(edge),.00001);if(edge< -.012-aa||edge>uExt)discard;
        float t=clamp(edge/max(uWidth,1e-4),0.,1.);
        // \u9661\u5CED\u771F\u5B9E\u7684\u5927\u6C14\u6807\u9AD8\u6307\u6570\u8870\u51CF\uFF1A\u7D27\u8D34\u7403\u9762\u8F6E\u5ED3\u4E00\u7EBF\uFF0C\u7EDD\u4E0D\u5411\u5916\u7CCA\u6210\u539A\u58F3
        float column=exp(-5.4*t)*(1.-t)*(1.-t);
        vec3 L=normalize(vLight);vec2 n=p/max(d,.00001);
        float limbLit=smoothstep(-.18,.48,dot(n,normalize(L.xy+vec2(1e-5))));
        float back=smoothstep(.18,-.9,L.z);
        float phase=.24+1.35*back*back;
        column*=step(edge,uWidth);
        float edgeIn=smoothstep(-.012-aa,-.012+aa,edge);
        float alpha=column*limbLit*phase*uStrength*uFarFade*uDim*edgeIn;
        // \u8FD1\u666F\u7279\u5199\u4E13\u5C5E\u6781\u8584\u9AD8\u5C42\u973E\uFF08\u8FDC\u666F uHalo \u81EA\u52A8\u5F52\u96F6\uFF0C\u5F7B\u5E95\u675C\u7EDD\u8FDC\u770B\u539A\u5149\u58F3\uFF09
        float hz=max(edge,0.)/max(uHaloW,1e-4);
        float glow=exp(-4.6*hz)*(1.-smoothstep(.60,1.,hz))*smoothstep(-.05,.65,dot(n,normalize(L.xy+vec2(1e-5))))*(.45+.55*back)*uHalo*uDim*edgeIn;
        vec3 glowCol=mix(uColor,vec3(1.,.93,.80),.38);
        float a=min(alpha,.72);
        gl_FragColor=vec4((uColor*a+glowCol*glow)/max(a+glow,1e-4),min(a+glow,.78));}`}),[o,e,r,i]);(0,Io.useEffect)(()=>()=>l.dispose(),[l]);let u=(0,Io.useRef)(null),c=(0,Io.useRef)(i);return de(({gl:m})=>{n&&l.uniforms.uSunW.value.copy(n);let f=a,h=(a.top-a.bottom)/(a.zoom||1);if(f.isPerspectiveCamera&&u.current){let w=u.current.getWorldPosition(ux).distanceTo(f.position);h=2*Math.tan(f.fov*Math.PI/360)*w}let p=u.current?.parent?.scale.x??1,g=Math.max(e*p,1e-6);l.uniforms.uRadius.value=g;let d=Math.min(co(m),2),v=h/Math.max(s.height*d,1)/g,x=1/Math.max(v,1e-6),y=Math.min(.028,Math.max(i*.82,v*1.12));c.current=L.lerp(c.current,y,1-Math.exp(-8/60));let T=L.smoothstep(x,75,230),S=ql.width*(.45+.55*T);l.uniforms.uWidth.value=c.current,l.uniforms.uHaloW.value=S,l.uniforms.uHalo.value=ql.strength*T,l.uniforms.uFarFade.value=L.smoothstep(x,4,36),l.uniforms.uExt.value=T>.01?Math.max(c.current,S):c.current,l.uniforms.uDim.value=kt.get(t)??1}),(0,zi.jsxs)("mesh",{ref:u,name:`glow:${t}`,renderOrder:3,frustumCulled:!1,raycast:()=>null,children:[(0,zi.jsx)("planeGeometry",{args:[2,2]}),(0,zi.jsx)("primitive",{object:l,attach:"material"})]})}var hd={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new j(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var ka=class t extends Pe{constructor(e,o=1,r,i){super(),this.strength=o,this.radius=r,this.threshold=i,this.resolution=e!==void 0?new X(e.x,e.y):new X(256,256),this.clearColor=new j(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let n=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new ht(n,a,{type:pt,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){let m=new ht(n,a,{type:pt,depthBuffer:!1});m.texture.name="UnrealBloomPass.h"+c,m.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(m);let f=new ht(n,a,{type:pt,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+c,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),n=Math.round(n/2),a=Math.round(a/2)}let s=hd;this.highPassUniforms=Ke.clone(s.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new F({uniforms:this.highPassUniforms,vertexShader:s.vertexShader,fragmentShader:s.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];n=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new X(1/n,1/a),n=Math.round(n/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=o,this.compositeMaterial.uniforms.bloomRadius.value=.1;let u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new M(1,1,1),new M(1,1,1),new M(1,1,1),new M(1,1,1),new M(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ke.clone(Yo.uniforms),this.blendMaterial=new F({uniforms:this.copyUniforms,vertexShader:Yo.vertexShader,fragmentShader:Yo.fragmentShader,premultipliedAlpha:!0,blending:$,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new j,this._oldClearAlpha=1,this._basic=new vu,this._fsQuad=new Ot(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,o){let r=Math.round(e/2),i=Math.round(o/2);this.renderTargetBright.setSize(r,i);for(let n=0;n<this.nMips;n++)this.renderTargetsHorizontal[n].setSize(r,i),this.renderTargetsVertical[n].setSize(r,i),this.separableBlurMaterials[n].uniforms.invSize.value=new X(1/r,1/i),r=Math.round(r/2),i=Math.round(i/2)}render(e,o,r,i,n){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),n&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let s=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[l].uniforms.direction.value=t.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=t.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),s=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,n&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(r),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let o=[],r=e/3;for(let a=0;a<e;a++)o.push(.39894*Math.exp(-.5*a*a/(r*r))/r);let i=[],n=[];for(let a=1;a<e;a+=2){let s=o[a],l=a+1<e?o[a+1]:0,u=s+l;i.push((a*s+(a+1)*l)/u),n.push(u)}return new F({defines:{KERNEL_PAIRS:i.length},uniforms:{colorTexture:{value:null},invSize:{value:new X(.5,.5)},direction:{value:new X(.5,.5)},centerWeight:{value:o[0]},gaussianOffsets:{value:i},gaussianWeights:{value:n}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new F({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};ka.BlurDirectionX=new X(1,0);ka.BlurDirectionY=new X(0,1);var Ii={name:"SMAAEdgesShader",defines:{SMAA_THRESHOLD:"0.1"},uniforms:{tDiffuse:{value:null},resolution:{value:new X(1/1024,1/512)}},vertexShader:`

		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 3 ];

		void SMAAEdgeDetectionVS( vec2 texcoord ) {
			vOffset[ 0 ] = texcoord.xyxy + resolution.xyxy * vec4( -1.0, 0.0, 0.0,  1.0 ); // WebGL port note: Changed sign in W component
			vOffset[ 1 ] = texcoord.xyxy + resolution.xyxy * vec4(  1.0, 0.0, 0.0, -1.0 ); // WebGL port note: Changed sign in W component
			vOffset[ 2 ] = texcoord.xyxy + resolution.xyxy * vec4( -2.0, 0.0, 0.0,  2.0 ); // WebGL port note: Changed sign in W component
		}

		void main() {

			vUv = uv;

			SMAAEdgeDetectionVS( vUv );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;

		varying vec2 vUv;
		varying vec4 vOffset[ 3 ];

		vec4 SMAAColorEdgeDetectionPS( vec2 texcoord, vec4 offset[3], sampler2D colorTex ) {
			vec2 threshold = vec2( SMAA_THRESHOLD, SMAA_THRESHOLD );

			// Calculate color deltas:
			vec4 delta;
			vec3 C = texture2D( colorTex, texcoord ).rgb;

			vec3 Cleft = texture2D( colorTex, offset[0].xy ).rgb;
			vec3 t = abs( C - Cleft );
			delta.x = max( max( t.r, t.g ), t.b );

			vec3 Ctop = texture2D( colorTex, offset[0].zw ).rgb;
			t = abs( C - Ctop );
			delta.y = max( max( t.r, t.g ), t.b );

			// We do the usual threshold:
			vec2 edges = step( threshold, delta.xy );

			// Then discard if there is no edge:
			if ( dot( edges, vec2( 1.0, 1.0 ) ) == 0.0 )
				discard;

			// Calculate right and bottom deltas:
			vec3 Cright = texture2D( colorTex, offset[1].xy ).rgb;
			t = abs( C - Cright );
			delta.z = max( max( t.r, t.g ), t.b );

			vec3 Cbottom  = texture2D( colorTex, offset[1].zw ).rgb;
			t = abs( C - Cbottom );
			delta.w = max( max( t.r, t.g ), t.b );

			// Calculate the maximum delta in the direct neighborhood:
			float maxDelta = max( max( max( delta.x, delta.y ), delta.z ), delta.w );

			// Calculate left-left and top-top deltas:
			vec3 Cleftleft  = texture2D( colorTex, offset[2].xy ).rgb;
			t = abs( C - Cleftleft );
			delta.z = max( max( t.r, t.g ), t.b );

			vec3 Ctoptop = texture2D( colorTex, offset[2].zw ).rgb;
			t = abs( C - Ctoptop );
			delta.w = max( max( t.r, t.g ), t.b );

			// Calculate the final maximum delta:
			maxDelta = max( max( maxDelta, delta.z ), delta.w );

			// Local contrast adaptation in action:
			edges.xy *= step( 0.5 * maxDelta, delta.xy );

			return vec4( edges, 0.0, 0.0 );
		}

		void main() {

			gl_FragColor = SMAAColorEdgeDetectionPS( vUv, vOffset, tDiffuse );

		}`},Wi={name:"SMAAWeightsShader",defines:{SMAA_MAX_SEARCH_STEPS:"8",SMAA_AREATEX_MAX_DISTANCE:"16",SMAA_AREATEX_PIXEL_SIZE:"( 1.0 / vec2( 160.0, 560.0 ) )",SMAA_AREATEX_SUBTEX_SIZE:"( 1.0 / 7.0 )"},uniforms:{tDiffuse:{value:null},tArea:{value:null},tSearch:{value:null},resolution:{value:new X(1/1024,1/512)}},vertexShader:`

		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 3 ];
		varying vec2 vPixcoord;

		void SMAABlendingWeightCalculationVS( vec2 texcoord ) {
			vPixcoord = texcoord / resolution;

			// We will use these offsets for the searches later on (see @PSEUDO_GATHER4):
			vOffset[ 0 ] = texcoord.xyxy + resolution.xyxy * vec4( -0.25, 0.125, 1.25, 0.125 ); // WebGL port note: Changed sign in Y and W components
			vOffset[ 1 ] = texcoord.xyxy + resolution.xyxy * vec4( -0.125, 0.25, -0.125, -1.25 ); // WebGL port note: Changed sign in Y and W components

			// And these for the searches, they indicate the ends of the loops:
			vOffset[ 2 ] = vec4( vOffset[ 0 ].xz, vOffset[ 1 ].yw ) + vec4( -2.0, 2.0, -2.0, 2.0 ) * resolution.xxyy * float( SMAA_MAX_SEARCH_STEPS );

		}

		void main() {

			vUv = uv;

			SMAABlendingWeightCalculationVS( vUv );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		#define SMAASampleLevelZeroOffset( tex, coord, offset ) texture2D( tex, coord + float( offset ) * resolution, 0.0 )

		uniform sampler2D tDiffuse;
		uniform sampler2D tArea;
		uniform sampler2D tSearch;
		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[3];
		varying vec2 vPixcoord;

		#if __VERSION__ == 100
		vec2 round( vec2 x ) {
			return sign( x ) * floor( abs( x ) + 0.5 );
		}
		#endif

		float SMAASearchLength( sampler2D searchTex, vec2 e, float bias, float scale ) {
			// Not required if searchTex accesses are set to point:
			// float2 SEARCH_TEX_PIXEL_SIZE = 1.0 / float2(66.0, 33.0);
			// e = float2(bias, 0.0) + 0.5 * SEARCH_TEX_PIXEL_SIZE +
			//     e * float2(scale, 1.0) * float2(64.0, 32.0) * SEARCH_TEX_PIXEL_SIZE;
			e.r = bias + e.r * scale;
			return 255.0 * texture2D( searchTex, e, 0.0 ).r;
		}

		float SMAASearchXLeft( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			/**
				* @PSEUDO_GATHER4
				* This texcoord has been offset by (-0.25, -0.125) in the vertex shader to
				* sample between edge, thus fetching four edges in a row.
				* Sampling with different offsets in each direction allows to disambiguate
				* which edges are active from the four fetched ones.
				*/
			vec2 e = vec2( 0.0, 1.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord -= vec2( 2.0, 0.0 ) * resolution;
				if ( ! ( texcoord.x > end && e.g > 0.8281 && e.r == 0.0 ) ) break;
			}

			// We correct the previous (-0.25, -0.125) offset we applied:
			texcoord.x += 0.25 * resolution.x;

			// The searches are bias by 1, so adjust the coords accordingly:
			texcoord.x += resolution.x;

			// Disambiguate the length added by the last step:
			texcoord.x += 2.0 * resolution.x; // Undo last step
			texcoord.x -= resolution.x * SMAASearchLength(searchTex, e, 0.0, 0.5);

			return texcoord.x;
		}

		float SMAASearchXRight( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			vec2 e = vec2( 0.0, 1.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord += vec2( 2.0, 0.0 ) * resolution;
				if ( ! ( texcoord.x < end && e.g > 0.8281 && e.r == 0.0 ) ) break;
			}

			texcoord.x -= 0.25 * resolution.x;
			texcoord.x -= resolution.x;
			texcoord.x -= 2.0 * resolution.x;
			texcoord.x += resolution.x * SMAASearchLength( searchTex, e, 0.5, 0.5 );

			return texcoord.x;
		}

		float SMAASearchYUp( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			vec2 e = vec2( 1.0, 0.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord += vec2( 0.0, 2.0 ) * resolution; // WebGL port note: Changed sign
				if ( ! ( texcoord.y > end && e.r > 0.8281 && e.g == 0.0 ) ) break;
			}

			texcoord.y -= 0.25 * resolution.y; // WebGL port note: Changed sign
			texcoord.y -= resolution.y; // WebGL port note: Changed sign
			texcoord.y -= 2.0 * resolution.y; // WebGL port note: Changed sign
			texcoord.y += resolution.y * SMAASearchLength( searchTex, e.gr, 0.0, 0.5 ); // WebGL port note: Changed sign

			return texcoord.y;
		}

		float SMAASearchYDown( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			vec2 e = vec2( 1.0, 0.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord -= vec2( 0.0, 2.0 ) * resolution; // WebGL port note: Changed sign
				if ( ! ( texcoord.y < end && e.r > 0.8281 && e.g == 0.0 ) ) break;
			}

			texcoord.y += 0.25 * resolution.y; // WebGL port note: Changed sign
			texcoord.y += resolution.y; // WebGL port note: Changed sign
			texcoord.y += 2.0 * resolution.y; // WebGL port note: Changed sign
			texcoord.y -= resolution.y * SMAASearchLength( searchTex, e.gr, 0.5, 0.5 ); // WebGL port note: Changed sign

			return texcoord.y;
		}

		vec2 SMAAArea( sampler2D areaTex, vec2 dist, float e1, float e2, float offset ) {
			// Rounding prevents precision errors of bilinear filtering:
			vec2 texcoord = float( SMAA_AREATEX_MAX_DISTANCE ) * round( 4.0 * vec2( e1, e2 ) ) + dist;

			// We do a scale and bias for mapping to texel space:
			texcoord = SMAA_AREATEX_PIXEL_SIZE * texcoord + ( 0.5 * SMAA_AREATEX_PIXEL_SIZE );

			// Move to proper place, according to the subpixel offset:
			texcoord.y += SMAA_AREATEX_SUBTEX_SIZE * offset;

			return texture2D( areaTex, texcoord, 0.0 ).rg;
		}

		vec4 SMAABlendingWeightCalculationPS( vec2 texcoord, vec2 pixcoord, vec4 offset[ 3 ], sampler2D edgesTex, sampler2D areaTex, sampler2D searchTex, ivec4 subsampleIndices ) {
			vec4 weights = vec4( 0.0, 0.0, 0.0, 0.0 );

			vec2 e = texture2D( edgesTex, texcoord ).rg;

			if ( e.g > 0.0 ) { // Edge at north
				vec2 d;

				// Find the distance to the left:
				vec2 coords;
				coords.x = SMAASearchXLeft( edgesTex, searchTex, offset[ 0 ].xy, offset[ 2 ].x );
				coords.y = offset[ 1 ].y; // offset[1].y = texcoord.y - 0.25 * resolution.y (@CROSSING_OFFSET)
				d.x = coords.x;

				// Now fetch the left crossing edges, two at a time using bilinear
				// filtering. Sampling at -0.25 (see @CROSSING_OFFSET) enables to
				// discern what value each edge has:
				float e1 = texture2D( edgesTex, coords, 0.0 ).r;

				// Find the distance to the right:
				coords.x = SMAASearchXRight( edgesTex, searchTex, offset[ 0 ].zw, offset[ 2 ].y );
				d.y = coords.x;

				// We want the distances to be in pixel units (doing this here allow to
				// better interleave arithmetic and memory accesses):
				d = d / resolution.x - pixcoord.x;

				// SMAAArea below needs a sqrt, as the areas texture is compressed
				// quadratically:
				vec2 sqrt_d = sqrt( abs( d ) );

				// Fetch the right crossing edges:
				coords.y -= 1.0 * resolution.y; // WebGL port note: Added
				float e2 = SMAASampleLevelZeroOffset( edgesTex, coords, ivec2( 1, 0 ) ).r;

				// Ok, we know how this pattern looks like, now it is time for getting
				// the actual area:
				weights.rg = SMAAArea( areaTex, sqrt_d, e1, e2, float( subsampleIndices.y ) );
			}

			if ( e.r > 0.0 ) { // Edge at west
				vec2 d;

				// Find the distance to the top:
				vec2 coords;

				coords.y = SMAASearchYUp( edgesTex, searchTex, offset[ 1 ].xy, offset[ 2 ].z );
				coords.x = offset[ 0 ].x; // offset[1].x = texcoord.x - 0.25 * resolution.x;
				d.x = coords.y;

				// Fetch the top crossing edges:
				float e1 = texture2D( edgesTex, coords, 0.0 ).g;

				// Find the distance to the bottom:
				coords.y = SMAASearchYDown( edgesTex, searchTex, offset[ 1 ].zw, offset[ 2 ].w );
				d.y = coords.y;

				// We want the distances to be in pixel units:
				d = d / resolution.y - pixcoord.y;

				// SMAAArea below needs a sqrt, as the areas texture is compressed
				// quadratically:
				vec2 sqrt_d = sqrt( abs( d ) );

				// Fetch the bottom crossing edges:
				coords.y -= 1.0 * resolution.y; // WebGL port note: Added
				float e2 = SMAASampleLevelZeroOffset( edgesTex, coords, ivec2( 0, 1 ) ).g;

				// Get the area for this direction:
				weights.ba = SMAAArea( areaTex, sqrt_d, e1, e2, float( subsampleIndices.x ) );
			}

			return weights;
		}

		void main() {

			gl_FragColor = SMAABlendingWeightCalculationPS( vUv, vPixcoord, vOffset, tDiffuse, tArea, tSearch, ivec4( 0.0 ) );

		}`},Na={name:"SMAABlendShader",uniforms:{tDiffuse:{value:null},tColor:{value:null},resolution:{value:new X(1/1024,1/512)}},vertexShader:`

		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 2 ];

		void SMAANeighborhoodBlendingVS( vec2 texcoord ) {
			vOffset[ 0 ] = texcoord.xyxy + resolution.xyxy * vec4( -1.0, 0.0, 0.0, 1.0 ); // WebGL port note: Changed sign in W component
			vOffset[ 1 ] = texcoord.xyxy + resolution.xyxy * vec4( 1.0, 0.0, 0.0, -1.0 ); // WebGL port note: Changed sign in W component
		}

		void main() {

			vUv = uv;

			SMAANeighborhoodBlendingVS( vUv );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform sampler2D tColor;
		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 2 ];

		vec4 SMAANeighborhoodBlendingPS( vec2 texcoord, vec4 offset[ 2 ], sampler2D colorTex, sampler2D blendTex ) {
			// Fetch the blending weights for current pixel:
			vec4 a;
			a.xz = texture2D( blendTex, texcoord ).xz;
			a.y = texture2D( blendTex, offset[ 1 ].zw ).g;
			a.w = texture2D( blendTex, offset[ 1 ].xy ).a;

			// Is there any blending weight with a value greater than 0.0?
			if ( dot(a, vec4( 1.0, 1.0, 1.0, 1.0 )) < 1e-5 ) {
				return texture2D( colorTex, texcoord, 0.0 );
			} else {
				// Up to 4 lines can be crossing a pixel (one through each edge). We
				// favor blending by choosing the line with the maximum weight for each
				// direction:
				vec2 offset;
				offset.x = a.a > a.b ? a.a : -a.b; // left vs. right
				offset.y = a.g > a.r ? -a.g : a.r; // top vs. bottom // WebGL port note: Changed signs

				// Then we go in the direction that has the maximum weight:
				if ( abs( offset.x ) > abs( offset.y )) { // horizontal vs. vertical
					offset.y = 0.0;
				} else {
					offset.x = 0.0;
				}

				// Fetch the opposite color and lerp by hand:
				vec4 C = texture2D( colorTex, texcoord, 0.0 );
				texcoord += sign( offset ) * resolution;
				vec4 Cop = texture2D( colorTex, texcoord, 0.0 );
				float s = abs( offset.x ) > abs( offset.y ) ? abs( offset.x ) : abs( offset.y );

				// WebGL port note: Added gamma correction
				C.xyz = pow(C.xyz, vec3(2.2));
				Cop.xyz = pow(Cop.xyz, vec3(2.2));
				vec4 mixed = mix(C, Cop, s);
				mixed.xyz = pow(mixed.xyz, vec3(1.0 / 2.2));

				return mixed;
			}
		}

		void main() {

			gl_FragColor = SMAANeighborhoodBlendingPS( vUv, vOffset, tColor, tDiffuse );

		}`};var vd=class extends Pe{constructor(){super(),this._edgesRT=new ht(1,1,{depthBuffer:!1,type:pt}),this._edgesRT.texture.name="SMAAPass.edges",this._weightsRT=new ht(1,1,{depthBuffer:!1,type:pt}),this._weightsRT.texture.name="SMAAPass.weights";let e=this,o=new Image;o.src=this._getAreaTexture(),o.onload=function(){e._areaTexture.needsUpdate=!0},this._areaTexture=new dt,this._areaTexture.name="SMAAPass.area",this._areaTexture.image=o,this._areaTexture.minFilter=Ko,this._areaTexture.generateMipmaps=!1,this._areaTexture.flipY=!1;let r=new Image;r.src=this._getSearchTexture(),r.onload=function(){e._searchTexture.needsUpdate=!0},this._searchTexture=new dt,this._searchTexture.name="SMAAPass.search",this._searchTexture.image=r,this._searchTexture.magFilter=ja,this._searchTexture.minFilter=ja,this._searchTexture.generateMipmaps=!1,this._searchTexture.flipY=!1,this._uniformsEdges=Ke.clone(Ii.uniforms),this._materialEdges=new F({defines:Object.assign({},Ii.defines),uniforms:this._uniformsEdges,vertexShader:Ii.vertexShader,fragmentShader:Ii.fragmentShader}),this._uniformsWeights=Ke.clone(Wi.uniforms),this._uniformsWeights.tDiffuse.value=this._edgesRT.texture,this._uniformsWeights.tArea.value=this._areaTexture,this._uniformsWeights.tSearch.value=this._searchTexture,this._materialWeights=new F({defines:Object.assign({},Wi.defines),uniforms:this._uniformsWeights,vertexShader:Wi.vertexShader,fragmentShader:Wi.fragmentShader}),this._uniformsBlend=Ke.clone(Na.uniforms),this._uniformsBlend.tDiffuse.value=this._weightsRT.texture,this._materialBlend=new F({uniforms:this._uniformsBlend,vertexShader:Na.vertexShader,fragmentShader:Na.fragmentShader}),this._fsQuad=new Ot(null)}render(e,o,r){this._uniformsEdges.tDiffuse.value=r.texture,this._fsQuad.material=this._materialEdges,e.setRenderTarget(this._edgesRT),this.clear&&e.clear(),this._fsQuad.render(e),this._fsQuad.material=this._materialWeights,e.setRenderTarget(this._weightsRT),this.clear&&e.clear(),this._fsQuad.render(e),this._uniformsBlend.tColor.value=r.texture,this._fsQuad.material=this._materialBlend,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(o),this.clear&&e.clear(),this._fsQuad.render(e))}setSize(e,o){this._edgesRT.setSize(e,o),this._weightsRT.setSize(e,o),this._materialEdges.uniforms.resolution.value.set(1/e,1/o),this._materialWeights.uniforms.resolution.value.set(1/e,1/o),this._materialBlend.uniforms.resolution.value.set(1/e,1/o)}dispose(){this._edgesRT.dispose(),this._weightsRT.dispose(),this._areaTexture.dispose(),this._searchTexture.dispose(),this._materialEdges.dispose(),this._materialWeights.dispose(),this._materialBlend.dispose(),this._fsQuad.dispose()}_getAreaTexture(){return"data:image/png;base64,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"}_getSearchTexture(){return"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEIAAAAhCAAAAABIXyLAAAAAOElEQVRIx2NgGAWjYBSMglEwEICREYRgFBZBqDCSLA2MGPUIVQETE9iNUAqLR5gIeoQKRgwXjwAAGn4AtaFeYLEAAAAASUVORK5CYII="}};var ct=D(N(),1);var Wo=D(Y(),1),za={losses:0,lastLostAt:0},cx="atlas:gpu-context-lost";function s8(t="atlas"){let[e,o]=(0,ct.useState)(0),[r,i]=(0,ct.useState)("ok"),n=(0,ct.useRef)(void 0),a=(0,ct.useRef)(null);(0,ct.useEffect)(()=>()=>{clearTimeout(n.current),a.current?.()},[]);let s=(0,ct.useCallback)(u=>{a.current?.();let c=u.domElement,m=h=>{h.preventDefault(),za.losses++,za.lastLostAt=performance.now(),Ce("webgl-context-lost",{scene:t,losses:za.losses}),window.dispatchEvent(new CustomEvent(cx,{detail:{losses:za.losses}})),i("lost"),clearTimeout(n.current),n.current=setTimeout(()=>{Ce("webgl-recovery-timeout",{scene:t}),i(p=>p==="lost"?"stalled":p)},5e3)},f=()=>{clearTimeout(n.current),Ce("webgl-context-restored",{scene:t}),a.current?.(),i("ok"),o(h=>h+1)};c.addEventListener("webglcontextlost",m,!1),c.addEventListener("webglcontextrestored",f,!1),a.current=()=>{c.removeEventListener("webglcontextlost",m,!1),c.removeEventListener("webglcontextrestored",f,!1),a.current=null}},[t]);return{generation:e,attach:s,overlay:r==="ok"?null:(0,Wo.jsxs)("div",{className:"gpu-recovery",role:"status","aria-live":"polite",children:[(0,Wo.jsx)("span",{className:"gpu-recovery__ring","aria-hidden":"true"}),(0,Wo.jsxs)("span",{className:"gpu-recovery__text",children:[r==="lost"?"\u56FE\u5F62\u4E0A\u4E0B\u6587\u5DF2\u91CD\u7F6E\uFF0C\u6B63\u5728\u6062\u590D\u2026":"\u56FE\u5F62\u8BBE\u5907\u6CA1\u6709\u54CD\u5E94",(0,Wo.jsx)("small",{children:r==="lost"?"GPU context lost \u2014 restoring":"GPU did not recover"})]}),r==="stalled"&&(0,Wo.jsx)("button",{type:"button",className:"gpu-recovery__button",onClick:()=>location.reload(),children:"\u91CD\u65B0\u8F7D\u5165"})]})}}var Gi=`
uniform float uTime;
uniform float uR0;
uniform float uR0Nom;
uniform float uUvp;
uniform float uSceneR0;
uniform float uAlphaMP;
uniform float uShock;
uniform float uTail;
uniform mat3 uMag;
uniform float uOpacity;
uniform float uSize;
uniform float uDpr;

vec3 remapU(vec3 pU){
  float u = length(pU);
  float urp = 1.0 / uR0;
  float m = u;
  if (u < 1.0) {
    float w = clamp((1.0 - u) / max(1.0 - urp, 1e-3), 0.0, 3.0);
    m = u + (uUvp - urp) * w * w;
  }
  return pU / max(u, 1e-6) * m * uSceneR0;
}
vec3 fromRp(vec3 p){ return remapU(p / uR0); }
float mpR(float c){ return pow(2.0 / (1.0 + max(c, -0.9995)), uAlphaMP); }
float bsR(float c, float s){
  float rb = uShock, rc = 1.25 * rb, s2 = s * s;
  if (s2 < 1e-5) return rb / max(c, 1e-3);
  return 2.0 * rb / (sqrt(c * c + 2.0 * rb * s2 / rc) + c);
}
float sheathOuterR(float c, float s, float inner){ return max(bsR(c, s), inner + 0.075); }
`,Ar=`
varying vec3 vColor;
varying float vA;
void main(){
  vec2 d = gl_PointCoord - 0.5;
  float r2 = dot(d, d) * 4.0;
  if (r2 > 1.0 || vA < 0.0018) discard;
  float core = 1.0 - r2;
  core *= core;
  gl_FragColor = vec4(vColor, vA * 0.84 * core * core);
}
`,Yl=`
uniform float uSeed;
uint ihash(uint x){ x ^= x >> 16u; x *= 0x7feb352du; x ^= x >> 15u; x *= 0x846ca68bu; x ^= x >> 16u; return x; }
float rnd(uint i, uint k){ return float(ihash(i * 0x9e3779b9u + ihash(k + uint(uSeed) * 131u))) * (1.0 / 4294967296.0); }
float gaussR(uint i, uint k){ float u = max(rnd(i, k), 1e-6); return sqrt(-2.0 * log(u)) * cos(6.2831853 * rnd(i, k + 17u)); }
`,mx=`
float h31(vec3 p3){
  p3 = fract(p3 * 0.1031);
  p3 += dot(p3, p3.zyx + 31.32);
  return fract((p3.x + p3.y) * p3.z);
}
float vnoise3(vec3 x){
  vec3 i = floor(x);
  vec3 f = x - i;
  vec3 u = f * f * (3.0 - 2.0 * f);
  float n000 = h31(i);
  float n100 = h31(i + vec3(1.0, 0.0, 0.0));
  float n010 = h31(i + vec3(0.0, 1.0, 0.0));
  float n110 = h31(i + vec3(1.0, 1.0, 0.0));
  float n001 = h31(i + vec3(0.0, 0.0, 1.0));
  float n101 = h31(i + vec3(1.0, 0.0, 1.0));
  float n011 = h31(i + vec3(0.0, 1.0, 1.0));
  float n111 = h31(i + vec3(1.0, 1.0, 1.0));
  float nx00 = mix(n000, n100, u.x);
  float nx10 = mix(n010, n110, u.x);
  float nx01 = mix(n001, n101, u.x);
  float nx11 = mix(n011, n111, u.x);
  float nxy0 = mix(nx00, nx10, u.y);
  float nxy1 = mix(nx01, nx11, u.y);
  return mix(nxy0, nxy1, u.z);
}
float fbm3(vec3 p){
  return vnoise3(p) * 0.64 + vnoise3(p * 2.09 + vec3(4.1, 7.3, 2.6)) * 0.36;
}
`,gd=`
${Gi}
${Yl}
uniform float uFlow;
uniform float uCmin;
uniform float uInduced;
varying vec3 vColor;
varying float vA;

void main(){
  uint id = uint(gl_VertexID);
  float seed = rnd(id, 3u);
  float region = rnd(id, 5u);
  float depth = rnd(id, 6u);
  float phi = rnd(id, 2u) * 6.2831853;
  bool lobe = uInduced < 0.5 && region > 0.81;
  bool boundary = region > 0.66 && !lobe;
  float age = fract(rnd(id, 1u) + uTime * uFlow * mix(0.65, 1.30, seed));
  float c = mix(1.0, uCmin, pow(age, 1.30));
  if (lobe) c = mix(0.24, uCmin, age);
  float sn = sqrt(max(0.0, 1.0 - c * c));
  float rmp = mpR(c);
  float outer = sheathOuterR(c, sn, rmp);

  float fraction = boundary ? depth * 0.15 : region < 0.23 ? mix(0.80, 0.99, depth) : mix(0.16, 0.83, depth);
  float r = lobe
    ? rmp * mix(0.62, 0.96, depth)
    : mix(rmp, outer, fraction);
  vec3 pU = vec3(c, sn * cos(phi), sn * sin(phi)) * r;
  vec3 p = remapU(pU);
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;

  float ageFade = smoothstep(0.0, 0.030, age) * (1.0 - smoothstep(0.78, 1.0, age));
  float tailFade = smoothstep(-uTail, -uTail * 0.42, pU.x);
  float plume = 0.64 + 0.36 * sin(phi * 5.0 + age * 16.0 - uTime * uFlow * 7.0);
  float nose = smoothstep(-0.44, 0.84, c);
  float front = smoothstep(0.72, 1.0, fraction) * nose;
  vec3 sheath = mix(vec3(0.075, 0.53, 0.62), vec3(0.40, 0.94, 0.81), nose * (0.45 + seed * 0.55));
  vec3 shock = vec3(0.39, 0.83, 1.0);
  vec3 tail = mix(vec3(0.13, 0.21, 0.69), vec3(0.31, 0.60, 0.97), depth * 0.71);
  vColor = lobe ? tail : mix(sheath, shock, front);
  float structure = lobe ? (0.27 + abs(cos(phi)) * 0.34) : (0.52 + 0.60 * nose + 0.32 * front);
  float clear = smoothstep(1.05, 1.65, length(p) / max(uUvp * uSceneR0, 1e-6));
  vA = uOpacity * ageFade * tailFade * structure * (0.49 + 0.51 * plume)
       * mix(0.43, 1.36, seed * seed) * clear;
  gl_PointSize = max(1.0, uSize * uDpr * mix(0.76, 1.36, seed * seed));
}
`,xd=`
${Gi}
attribute vec4 aL;
varying float vArc;
varying float vA;
varying float vSeed;
varying vec3 vColor;
void main(){
  vec3 p = position;
  float r = length(p);
  float k = uR0 / uR0Nom;
  p *= 1.0 + (k - 1.0) * smoothstep(1.0, 3.0, r);
  float w = 1.0 - smoothstep(0.22 * uR0, 0.8 * uR0, r);
  vec3 q = uMag * p;
  p = normalize(mix(p, q, w) + 1e-6) * length(p);
  vec4 mv = modelViewMatrix * vec4(fromRp(p), 1.0);
  gl_Position = projectionMatrix * mv;
  float apex = aL.y;
  vColor = apex < 0.0
    ? vec3(0.25, 0.38, 0.96)
    : mix(vec3(0.51, 0.84, 1.00), vec3(0.20, 0.58, 0.93), smoothstep(0.03, 0.52, apex));
  vArc = aL.x / uR0Nom;
  vSeed = aL.w;
  float tailFade = smoothstep(-uTail * uR0, -uTail * uR0 * 0.36, p.x);
  vA = uOpacity * aL.z * tailFade * smoothstep(1.04, 1.42, r);
}
`,yd=`
uniform float uTime;
varying float vArc;
varying float vA;
varying float vSeed;
varying vec3 vColor;
void main(){
  float pulse = pow(fract(vArc * 4.2 - uTime * 0.24 + vSeed), 10.0);
  float a = vA * (0.68 + 1.15 * pulse);
  if (a < 0.002) discard;
  gl_FragColor = vec4(vColor * (0.95 + pulse * 0.36), a);
}
`,bd=`
${Gi}
${Yl}
uniform float uStorm;
uniform vec4 uBeltA[3];
uniform vec3 uBeltC[3];
uniform float uBeltN;
varying vec3 vColor;
varying float vA;
void main(){
  uint id = uint(gl_VertexID);
  float total = 0.0;
  for (int i = 0; i < 3; i++) if (float(i) < uBeltN) total += uBeltA[i].z;
  float acc = rnd(id, 0u) * total;
  int k = 0;
  for (int i = 0; i < 3; i++) { if (float(i) >= uBeltN) break; k = i; acc -= uBeltA[i].z; if (acc <= 0.0) break; }
  vec4 belt = uBeltA[k];
  float Lb = max(1.12, belt.x + gaussR(id, 1u) * belt.y * 0.5);
  float lamMax = acos(sqrt(1.0 / Lb)) * 0.92;
  float lam0 = belt.w > 1.5 ? 0.06 + rnd(id, 3u) * 0.1 : min(lamMax, 0.06 + pow(rnd(id, 3u), 1.6) * 0.55);
  float core = exp(-pow((Lb - belt.x) / (belt.y * 0.45), 2.0));
  vec3 bc = uBeltC[k];
  vec3 aC = bc + (1.0 - bc) * 0.35 * core;
  vec4 aB = vec4(Lb, lam0, rnd(id, 4u) * 6.2831853, rnd(id, 5u) * 6.2831853);
  vec3 aB2 = vec3(belt.w < 0.5 ? -1.0 : 1.0, rnd(id, 6u), belt.w > 0.5 && belt.w < 1.5 ? 1.0 : 0.0);
  float L = aB.x * (1.0 - 0.16 * uStorm * aB2.z);
  float lam = aB.y * sin(uTime * (1.4 + 1.6 * aB2.y) + aB.z);
  float phi = aB.w + uTime * aB2.x * (0.35 / sqrt(L));
  float cl = cos(lam);
  float r = L * cl * cl;
  vec3 pm = r * vec3(cl * cos(phi), sin(lam), cl * sin(phi));
  vec3 p = uMag * pm;
  vec4 mv = modelViewMatrix * vec4(fromRp(p), 1.0);
  gl_Position = projectionMatrix * mv;
  vColor = aC * (1.0 + 0.6 * uStorm * aB2.z);
  vA = uOpacity * (0.50 + 0.45 * aB2.y) * smoothstep(1.06, 1.32, r);
  gl_PointSize = max(1.0, uSize * uDpr * mix(0.72, 1.03, aB2.y));
}
`,Td=`
${Gi}
uniform float uFlowSpeed;
attribute vec4 aW;   // x = b, y = psi, z = localT [0,1], w = seed
varying vec3 vColor;
varying float vA;
void main(){
  float b = aW.x;
  float psi = aW.y;
  float localT = aW.z;
  float seed = aW.w;

  float baseS = fract(seed + uTime * uFlowSpeed * (0.38 + 0.34 * fract(seed * 7.13)));
  if (seed < 0.36) {
    // A short tracer packet sampled between the modeled inner and outer boundaries.
    float span = mix(0.055, 0.12, fract(seed * 23.7));
    float along = baseS * (1.0 - span) + localT * span;
    float theta = mix(0.035, 2.27, along);
    float c = cos(theta), sn = sin(theta);
    float inner = mpR(c);
    float depth = mix(0.14, 0.92, fract(b * 1.91));
    float radius = mix(inner, sheathOuterR(c, sn, inner), depth);
    vec3 pos = vec3(c, sn * cos(psi), sn * sin(psi)) * radius;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(remapU(pos), 1.0);
    vColor = mix(vec3(0.18, 0.78, 0.68), vec3(0.48, 0.83, 1.0), depth);
    float ends = smoothstep(0.0, 0.07, baseS) * (1.0 - smoothstep(0.78, 1.0, baseS));
    float flank = 1.0 - smoothstep(0.75, 1.0, along);
    vA = uOpacity * sin(localT * 3.14159265) * ends * flank * mix(0.29, 0.77, fract(seed * 71.3));
    return;
  }
  float span = mix(0.12, 0.27, fract(seed * 11.39));
  float s = baseS * (1.0 - span) + localT * span;
  float x = mix(5.4, -uTail * 1.14, s);
  float rb = uShock, rc = 1.25 * rb;
  float dx = rb - x;
  float root = sqrt(dx * dx + 0.055 * rb * rb);
  float rho = sqrt(b * b + rc * (dx + root));
  vec2 az = vec2(cos(psi), sin(psi));
  vec4 mv = modelViewMatrix * vec4(vec3(x, rho * az) * uSceneR0, 1.0);

  float turn = rc * (1.0 + dx / root) / (2.0 * rho);
  vec3 vTang = normalize(mat3(modelViewMatrix) * vec3(-1.0, turn * az));
  vec3 vRay = normalize(mv.xyz + vec3(0.0, 0.0, -1e-6));
  float sideAspect = sqrt(max(0.0, 1.0 - pow(dot(vTang, vRay), 2.0)));

  gl_Position = projectionMatrix * mv;

  float taper = sin(localT * 3.14159265);
  float macroEnds = smoothstep(0.0, 0.10, baseS) * smoothstep(1.0, 0.80, baseS);
  float shockGlow = exp(-pow((x - rb * 0.65) / 1.35, 2.0)) * exp(-b * 0.45);

  vec3 solarGold = vec3(0.93, 0.58, 0.24);
  vec3 ionCyan = vec3(0.32, 0.82, 1.0);
  vec3 wakeBlue = vec3(0.17, 0.37, 0.78);
  vColor = mix(solarGold, wakeBlue, smoothstep(rb + 1.05, rb - 0.65, x));
  vColor = mix(vColor, ionCyan, shockGlow * 0.72);

  float bundle = 0.54 + 0.46 * sin(psi * 5.0 + b * 1.9);
  vA = uOpacity * taper * macroEnds * smoothstep(4.6, 1.0, b)
    * sideAspect * (0.40 + 0.51 * shockGlow) * mix(0.55, 1.0, bundle) * mix(0.38, 1.38, seed * seed);
}
`,Ql=`
varying vec3 vColor;
varying float vA;
void main(){
  if (vA < 0.002) discard;
  gl_FragColor = vec4(vColor, vA);
}
`,Ed=`
${Gi}
${Yl}
uniform float uFlowSpeed;
varying vec3 vColor;
varying float vA;

void main(){
  uint id = uint(gl_VertexID);
  float seed = rnd(id, 3u);
  float phase = fract(rnd(id, 1u) + uTime * uFlowSpeed * mix(0.48, 0.85, seed));
  float c = mix(1.0, -0.74, pow(phase, 1.48));
  float sn = sqrt(max(0.0, 1.0 - c * c));
  float phi = rnd(id, 2u) * 6.2831853;
  float inner = mpR(c);
  float outer = sheathOuterR(c, sn, inner);
  float offset = clamp(gaussR(id, 7u), -2.8, 2.8);
  float spread = mix(0.19, 0.115, smoothstep(-0.6, 0.8, c));
  float radius = max(inner, outer + spread * (offset - 0.25));
  vec3 p = vec3(c, sn * cos(phi), sn * sin(phi)) * radius;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(remapU(p), 1.0);

  float nose = smoothstep(-0.52, 0.68, c);
  float band = 0.65 + 0.35 * sin(phase * 19.0 + phi * 4.0 - uTime * uFlowSpeed * 5.0);
  float feather = exp(-0.45 * offset * offset);
  float ends = smoothstep(0.0, 0.045, phase) * (1.0 - smoothstep(0.63, 1.0, phase));
  vColor = mix(vec3(0.15, 0.46, 0.89), vec3(0.42, 0.85, 1.0), nose * 0.88 + 0.12 * seed);
  vA = uOpacity * feather * ends * (0.45 + 0.55 * nose) * band * mix(0.46, 1.45, seed * seed);
  gl_PointSize = max(1.0, uSize * uDpr * mix(0.78, 1.45, seed * seed));
}
`,Sd=`
uniform float uTime;
uniform float uTravel;
uniform float uOpacity;
uniform float uSunR;
uniform float uRvMax;
uniform float uSpiralUnit;
uniform float uWindKms;
uniform float uPersp;
varying vec3 vColor;
varying float vA;

vec3 helioPosition(vec2 source, float radius){
  float rSun = radius / uSunR;
  float logR = log(rSun);
  float settled = smoothstep(1.05, 7.5, rSun);
  float shear = mix(1.22, 0.62, smoothstep(0.25, 0.96, abs(source.y)));
  float rAu = radius / uSpiralUnit;
  // Compress the winding at outer-planet distances to match the atlas's visual scale.
  float winding = 1.05 * (400.0 / uWindKms) * shear * rAu / sqrt(1.0 + 0.70 * rAu);
  float curl = 0.17 * exp(-0.94 * logR);
  float foot = source.x + uTime * 0.012;
  float phase = source.x * 3.0 + source.y * 4.0;
  float lon = foot - winding * settled + curl * sin(2.1 * logR + phase);
  float skirt = 0.16 * sin(foot - 0.65 * winding) + 0.042 * sin(foot * 2.0 + winding);
  float lat = source.y * mix(1.0, 0.79, settled) + skirt * settled;
  lat += curl * 0.70 * cos(1.8 * logR + phase);
  float plane = radius * cos(lat);
  return vec3(plane * cos(lon), radius * sin(lat), -plane * sin(lon));
}

float helioLimb(vec3 viewPos){
  vec3 sun = modelViewMatrix[3].xyz;
  float impact = uPersp > 0.5
    ? length(cross(viewPos, sun)) / max(length(viewPos), 1e-5)
    : length(viewPos.xy - sun.xy);
  return smoothstep(1.01, 1.09, impact / uSunR);
}

vec3 helioColor(float radius, float seed){
  vec3 inner = mix(vec3(0.84, 0.36, 0.13), vec3(1.0, 0.80, 0.57), seed);
  vec3 outer = mix(vec3(0.13, 0.35, 0.49), vec3(0.27, 0.62, 0.67), seed);
  float ion = smoothstep(0.44, 4.2, radius / uSpiralUnit);
  return mix(inner, outer, ion * mix(0.83, 1.0, seed));
}
`,wd=`
${Sd}
uniform float uInner;
attribute vec4 aFlow;   // radial sample, transverse sample, seed, extent
attribute vec4 aSource; // longitude, latitude, angular width, initial tilt
varying vec3 vView;
varying vec4 vFlow;

void main(){
  float s = aFlow.x;
  float across = aFlow.y;
  float seed = aFlow.z;
  float minR = uSunR * mix(1.36, 1.018, uInner);
  float maxR = mix(uRvMax, min(uSunR * aFlow.w, uRvMax * 0.70), uInner);
  float radius = minR * pow(maxR / minR, s);

  float fan = mix(0.36, 1.0, smoothstep(0.02, 0.38, s));
  float tilt = aSource.w + sin(s * 4.3 + seed * 6.28) * mix(0.30, 0.78, uInner);
  float fold = across * aSource.z * fan;
  vec2 angular = aSource.xy + vec2(cos(tilt), sin(tilt)) * fold;
  angular.y += fold * fold * 0.64 * sin(seed * 6.28 + s * 5.3);
  vec4 mv = modelViewMatrix * vec4(helioPosition(angular, radius), 1.0);
  gl_Position = projectionMatrix * mv;
  vView = mv.xyz;
  vColor = helioColor(radius, seed);
  float launch = smoothstep(0.0, mix(0.27, 0.032, uInner), s);
  float reach = mix(1.0 - smoothstep(0.65, 1.0, s), 1.0 - smoothstep(0.12, 1.0, s), uInner);
  float nearFalloff = pow(uSunR / radius, 0.74);
  vA = launch * reach * mix(1.0, nearFalloff, uInner) * mix(0.60, 1.15, fract(seed * 9.07));
  vFlow = vec4(s, across, seed, abs(aSource.y));
}
`,Md=`
uniform float uOpacity;
uniform float uTravel;
uniform float uInner;
uniform float uSunR;
uniform float uPersp;
uniform vec3 uSunView;
varying vec3 vColor;
varying float vA;
varying vec3 vView;
varying vec4 vFlow;

void main(){
  float s = vFlow.x;
  float y = vFlow.y;
  float seed = vFlow.z;
  float advect = s - uTravel * mix(0.50, 1.2, uInner) * mix(1.0, 1.6, smoothstep(0.32, 0.93, vFlow.w));
  if (uOpacity * vA < 0.0012) discard;
  float warp = sin(advect * 15.5 + seed * 15.0 + y * 2.0);
  float ridge = y - 0.10 * warp;
  float envelope = 1.0 - smoothstep(0.12, 0.97, abs(ridge));
  float coverage = uOpacity * vA * envelope * envelope;
  if (coverage < 0.0012) discard;
  float fibers = 0.5 + 0.5 * sin(ridge * 35.0 + advect * 8.0 + seed * 8.0);
  float fine = 0.5 + 0.5 * sin(ridge * 89.0 - advect * 19.0 + warp * 2.8);
  float packet = 0.52 + 0.30 * sin(advect * 27.0 + y * 3.1 + seed * 18.0)
                      + 0.18 * sin(advect * 51.0 - y * 4.0 + seed * 9.0);
  float density = (0.28 + 0.72 * fibers * fibers)
    * (0.45 + 0.55 * fine * fine) * (0.24 + 0.76 * packet);
  float limb = uPersp > 0.5
    ? length(cross(vView, uSunView)) / max(length(vView), 1e-5)
    : length(vView.xy - uSunView.xy);
  float alpha = coverage * density * smoothstep(0.99, 1.08, limb / uSunR);
  if (alpha < 0.0012) discard;
  gl_FragColor = vec4(vColor, alpha);
}
`,Rd=`
${Sd}
uniform float uDpr;
attribute vec3 aG; // source longitude, latitude, seed
void main(){
  float seed = aG.z;
  float pace = mix(0.68, 1.08, fract(seed * 7.91)) * mix(1.0, 1.6, smoothstep(0.32, 0.93, abs(aG.y)));
  float phase = fract(seed + uTravel * pace);
  float rMin = uSunR * 1.10;
  float radius = rMin * pow(uRvMax / rMin, phase);
  vec4 mv = modelViewMatrix * vec4(helioPosition(aG.xy, radius), 1.0);
  gl_Position = projectionMatrix * mv;
  vColor = helioColor(radius, seed);
  float life = smoothstep(0.0, 0.065, phase) * (1.0 - smoothstep(0.84, 1.0, phase));
  float grain = fract(seed * 17.77);
  float falloff = mix(1.0, 0.48, smoothstep(0.35, 1.0, phase));
  vA = uOpacity * life * falloff * mix(0.24, 1.0, grain * grain) * helioLimb(mv.xyz);
  gl_PointSize = max(1.0, uDpr * mix(0.78, 1.48, grain));
}
`,Ad=`
uniform float uOpacity;
uniform float uBox;
uniform vec3 uShift;
uniform vec3 uDir;
uniform float uTrail;
attribute vec4 aG;
attribute float aT;
varying vec3 vColor;
varying float vA;
void main(){
  vec3 head = (fract(aG.xyz - uShift) - 0.5) * uBox;
  vec3 p = head - uDir * aT * uTrail * uBox * (0.6 + aG.w);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  float d = length(head) / (0.5 * uBox);
  vColor = mix(vec3(0.96, 0.86, 0.68), vec3(0.68, 0.84, 0.98), aG.w);
  vA = uOpacity * (1.0 - aT) * smoothstep(1.0, 0.55, d) * smoothstep(0.02, 0.12, d) * (0.4 + 0.6 * aG.w);
}
`,Pd=`
uniform float uMaxR;
varying vec3 vWorldPos;
void main(){
  vec4 wp = modelMatrix * vec4(position * uMaxR, 1.0);
  vWorldPos = wp.xyz;
  vec4 clip = projectionMatrix * viewMatrix * wp;
  clip.z = min(clip.z, clip.w * 0.9992);
  gl_Position = clip;
}
`,Cd=`
${mx}
uniform vec3 uCenter;
uniform vec3 uCamPos;
uniform vec3 uViewDir;
uniform float uPersp;
uniform float uSunRadius;
uniform float uTime;
uniform float uOpacity;
uniform float uStorm;
uniform float uMaxR;
uniform float uGain;
varying vec3 vWorldPos;

vec4 sampleCoronaFast(vec3 relSun){
  float r = length(relSun);
  if (r <= 0.996 || r >= uMaxR) return vec4(0.0);

  float dr = max(r - 1.0, 0.0);
  float lr = log(max(r, 1.0001));
  vec3 uDir = relSun / max(r, 1e-6);

  float spin = -uTime * 0.020 + 0.14 * pow(dr, 0.68);
  float cs = cos(spin), sn = sin(spin);
  vec3 d0 = vec3(uDir.x * cs - uDir.z * sn, uDir.y, uDir.x * sn + uDir.z * cs);

  float curlEnv = 1.0 / pow(1.0 + 0.20 * dr, 0.74);
  float adv = lr * 0.95 - uTime * 0.095;
  vec3 qN = d0 * mix(2.4, 4.0, curlEnv) + vec3(0.0, adv * 0.42, 0.0);
  vec3 wVec = vec3(
    vnoise3(qN + vec3(2.3, 5.1, 1.7)) - 0.5,
    vnoise3(qN + vec3(7.9, 2.6, 4.8)) - 0.5,
    vnoise3(qN + vec3(3.4, 8.5, 6.2)) - 0.5
  );
  vec3 tang = wVec - d0 * dot(wVec, d0);
  vec3 foot = normalize(d0 + tang * (0.68 * curlEnv));

  float nLobe = vnoise3(d0 * 2.5 + vec3(0.4, -0.3, 1.1));
  float nMid  = vnoise3(foot * 11.0 + vec3(adv * 0.22, -adv * 0.18, 2.9));
  float cMid  = pow(clamp(1.0 - abs(nMid * 2.0 - 1.0), 0.0, 1.0), 2.6);
  float strands = smoothstep(0.28, 0.78, nLobe) * (0.12 + 0.88 * cMid);

  float rNorm = clamp((r - 1.0) / max(uMaxR - 1.0, 1.0), 0.0, 1.0);
  float outerTaper = pow(1.0 - rNorm, 2.55);
  float density = strands * pow(max(r, 1.0), -1.85) * outerTaper;

  vec3 col = mix(vec3(0.92, 0.82, 0.64), vec3(1.00, 0.90, 0.68), clamp(exp(-dr * 1.6), 0.0, 1.0));
  return vec4(col, density);
}

void main(){
  if (uSunRadius <= 1e-7 || uOpacity <= 0.002) discard;

  float shellWorld = uSunRadius * uMaxR;
  vec3 ro;
  vec3 rd;
  float t0;
  float t1;
  float sunDiscClear = 1.0;

  if (uPersp > 0.5) {
    ro = uCamPos - uCenter;
    rd = normalize(vWorldPos - uCamPos);
    float b = dot(ro, rd);
    float c = dot(ro, ro) - shellWorld * shellWorld;
    float disc = b * b - c;
    if (disc <= 0.0) discard;
    float sq = sqrt(disc);
    t0 = max(0.0, -b - sq);
    t1 = -b + sq;
    if (t1 <= t0) discard;
    if (b < 0.0) {
      float rPerp = length(ro - rd * b) / uSunRadius;
      sunDiscClear = smoothstep(0.992, 1.008, rPerp);
      if (rPerp < 0.992) discard;
    }
  } else {
    rd = normalize(uViewDir);
    vec3 relW = vWorldPos - uCenter;
    vec3 pPerp = relW - rd * dot(relW, rd);
    float b2 = dot(pPerp, pPerp);
    float R2 = shellWorld * shellWorld;
    if (b2 >= R2) discard;
    float sq = sqrt(R2 - b2);
    ro = pPerp;
    t0 = -sq;
    t1 = sq;
    float rPerp = sqrt(b2) / uSunRadius;
    sunDiscClear = smoothstep(0.992, 1.008, rPerp);
    if (rPerp < 0.992) discard;
  }
  if (sunDiscClear <= 0.001) discard;

  float tCA = clamp(-dot(ro, rd), t0, t1);
  float rCA = max(length(ro + rd * tCA), uSunRadius * 1.02);
  float span = min(rCA * 1.15, 0.42 * (t1 - t0));

  const float OFF4[4] = float[4](-0.68, -0.22, 0.22, 0.68);
  const float W4[4]   = float[4](0.18, 0.32, 0.32, 0.18);

  vec3 accumCol = vec3(0.0);
  float accumD = 0.0;
  for (int i = 0; i < 4; i++) {
    float tk = tCA + OFF4[i] * span;
    if (tk < t0 || tk > t1) continue;
    vec4 s = sampleCoronaFast((ro + rd * tk) / uSunRadius);
    accumCol += s.rgb * s.a * W4[i];
    accumD += s.a * W4[i];
  }

  if (accumD <= 1e-5) discard;
  vec3 col = accumCol / accumD;
  float alpha = min(accumD * sunDiscClear * uOpacity * uGain * 0.88, 0.55);
  if (alpha < 0.0016) discard;
  gl_FragColor = vec4(col, alpha);
}
`,Dd=`
${Hp}
uniform float uTime;
uniform float uOpacity;
uniform float uSize;
uniform float uDpr;
uniform vec3 uOrigin;
uniform vec3 uE1;
uniform vec3 uE2;
uniform vec3 uN;
uniform float uD;
uniform float uMu;
uniform float uWarp;
uniform float uAuScale;
uniform float uDepth;
uniform float uSheet;
attribute vec4 aQ;
varying vec3 vColor;
varying float vA;
vec3 ramp(float k){
  vec3 a = vec3(1.0, 0.82, 0.42), b = vec3(1.0, 0.58, 0.32), c = vec3(0.42, 0.66, 1.0), d = vec3(0.2, 0.27, 0.72);
  return k < 0.35 ? mix(a, b, k / 0.35) : k < 0.7 ? mix(b, c, (k - 0.35) / 0.35) : mix(c, d, (k - 0.7) / 0.3);
}
void main(){
  vec2 rel = aQ.xy - vec2(-uMu, 0.0);
  vec2 p2;
  if (uWarp > 0.5) { float r = length(rel); p2 = rel / max(r, 1e-5) * auToVis(r * uAuScale); }
  else p2 = rel * uD;
  bool sheet = aQ.z < -0.5;
  float lv = sheet ? -aQ.z - 1.0 : aQ.z;
  float h = sheet ? -uDepth * pow(1.0 - lv, 2.2) : 0.0;
  vec3 p = uOrigin + uE1 * p2.x + uE2 * p2.y + uN * h;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
  float sweep = pow(0.5 + 0.5 * sin(atan(aQ.y, aQ.x) * 6.0 - uTime * 0.7 + lv * 5.0), 6.0);
  vColor = ramp(lv) * (1.0 + sweep * 0.7);
  vA = uOpacity * (sheet ? 0.16 * uSheet : 0.62 + 0.9 * sweep) * (0.6 + 0.4 * aQ.w);
  gl_PointSize = max(1.0, uSize * uDpr * (sheet ? 0.8 : 1.0 + 0.4 * aQ.w));
}
`,Ld=`
uniform float uDpr;
uniform float uSize;
attribute float aOn;
varying float vOn;
void main(){
  vOn = aOn;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  gl_PointSize = uSize * uDpr * aOn;
}
`,Vd=`
uniform float uOpacity;
uniform float uTime;
varying float vOn;
void main(){
  if (vOn < 0.5) discard;
  vec2 d = gl_PointCoord - 0.5;
  float r = length(d) * 2.0;
  float ring = exp(-pow((r - 0.58) / 0.1, 2.0)) * (0.75 + 0.25 * sin(uTime * 2.2));
  float dotc = exp(-r * r * 26.0);
  float cross = (exp(-pow(d.x * 26.0, 2.0)) + exp(-pow(d.y * 26.0, 2.0))) * step(r, 0.95) * 0.35;
  float a = uOpacity * (ring * 0.85 + dotc + cross);
  if (a < 0.01) discard;
  gl_FragColor = vec4(vec3(1.0, 0.9, 0.66), a);
}
`,Hd=`
uniform vec2 uPx;
uniform vec2 uOffset;
uniform vec2 uViewport;
varying vec2 vUv;
void main(){
  vUv = uv;
  vec4 clip = projectionMatrix * modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
  vec2 shift = (uOffset + position.xy * uPx) * 2.0 / uViewport;
  clip.xy += shift * clip.w;
  gl_Position = clip;
}
`,Od=`
uniform sampler2D uMap;
uniform float uOpacity;
varying vec2 vUv;
void main(){
  vec4 t = texture2D(uMap, vUv);
  float a = t.a * uOpacity;
  if (a < 0.01) discard;
  gl_FragColor = vec4(t.rgb, a);
}
`;var fx=`
float sst(float e0, float e1, float x){ float t = clamp((x - e0) / (e1 - e0), 0.0, 1.0); return t * t * (3.0 - 2.0 * t); }
`,Ga=t=>fx+t.replace(/\bsmoothstep\(/g,"sst("),mt=(t,e,o,r=Qe)=>new F({vertexShader:Ga(t),fragmentShader:Ga(e),uniforms:o,transparent:!0,depthWrite:!1,depthTest:!0,blending:$,side:r}),Uo=()=>{let t=Math.max(1e-6,W()),e=W();return Math.sqrt(-2*Math.log(t))*Math.cos(2*Math.PI*e)};function px(t=28,e=18){let o=new Zi(1,t,e);return o.boundingSphere=new Xa(new M,1e7),o}function p8(t,e,o){if(t.isOrthographicCamera){let n=t;return e*n.zoom/Math.max(1e-6,n.top-n.bottom)}let r=t,i=Math.max(1e-9,r.position.distanceTo(o));return e/(2*i*Math.tan(L.degToRad(r.fov*.5)))}var Bd=new Be,Go=new M,Pr=new M,Fd=new M;function d8(t,e,o){return Go.copy(t).normalize(),Pr.copy(e).addScaledVector(Go,-e.dot(Go)),Pr.lengthSq()<1e-8&&Pr.set(0,0,1).addScaledVector(Go,-Go.z),Pr.normalize(),Fd.crossVectors(Go,Pr),Bd.makeBasis(Go,Pr,Fd),o.setFromRotationMatrix(Bd)}var Ia=null;function Ui(t){(!Ia||Ia.count<t)&&(Ia=new ie(new Float32Array(Math.max(t,8e4)*3),3));let e=new Ae;return e.setAttribute("position",Ia),e.setDrawRange(0,t),e}var kd=new M,Nd=new M(0,0,-1),zd=class{group=new Yi;def;shared;parts=[];mag=new qi;m4=new Be;tilt=new Be;constructor(e,o){this.def=e,this.group.name=`science-field-${e.id}`;let r=o.scale??1;this.shared={uTime:{value:0},uR0:{value:e.standoff},uR0Nom:{value:e.standoff},uUvp:{value:1/e.standoff},uSceneR0:{value:1},uAlphaMP:{value:.58},uShock:{value:e.shock},uTail:{value:o.tail},uMag:{value:this.mag},uDpr:{value:1}};let i=n=>Math.round(n*r);this.addBowScatter(e,i(e.induced?9e3:15e3)),this.addShells(e,i(e.induced?12e3:24e3)),(!e.induced||e.id==="mars")&&this.addLines(e,i(e.id==="mars"?115:130)),e.belts.length&&this.addBelts(e,i(18e3)),this.addFlow(i(e.induced?430:700))}uniforms(e){let o={...this.shared};for(let[r,i]of Object.entries(e))o[r]={value:i};return o}push(e,o,r,i,n,a,s){o.frustumCulled=!1,o.renderOrder=e==="bowSilk"?1:3,this.group.add(o),this.parts.push({key:e,obj:o,mat:r,count:i,perVertex:n,base:a,k:s})}addBowScatter(e,o){let r=mt(Ed,Ar,this.uniforms({uOpacity:0,uFlowSpeed:.045,uSize:1.1,uSeed:239+e.id.length*47}));this.push("bowSilk",new lo(Ui(o),r),r,o,1,1.54,0)}addShells(e,o){let r=this.shared.uTail.value<5?-.82:-.93,i=mt(gd,Ar,this.uniforms({uOpacity:0,uSize:.78,uFlow:.016,uCmin:r,uInduced:e.induced?1:0,uSeed:17+e.id.length*13}));this.push("shells",new lo(Ui(o),i),i,o,1,1.85,1.2)}addLines(e,o){let r=e.id==="mars"?Lp(e.standoff,.5,o,29+e.id.length*7):Dp(e.standoff,.58,o,29+e.id.length*7);to(101+e.id.length);let i=[],n=[],a=2;for(let u of r){let c=u.closed?Math.min(1,u.apex/(e.standoff*3)):-1;for(let m=0;m<a;m++){let f=m===0?1:.42,h=Uo(),p=Uo(),g=Uo(),d=W(),v=0,x=u.pts,y=x.length/3,T=y>600?4:y>260?2:1,S=0,w=0,b=0,E=!1;for(let R=0;R<y;R+=T){let C=x[R*3],O=x[R*3+1],G=x[R*3+2],k=Math.hypot(C,O,G),B=m===0?0:.012*Math.max(0,k-1),Q=C+h*B,pe=O+p*B,z=G+g*B;if(E){let U=Math.hypot(Q-S,pe-w,z-b);i.push(S,w,b,Q,pe,z),n.push(v,c,f,d,v+U,c,f,d),v+=U}S=Q,w=pe,b=z,E=!0}}}let s=new Ae;s.setAttribute("position",new Ze(i,3)),s.setAttribute("aL",new Ze(n,4));let l=mt(xd,yd,this.uniforms({uOpacity:0,uSize:1}));this.push("lines",new Qi(s,l),l,i.length/3,1,.28,0)}addBelts(e,o){let r={p:0,e:1,torus:2},i=[0,1,2].map(s=>{let l=e.belts[s];return l?new Ka(l.peak,l.width,l.weight,r[l.species]):new Ka}),n=[0,1,2].map(s=>new M(...e.belts[s]?.color??[0,0,0])),a=mt(bd,Ar,this.uniforms({uOpacity:0,uSize:.84,uStorm:0,uBeltA:i,uBeltC:n,uBeltN:e.belts.length,uSeed:57+e.id.length*3}));this.push("belts",new lo(Ui(o),a),a,o,1,.55,.35)}addFlow(e){to(77);let o=12,r=e*o,i=new Float32Array(r*2*4);for(let s=0;s<e;s++){let l=.2+4.3*Math.pow(W(),1.28),u=W()*Math.PI*2,c=W();for(let m=0;m<o;m++){let f=m/o,h=(m+1)/o,p=(s*o+m)*8;i[p+0]=l,i[p+1]=u,i[p+2]=f,i[p+3]=c,i[p+4]=l,i[p+5]=u,i[p+6]=h,i[p+7]=c}}let n=new Ae;n.setAttribute("position",new ie(new Float32Array(r*6),3)),n.setAttribute("aW",new ie(i,4)),n.boundingSphere=new Xa(new M,1e6);let a=mt(Td,Ql,this.uniforms({uOpacity:0,uSize:1,uFlowSpeed:.16}));this.push("flow",new Qi(n,a),a,e,o*2,1.32,0)}update(e){let o=this.def;this.group.position.copy(e.position),this.group.quaternion.copy(e.quaternion);let r=this.shared,i=e.rpScene/Math.max(e.sceneR0,1e-9);r.uTime.value=e.time,r.uR0.value=e.r0,r.uUvp.value=i,r.uSceneR0.value=e.sceneR0,r.uAlphaMP.value=o.id==="earth"?e.alpha:o.induced?.5:.58,r.uDpr.value=e.dpr,this.tilt.makeRotationZ(L.degToRad(o.dipoleTilt)),this.m4.makeRotationY(e.spin).multiply(this.tilt),this.mag.setFromMatrix4(this.m4);let n=e.pxR0<8;if(this.group.visible=!n,n)return;let a=L.clamp(e.pxR0/150,.18,1)*e.density;for(let s of this.parts){let l=e.weights[s.key]*(s.key==="lines"&&!e.lines?0:1);if(s.key!=="bowSilk"){let u=l>.004;if(s.obj.visible=u,!u)continue;let c=Math.max(1,Math.floor(s.count*(s.key==="lines"?1:a)));s.obj.geometry.setDrawRange(0,c*s.perVertex);let m=s.k>0?L.clamp(e.pxR0*e.pxR0*s.k/c,.12,1.05):s.key==="flow"?L.clamp((e.pxR0-20)/90,0,1):L.clamp(e.pxR0/120,.32,1.1);s.mat.uniforms.uOpacity.value=s.base*l*e.opacity*m}else{let u=L.smoothstep(e.pxR0,16,72),c=1-L.smoothstep(e.pxR0,480,820),m=u*c,f=s.base*l*e.opacity*m;if(s.mat.uniforms.uOpacity.value=f,s.obj.visible=f>.004,!s.obj.visible)continue;s.obj.geometry.setDrawRange(0,Math.floor(s.count*a)),s.mat.uniforms.uFlowSpeed.value=.045*e.windFactor}s.key==="belts"&&(s.mat.uniforms.uStorm.value=e.storm),s.key==="flow"&&(s.mat.uniforms.uFlowSpeed.value=.16*e.windFactor),s.key==="shells"&&(s.mat.uniforms.uFlow.value=.015*e.windFactor),(s.key==="belts"||s.key==="shells")&&(s.mat.uniforms.uSize.value=s.key==="belts"?.82+Math.min(.26,e.pxR0/950):.96+Math.min(.3,e.pxR0/1e3))}}dispose(){for(let e of this.parts)e.obj.geometry.dispose(),e.mat.dispose();this.group.clear()}},Id=class{mesh;mat;constructor(e=8.5){let o=px(28,18);this.mat=mt(Pd,Cd,{uCenter:{value:new M},uCamPos:{value:new M},uViewDir:{value:new M(0,0,-1)},uPersp:{value:0},uSunRadius:{value:1},uTime:{value:0},uOpacity:{value:0},uStorm:{value:0},uMaxR:{value:e},uGain:{value:1}},Ua),this.mesh=new Ht(o,this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=1,this.mesh.name="science-field-corona"}update(e){let o=this.mat.uniforms;this.mesh.position.copy(e.center),this.mesh.scale.setScalar(Math.max(e.radius,1e-6)),o.uCenter.value.copy(e.center),o.uSunRadius.value=e.radius,o.uTime.value=e.time,o.uOpacity.value=e.opacity,o.uStorm.value=e.storm,o.uGain.value=e.gain??1,e.maxR!==void 0&&(o.uMaxR.value=e.maxR),e.camera&&(e.camera.getWorldPosition(kd),e.camera.getWorldDirection(Nd),o.uCamPos.value.copy(kd),o.uViewDir.value.copy(Nd),o.uPersp.value=e.camera.isPerspectiveCamera?1:0),this.mesh.visible=e.opacity>.004}dispose(){this.mesh.geometry.dispose(),this.mat.dispose()}},h8=new M,v8=new M;var Wa=[[.2,-.32,.34,.3],[.78,.15,.22,1.1],[1.78,-.05,.38,-.4],[2.54,.31,.27,.84],[3.13,-.15,.41,1.36],[3.93,.04,.35,-.8],[4.68,-.4,.31,.35],[5.72,.21,.29,-1.36],[.58,.93,.16,.95],[2.42,-.92,.17,-.48],[4.41,.98,.12,.7],[5.12,-1.02,.14,-1.1]],Wd=class{obj=new Yi;dustCount=1e4;near;far;dust;shared={uTime:{value:0},uTravel:{value:0},uSunR:{value:1},uRvMax:{value:520},uSpiralUnit:{value:80},uWindKms:{value:360},uPersp:{value:1},uSunView:{value:new M}};constructor(){this.near=this.makeSheets(!0),this.far=this.makeSheets(!1);let e=new Float32Array(this.dustCount*3);to(4242);for(let r=0;r<this.dustCount;r++){let[i,n,a,s]=Wa[r%Wa.length],l=W()<.27,u=Uo()*a*.62;e.set([l?W()*Math.PI*2:i+Math.cos(s)*u+Uo()*.052,l?Uo()*.52:n+Math.sin(s)*u+Uo()*.064,W()],r*3)}let o=Ui(this.dustCount);o.setAttribute("aG",new ie(e,3)),this.dust=new lo(o,mt(Rd,Ar,{...this.shared,uOpacity:{value:0},uDpr:{value:1}})),this.dust.frustumCulled=!1,this.dust.renderOrder=2,this.obj.name="science-field-wind",this.obj.add(this.near,this.far,this.dust)}makeSheets(e){let o=e?48:84,r=8,i=r+1,n=(o+1)*i,a=e?Wa:Wa.filter((h,p)=>p<8&&p!==1&&p!==7),s=a.length*n,l=Ui(s),u=new Float32Array(s*4),c=new Float32Array(s*4),m=new Uint16Array(a.length*o*r*6);a.forEach(([h,p,g,d],v)=>{let x=.08+v*.61803398875%.84,y=12+13*x;for(let T=0;T<=o;T++)for(let S=0;S<=r;S++){let w=v*n+T*i+S;if(u.set([h,p,g*(e?1:1.25),d],w*4),c.set([T/o,S/r*2-1,x,y],w*4),T<o&&S<r){let b=(v*o*r+T*r+S)*6;m.set([w,w+i,w+1,w+1,w+i,w+i+1],b)}}}),l.setAttribute("aSource",new ie(u,4)),l.setAttribute("aFlow",new ie(c,4)),l.setIndex(new ie(m,1)),l.setDrawRange(0,m.length);let f=new Ht(l,mt(wd,Md,{...this.shared,uOpacity:{value:0},uInner:{value:e?1:0}}));return f.material.forceSinglePass=!0,f.frustumCulled=!1,f.renderOrder=2,f}update(e){if(this.obj.visible=e.opacity>.004,!this.obj.visible)return;let o=this.shared;o.uTime.value=e.time,o.uTravel.value+=e.dt*.052*(e.windKms/400),o.uSunR.value=e.sunRadius,o.uRvMax.value=e.rvMax,o.uSpiralUnit.value=e.spiralUnit,o.uWindKms.value=e.windKms,o.uPersp.value=e.camera.isPerspectiveCamera?1:0,o.uSunView.value.setFromMatrixPosition(e.camera.matrixWorldInverse);let r=L.smoothstep(e.sunPx,.8,14),i=L.smoothstep(e.sunPx,26,110),n=L.clamp(e.density,.25,1),a=e.opacity*r*e.proximity*(.89+.52*n),s=e.opacity*e.proximity*(.14+.25*n)*(1-.91*i);this.near.visible=a>.004,this.far.visible=s>.004,this.near.material.uniforms.uOpacity.value=a,this.far.material.uniforms.uOpacity.value=s,this.dust.geometry.setDrawRange(0,Math.floor(this.dustCount*n*(.4+.6*e.proximity))),this.dust.material.uniforms.uOpacity.value=e.opacity*.73*e.proximity,this.dust.material.uniforms.uDpr.value=e.dpr}dispose(){for(let e of[this.near,this.far,this.dust])e.geometry.dispose(),e.material.dispose();this.obj.clear()}},Gd=class{obj;mat;count;constructor(e){this.count=e,to(9001);let o=new Float32Array(e*8),r=new Float32Array(e*2);for(let n=0;n<e;n++){let a=[W(),W(),W(),W()];o.set(a,n*8),o.set(a,n*8+4),r[n*2]=0,r[n*2+1]=1}let i=new Ae;i.setAttribute("position",new ie(new Float32Array(e*6),3)),i.setAttribute("aG",new ie(o,4)),i.setAttribute("aT",new ie(r,1)),this.mat=mt(Ad,Ql,{uOpacity:{value:0},uBox:{value:1},uShift:{value:new M},uDir:{value:new M(1,0,0)},uTrail:{value:.018}}),this.obj=new Qi(i,this.mat),this.obj.frustumCulled=!1,this.obj.name="science-field-local-wind"}update(e){let o=this.mat.uniforms;o.uOpacity.value=e.opacity,o.uBox.value=e.box,o.uShift.value.copy(e.shift),o.uDir.value.copy(e.dir),this.obj.geometry.setDrawRange(0,Math.floor(this.count*e.density)*2),this.obj.visible=e.opacity>.004}dispose(){this.obj.geometry.dispose(),this.mat.dispose()}},Zl=class{mesh;mat;tex;constructor(e,o={}){let r=(o.size??11)*2,i=document.createElement("canvas"),n=i.getContext("2d");n.font=`500 ${r}px "IBM Plex Mono", ui-monospace, monospace`;let a=Math.ceil(n.measureText(e).width+r*.6),s=Math.ceil(r*1.5);i.width=a,i.height=s,n.font=`500 ${r}px "IBM Plex Mono", ui-monospace, monospace`,n.textBaseline="middle",n.shadowColor="rgba(0,0,0,0.9)",n.shadowBlur=r*.35,n.fillStyle=o.color??"#ffe2b0",n.fillText(e,r*.3,s/2),this.tex=new _a(i),this.tex.colorSpace=so,this.mat=new F({vertexShader:Hd,fragmentShader:Od,uniforms:{uMap:{value:this.tex},uOpacity:{value:0},uPx:{value:new X(a/2,s/2)},uOffset:{value:new X(...o.offset??[a/4+10,10])},uViewport:{value:new X(1,1)}},transparent:!0,depthWrite:!1,depthTest:!1});let l=new xu(1,1);this.mesh=new Ht(l,this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=10}set(e,o,r){this.mesh.position.copy(e),this.mat.uniforms.uOpacity.value=o,this.mat.uniforms.uViewport.value.copy(r),this.mesh.visible=o>.01}dispose(){this.mesh.geometry.dispose(),this.mat.dispose(),this.tex.dispose()}},Ud=class{group=new Yi;mu;warp;mat;points;markers;markerMat;labels;lagrange;lagrangeScene=[0,1,2,3,4].map(()=>new M);count;constructor(e,o={}){this.mu=e,this.warp=!!o.warp;let r=o.ext??1.55,i=Vp(e,380,r);this.lagrange=i.lagrange,to(o.seed??314);let n=o.count??22e3,a=0,s=[];for(let v=0;v<i.segs.length;v+=4){let x=Math.hypot(i.segs[v+2]-i.segs[v],i.segs[v+3]-i.segs[v+1]);s.push(x),a+=x}let l=o.sheet??7e3,u=[],c=n/Math.max(a,1e-6),m=0;for(let v=0;v<s.length;v++){m+=s[v]*c;let x=i.segLevel[v];for(;m>=1;){m-=1;let y=W(),T=i.segs[v*4]+(i.segs[v*4+2]-i.segs[v*4])*y,S=i.segs[v*4+1]+(i.segs[v*4+3]-i.segs[v*4+1])*y,w=.0035;u.push(T+(W()-.5)*w,S+(W()-.5)*w,x,W())}}let f=i.omegaL[3],h=i.omegaL[0];for(let v=0;v<l;v++){let x=Math.sqrt(W())*r*.98,y=W()*Math.PI*2,T=x*Math.cos(y),S=x*Math.sin(y),w=La(T,S,e),b=L.clamp((w-f)/(h*1.6-f),0,1);u.push(T,S,-1-(1-b),W())}let p=u.length/4;for(let v=p-1;v>0;v--){let x=Math.floor(W()*(v+1));for(let y=0;y<4;y++){let T=u[v*4+y];u[v*4+y]=u[x*4+y],u[x*4+y]=T}}this.count=p;let g=new Ae;g.setAttribute("position",new ie(new Float32Array(p*3),3)),g.setAttribute("aQ",new Ze(u,4)),this.mat=mt(Dd,Ar,{uTime:{value:0},uOpacity:{value:0},uSize:{value:1.35},uDpr:{value:1},uOrigin:{value:new M},uE1:{value:new M(1,0,0)},uE2:{value:new M(0,1,0)},uN:{value:new M(0,0,1)},uD:{value:1},uMu:{value:e},uWarp:{value:this.warp?1:0},uAuScale:{value:1},uDepth:{value:0},uSheet:{value:1}}),this.points=new lo(g,this.mat),this.points.frustumCulled=!1,this.points.renderOrder=3,this.group.add(this.points);let d=new Ae;d.setAttribute("position",new ie(new Float32Array(15),3)),d.setAttribute("aOn",new ie(new Float32Array([1,1,1,1,1]),1)),this.markerMat=new F({vertexShader:Ga(Ld),fragmentShader:Ga(Vd),uniforms:{uDpr:{value:1},uSize:{value:18},uOpacity:{value:0},uTime:{value:0}},transparent:!0,depthWrite:!1,depthTest:!1,blending:$}),this.markers=new lo(d,this.markerMat),this.markers.frustumCulled=!1,this.markers.renderOrder=9,this.group.add(this.markers),this.labels=(o.labels??["L1","L2","L3","L4","L5"]).map(v=>new Zl(v));for(let v of this.labels)v.mesh.userData.sceneLayer=!0,this.group.add(v.mesh)}map(e,o,r,i,n){let a=e+this.mu,s=o;if(this.warp&&n){let l=Math.hypot(a,s)||1e-9,u=n(l*r.distance);a=a/l*u,s=s/l*u}else a*=r.distance,s*=r.distance;return i.copy(r.origin).addScaledVector(r.e1,a).addScaledVector(r.e2,s)}update(e,o,r=[1,1,1,1,1]){let i=this.mat.uniforms;i.uTime.value=e.time,i.uOpacity.value=e.opacity,i.uDpr.value=e.dpr,i.uOrigin.value.copy(e.origin),i.uE1.value.copy(e.e1),i.uE2.value.copy(e.e2),i.uN.value.copy(e.n),i.uD.value=e.distance,i.uAuScale.value=e.distance,i.uDepth.value=e.depth,i.uSheet.value=e.sheet,i.uSize.value=1.25;let n=e.opacity>.004;if(this.group.visible=n,!n)return;this.points.geometry.setDrawRange(0,this.count);let a=this.markers.geometry.getAttribute("position"),s=this.markers.geometry.getAttribute("aOn");this.lagrange.forEach(([l,u],c)=>{this.map(l,u,e,this.lagrangeScene[c],o),a.setXYZ(c,this.lagrangeScene[c].x,this.lagrangeScene[c].y,this.lagrangeScene[c].z),s.setX(c,r[c]),this.labels[c].set(this.lagrangeScene[c],Math.min(1,e.opacity*1.6)*r[c],e.viewport)}),a.needsUpdate=!0,s.needsUpdate=!0,this.markerMat.uniforms.uOpacity.value=Math.min(1,e.opacity*1.4),this.markerMat.uniforms.uDpr.value=e.dpr,this.markerMat.uniforms.uTime.value=e.time}dispose(){this.points.geometry.dispose(),this.mat.dispose(),this.markers.geometry.dispose(),this.markerMat.dispose();for(let e of this.labels)e.dispose();this.group.clear()}};export{Ft as a,kt as b,Ce as c,Kd as d,gx as e,xx as f,yx as g,bx as h,Tx as i,Ex as j,Lv as k,Hv as l,og as m,mg as n,wp as o,uh as p,Zx as q,Jx as r,$x as s,Br as t,Mx as u,Rx as v,Ax as w,Nt as x,Px as y,Cx as z,Lx as A,tn as B,Yd as C,be as D,zt as E,ke as F,os as G,qx as H,mh as I,iy as J,ny as K,ay as L,fo as M,Uu as N,ju as O,Ku as P,_u as Q,od as R,Xl as S,rd as T,id as U,Pt as V,Rp as W,Cp as X,yg as Y,NV as Z,zV as _,Np as $,qV as aa,YV as ba,Gp as ca,iH as da,nH as ea,aH as fa,zo as ga,fH as ha,pH as ia,Yp as ja,Qp as ka,dH as la,hH as ma,vH as na,Fa as oa,ed as pa,Ba as qa,nd as ra,ad as sa,sd as ta,ld as ua,NH as va,Qg as wa,Zg as xa,aO as ya,uO as za,cO as Aa,gO as Ba,MO as Ca,BO as Da,WO as Ea,GO as Fa,ka as Ga,vd as Ha,p8 as Ia,d8 as Ja,zd as Ka,Id as La,Wd as Ma,Gd as Na,Ud as Oa,s8 as Pa};
