import{a as e,i as t,n,o as r,r as i,s as a}from"./boot-D6PBKpvS.js";new r;function o(e,t){let n=e.onBeforeCompile;e.onBeforeCompile=(r,i)=>{n.call(e,r,i),r.fragmentShader=r.fragmentShader.replace(`#include <aomap_fragment>`,`#include <aomap_fragment>\nreflectedLight.indirectDiffuse *= ${t.toFixed(3)};\nreflectedLight.indirectSpecular *= ${t.toFixed(3)};`)};let r=e.customProgramCacheKey.bind(e);return e.customProgramCacheKey=()=>`${r()}|v2occ${t}`,e}var s={color:`#8a0618`,roughness:.28,metalness:.55,baseDirect:.3,specularIntensity:.1,clearcoatRoughness:.045,headlinerY:1.16,headliner:`#3e342c`,ccEnv:1.3};function c(e){let n=new t({name:`fiat500v2.paint`,color:e,roughness:s.roughness,metalness:s.metalness,clearcoat:1,clearcoatRoughness:s.clearcoatRoughness,specularIntensity:s.specularIntensity,side:2}),r=new i(s.headliner),a={value:s.ccEnv};return n.userData.ccEnv=a,n.userData.headliner=r,n.onBeforeCompile=e=>{e.uniforms.uHeadliner={value:r},e.uniforms.uCcEnv=a,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying float vF5Y;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vF5Y = position.y;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vF5Y;
uniform vec3 uHeadliner;
uniform float uCcEnv;`).replace(`#include <color_fragment>`,`#include <color_fragment>
        if (!gl_FrontFacing) diffuseColor.rgb = vF5Y > ${s.headlinerY.toFixed(3)} ? uHeadliner : diffuseColor.rgb * 0.42;`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
if (!gl_FrontFacing) roughnessFactor = 0.7;`).replace(`#include <lights_physical_fragment>`,`#include <lights_physical_fragment>
if (!gl_FrontFacing) { material.clearcoat = 0.0; material.specularF90 *= 0.2; }`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>\nif (gl_FrontFacing) reflectedLight.directSpecular *= ${s.baseDirect.toFixed(3)};`).replace(`#include <aomap_fragment>`,`#include <aomap_fragment>
        if (!gl_FrontFacing) { reflectedLight.indirectDiffuse *= 0.3; reflectedLight.indirectSpecular *= 0.1; }
        #ifdef USE_CLEARCOAT
        if (gl_FrontFacing) clearcoatSpecularIndirect *= uCcEnv;
        #endif`)},n.customProgramCacheKey=()=>`fiat500v2-paint4`,n}function l(e,t,n){let r=e.onBeforeCompile;e.onBeforeCompile=(i,a)=>{r.call(e,i,a),i.vertexShader=i.vertexShader.replace(`#include <common>`,`#include <common>
varying float vF5Rel;`).replace(`#include <project_vertex>`,`#include <project_vertex>
        {
          vec3 hubW = (modelMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
          float sc = length(modelMatrix[0].xyz);
          vF5Rel = ((modelMatrix * vec4(transformed, 1.0)).y - hubW.y) / (${f.toFixed(3)} * sc);
        }`),i.fragmentShader=i.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vF5Rel;`).replace(`#include <aomap_fragment>`,`#include <aomap_fragment>
        {
          float occ = mix(1.0, ${t.toFixed(3)}, smoothstep(0.15, 1.0, vF5Rel)) * mix(1.0, ${n.toFixed(3)}, smoothstep(-0.2, -1.0, vF5Rel));
          reflectedLight.indirectDiffuse *= occ;
          reflectedLight.indirectSpecular *= occ;
        }`)};let i=e.customProgramCacheKey.bind(e);return e.customProgramCacheKey=()=>`${i()}|v2wocc${t}|${n}`,e}function u(e,t){let n=e.onBeforeCompile,r=t.tint??[1,1,1],i=e=>e.toFixed(4);e.onBeforeCompile=(a,o)=>{n.call(e,a,o),a.fragmentShader=a.fragmentShader.replace(`#include <aomap_fragment>`,`#include <aomap_fragment>
      {
        const vec3 W = vec3(0.2126, 0.7152, 0.0722);
        vec3 tint = vec3(${i(r[0])}, ${i(r[1])}, ${i(r[2])});
        float ls = dot(reflectedLight.indirectSpecular, W);
        reflectedLight.indirectSpecular = mix(reflectedLight.indirectSpecular, ls * tint, ${i(t.spec)}) * ${i(t.gain??1)};
        float ld = dot(reflectedLight.indirectDiffuse, W);
        reflectedLight.indirectDiffuse = mix(reflectedLight.indirectDiffuse, ld * tint, ${i(t.diff??0)});
      }`),(t.direct??0)>0&&(a.fragmentShader=a.fragmentShader.replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
        {
          const vec3 W2 = vec3(0.2126, 0.7152, 0.0722);
          reflectedLight.directSpecular = mix(reflectedLight.directSpecular, vec3(dot(reflectedLight.directSpecular, W2)), ${i(t.direct??0)});
          reflectedLight.directDiffuse = mix(reflectedLight.directDiffuse, vec3(dot(reflectedLight.directDiffuse, W2)), ${i((t.direct??0)*(t.diff??0))});
        }`))};let a=e.customProgramCacheKey.bind(e);return e.customProgramCacheKey=()=>`${a()}|v2neutral${t.spec}|${t.diff}|${r.join(`,`)}|${t.gain}|${t.direct}`,e}var d={chrome:{spec:.7,tint:[.98,.99,1.02],gain:2.4,direct:.5},whitewall:{spec:.6,diff:.55,tint:[1,.98,.95],direct:.45},tyre:{spec:.85,diff:.85,direct:.6}},f=.265;function p(e,n,r){let i=new t({name:e,color:n,roughness:.02,metalness:0,transparent:!0,opacity:r,depthWrite:!1,side:2,specularIntensity:1,ior:1.52});return i.blending=5,i.blendEquation=100,i.blendSrc=201,i.blendDst=205,i.blendSrcAlpha=201,i.blendDstAlpha=205,i.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,`#include <opaque_fragment>
      {
        float nv = saturate(dot(geometryNormal, geometryViewDir));
        float fres = pow(1.0 - nv, 5.0);
        float a = mix(diffuseColor.a, 1.0, fres * 0.85);
        gl_FragColor = vec4(outgoingLight - totalDiffuse * (1.0 - diffuseColor.a), a);
      }`)},i.customProgramCacheKey=()=>`fiat500v2-glass-${e}`,i}function m(e){let n=new t({name:`fiat500v2.badge`,map:e,roughness:.22,metalness:0,clearcoat:.8,clearcoatRoughness:.05});return n.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <metalnessmap_fragment>`,`#include <metalnessmap_fragment>
      {
        vec3 bc = texture2D(map, vMapUv).rgb;
        float mt = smoothstep(0.3, 0.75, 0.5 * (bc.g + bc.b) / max(bc.r, 1e-3));
        metalnessFactor = 0.7 * mt;
        roughnessFactor = mix(roughnessFactor, 0.25, mt);
      }`)},n.customProgramCacheKey=()=>`fiat500v2-badge`,n}function h(e){let t=e.onBeforeCompile;return e.onBeforeCompile=(n,r)=>{t.call(e,n,r),n.fragmentShader=n.fragmentShader.replace(`#include <emissivemap_fragment>`,`#ifdef USE_EMISSIVEMAP
      {
        float er = length(vEmissiveMapUv - 0.5) * 2.0;
        float plate = (1.0 - smoothstep(0.8, 0.98, er)) * (1.0 - 0.45 * er * er);
        vec3 tint = mix(vec3(1.0, 0.72, 0.42), vec3(1.0), 1.0 - smoothstep(0.35, 0.9, er));
        // fluted lens: the glow breaks into bright vertical flutes (lens-normal.png drives the streaks)
        float flute = 0.75 + 0.25 * sin(vEmissiveMapUv.x * 150.0);
        totalEmissiveRadiance *= (0.5 * plate * tint + 0.6 * texture2D(emissiveMap, vEmissiveMapUv).rgb) * flute;
      }
      #endif`)},e.customProgramCacheKey=()=>`fiat500v2-lens-lit`,e}var g={color:`#c4c8cc`,roughness:.06},_={color:`#080808`,roughness:.7,tread:1.35},v={color:`#efebe2`,roughness:.38},y={tint:`#1a2321`,alpha:.16,env:3.5};function b(r,f=`paint`){let b=e=>new t(e),x=t=>new e(t),S=h(Object.assign(p(`fiat500v2.lens`,`#fff1d8`,.07),{normalMap:r.lens,normalScale:new a(1.1,1.1),emissive:new i(`#ffbe5c`),emissiveMap:r.glow,emissiveIntensity:0,side:0})),C={paint:c(s.color),under:x({name:`fiat500v2.under`,color:`#121010`,roughness:.85,metalness:.1}),chrome:u(x({name:`fiat500v2.chrome`,color:g.color,metalness:1,roughness:g.roughness}),d.chrome),chromeSatin:u(x({name:`fiat500v2.chromeSatin`,color:`#a9acb0`,metalness:1,roughness:.3}),d.chrome),glass:f===`clay`?p(`fiat500v2.glass`,`#0b0d0d`,.16):p(`fiat500v2.glass`,y.tint,y.alpha),seal:x({name:`fiat500v2.seal`,color:`#0c0b0b`,roughness:.5}),gap:x({name:`fiat500v2.gap`,color:`#0d0303`,roughness:.65}),tyre:u(l(x({name:`fiat500v2.tyre`,color:_.color,roughness:_.roughness,normalMap:r.tread,normalScale:new a(_.tread,_.tread)}),.5,.55),d.tyre),whitewall:u(l(x({name:`fiat500v2.whitewall`,color:v.color,roughness:v.roughness}),.45,.6),d.whitewall),rimPolished:u(l(x({name:`fiat500v2.rimPolished`,color:g.color,metalness:1,roughness:.1}),.65,.8),d.chrome),rimPainted:l(x({name:`fiat500v2.rimPainted`,color:`#1d1b1a`,metalness:.3,roughness:.55,side:2}),.6,.7),hubcap:u(l(x({name:`fiat500v2.hubcap`,color:g.color,metalness:1,roughness:.05}),.7,.8),d.chrome),enamel:b({name:`fiat500v2.enamel`,color:`#a3120e`,roughness:.25,clearcoat:1,clearcoatRoughness:.05}),drum:x({name:`fiat500v2.drum`,color:`#1a1918`,metalness:.5,roughness:.6}),wheelhouse:x({name:`fiat500v2.wheelhouse`,color:`#0b0a09`,roughness:.9,side:2}),lens:S,reflector:x({name:`fiat500v2.reflector`,color:`#e8e2d8`,metalness:1,roughness:.18,emissive:new i(`#ffb84e`),emissiveMap:r.glow,emissiveIntensity:0}),bulb:x({name:`fiat500v2.bulb`,color:`#fff4e0`,emissive:new i(`#ffd08a`),emissiveIntensity:0,roughness:.2}),amber:b({name:`fiat500v2.amber`,color:`#e07a12`,roughness:.15,clearcoat:1,clearcoatRoughness:.04,emissive:new i(`#ff8a1e`),emissiveIntensity:.12}),tailRed:b({name:`fiat500v2.tailRed`,color:`#8e0b0b`,roughness:.12,clearcoat:1,clearcoatRoughness:.04,emissive:new i(`#ff2010`),emissiveIntensity:.08}),badge:m(r.badge),canvas:b({name:`fiat500v2.canvas`,color:`#0e0d0d`,roughness:.88,sheen:.5,sheenColor:new i(`#2e2c2b`),sheenRoughness:.55,normalMap:r.weave,normalScale:new a(.35,.35)}),vinyl:o(b({name:`fiat500v2.vinyl`,color:`#6e5e4a`,roughness:.5,sheen:.4,sheenColor:new i(`#f0e2c8`),sheenRoughness:.5,clearcoat:.2,clearcoatRoughness:.35}),.35),piping:o(x({name:`fiat500v2.piping`,color:`#8c7a60`,roughness:.45}),.35),ivory:o(b({name:`fiat500v2.ivory`,color:`#cfc3ab`,roughness:.22,clearcoat:.8,clearcoatRoughness:.08}),.55),carpet:o(x({name:`fiat500v2.carpet`,color:`#1b1210`,roughness:.95}),.25),dashPaint:o(b({name:`fiat500v2.dashPaint`,color:`#6e0410`,roughness:.3,clearcoat:1,clearcoatRoughness:.06}),.4),dashFace:o(x({name:`fiat500v2.dashFace`,color:`#d8ceb8`,roughness:.5}),.4),plate:x({name:`fiat500v2.plate`,color:`#0f0e0d`,roughness:.55,metalness:.1}),blackPlastic:o(x({name:`fiat500v2.blackPlastic`,color:`#121111`,roughness:.45}),.6)};if(C.glass.userData.envScale=f===`clay`?.65:y.env,C.lens.userData.envScale=.8,f===`clay`){let e=x({name:`fiat500v2.clay`,color:`#b9b4ab`,roughness:.62,metalness:0,side:2}),t=x({name:`fiat500v2.clayDark`,color:`#2b2a29`,roughness:.93,metalness:0,side:2}),n=x({name:`fiat500v2.clayCavity`,color:`#2b2a29`,roughness:.93,metalness:0,side:2}),r=new Set([`tyre`,`seal`,`gap`,`canvas`,`carpet`,`blackPlastic`,`rimPainted`,`drum`,`plate`]);for(let i of Object.keys(C))i!==`glass`&&i!==`lens`&&(C[i]=i===`wheelhouse`||i===`under`?n:r.has(i)?t:e)}C.wheelhouse.userData.envScale=.15,C.under.userData.envScale=.3;let w={value:1},T=new Set;for(let[e,t]of Object.entries(C))T.has(t)||(T.add(t),e!==`glass`&&n(t,w));let E=[r.tread,r.weave,r.lens,r.glow,r.badge];return{m:C,carLook:w,lens:C.lens,reflector:C.reflector,bulb:C.bulb,dispose(){for(let e of T)e.dispose();for(let e of E)e.dispose()}}}export{b as createV2MaterialsRound4};