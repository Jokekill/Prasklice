/* Procházka domem ve WebGL2, bez knihoven. Data: prochazka/<V>.js (scripts/b42_prochazka_export.py).
   Osy: x podél ulice, y od ulice do dvora, z nahoru (metry) – stejné jako v modelu. */
(() => {
  "use strict";
  const $ = s => document.querySelector(s);
  const _VQ = (/[?&]v=(V\d+V?)\b/.exec(location.search) || [])[1];
  const VID = _VQ === "V10" ? "V10" : _VQ === "V11V" ? "V11V" : _VQ === "V12" ? "V12" : _VQ === "V12V" ? "V12V" : "V11";   // V11V, V12V = vánoční varianty (stejný dům, jiná výzdoba)
  const VK = VID === "V12V" ? "V12" : VID === "V10" || VID === "V12" ? VID : "V11", VAN = VID.endsWith("V");
  const TOUCH = matchMedia("(pointer: coarse)").matches;
  if (TOUCH) document.body.classList.add("touch");
  $("#back").href = `index.html#v/${VID}`;
  $("#keys").innerHTML = (TOUCH
    ? [["Levá půlka obrazovky", "tažením chodíte"], ["Pravá půlka obrazovky", "tažením se rozhlížíte"]]
    : [["W A S D / šipky", "chůze (šipky vlevo a vpravo otáčejí)"], ["Myš", "rozhlížení"], ["Shift", "rychlejší chůze"], ["C", "skrčit se (pod šikminou)"],
       ["+ / −", "světlejší / tmavší obraz"], ["M nebo Esc", "menu a skok do jiné místnosti"]])
    .concat(VK !== "V12" ? [] : [[TOUCH ? "Tlačítko dole" : "E", "zavřít a otevřít dveře, stáhnout a vytáhnout plátno v obýváku (stačí na ně koukat)"]])
    .concat([["Schody a žebřík", "stačí jít proti nim; na žebříku W nahoru, S dolů"]])
    .map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join("");

  // ---------------------------------------------------------------- materiály (lineární barvy podle b40)
  // t: 0 plocha, 1 dubová podlaha / omítka stropu, 2 tašky / palubky, 3 dřevo, 4 kámen, 5 obklad, 6 tráva, 7 svítí, 8 oheň, 9 sklo, 10 strom, 11 kov, 12 látka, 13 dlažba
  const oak = [[.50, .34, .19], [.64, .46, .28]], wal = [[.17, .10, .06], [.30, .19, .11]], old = [[.22, .14, .08], [.33, .22, .13]];
  const kn = [[.45, .10, .08], [.12, .22, .35], [.80, .74, .60], [.20, .30, .18], [.60, .45, .20], [.10, .10, .10], [.70, .30, .15], [.85, .85, .80]];
  const kn2 = [[.45, .10, .08], [.12, .22, .35], [.80, .74, .60], [.20, .30, .18], [.60, .45, .20], [.85, .85, .80]];
  const MAT = {
    VIZ_podlaha_strop: { t: 1, g: .5 }, VIZ_strecha: { t: 2 }, VIZ_omitka: { t: 0, c: [.86, .84, .80] }, VIZ_bila_lak: { t: 0, c: [.88, .88, .86], g: .35 },
    VIZ_tramy_stare: { t: 3, w: old }, VIZ_dub: { t: 3, w: oak, g: .25 }, VIZ_orech: { t: 3, w: wal, g: .3 }, VIZ_polena: { t: 3, w: [[.30, .20, .12], [.45, .32, .20]], a: 1 },
    VIZ_latka_pohovka: { t: 12, c: [.36, .42, .40] }, VIZ_latka_zidle: { t: 12, c: [.55, .48, .38] }, VIZ_len: { t: 12, c: [.82, .79, .72] }, VIZ_koberec: { t: 12, c: [.62, .55, .46] },
    VIZ_ocel_cerna: { t: 0, c: [.035, .035, .035], g: .5 }, VIZ_nerez: { t: 11, c: [.75, .75, .76] }, VIZ_zrcadlo: { t: 11, c: [.95, .95, .95] }, VIZ_sklo: { t: 9 },
    VIZ_kamen_krb: { t: 4 }, VIZ_keramika: { t: 0, c: [.70, .40, .28], g: .2 }, VIZ_listy: { t: 0, c: [.10, .22, .075] }, VIZ_varna_deska: { t: 0, c: [.01, .01, .01], g: 1 },
    VIZ_zarovka: { t: 7, c: [6, 4.6, 3] }, VIZ_ohen: { t: 8 }, VIZ_komin: { t: 0, c: [.45, .25, .18] }, VIZ_obklad: { t: 5, g: .6 }, VIZ_trava: { t: 6 }, VIZ_dlazba: { t: 13 },
    VIZ_listy_stromy: { t: 10, c: [.09, .20, .07] }, VIZ_kura: { t: 10, c: [.12, .09, .07] }, VIZ_deka: { t: 12, c: [.55, .30, .20] }, VIZ_deka_k: { t: 12, c: [.55, .30, .20] },
    VIZ_perina: { t: 12, c: [.86, .85, .82] }, VIZ_polstar_0: { t: 12, c: [.75, .55, .35] }, VIZ_polstar_1: { t: 12, c: [.85, .82, .74] }, VIZ_polstar_2: { t: 12, c: [.30, .38, .48] },
    VIZ_polstar_k1: { t: 12, c: [.62, .42, .30] }, VIZ_polstar_k2: { t: 12, c: [.45, .50, .42] }, VIZ_polstar_kk: { t: 12, c: [.70, .52, .32] },
    VIZ_prehoz_0: { t: 12, c: [.45, .50, .42] }, VIZ_prehoz_1: { t: 12, c: [.62, .42, .30] }, VIZ_prehoz_2: { t: 12, c: [.35, .40, .52] }, VIZ_prehoz_3: { t: 12, c: [.55, .52, .46] },
    VIZ_obraz_0: { t: 12, c: [.55, .38, .22] }, VIZ_obraz_1: { t: 12, c: [.25, .35, .42] }, VIZ_obraz_2: { t: 12, c: [.62, .55, .40] },
    VIZ_kniha_a: { t: 0, c: [.15, .25, .35] }, VIZ_kniha_b: { t: 0, c: [.80, .75, .65] }, VIZ_kniha_c: { t: 0, c: [.12, .22, .35] },
  };
  // podrobné vybavení V11 (scripts/b47_vybaveni.py)
  Object.assign(MAT, {
    VIZ_porcelan: { t: 0, c: [.90, .90, .89], g: 1 }, VIZ_chrom: { t: 11, c: [.80, .80, .82] }, VIZ_cerna_mat: { t: 0, c: [.035, .035, .037], g: .3 }, VIZ_seda: { t: 0, c: [.30, .30, .31], g: .3 },
    VIZ_papir: { t: 0, c: [.90, .89, .86] }, VIZ_rucnik: { t: 12, c: [.42, .52, .50] }, VIZ_rucnik2: { t: 12, c: [.84, .80, .72] }, VIZ_zaves: { t: 12, c: [.84, .80, .72] },
    VIZ_kosik: { t: 12, c: [.50, .36, .21] }, VIZ_rohoz: { t: 12, c: [.22, .19, .16] }, VIZ_dlazba_vnitrni: { t: 14, g: .4 },
  });
  [[.14, .18, .27], [.80, .77, .70], [.45, .20, .16], [.28, .34, .27], [.58, .48, .36], [.08, .08, .09], [.50, .56, .62], [.68, .52, .42]].forEach((c, i) => MAT["VIZ_textil_" + i] = { t: 12, c });
  [[.45, .10, .06], [.72, .45, .14], [.35, .40, .16], [.70, .62, .48]].forEach((c, i) => MAT["VIZ_zavarenina_" + i] = { t: 0, c, g: .5 });
  // zabydlení V11 (scripts/b49_zabydleni.py)
  Object.assign(MAT, {
    VIZ_projekce: { t: 0, c: [.93, .93, .92] }, VIZ_projektor: { t: 0, c: [.62, .62, .63], g: .4 }, VIZ_klavir: { t: 0, c: [.02, .02, .022], g: 1 },
    VIZ_kytara: { t: 0, c: [.72, .50, .26], g: .6 }, VIZ_robot: { t: 0, c: [.55, .06, .05], g: .8 }, VIZ_kraft: { t: 12, c: [.55, .42, .28] },
    VIZ_kava_zrna: { t: 0, c: [.12, .06, .03], g: .3 }, VIZ_jehlici: { t: 0, c: [.03, .11, .05] }, VIZ_ozdoba_cervena: { t: 0, c: [.55, .04, .04], g: 1 },
    VIZ_ozdoba_zlata: { t: 11, c: [.80, .60, .25] }, VIZ_svetylko: { t: 7, c: [7, 5, 3] }, VIZ_kolo_zelene: { t: 0, c: [.10, .28, .20], g: .6 },
    VIZ_kolo_bile: { t: 0, c: [.80, .80, .78], g: .5 }, VIZ_hraci_deka: { t: 12, c: [.78, .66, .52] }, VIZ_posledni_vecere: { t: 15 }, VIZ_platno_obraz: { t: 16 }, VIZ_puncocha_0: { t: 12, c: [.50, .05, .05] }, VIZ_puncocha_1: { t: 12, c: [.10, .25, .14] },
  });
  [[.62, .28, .16], [.78, .58, .25], [.36, .45, .35], [.14, .20, .34], [.88, .84, .75], [.70, .45, .45], [.12, .12, .13], [.45, .62, .75], [.48, .46, .20], [.50, .20, .12]]
    .forEach((c, i) => MAT["VIZ_umeni_" + i] = { t: 0, c });
  kn.forEach((c, i) => MAT["VIZ_kniha_" + i] = { t: 0, c });
  kn2.forEach((c, i) => MAT["VIZ_kniha2_" + i] = { t: 0, c });
  function material(n) {
    if (MAT[n]) return MAT[n];
    const m = /^(.*)_([xyz])$/.exec(n);
    if (m && MAT[m[1]]) return { ...MAT[m[1]], a: "xyz".indexOf(m[2]) };
    return { t: 0, c: [.7, .7, .7] };
  }

  // ---------------------------------------------------------------- shadery
  const VS = `#version 300 es
  layout(location=0) in vec3 aP; layout(location=1) in vec3 aN; layout(location=2) in vec2 aU; layout(location=3) in vec3 aC;
  uniform mat4 uVP; uniform vec4 uDoor; uniform float uZd; // x,y závěsu, sin, cos; zdvih plátna
  out vec3 vP, vN, vC; out vec2 vU; out vec3 vL;
  void main(){ vec3 p=aP, n=normalize(aN); vL=aP;
    if(uDoor.w<2.){ vec2 d=p.xy-uDoor.xy; mat2 r=mat2(uDoor.w,uDoor.z,-uDoor.z,uDoor.w); p.xy=uDoor.xy+r*d; n.xy=r*n.xy; }
    p.z+=uZd; vP=p; vN=n; vU=aU; vC=aC; gl_Position=uVP*vec4(p,1.); }`;
  const COMMON = `
  vec3 agx(vec3 v){
    const mat3 A=mat3(.842479062253094,.0423282422610123,.0423756549057051,.0784335999999992,.878468636469772,.0784336,.0792237451477643,.0791661274605434,.879142973793104);
    v=A*max(v,1e-5); v=clamp(log2(v),-12.47393,4.026069); v=(v+12.47393)/16.5;
    vec3 x2=v*v,x4=x2*x2; v=15.5*x4*x2-40.14*x4*v+31.96*x4-6.868*x2*v+.4298*x2+.1191*v-.00232;
    float l=dot(v,vec3(.2126,.7152,.0722)); v=pow(max(v,0.),vec3(1.18)); v=l+(v-l)*1.22;
    const mat3 B=mat3(1.19687900512017,-.0528968517574562,-.0529716355144438,-.0980208811401368,1.15190312990417,-.0980434501171241,-.0990297440797205,-.0989611768448433,1.15107367264116);
    return clamp(B*v,0.,1.); }
  vec3 sky(vec3 d){ float h=clamp(d.z,0.,1.); vec3 c=mix(vec3(.62,.70,.78),vec3(.16,.32,.62),pow(h,.55));
    float s=max(dot(d,normalize(vec3(-.35,-.80,.464))),0.); return c*.85+vec3(1.,.85,.6)*(pow(s,24.)*.35+pow(s,900.)*6.); }`;
  const FS = `#version 300 es
  precision highp float; precision highp int;
  in vec3 vP, vN, vC, vL; in vec2 vU; out vec4 o;
  uniform sampler2D uLM, uPic; uniform int uT, uLight, uAxis; uniform vec3 uC, uC2, uEye, uZem; uniform float uG, uExp, uTime, uR, uGam, uZt, uProm; uniform vec4 uPR; uniform int uSnih;
  ${COMMON}
  float h1(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
  float h3(vec3 p){ p=fract(p*.3183099+.1); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
  float ns(vec3 x){ vec3 i=floor(x),f=fract(x); f=f*f*(3.-2.*f);
    return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),
               mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z); }
  float fbm(vec3 p){ return ns(p)*.5+ns(p*2.03)*.27+ns(p*4.1)*.15+ns(p*8.2)*.08; }
  vec3 planks(vec2 q, vec3 a, vec3 b, vec3 g, float w, float l, float gap, float grain){
    float yw=q.y/w, row=floor(yw), off=fract(row*.618)*l, u=(q.x+off)/l, v=h1(vec2(row,floor(u))+.5);
    float fy=fract(yw), fx=fract(u), d=min(min(fy,1.-fy)*w,min(fx,1.-fx)*l);
    float px=max(fwidth(q.x),fwidth(q.y))+1e-5;
    float fade=clamp(.012/px,0.,1.);
    float n=fbm(vec3(q.x*1.6,q.y*48.+v*40.,v*13.));
    vec3 c=mix(a,b,v)*mix(1.,mix(.78,1.10,smoothstep(.3,.7,n)),grain*fade);
    float ln=(1.-smoothstep(gap,gap+px*1.2,d))*clamp(gap*2./px,.0,1.);
    return mix(c,g,ln); }
  vec3 promitani(vec2 q){ // q 0–1 zleva dole: hory za soumraku, plynou mraky, o Vánocích sněží
    float u=q.x*1.7778, v=q.y; vec3 c=mix(vec3(1.,.52,.22),vec3(.10,.16,.40),pow(clamp((v-.30)/.62,0.,1.),.8));
    float d=length(vec2(u-1.18,v-.50)); c+=exp(-d*d*14.)*vec3(.8,.45,.15); c=mix(c,vec3(1.,.93,.75),1.-smoothstep(.053,.057,d));
    float m=fbm(vec3(u*2.2-uTime*.03,v*9.,uTime*.02)); c=mix(c,vec3(1.,.72,.55),smoothstep(.5,.8,m)*.45*smoothstep(.45,.7,v));
    for(int i=0;i<4;i++){ float k=float(i), h=i==0?.52:i==1?.40:i==2?.27:.13, a=i==0?.10:i==1?.09:i==2?.07:.05, x=u*(1.7+.9*k)+k*2.7;
      vec3 w=i==0?vec3(.42,.30,.42):i==1?vec3(.24,.20,.34):i==2?vec3(.11,.12,.22):vec3(.035,.05,.09); if(uSnih==1) w=mix(w,vec3(.55,.60,.75),.45-.08*k);
      float r=h+a*(abs(sin(x*1.9))*.9-.5+.35*sin(x*4.3+1.)+.14*sin(x*11.)+.05*sin(x*29.)), e=fwidth(v)+.0005;
      c=mix(c,w*(.75+.45*clamp(v/h,0.,1.)),1.-smoothstep(r-e,r+e,v)); }
    if(uSnih==1) for(int i=0;i<3;i++){ float k=float(i), g=14.+9.*k; vec2 s=vec2(u+.02*sin(uTime*.7+v*6.+k),v+uTime*(.10-.02*k))*g, f=fract(s)-.5, b=floor(s);
      vec2 o2=vec2(h1(b+k*7.),h1(b+k*7.+3.7))*.7-.35; c=mix(c,vec3(1.),.85*(1.-smoothstep(.05,.10,length(f-o2)))*step(.45,h1(b+.37))); }
    return c; }
  void main(){
    if(vP.z>uZt) discard;
    vec3 n=normalize(vN), V=normalize(uEye-vP); bool back=dot(n,V)<0.; vec3 nf=back?-n:n;
    vec3 L;
    if(uLight==1) L=pow(texture(uLM,vU).rgb,vec3(uGam))*uR;
    else if(uLight==2) L=pow(vC,vec3(uGam))*uR;
    else L=uZem;
    vec3 c=uC; float fre=pow(1.-max(dot(nf,V),0.),5.), al=1.; vec3 add=vec3(0.);
    if(uT==1){ if(n.z>.5) c=planks(vP.xy,vec3(.56,.38,.22),vec3(.62,.43,.26),vec3(.22,.14,.08),.19,1.9,.0016,1.); else c=vec3(.90,.89,.86); }
    else if(uT==2){ if(n.z>.5) c=planks(vP.xy,vec3(.34,.12,.06),vec3(.50,.21,.11),vec3(.10,.04,.02),.30,.24,.006,.4);
      else if(n.z<-.3) c=planks(vP.xy,vec3(.78,.66,.50),vec3(.82,.71,.55),vec3(.40,.30,.20),.12,4.,.0016,.5); else c=vec3(.80,.69,.53); }
    else if(uT==3){ vec3 q=vL; if(uAxis==0) q*=vec3(.8,26.,26.); else if(uAxis==1) q*=vec3(26.,.8,26.); else q*=vec3(26.,26.,.8);
      float px=length(fwidth(q)); c=mix(uC,uC2,mix(.5,smoothstep(.3,.7,fbm(q)),clamp(1.2/px,0.,1.))); }
    else if(uT==4){ float k=fbm(vP*vec3(7.,7.,9.)); float k2=ns(vP*45.); c=mix(vec3(.30,.29,.27),vec3(.62,.60,.56),clamp(k*.9+k2*.25,0.,1.)); }
    else if(uT==5){ vec2 q=vec2((vP.x+vP.y)/.30,vP.z/.60), f=fract(q); float d=min(min(f.x,1.-f.x)*.30,min(f.y,1.-f.y)*.60), px=fwidth(vP.x+vP.y)+fwidth(vP.z);
      c=mix(vec3(.80,.78,.74),vec3(.55,.53,.50),(1.-smoothstep(.0015,.0015+px,d))*clamp(.004/px,0.,1.)); }
    else if(uT==6){ float a=fbm(vec3(vP.xy*.6,0.)), b=ns(vec3(vP.xy*9.,1.)); c=mix(vec3(.07,.13,.035),vec3(.20,.26,.07),smoothstep(.3,.75,a))*(.8+.35*b); }
    else if(uT==7){ o=vec4(agx(uC*uExp*.5),1.); return; }
    else if(uT==8){ float z=vP.z-3.43; float f=fbm(vec3(vP.x*9.,z*4.-uTime*2.2,uTime*.7))+.28-z*1.05; f=smoothstep(.42,.95,f);
      o=vec4(agx((vec3(.02,.008,.004)+vec3(5.,1.9,.35)*f*f+vec3(2.,1.6,.8)*f*f*f*f)*uExp*.6),1.); return; }
    else if(uT==9){ vec3 r=reflect(-V,nf); float k=.04+.5*fre; o=vec4(agx(mix(vec3(.55,.62,.64),sky(r),.5)*uExp*.6),k+.03); return; }
    else if(uT==10){ float s=max(dot(nf,normalize(vec3(-.35,-.80,.464))),0.); L=vec3(.42,.50,.60)*(.6+.4*nf.z)+vec3(1.35,1.22,1.0)*s; c*=.75+.5*ns(vP*3.); }
    else if(uT==11){ vec3 r=reflect(-V,nf); float e=.45+.4*smoothstep(-.6,.8,r.z)+.12*sin(r.x*5.+r.y*4.); c=uC*e; L=mix(L,vec3(dot(L,vec3(.333))),.4)+.12; }
    else if(uT==12){ float px=length(fwidth(vP)); c*=1.+(ns(vP*260.)-.5)*.25*clamp(.0035/px,0.,1.); c+=c*pow(1.-max(dot(nf,V),0.),3.)*.25; }
    else if(uT==13){ c=planks(vP.xy,vec3(.40,.37,.33),vec3(.50,.47,.42),vec3(.22,.21,.19),.40,.60,.004,.3); }
    else if(uT==14){ vec2 f=fract(vP.xy/.60); float d=min(min(f.x,1.-f.x),min(f.y,1.-f.y))*.60, px=max(fwidth(vP.x),fwidth(vP.y))+1e-5;
      c=mix(mix(vec3(.40,.39,.36),vec3(.54,.52,.48),fbm(vP*3.)),vec3(.30,.29,.27),(1.-smoothstep(.0025,.0025+px,d))*clamp(.006/px,0.,1.)); }
    else if(uT==15){ vec2 q=clamp(vec2((vP.y-uPR.x)*uPR.y,(vP.z-uPR.z)*uPR.w),0.,1.); c=pow(texture(uPic,q).rgb,vec3(2.2)); }  // Poslední večeře
    else if(uT==16){ if(back) c=vec3(.05); else { vec2 q=clamp(vec2((vL.y-.60)/3.644,(vL.z-3.45)/2.05),0.,1.);                // plátno: bílá látka, po stažení se promítá
      vec3 b=promitani(q); o=vec4(mix(agx(vec3(.40,.37,.33)*uExp),pow(clamp(b,0.,1.),vec3(1./2.2))*.97,uProm),1.); return; } }
    else c*=.985+.03*ns(vP*30.);
    if(uG>0. && (uT!=1||n.z>.5)) add=L*uG*(.02+.35*fre);
    o=vec4(agx((c*L+add)*uExp),al); }`;
  const SVS = `#version 300 es
  out vec2 v; void main(){ v=vec2((gl_VertexID<<1)&2,gl_VertexID&2)*2.-1.; gl_Position=vec4(v,1.,1.); }`;
  const SFS = `#version 300 es
  precision highp float; in vec2 v; out vec4 o; uniform vec3 uF,uRi,uUp; uniform float uExp; ${COMMON}
  void main(){ vec3 d=normalize(uF+uRi*v.x+uUp*v.y); o=vec4(agx(sky(d)*uExp*1.1),1.); }`;

  // ---------------------------------------------------------------- stav hráče
  const Z2 = 3.03, ZL = 5.75, ZR = 2.71;
  const R = 0.18, STOJ = 1.65, KLEK = 1.05;
  const P = { x: 15.9, y: 0.95, z: Z2, vz: 0, yaw: 0, pitch: -0.05, eye: STOJ, zeb: false, zem: true };
  const MISTA = { // kód, popisek, x, y, z, kam se dívat (x, y)
    V10: [
    ["2.05", "Obývák", 16.35, 1.15, Z2, 12.4, 5.2], ["2.06", "Kuchyně", 18.75, 2.7, Z2, 15.0, 2.2], ["2.05", "U krbu", 15.35, 5.0, Z2, 13.3, 6.1],
    ["2.03", "Hala s točitými schody", 12.2, 5.6, Z2, 9.8, 4.2], ["2.02", "Pracovna", 9.6, 2.9, Z2, 11.8, 1.0], ["2.04", "Chodba", 5.2, 5.1, Z2, 12.0, 5.1],
    ["2.01", "Pokoj 2.01", 8.35, 2.0, Z2, 5.2, 2.9], ["2.07", "Pokoj do dvora", 8.0, 7.4, ZR, 5.4, 9.6], ["2.09", "Koupelna", 11.6, 7.2, ZR, 11.5, 10.5],
    ["2.11", "Koupelna 2", 16.2, 9.0, ZR, 13.2, 9.2], ["2.12", "Technická místnost", 16.2, 10.9, ZR, 13.0, 10.6], ["2.13", "Schodiště a vstup", 17.5, 11.3, ZR, 18.6, 7.0],
    ["3.02", "Ochoz s knihovnou", 12.1, 3.0, ZL, 8.1, 3.4], ["3.03", "Ochoz nad kuchyní", 17.4, 3.4, ZL, 19.9, 3.0], ["3.01", "Pokoj v podkroví", 7.5, 3.0, ZL, 4.6, 3.9],
    ["1.04", "Vstup v přízemí", 18.6, 1.2, 0, 18.4, 6.0], ["", "Ulice před domem", 18.2, -5.0, -0.06, 15.0, 1.0], ["", "Dvůr", 10.0, 17.5, -0.06, 11.0, 10.0],
  ],
    V11: [
    ["2.05", "Obývák", 16.75, 0.95, Z2, 11.4, 3.6], ["2.05", "Pohovka a promítací stěna", 14.2, 3.55, Z2, 10.0, 1.9], ["2.06", "Kuchyně", 18.6, 2.7, Z2, 14.5, 2.6],
    ["2.05", "Kávový bar u krbu", 13.4, 4.5, Z2, 11.9, 6.0], ["2.06", "Lednice a konvektomat", 18.45, 3.0, Z2, 18.2, 5.2],
    ["2.06", "Kout se žebříkem", 18.9, 5.7, Z2, 19.5, 4.7], ["2.05", VID === "V11V" ? "U krbu a stromečku" : "U krbu", 15.85, 4.7, Z2, 13.6, 6.0], ["2.03", "Hala s točitými schody", 12.2, 5.6, Z2, 9.8, 4.2],
    ["2.01", "Pokoj 2.01", 6.4, 3.9, Z2, 5.6, 1.0], ["2.02", "Pracovna s Poslední večeří", 7.9, 4.0, Z2, 9.9, 1.9], ["2.04", "Chodba", 5.2, 5.1, Z2, 12.0, 5.1],
    ["2.07", "Pokoj do dvora", 8.0, 7.4, ZR, 5.4, 9.6], ["2.09", "Koupelna", 11.6, 7.2, ZR, 11.5, 10.5], ["2.11", "Koupelna 2", 16.2, 9.0, ZR, 13.2, 9.2],
    ["2.12", "Technická místnost", 16.2, 10.9, ZR, 13.0, 10.6], ["2.13", "Nad schodištěm", 17.5, 11.3, ZR, 18.4, 7.0], ["3.02", "Ochoz – klávesy a kytara", 9.6, 3.2, ZL, 11.2, 2.6], ["3.02", "Ochoz s knihovnou", 9.6, 3.2, ZL, 8.1, 3.2],
    ["3.03", "Ochoz nad kuchyní", 17.35, 3.9, ZL, 19.9, 3.0], ["3.01", "Pokoj v podkroví", 7.5, 3.0, ZL, 4.6, 3.9], ["1.10", "Schodiště v přízemí", 17.3, 11.5, 0, 18.9, 9.0],
    ["1.04", "Vstup v přízemí", 18.6, 1.2, 0, 18.2, 6.0], ["", "Ulice před domem", 18.2, -5.0, -0.06, 15.0, 1.0], ["", "Dvůr u dveří", 16.6, 17.0, -0.06, 17.2, 12.0], ["", "Posezení na dvoře", 17.4, 15.0, -0.06, 15.4, 13.6],
  ],
    V12: [
    ["2.05", VAN ? "Obývák ve vánočním" : "Obývák", 14.9, 4.75, Z2, 11.6, 3.6], ["2.04", "Plátno (stáhnout klávesou E)", 13.7, 4.5, Z2, 10.6, 2.6], ["2.04", "Kávový bar u krbu", 13.9, 4.55, Z2, 14.4, 6.2],
    ["2.04", VAN ? "U krbu a stromečku" : "U krbu", 12.9, 4.4, Z2, VAN ? 13.9 : 12.6, 6.2], ["2.02", "Pracovna s Poslední večeří", 10.0, 2.0, Z2, 7.5, 1.98],
    ["2.05", "Kuchyně a jídelna", 14.8, 3.95, Z2, 19.3, 2.9], ["2.05", "Velká lednice", 18.3, 1.9, Z2, 17.4, 4.4], ["2.13", "Příchod do kuchyně", 17.5, 7.5, Z2, 17.4, 4.7],
    ["2.05", "Kuchyňská linka", 17.9, 3.4, Z2, 19.7, 1.8], ["2.05", "Žebřík na loft", 17.6, 5.6, Z2, 19.4, 4.7], ["2.04", "Točité schody", 11.6, 5.2, Z2, 8.9, 4.3], ["2.04", "Chodba", 11.0, 5.6, Z2, 5.0, 5.6],
    ["2.01", "Pokoj 2.01", 6.4, 1.4, Z2, 5.3, 4.4], ["2.06", "Pokoj do dvora", 7.5, 7.3, Z2, 4.9, 9.6], ["2.08", "Prádelna", 9.5, 8.3, Z2, 9.6, 11.0],
    ["2.09", "Koupelna", 11.5, 7.5, Z2, 12.2, 10.4], ["2.12", "Spíž", 16.3, 7.6, Z2, 13.6, 7.6], ["2.10", "Technická místnost", 14.4, 9.3, Z2, 14.2, 11.5], ["2.11", "Koupelna 2", 16.2, 9.4, Z2, 15.5, 11.4],
    ["2.13", "Nad schodištěm", 17.3, 9.3, Z2, 18.3, 6.2], ["3.02", "Loft s knihovnou", 9.6, 2.8, ZL, 7.7, 3.0], ["3.02", "Z loftu do obýváku", 10.2, 3.45, ZL, 16.5, 2.7], ["3.01", "Pokoj v podkroví", 7.2, 3.4, ZL, 4.8, 3.6],
    ["3.03", "Loft nad kuchyní", 17.4, 3.9, ZL, 19.7, 2.9], ["1.10", "Skříně pod schody", 17.5, 9.3, 0, 18.8, 8.2], ["1.10", "Schodiště v přízemí", 17.7, 11.2, 0, 19.0, 8.5], ["1.04", "Vstupní hala se skříněmi", 18.3, 1.2, 0, 19.4, 3.6],
    ["", "Ulice před domem", 18.2, -5.0, -0.06, 15.0, 1.0], ["", "Dvůr", 19.4, 17.2, -0.06, 15.2, 12.6],
  ] }[VK];
  const keys = new Set();
  let D = null, gl, dt0 = 0, expo = 1.87, bezi = false, G = null, pohyb = [0, 0], hintT = 0;

  function skok(m) {
    P.x = m[2]; P.y = m[3]; P.z = m[4]; P.vz = 0; P.zeb = false; P.eye = STOJ; P.pitch = -0.06;
    P.yaw = Math.atan2(m[6] - m[3], m[5] - m[2]);
  }
  function hint(t, s = 3.5) { const h = $("#hint"); h.textContent = t; h.classList.add("on"); hintT = s; }

  // ---------------------------------------------------------------- kolize: trojúhelníky v mřížce po 0,5 m
  const CELL = 0.5, GX0 = -11, GY0 = -13, GW = 84, GH = 80;
  function mrizka(pos, kol) {
    const cells = new Array(GW * GH), n = kol.length / 3, T = new Float32Array(n * 9), NZ = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      for (let k = 0; k < 3; k++) for (let a = 0; a < 3; a++) T[i * 9 + k * 3 + a] = pos[kol[i * 3 + k] * 3 + a];
      const t = T.subarray(i * 9, i * 9 + 9);
      const ux = t[3] - t[0], uy = t[4] - t[1], uz = t[5] - t[2], vx = t[6] - t[0], vy = t[7] - t[1], vz = t[8] - t[2];
      const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx, l = Math.hypot(nx, ny, nz);
      if (l < 1e-7) continue;                                  // zdegenerované trojúhelníky
      NZ[i] = nz / l;
      const x0 = Math.max(0, Math.floor((Math.min(t[0], t[3], t[6]) - .25 - GX0) / CELL)), x1 = Math.min(GW - 1, Math.floor((Math.max(t[0], t[3], t[6]) + .25 - GX0) / CELL));
      const y0 = Math.max(0, Math.floor((Math.min(t[1], t[4], t[7]) - .25 - GY0) / CELL)), y1 = Math.min(GH - 1, Math.floor((Math.max(t[1], t[4], t[7]) + .25 - GY0) / CELL));
      for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) (cells[y * GW + x] ||= []).push(i);
    }
    return { T, NZ, at: (x, y) => cells[Math.floor((y - GY0) / CELL) * GW + Math.floor((x - GX0) / CELL)] || [] };
  }
  function vyskaV(t, i, x, y) { // výška trojúhelníku nad bodem, nebo null
    const o = i * 9, ax = t[o], ay = t[o + 1], bx = t[o + 3], by = t[o + 4], cx = t[o + 6], cy = t[o + 7];
    const d = (by - cy) * (ax - cx) + (cx - bx) * (ay - cy);
    if (Math.abs(d) < 1e-9) return null;
    const u = ((by - cy) * (x - cx) + (cx - bx) * (y - cy)) / d, v = ((cy - ay) * (x - cx) + (ax - cx) * (y - cy)) / d, w = 1 - u - v;
    if (u < -1e-4 || v < -1e-4 || w < -1e-4) return null;
    return u * t[o + 2] + v * t[o + 5] + w * t[o + 8];
  }
  function podlaha(x, y, z, krok) { // nejvyšší pochozí plocha pod (z + krok)
    let best = -Infinity;
    for (const [dx, dy] of [[0, 0], [.09, 0], [-.09, 0], [0, .09], [0, -.09]])
      for (const i of G.at(x + dx, y + dy)) {
        if (Math.abs(G.NZ[i]) < .5) continue;
        const h = vyskaV(G.T, i, x + dx, y + dy);
        if (h !== null && h <= z + krok && h > best) best = h;
      }
    return best;
  }
  function strop(x, y, z) { // nejnižší plocha nad (z + 0,9)
    let best = Infinity;
    for (const i of G.at(x, y)) {
      if (Math.abs(G.NZ[i]) < .2) continue;
      const h = vyskaV(G.T, i, x, y);
      if (h !== null && h > z + .9 && h < best) best = h;
    }
    return best;
  }
  const cp = [0, 0, 0];
  function nejbliz(t, o, px, py, pz) { // nejbližší bod trojúhelníku (Ericson)
    const ax = t[o], ay = t[o + 1], az = t[o + 2], abx = t[o + 3] - ax, aby = t[o + 4] - ay, abz = t[o + 5] - az, acx = t[o + 6] - ax, acy = t[o + 7] - ay, acz = t[o + 8] - az;
    const set = (v, w) => { cp[0] = ax + abx * v + acx * w; cp[1] = ay + aby * v + acy * w; cp[2] = az + abz * v + acz * w; };
    let qx = px - ax, qy = py - ay, qz = pz - az;
    const d1 = abx * qx + aby * qy + abz * qz, d2 = acx * qx + acy * qy + acz * qz;
    if (d1 <= 0 && d2 <= 0) return set(0, 0);
    qx = px - t[o + 3]; qy = py - t[o + 4]; qz = pz - t[o + 5];
    const d3 = abx * qx + aby * qy + abz * qz, d4 = acx * qx + acy * qy + acz * qz;
    if (d3 >= 0 && d4 <= d3) return set(1, 0);
    const vc = d1 * d4 - d3 * d2;
    if (vc <= 0 && d1 >= 0 && d3 <= 0) return set(d1 / (d1 - d3), 0);
    qx = px - t[o + 6]; qy = py - t[o + 7]; qz = pz - t[o + 8];
    const d5 = abx * qx + aby * qy + abz * qz, d6 = acx * qx + acy * qy + acz * qz;
    if (d6 >= 0 && d5 <= d6) return set(0, 1);
    const vb = d5 * d2 - d1 * d6;
    if (vb <= 0 && d2 >= 0 && d6 <= 0) return set(0, d2 / (d2 - d6));
    const va = d3 * d6 - d5 * d4;
    if (va <= 0 && d4 - d3 >= 0 && d5 - d6 >= 0) { const w = (d4 - d3) / ((d4 - d3) + (d5 - d6)); return set(1 - w, w); }
    const k = 1 / (va + vb + vc); set(vb * k, vc * k);
  }
  function vytlac() {
    for (let it = 0; it < 4; it++) {
      let hit = false;
      const top = Math.max(P.eye - .08, .75);
      for (const h of [.62, (.62 + top) / 2, top]) {
        for (const i of G.at(P.x, P.y)) {
          nejbliz(G.T, i * 9, P.x, P.y, P.z + h);
          const dx = P.x - cp[0], dy = P.y - cp[1], dz = P.z + h - cp[2], d2 = dx * dx + dy * dy + dz * dz;
          if (d2 >= R * R) continue;
          const hd = Math.hypot(dx, dy);
          if (hd < 1e-4) continue;
          const want = Math.sqrt(Math.max(R * R - dz * dz, 0)), s = Math.min(want - hd, .08) / hd;
          if (s <= 1e-6) continue;
          P.x += dx * s; P.y += dy * s; hit = true;
        }
      }
      if (!hit) break;
    }
  }

  // točité schody: drží chodce na výstupní čáře; žebřík: vlastní pohyb
  const TOC = VK === "V12" ? { x: 8.93, y: 4.36, r0: .30, r1: .52 } : { x: 10.05, y: 4.30, r0: .30, r1: .50 };
  // žebřík: os = osa, po které stoupá (sm = směr), b0–b1 = šířka napříč, a0 = poloha chodce u paty (ve směru stoupání)
  const ZEB = { V10: { os: "x", pr: "y", sm: 1, b0: 4.15, b1: 4.70, a0: 16.03, dole: 15.95, n0: 16.0, n1: 16.35, nahore: 17.30, h0: 16.8, h1: 17.16 },
    V11: { os: "y", pr: "x", sm: -1, b0: 19.20, b1: 19.82, a0: -5.16, dole: -5.34, n0: -5.24, n1: -4.85, nahore: -3.92, h0: -4.5, h1: -4.08 },
    V12: { os: "y", pr: "x", sm: -1, b0: 18.68, b1: 19.44, a0: -5.38, dole: -5.56, n0: -5.46, n1: -5.05, nahore: -3.90, h0: -4.5, h1: -4.06, skl: 2.894 } }[VK];   // skl = stoupání žebříku
  const zebA = z => ZEB.a0 + (z - Z2) / (ZEB.skl || 4.7);
  function krok(dt, f, s, rych) { // f vpřed, s vpravo (−1…1)
    const c = Math.cos(P.yaw), n = Math.sin(P.yaw);
    let wx = c * f + n * s, wy = n * f - c * s;
    const l = Math.hypot(wx, wy); if (l > 1) { wx /= l; wy /= l; }
    if (P.zeb) {
      const cel = (ZEB.os === "x" ? c : n) * ZEB.sm;       // čelem k žebříku: W = nahoru
      P.z += f * (cel >= 0 ? 1 : -1) * 1.1 * dt;
      P[ZEB.pr] += ((ZEB.b0 + ZEB.b1) / 2 - P[ZEB.pr]) * Math.min(1, dt * 6);
      P[ZEB.os] += (ZEB.sm * zebA(P.z) - P[ZEB.os]) * Math.min(1, dt * 10);
      P.eye += (STOJ - P.eye) * Math.min(1, dt * 8);
      if (P.z >= ZL) { P.z = ZL; P[ZEB.os] = ZEB.sm * ZEB.nahore; P.zeb = false; hint(VK === "V12" ? "Loft nad kuchyní" : "Ochoz nad kuchyní"); }
      else if (P.z <= Z2) { P.z = Z2; P[ZEB.os] = ZEB.sm * ZEB.dole; P.zeb = false; }
      return;
    }
    let zb = Math.hypot(wx, wy) * rych * dt;
    const dl = zb || 1, ux = wx * rych * dt / dl, uy = wy * rych * dt / dl;
    do {
      const d = Math.min(zb, .04); zb -= d;
      const px = P.x, py = P.y;
      P.x += ux * d; P.y += uy * d;
      if (P[ZEB.pr] > ZEB.b0 && P[ZEB.pr] < ZEB.b1 && d > 0) { // nástup na žebřík
        const a = P[ZEB.os] * ZEB.sm, pa = (ZEB.os === "x" ? px : py) * ZEB.sm, ua = (ZEB.os === "x" ? ux : uy) * ZEB.sm;
        if (Math.abs(P.z - Z2) < .1 && ua > .6 && pa < ZEB.n1 && a > ZEB.n0) { P.zeb = true; hint("Žebřík: W nahoru, S dolů"); return; }
        if (Math.abs(P.z - ZL) < .1 && ua < -.6 && a < ZEB.h1 && a > ZEB.h0) { P.zeb = true; P.z = ZL - .05; P[ZEB.os] = ZEB.sm * zebA(P.z); hint("Žebřík: W nahoru, S dolů"); return; }
      }
      const tx = P.x - TOC.x, ty = P.y - TOC.y, tr = Math.hypot(tx, ty);
      const naTocitych = tr < .72 && P.z > Z2 + .5 && P.z < ZL - .30;
      if (naTocitych) { const k = Math.min(Math.max(tr, TOC.r0), TOC.r1) / (tr || 1); P.x = TOC.x + tx * k; P.y = TOC.y + ty * k; }
      else { vytlac(); dvereKolize(); }
      P.x = Math.min(Math.max(P.x, -9.6), 29.6); P.y = Math.min(Math.max(P.y, -11.6), 25.6);
      if (P.x > -.6 && P.x < 4.5 && P.z < .5 && P.y > 4 && P.y < 7.05) P.y = 7.05;      // do sníženého průjezdu se nechodí
      let h = podlaha(P.x, P.y, P.z, .34);
      if (naTocitych && (h < P.z - .34)) { P.x = px; P.y = py; h = podlaha(px, py, P.z, .34); }
      if (P.x === px && P.y === py && d > 0 && h === -Infinity) h = P.z;
      if (h === -Infinity) h = -.06;
      if (h >= P.z - .34 && P.vz <= 0) { P.zem = true; P.vz = 0; P.cil = h; P.z = h; } else P.zem = false;
    } while (zb > 1e-5);
    if (!P.zem) { const h = podlaha(P.x, P.y, P.z, .05); P.vz -= 9.81 * dt; P.z += P.vz * dt; if (P.z <= h) { P.z = h; P.vz = 0; P.zem = true; } if (P.z < -3) skok(MISTA[0]); }
    const chce = keys.has("KeyC") ? KLEK : STOJ, hl = Math.min(strop(P.x, P.y, P.z), strop(P.x, P.y - .12, P.z), strop(P.x, P.y + .12, P.z)) - P.z - .17;
    P.eye += (Math.max(Math.min(chce, hl), .95) - P.eye) * Math.min(1, dt * 9);
  }

  // ---------------------------------------------------------------- místnosti, mapka
  function vPoly(p, x, y) {
    let r = false;
    for (let i = 0, j = p.length - 1; i < p.length; j = i++)
      if ((p[i][1] > y) !== (p[j][1] > y) && x < (p[j][0] - p[i][0]) * (y - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) r = !r;
    return r;
  }
  const plocha = p => Math.abs(p.reduce((a, q, i) => { const w = p[(i + 1) % p.length]; return a + q[0] * w[1] - w[0] * q[1]; }, 0)) / 2;
  const mistnost = () => D.mistnosti.filter(m => P.z > m.z0 - .4 && P.z < m.z1 - .6 && vPoly(m.p, P.x, P.y)).sort((a, b) => b.z0 - a.z0)[0];
  const PATRO = z => z > 5.3 ? "PUDA" : z > 2.4 ? "NP2" : "NP1", PNAZEV = { PUDA: "Podkroví", NP2: "2.NP", NP1: "Přízemí" };
  let minRoom = null;
  function hud() {
    const m = mistnost(), key = (m ? m.c : "") + PATRO(P.z);
    if (key !== minRoom) {
      minRoom = key;
      $("#room b").textContent = m ? m.n : P.y < 0 ? "Ulice" : P.y > 10 ? "Dvůr" : "–";
      $("#room span").textContent = m ? `${m.c} · ${PNAZEV[PATRO(P.z)]} · ${plocha(m.p).toLocaleString("cs-CZ", { maximumFractionDigits: 1 })} m²` : "venku";
    }
    const c = $("#map"), k = Math.min(devicePixelRatio || 1, 2), w = c.clientWidth, h = c.clientHeight;
    if (c.width !== w * k) { c.width = w * k; c.height = h * k; }
    const g = c.getContext("2d"); g.setTransform(k, 0, 0, k, 0, 0); g.clearRect(0, 0, w, h);
    const s = (w - 20) / 20.8, X = x => 10 + (x + .3) * s, Y = y => h - 8 - y * s;
    for (const r of D.mistnosti) {
      const st = r.st === "NADPR" ? "NP2" : r.st === "PR" ? "NP1" : r.st;
      if (st !== PATRO(P.z)) continue;
      g.beginPath(); r.p.forEach((q, i) => g[i ? "lineTo" : "moveTo"](X(q[0]), Y(q[1]))); g.closePath();
      g.fillStyle = r === m ? "rgba(181,83,47,.85)" : "rgba(244,241,234,.16)"; g.fill();
      g.strokeStyle = "rgba(244,241,234,.7)"; g.lineWidth = 1; g.stroke();
    }
    g.save(); g.translate(Math.min(Math.max(X(P.x), 6), w - 6), Math.min(Math.max(Y(P.y), 6), h - 6)); g.rotate(-P.yaw);
    g.beginPath(); g.moveTo(8, 0); g.lineTo(-5, -5); g.lineTo(-2.5, 0); g.lineTo(-5, 5); g.closePath(); g.fillStyle = "#fff"; g.fill(); g.strokeStyle = "#222"; g.stroke(); g.restore();
  }

  // ---------------------------------------------------------------- WebGL
  const b64 = (s, T) => { const b = atob(s), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return new T(u.buffer); };
  function prog(v, f) {
    const p = gl.createProgram();
    for (const [t, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) {
      const h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h);
      if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(h));
      gl.attachShader(p, h);
    }
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
    const u = {}; for (let i = 0, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i < n; i++) { const a = gl.getActiveUniform(p, i); u[a.name] = gl.getUniformLocation(p, a.name); }
    return { p, u };
  }
  let pr, ps, vao, vao0, lmTex, picTex;
  async function priprav() {
    const cv = $("#c");
    gl = cv.getContext("webgl2", { antialias: true, powerPreference: "high-performance" });
    if (!gl) throw new Error("Prohlížeč neumí WebGL 2. Zkuste aktuální Chrome, Edge nebo Firefox.");
    pr = prog(VS, FS); ps = prog(SVS, SFS);
    const pos = b64(D.pos, Float32Array), kol = b64(D.kol, Uint32Array);
    G = mrizka(pos, kol);
    vao0 = gl.createVertexArray(); vao = gl.createVertexArray(); gl.bindVertexArray(vao);
    const at = (i, data, n, t, norm) => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW); gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, t, norm, 0, 0); };
    at(0, pos, 3, gl.FLOAT, false); at(1, b64(D.nor, Int8Array), 3, gl.BYTE, true); at(2, b64(D.uv, Uint16Array), 2, gl.UNSIGNED_SHORT, true); at(3, b64(D.col, Uint8Array), 3, gl.UNSIGNED_BYTE, true);
    const ib = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, b64(D.idx, Uint32Array), gl.STATIC_DRAW);
    gl.bindVertexArray(null);
    const im = new Image(); im.src = D.lmsrc; await im.decode();
    let src = im; const mx = gl.getParameter(gl.MAX_TEXTURE_SIZE);
    if (im.width > mx) { src = document.createElement("canvas"); src.width = src.height = mx; src.getContext("2d").drawImage(im, 0, 0, mx, mx); }
    lmTex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, lmTex);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB8, gl.RGB, gl.UNSIGNED_BYTE, src);
    for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, a, b);
    picTex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, picTex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB8, 1, 1, 0, gl.RGB, gl.UNSIGNED_BYTE, new Uint8Array([140, 120, 95]));
    if (D.kresleni.some(k => k.m === "VIZ_posledni_vecere")) {        // obraz se dotáhne na pozadí
      const ob = new Image(); ob.src = VK === "V12" ? "prochazka/posledni_vecere_cela.jpg" : "prochazka/posledni_vecere.jpg";
      ob.decode().then(() => { gl.bindTexture(gl.TEXTURE_2D, picTex); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB8, gl.RGB, gl.UNSIGNED_BYTE, ob); gl.generateMipmap(gl.TEXTURE_2D);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); }).catch(() => {});
    }
    for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, a, b);
    for (const k of ["pos", "nor", "uv", "col", "idx", "kol", "lmsrc"]) D[k] = null;
    D.kresleni.forEach(k => k.mat = material(k.m));
    D.kresleni.sort((a, b) => (a.mat.t === 9) - (b.mat.t === 9));
    D.dvere.forEach(d => {                                            // V12: vnitřní dveře jsou na začátku otevřené, venkovní zavřené, plátno navinuté
      if (d.pl) { d.a = d.zd; d.on = false; } else if (d.p) { d.on = !d.v; d.a = d.on ? d.uo : d.uz; } else d.a = 0;
    });
  }
  const mul = (a, b) => { const o = new Float32Array(16); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { let s = 0; for (let k = 0; k < 4; k++) s += a[k * 4 + j] * b[i * 4 + k]; o[i * 4 + j] = s; } return o; };
  let hlava = P.z + P.eye;
  function kresli(t, dt) {
    const cv = gl.canvas, k = Math.min(devicePixelRatio || 1, TOUCH ? 1.25 : 1.5), w = Math.round(cv.clientWidth * k), h = Math.round(cv.clientHeight * k);
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
    const cil = P.z + P.eye; hlava = Math.abs(cil - hlava) > .7 ? cil : hlava + (cil - hlava) * Math.min(1, dt * 12);  // schody plynule
    const cp_ = Math.cos(P.pitch), F = [Math.cos(P.yaw) * cp_, Math.sin(P.yaw) * cp_, Math.sin(P.pitch)], Ri = [Math.sin(P.yaw), -Math.cos(P.yaw), 0];
    const U = [Ri[1] * F[2] - Ri[2] * F[1], Ri[2] * F[0] - Ri[0] * F[2], Ri[0] * F[1] - Ri[1] * F[0]], E = [P.x, P.y, hlava];
    const asp = w / h, vf = asp >= 1 ? 2 * Math.atan(Math.tan(.80) / Math.max(asp, 1.2)) : 1.25, f = 1 / Math.tan(vf / 2), nr = .04, fr = 400;
    const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
    const view = [Ri[0], U[0], -F[0], 0, Ri[1], U[1], -F[1], 0, Ri[2], U[2], -F[2], 0, -dot(Ri, E), -dot(U, E), dot(F, E), 1];
    const pj = [f / asp, 0, 0, 0, 0, f, 0, 0, 0, 0, (fr + nr) / (nr - fr), -1, 0, 0, 2 * fr * nr / (nr - fr), 0];
    gl.viewport(0, 0, w, h); gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND); gl.depthMask(true); gl.clear(gl.DEPTH_BUFFER_BIT);
    gl.useProgram(ps.p); gl.bindVertexArray(vao0);
    gl.uniform3fv(ps.u.uF, F); gl.uniform3fv(ps.u.uRi, Ri.map(a => a * asp / f)); gl.uniform3fv(ps.u.uUp, U.map(a => a / f)); gl.uniform1f(ps.u.uExp, expo);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.useProgram(pr.p); gl.bindVertexArray(vao);
    const u = pr.u;
    gl.uniformMatrix4fv(u.uVP, false, mul(pj, view)); gl.uniform3fv(u.uEye, E); gl.uniform1f(u.uExp, expo); gl.uniform1f(u.uTime, t % 1000);
    gl.uniform1f(u.uR, D.lm.R); gl.uniform1f(u.uGam, D.lm.G); gl.uniform3fv(u.uZem, D.zem || [.95, .95, .95]);
    gl.uniform4fv(u.uPR, D.obraz || [3.20, -.4, 3.95, 1 / 1.5]); gl.uniform1i(u.uSnih, VAN ? 1 : 0);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, lmTex); gl.uniform1i(u.uLM, 0);
    gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, picTex); gl.uniform1i(u.uPic, 1); gl.activeTexture(gl.TEXTURE0);
    for (const d of D.kresleni) {
      const m = d.mat;
      if (m.t === 9) { gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false); }
      const dv = d.dv >= 0 ? D.dvere[d.dv] : null;
      gl.uniform1f(u.uZd, dv && dv.pl ? dv.a : 0); gl.uniform1f(u.uZt, dv && dv.pl ? dv.zt : 99); gl.uniform1f(u.uProm, dv && dv.pl ? Math.max(0, 1 - dv.a * 6) : 0);
      if (dv && !dv.pl) gl.uniform4f(u.uDoor, dv.h ? dv.h[0] : dv.bb[0], dv.h ? dv.h[1] : dv.bb[2], Math.sin(dv.a), Math.cos(dv.a)); else gl.uniform4f(u.uDoor, 0, 0, 0, 9);
      gl.uniform1i(u.uT, m.t); gl.uniform1i(u.uLight, d.g === "LM" ? 1 : d.g === "VC" || d.g === "DV" ? 2 : 0); gl.uniform1i(u.uAxis, m.a || 0);
      gl.uniform3fv(u.uC, m.w ? m.w[0] : m.c || [.8, .8, .8]); gl.uniform3fv(u.uC2, m.w ? m.w[1] : [0, 0, 0]); gl.uniform1f(u.uG, m.g || 0);
      gl.drawElements(gl.TRIANGLES, d.n, gl.UNSIGNED_INT, d.od * 4);
    }
    gl.depthMask(true); gl.bindVertexArray(null);
  }

  // ---------------------------------------------------------------- dveře a plátno na E
  function dvereKolize() {                                            // zavřené křídlo je překážka (otevřené a pohybující se ne)
    for (const d of D.dvere) {
      if (!d.p || Math.abs(d.a - d.uz) > .5 || P.z < d.bb[4] - .4 || P.z > d.bb[5] - .5) continue;
      const c = Math.cos(d.a), s = Math.sin(d.a), ux = d.p[0] * c - d.p[1] * s, uy = d.p[0] * s + d.p[1] * c;
      const t = Math.min(Math.max((P.x - d.h[0]) * ux + (P.y - d.h[1]) * uy, 0), d.w), dx = P.x - d.h[0] - ux * t, dy = P.y - d.h[1] - uy * t, l = Math.hypot(dx, dy), m = R + .03;
      if (l < m && l > 1e-4) { P.x += dx / l * (m - l); P.y += dy / l * (m - l); }
    }
  }
  function cilE() {                                                   // na co se člověk dívá: nejbližší dveře do 2,2 m, jinak plátno v obýváku
    let best = null, bs = 1e9;
    const F = [Math.cos(P.yaw), Math.sin(P.yaw)];
    for (const d of D.dvere) {
      if (d.pl) {
        if (Math.abs(P.z - Z2) > .3 || P.x < d.bb[0] + .2 || P.x > 17.2) continue;
        const dx = d.bb[0] - P.x, y = Math.min(Math.max(P.y + F[1] / Math.min(F[0], -1e-3) * dx, d.bb[2] - .5), d.bb[3] + .5), dy = y - P.y, l = Math.hypot(dx, dy);
        if ((dx * F[0] + dy * F[1]) / l > .97 && bs > 50) { best = d; bs = 50; }
      } else if (d.p && Math.abs(P.z - d.bb[4]) < .6) {
        for (const [a, vaha] of [[d.uz, 0], [d.a, .15]]) {             // dveřní otvor i křídlo v současné poloze
          const c = Math.cos(a), s = Math.sin(a), dx = d.h[0] + (d.p[0] * c - d.p[1] * s) * d.w * .5 - P.x, dy = d.h[1] + (d.p[0] * s + d.p[1] * c) * d.w * .5 - P.y, l = Math.hypot(dx, dy);
          if (l > 2.2 || (l > .55 && (dx * F[0] + dy * F[1]) / l < .72)) continue;
          const sk = l * (2 - (dx * F[0] + dy * F[1]) / (l || 1)) + vaha;
          if (sk < bs) { bs = sk; best = d; }
        }
      }
    }
    return best;
  }
  const popisE = d => d.pl ? (d.on ? "vytáhnout plátno" : "stáhnout plátno") : d.on ? "zavřít dveře" : "otevřít dveře";
  function akce() {                                                   // dvoukřídlé venkovní dveře se otevřou celé
    const d = cilE(); if (!d) return;
    const on = !d.on, k = d.v ? d.n.slice(0, -2) : d.n;
    for (const e of D.dvere) if (e === d || (d.v && e.v && e.n.slice(0, -2) === k)) e.on = on;
  }
  let popisek = "";
  function hudE() {
    const d = bezi && VK === "V12" ? cilE() : null, t = d ? (TOUCH ? popisE(d)[0].toUpperCase() + popisE(d).slice(1) : `<b>E</b> ${popisE(d)}`) : "";
    if (t !== popisek) { popisek = t; const b = $("#akce"); b.innerHTML = t; b.hidden = !t; }
  }

  // ---------------------------------------------------------------- smyčka a ovládání
  function simuluj(dt) {
    let f = pohyb[1], s = pohyb[0];
    if (keys.has("KeyW") || keys.has("ArrowUp")) f += 1; if (keys.has("KeyS") || keys.has("ArrowDown")) f -= 1;
    if (keys.has("KeyD")) s += 1; if (keys.has("KeyA")) s -= 1;
    if (keys.has("ArrowLeft")) P.yaw += 1.7 * dt; if (keys.has("ArrowRight")) P.yaw -= 1.7 * dt;
    const r = (keys.has("ShiftLeft") || keys.has("ShiftRight") ? 3.2 : 1.7) * (P.eye < 1.35 ? .6 : 1);
    krok(dt, f, s, r);
    for (const d of D.dvere) {
      if (d.pl || d.p) {                                               // plátno a dveře na klávesu E
        const c = d.pl ? (d.on ? 0 : d.zd) : d.on ? d.uo : d.uz, v = (d.pl ? .75 : 2.6) * dt;
        d.a = Math.abs(c - d.a) <= v ? c : d.a + Math.sign(c - d.a) * v;
        continue;
      }
      const cx = (d.bb[0] + d.bb[1]) / 2, cy = (d.bb[2] + d.bb[3]) / 2, bl = Math.hypot(P.x - cx, P.y - cy) < 1.6 && Math.abs(P.z - d.bb[4]) < 1;
      const c = bl ? (d.s ? d.s * 1.45 : cy > 5 ? -1.45 : 1.45) : 0; d.a += (c - d.a) * Math.min(1, dt * 5);   // otevírají se dovnitř
    }
  }
  function smycka(t) {
    t /= 1000; const dt = Math.min(t - dt0, .05); dt0 = t;
    if (bezi) simuluj(dt);
    if (hintT > 0 && (hintT -= dt) <= 0) $("#hint").classList.remove("on");
    kresli(t, dt); hud(); hudE(); requestAnimationFrame(smycka);
  }
  function menu(on) {
    $("#menu").hidden = !on; bezi = !on; keys.clear(); pohyb = [0, 0];
    if (on && document.pointerLockElement) document.exitPointerLock();
    if (!on) {
      $("#c").focus();
      if (!TOUCH) { try { const p = $("#c").requestPointerLock(); if (p && p.catch) p.catch(() => hint("Rozhlížejte se tažením myši")); } catch (e) { /* rozhlížení tažením */ } }
      else hint("Vlevo chodíte, vpravo se rozhlížíte");
    }
  }
  function otoc(dx, dy, k) { P.yaw -= dx * k; P.pitch = Math.min(Math.max(P.pitch - dy * k, -1.45), 1.45); }
  function ovladani() {
    const c = $("#c");
    addEventListener("keydown", e => {
      if (e.ctrlKey || e.altKey || e.metaKey) return;
      if (e.code === "KeyM" || e.code === "Escape") { if (!e.repeat) menu(bezi || e.code === "Escape"); return; }
      if (!bezi) return;
      if (e.code === "KeyE") { if (!e.repeat) akce(); return; }
      if (e.key === "+" || e.code === "NumpadAdd") { expo = Math.min(expo * 1.15, 8); hint("Světlejší obraz", 1); }
      else if (e.key === "-" || e.code === "NumpadSubtract") { expo = Math.max(expo / 1.15, .4); hint("Tmavší obraz", 1); }
      else { keys.add(e.code); if (/^(Arrow|Space)/.test(e.code)) e.preventDefault(); }
    });
    addEventListener("keyup", e => keys.delete(e.code));
    addEventListener("blur", () => keys.clear());
    let zamek = false, tah = null;
    document.addEventListener("pointerlockchange", () => { const z = document.pointerLockElement === c; if (zamek && !z && bezi) menu(true); zamek = z; });
    document.addEventListener("mousemove", e => { if (zamek && bezi) otoc(e.movementX, e.movementY, .0021); });
    const pt = new Map();
    c.addEventListener("pointerdown", e => {
      if (!bezi) return;
      if (e.pointerType === "mouse") { if (!zamek) { tah = [e.clientX, e.clientY]; c.setPointerCapture(e.pointerId); } return; }
      pt.set(e.pointerId, { x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, chuze: e.clientX < innerWidth / 2 }); c.setPointerCapture(e.pointerId);
    });
    c.addEventListener("pointermove", e => {
      if (tah && !zamek && e.pointerType === "mouse") { otoc(e.clientX - tah[0], e.clientY - tah[1], -.0035); tah = [e.clientX, e.clientY]; return; }
      const p = pt.get(e.pointerId); if (!p) return;
      if (p.chuze) pohyb = [Math.min(Math.max((e.clientX - p.x0) / 60, -1), 1), Math.min(Math.max((p.y0 - e.clientY) / 60, -1), 1)];
      else otoc(e.clientX - p.x, e.clientY - p.y, -.006);
      p.x = e.clientX; p.y = e.clientY;
    });
    const pust = e => { tah = null; const p = pt.get(e.pointerId); if (p && p.chuze) pohyb = [0, 0]; pt.delete(e.pointerId); };
    c.addEventListener("pointerup", pust); c.addEventListener("pointercancel", pust);
    $("#akce").addEventListener("click", () => { if (bezi) akce(); });
    $("#bmenu").addEventListener("click", () => menu(true));
    $("#go").addEventListener("click", () => menu(false));
    $("#jump").innerHTML = MISTA.map((m, i) => `<button data-i="${i}">${m[1]}</button>`).join("");
    $("#jump").addEventListener("click", e => { const b = e.target.closest("[data-i]"); if (b) { skok(MISTA[+b.dataset.i]); menu(false); } });
  }

  const chyba = t => { $("#stav").textContent = t; $("#go").textContent = "Nejde spustit"; };
  const s = document.createElement("script");
  s.src = `prochazka/${VID}.js` + ((/[?&](t=\d+)/.exec(location.search) || [])[1] ? "?" + /[?&](t=\d+)/.exec(location.search)[1] : "");   // t = datum modelu, proti staré mezipaměti
  s.onerror = () => chyba(`Model ${VID} se nepodařilo načíst.`);
  s.onload = async () => {
    try {
      D = window.PROCHAZKA; window.PROCHAZKA = null;
      $("#nazev").textContent = D.nazev;
      await priprav();
      skok(MISTA[0]); ovladani();
      $("#stav").textContent = VK === "V12" ? "Dům můžete projít od ulice až po podkroví. Dveře a plátno v obýváku ovládáte klávesou E."
        : "Dům můžete projít od ulice až po podkroví. Průchody jsou volné, venkovní dveře se otevřou samy.";
      document.title = `Procházka – ${D.nazev} – RD Prasklice`;
      $("#go").textContent = "Začít procházku"; $("#go").disabled = false; $("#room").hidden = $("#map").hidden = false;
      window.__prochazka = { P, krok, skok, MISTA, podlaha, strop, mistnost, keys, menu, hud: () => hud(), dvere: D.dvere, simuluj, akce, cilE };   // pro zkoušení
      requestAnimationFrame(t => { dt0 = t / 1000; smycka(t); });
    } catch (e) { console.error(e); chyba(e.message); }
  };
  document.body.appendChild(s);
})();
