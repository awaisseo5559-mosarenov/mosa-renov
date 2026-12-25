import type { Boite, Matiere } from "@/content/maquette";

/**
 * Petit moteur de rendu en WebGL2, sans dépendance, pour dessiner la maquette comme un
 * dessin d'architecte : volumes blancs, ombre portée du soleil, contours au trait bleu.
 *
 * Trois passes : ombre, géométrie (couleur + identité + profondeur), puis contours.
 * Rien n'est redessiné tant que rien ne bouge.
 */

const MATIERES: Matiere[] = ["mur", "porteur", "cloison", "verre", "parquet", "parquetNeuf", "carreau", "carreauNeuf", "dalle", "uni"];

const BASE = `#version 300 es
layout(location=0) in vec3 p; layout(location=1) in vec3 n;
layout(location=2) in vec3 bmin; layout(location=3) in vec3 bmax;
layout(location=4) in vec4 teinte; layout(location=5) in vec4 info;`;

const VERT = `${BASE}
uniform mat4 uVue, uSoleil;
out vec3 vP; out vec4 vS; flat out vec3 vN; flat out vec4 vT; flat out vec4 vI;
void main(){ vec3 w=mix(bmin,bmax,p); vP=w; vN=n; vT=teinte; vI=info; vS=uSoleil*vec4(w+n*.012,1.); gl_Position=uVue*vec4(w,1.); }`;

const FRAG = `#version 300 es
precision highp float; precision highp sampler2DShadow;
uniform sampler2DShadow uOmbre; uniform vec3 uDir;
in vec3 vP; in vec4 vS; flat in vec3 vN; flat in vec4 vT; flat in vec4 vI;
layout(location=0) out vec4 couleur; layout(location=1) out vec4 ident;
float h1(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
float joint(float d,float l){ float w=fwidth(d); return 1.-smoothstep(l,l+w*1.2,d); }
vec3 hongrie(vec2 q,vec3 c){
  float col=floor(q.x/.46), u=fract(q.x/.46);
  float s=mod(col,2.)<.5?u:1.-u;
  float v=q.y/.092+s*3.2, lame=floor(v), f=fract(v);
  float ton=h1(vec2(lame,col));
  float trait=joint(min(f,1.-f)*.092,.002)*.5+joint(min(u,1.-u)*.46,.003)*.45;
  return c*(.93+.13*ton)*(1.-.28*min(trait,1.));
}
void main(){
  float m=vI.x, fini=vI.y;
  if(m>=4.&&m<=7.&&vN.z<.5) discard;
  vec3 c=vN.z>.5?vT.rgb:mix(vT.rgb,vec3(.995),vT.a);
  if(vN.z>.5){
    if(m==4.||m==5.){ c=hongrie(vP.xy,c); }
    if(m==6.||m==7.){ float t=m==6.?.2:.45; vec2 g=abs(fract(vP.xy/t)-.5)*t; float j=joint(t*.5-max(g.x,g.y),.004); if(m==6.) c*=mix(1.,.86,mod(floor(vP.x/t)+floor(vP.y/t),2.)); c*=1.-.16*j; }
    if(m>=4.&&m<=7.){ float front=fini*1.3-.15, d=(vP.x*.75+vP.y*.25)/10.7; float k=smoothstep(d-.06,d+.06,front); if(k<.5) discard; }
  }
  float nl=max(dot(vN,uDir),0.);
  float o=0.; vec3 s=vS.xyz*.5+.5;
  for(int i=0;i<20;i++){ float a=float(i)*2.4+h1(gl_FragCoord.xy)*.9, r=sqrt((float(i)+.5)/20.)*.0055; o+=texture(uOmbre,vec3(s.xy+vec2(cos(a),sin(a))*r,s.z-.0012)); }
  o/=20.;
  vec3 ombre=vec3(.845,.88,.94);
  vec3 l=mix(ombre,vec3(1.),nl>0.?o:0.);
  if(vN.z<.5) l=mix(vec3(.835,.872,.93),vec3(.99),clamp(nl*1.5,0.,1.)*o);
  couleur=vec4(c*l,1.);
  float face=vN.z>.5?1.:abs(vN.x)>.5?.6:.3;
  ident=vec4(face,vI.z,m==8.?0.:1.,1.);
}`;

const FRAG_OMBRE = `#version 300 es
precision mediump float; void main(){}`;

const VERT_FIN = `#version 300 es
in vec2 p; void main(){ gl_Position=vec4(p,0.,1.); }`;

const FRAG_FIN = `#version 300 es
precision highp float;
uniform sampler2D uCouleur, uIdent, uProfondeur; uniform vec2 uTaille; uniform float uEp, uSeuil;
out vec4 o;
vec4 lire(ivec2 q){ q=clamp(q,ivec2(0),ivec2(uTaille)-1); return vec4(texelFetch(uIdent,q,0).rg,texelFetch(uProfondeur,q,0).r,texelFetch(uIdent,q,0).a); }
float bord(vec2 c){
  ivec2 q=ivec2(c); float e=0.; vec4 a=lire(q);
  for(int i=0;i<2;i++){
    ivec2 d=i==0?ivec2(1,0):ivec2(0,1);
    vec4 b=lire(q+d), z=lire(q-d);
    float dz=abs(a.z*2.-b.z-z.z);
    e=max(e,step(.05,abs(a.x-b.x))); e=max(e,step(.002,abs(a.y-b.y)));
    e=max(e,step(.5,abs(a.w-b.w))); e=max(e,step(uSeuil,dz)*step(.5,a.w)*step(.5,b.w)*step(.5,z.w));
  }
  return e;
}
void main(){
  vec2 c=gl_FragCoord.xy; float t=0.;
  for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++) t+=bord(c+vec2(x,y)*uEp)*(x==0&&y==0?.28:(x==0||y==0)?.12:.06);
  t=clamp(t*1.25,0.,1.);
  vec4 k=texelFetch(uCouleur,ivec2(c),0);
  vec3 trait=vec3(.11,.247,.58);
  float a=max(k.a,t);
  o=vec4(mix(k.rgb,trait,t*.9)*a,a);
}`;

type V3 = [number, number, number];
const hexa = (h: string): V3 => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255) as V3;
const borne = (x: number) => Math.min(1, Math.max(0, x));
const doux = (x: number) => { const k = borne(x); return k * k * (3 - 2 * k); };
const melange = (a: V3, b: V3, k: number): V3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];

const C = {
  mur: hexa("#24324a"), porteur: hexa("#24324a"), cloison: hexa("#54688a"), verre: hexa("#cfe4ee"),
  parquet: hexa("#cfab82"), parquetNeuf: hexa("#e9c99d"), carreau: hexa("#d3d8d6"), carreauNeuf: hexa("#dfe7ea"),
  dalle: hexa("#e6e8e6"), blanc: hexa("#fdfdfc"), jaune: hexa("#f2c230"), rouge: hexa("#c8372f"), bleu: hexa("#2451b8"),
};

/** Vue : élévation, rotation, centre et zoom, par étape. La première est un plan vu du dessus. */
type Vue = { e: number; r: number; x: number; y: number; z: number };
const VUES: Vue[] = [
  { e: 90, r: 0, x: 5.35, y: 4.12, z: 1.2 },
  { e: 58, r: -24, x: 5.35, y: 4.12, z: 1.02 },
  { e: 52, r: -28, x: 5.35, y: 4.12, z: 1.02 },
  { e: 66, r: -20, x: 5.35, y: 4.12, z: 1.04 },
  { e: 56, r: -26, x: 5.35, y: 4.12, z: 1.02 },
  { e: 52, r: -30, x: 5.35, y: 4.12, z: 1.04 },
];

export type Etiquette = { x: number; y: number; visible: number };

export function creerMaquette(cv: HTMLCanvasElement, boites: Boite[]) {
  const gl = cv.getContext("webgl2", { antialias: false, premultipliedAlpha: true, powerPreference: "low-power" });
  if (!gl) return null;

  const programme = (vs: string, fs: string) => {
    const pr = gl.createProgram()!;
    for (const [t, s] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]] as const) {
      const sh = gl.createShader(t)!;
      gl.shaderSource(sh, s);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(sh));
      gl.attachShader(pr, sh);
    }
    gl.linkProgram(pr);
    return gl.getProgramParameter(pr, gl.LINK_STATUS) ? pr : null;
  };
  const pScene = programme(VERT, FRAG);
  const pOmbre = programme(VERT, FRAG_OMBRE);
  const pFin = programme(VERT_FIN, FRAG_FIN);
  if (!pScene || !pOmbre || !pFin) return null;
  const u = (p: WebGLProgram, n: string) => gl.getUniformLocation(p, n);

  /* Un cube unité, répété pour chaque boîte. */
  const cube: number[] = [];
  for (let axe = 0; axe < 3; axe++) for (const s of [0, 1]) {
    const q = [[0, 0], [1, 0], [1, 1], [0, 0], [1, 1], [0, 1]];
    for (const [a, b] of q) {
      const p = [0, 0, 0], n = [0, 0, 0];
      p[axe] = s; p[(axe + 1) % 3] = a; p[(axe + 2) % 3] = b; n[axe] = s ? 1 : -1;
      cube.push(...p, ...n);
    }
  }
  const vao = gl.createVertexArray();
  gl.bindVertexArray(vao);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(cube), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 24, 0);
  gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 24, 12);
  const PAS = 14;
  const donnees = new Float32Array(boites.length * PAS);
  const tampon = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, tampon);
  gl.bufferData(gl.ARRAY_BUFFER, donnees.byteLength, gl.DYNAMIC_DRAW);
  [[2, 3, 0], [3, 3, 12], [4, 4, 24], [5, 4, 40]].forEach(([loc, n, dec]) => {
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, n, gl.FLOAT, false, PAS * 4, dec);
    gl.vertexAttribDivisor(loc, 1);
  });

  const plein = gl.createVertexArray();
  gl.bindVertexArray(plein);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const pp = gl.getAttribLocation(pFin, "p");
  gl.enableVertexAttribArray(pp); gl.vertexAttribPointer(pp, 2, gl.FLOAT, false, 0, 0);

  const texture = () => {
    const t = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, t);
    for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.NEAREST], [gl.TEXTURE_MAG_FILTER, gl.NEAREST], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    return t;
  };

  /* Ombre portée */
  const OMBRE = 2048;
  const tOmbre = texture();
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.DEPTH_COMPONENT24, OMBRE, OMBRE, 0, gl.DEPTH_COMPONENT, gl.UNSIGNED_INT, null);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  const fOmbre = gl.createFramebuffer();
  gl.bindFramebuffer(gl.FRAMEBUFFER, fOmbre);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, tOmbre, 0);
  gl.drawBuffers([gl.NONE]);

  const tCouleur = texture(), tIdent = texture(), tProf = texture();
  const fScene = gl.createFramebuffer();
  let L = 0, Ht = 0;
  const dimensionner = (l: number, h: number) => {
    if (l === L && h === Ht) return;
    L = cv.width = l; Ht = cv.height = h;
    for (const t of [tCouleur, tIdent]) { gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, l, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null); }
    gl.bindTexture(gl.TEXTURE_2D, tProf);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.DEPTH_COMPONENT24, l, h, 0, gl.DEPTH_COMPONENT, gl.UNSIGNED_INT, null);
    gl.bindFramebuffer(gl.FRAMEBUFFER, fScene);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tCouleur, 0);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT1, gl.TEXTURE_2D, tIdent, 0);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, tProf, 0);
    gl.drawBuffers([gl.COLOR_ATTACHMENT0, gl.COLOR_ATTACHMENT1]);
  };

  /* Soleil : il vient de la rue, en haut à gauche. */
  const dir: V3 = (() => { const v = [-0.52, 0.5, 0.92], n = Math.hypot(...v); return v.map((x) => x / n) as V3; })();
  const soleil = (() => {
    const z = dir, hx = Math.hypot(z[0], z[1]);
    const x: V3 = [-z[1] / hx, z[0] / hx, 0];
    const y: V3 = [z[1] * x[2] - z[2] * x[1], z[2] * x[0] - z[0] * x[2], z[0] * x[1] - z[1] * x[0]];
    const c: V3 = [5.35, 4.12, 0.4], r = 8;
    const pt = (a: V3) => a[0] * c[0] + a[1] * c[1] + a[2] * c[2];
    return new Float32Array([x[0] / r, y[0] / r, -z[0] / r, 0, x[1] / r, y[1] / r, -z[1] / r, 0, x[2] / r, y[2] / r, -z[2] / r, 0, -pt(x) / r, -pt(y) / r, pt(z) / r, 1]);
  })();

  let vue: Vue = VUES[0], ech = 1, decX = 0;
  const projeter = (x: number, y: number, z: number): [number, number, number] => {
    const a = (vue.r * Math.PI) / 180, e = (vue.e * Math.PI) / 180;
    const dx = x - vue.x, dy = y - vue.y;
    const X = dx * Math.cos(a) - dy * Math.sin(a), Y = dx * Math.sin(a) + dy * Math.cos(a);
    return [X, Y * Math.sin(e) + z * Math.cos(e), Y * Math.cos(e) - z * Math.sin(e)];
  };

  const n2 = { v: 0 };
  const garnir = (t: number) => {
    let k = 0;
    boites.forEach((b, i) => {
      const [x0, y0, z0, x1, y1, z1] = b.b;
      const de = b.de ?? 0, a = b.a ?? 9;
      const sol = b.m.startsWith("parquet") || b.m.startsWith("carreau");
      const loin = (x0 + x1) / 2 / 10.7, ordre = loin * 0.32;
      /* Les boîtes montent l'une après l'autre, de la gauche vers la droite. */
      const monte = de === 0 ? 1 : doux((t - (de - 0.78) - ordre) / 0.42);
      const baisse = a === 9 ? 0 : doux((t - (a - 0.4) - ordre * 0.9) / 0.42);
      let h = monte * (1 - baisse), fini = 1;
      if (sol) {
        fini = de === 0 ? 1 - doux((t - (a - 0.45)) / 0.5) : doux((t - (de - 0.95)) / 0.6);
        h = fini > 0.001 ? 1 : 0;
      }
      if (h < 0.004) return;
      let code = 0;
      const vers = (cible: V3, q: number) => { c = melange(c, cible, q); code = Math.max(code, q); };
      let c: V3 = b.c ? hexa(b.c) : C[b.m === "uni" ? "blanc" : b.m];
      /* Code des plans de rénovation : jaune pour ce qu'on démolit, rouge pour ce qu'on construit. */
      if (!sol && b.m !== "uni" && a !== 9) vers(C.jaune, doux((t - (a - 0.95)) / 0.35));
      if (b.m === "porteur" && a === 9) vers(C.bleu, doux((t - 1.2) / 0.3) * (1 - doux((t - 2.7) / 0.4)));
      if (b.m === "cloison" && de === 4) vers(C.rouge, 1 - doux((t - 4.45) / 0.45));
      const d = k * PAS;
      const blanc = b.m === "mur" || b.m === "porteur" || b.m === "cloison" ? 1 - 0.82 * code : 0;
      donnees.set([x0, y0, z0, x1, y1, z0 + (z1 - z0) * h, ...c, blanc, MATIERES.indexOf(b.m), fini, b.m === "uni" ? ((i % 90) + 20) / 255 : b.m === "verre" ? 0.06 : sol ? 0.03 : b.m === "dalle" ? 0.01 : 0.02, 0], d);
      k++;
    });
    n2.v = k;
  };

  const vueA = (t: number, fixe: boolean): Vue => {
    const i = Math.min(Math.floor(t), VUES.length - 2), f = doux(t - i);
    const [a, b] = fixe ? [VUES[Math.round(t)], VUES[Math.round(t)]] : [VUES[i], VUES[i + 1]];
    const q = (k: keyof Vue) => a[k] + (b[k] - a[k]) * f;
    return { e: q("e"), r: q("r"), x: q("x"), y: q("y"), z: q("z") };
  };

  /** Dessine l'étape t, de 0 à 5. Les murs ont des côtés blancs et une tranche foncée, comme un plan coupé. */
  const dessiner = (t: number, fixe = false) => {
    if (!L || !Ht) return;
    vue = vueA(Math.min(5, Math.max(0, t)), fixe);
    garnir(t);
    gl.bindBuffer(gl.ARRAY_BUFFER, tampon);
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, donnees);

    const large = 14, haut = 10.9, r = L / Ht;
    ech = (Math.max(large / r, haut) / 2) / vue.z; /* demi-hauteur visible, en mètres */
    decX = 0;
    const sx = 1 / (ech * r), sy = 1 / ech, sz = 1 / 14;
    const o = projeter(0, 0, 0.3), ex = projeter(1, 0, 0.3), ey = projeter(0, 1, 0.3), ez = projeter(0, 0, 1.3);
    const col = (a: number[]) => [(a[0] - o[0]) * sx, (a[1] - o[1]) * sy, (a[2] - o[2]) * sz, 0];
    const o0 = projeter(0, 0, 0), bas = -0.35 * Math.cos((vue.e * Math.PI) / 180);
    const mat = new Float32Array([...col(ex), ...col(ey), ...col(ez), o0[0] * sx, (o0[1] + bas) * sy, o0[2] * sz, 1]);

    gl.enable(gl.DEPTH_TEST);
    gl.disable(gl.BLEND);
    gl.bindVertexArray(vao);

    gl.bindFramebuffer(gl.FRAMEBUFFER, fOmbre);
    gl.viewport(0, 0, OMBRE, OMBRE);
    gl.clear(gl.DEPTH_BUFFER_BIT);
    gl.useProgram(pOmbre);
    gl.uniformMatrix4fv(u(pOmbre, "uVue"), false, soleil);
    gl.uniformMatrix4fv(u(pOmbre, "uSoleil"), false, soleil);
    gl.drawArraysInstanced(gl.TRIANGLES, 0, 36, n2.v);

    gl.bindFramebuffer(gl.FRAMEBUFFER, fScene);
    gl.viewport(0, 0, L, Ht);
    gl.clearBufferfv(gl.COLOR, 0, [0.973, 0.976, 0.973, 0]);
    gl.clearBufferfv(gl.COLOR, 1, [0, 0, 0, 0]);
    gl.clearBufferfv(gl.DEPTH, 0, [1]);
    gl.useProgram(pScene);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, tOmbre);
    gl.uniform1i(u(pScene, "uOmbre"), 0);
    gl.uniform3fv(u(pScene, "uDir"), dir);
    gl.uniformMatrix4fv(u(pScene, "uVue"), false, mat);
    gl.uniformMatrix4fv(u(pScene, "uSoleil"), false, soleil);
    gl.drawArraysInstanced(gl.TRIANGLES, 0, 36, n2.v);

    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.disable(gl.DEPTH_TEST);
    gl.useProgram(pFin);
    [tCouleur, tIdent, tProf].forEach((x, i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, x); });
    gl.uniform1i(u(pFin, "uCouleur"), 0); gl.uniform1i(u(pFin, "uIdent"), 1); gl.uniform1i(u(pFin, "uProfondeur"), 2);
    gl.uniform2f(u(pFin, "uTaille"), L, Ht);
    gl.uniform1f(u(pFin, "uEp"), 0.6);
    gl.uniform1f(u(pFin, "uSeuil"), 0.0022);
    gl.bindVertexArray(plein);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.activeTexture(gl.TEXTURE0);
  };

  /** Position d'un point du sol, en fraction de la toile. */
  const situer = (x: number, y: number, z = 0): [number, number] => {
    const p = projeter(x, y, z), bas = -0.35 * Math.cos((vue.e * Math.PI) / 180);
    return [0.5 + (p[0] + decX) / (ech * (L / Ht)) / 2, 0.5 - (p[1] + bas) / ech / 2];
  };

  return { dessiner, dimensionner, situer, detruire: () => gl.getExtension("WEBGL_lose_context")?.loseContext() };
}
