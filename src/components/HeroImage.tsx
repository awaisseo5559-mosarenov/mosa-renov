"use client";

import { useEffect, useRef, useState } from "react";
import { animationsActives } from "@/lib/anim";

/**
 * Le dessin de l'architecte prend ses couleurs comme une aquarelle : la lumière entre par la
 * fenêtre, le lavis gagne la pièce, puis la photo apparaît. Rien ne se déplace, c'est un fondu :
 * il reste donc confortable quand le système demande moins d'animations.
 * Sans WebGL 2, la photo apparaît simplement en transparence par-dessus le dessin.
 */
const VERT = `#version 300 es
in vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`;

const FRAG = `#version 300 es
precision highp float;
uniform sampler2D uPhoto,uTrait;
uniform vec2 uRes,uFocus;
uniform float uP,uImg,uZoom;
out vec4 c;
float h(vec2 a){a=fract(a*vec2(123.34,456.21));a+=dot(a,a+45.32);return fract(a.x*a.y);}
float n(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
  return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 x){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*n(x);x=mat2(1.6,1.2,-1.2,1.6)*x;a*=.5;}return s;}
void main(){
  vec2 px=vec2(gl_FragCoord.x,uRes.y-gl_FragCoord.y);
  float ar=uRes.x/uRes.y;
  vec2 s=(ar>uImg?vec2(1.,uImg/ar):vec2(ar/uImg,1.))/uZoom;
  vec2 uv=px/uRes*s+(1.-s)*uFocus;
  vec3 photo=texture(uPhoto,uv).rgb, trait=texture(uTrait,uv).rgb;
  if(uP>=1.){c=vec4(photo,1.);return;}

  // La distance à la fenêtre, brouillée par le grain du papier, fixe l'ordre d'arrivée du lavis.
  vec2 q=vec2(uv.x*uImg,uv.y);
  float d=distance(q,vec2(.93*uImg,.42))/1.52;
  float g=fbm(q*2.6+fbm(q*1.7)*1.2), fin=fbm(q*30.);
  float f=d*.8+(g-.5)*.26+(fin-.5)*.05+.06;
  float front=uP*1.85-.16;
  float avance=front-f;                       // temps écoulé depuis le passage du lavis
  float lavis=smoothstep(-.02,.3,avance);
  float net=smoothstep(.2,.68,avance);

  // Premier passage très dilué et chaud, qui se charge en couleur avant de devenir net.
  vec3 papier=vec3(.933,.945,.949);
  vec3 flou=textureLod(uPhoto,uv+(vec2(g,fin)-.5)*.01,3.6).rgb;
  float gris=dot(flou,vec3(.2126,.7152,.0722));
  vec3 vif=mix(vec3(gris),flou,1.55);
  vec3 dilue=mix(vec3(1.,.985,.955),vif,.22+.5*smoothstep(.0,.5,avance));
  dilue+=.05*(fin-.5)*(1.-net);
  vec3 aquarelle=dilue*mix(vec3(1.),trait/papier,1.-net*.75);

  vec3 o=mix(trait,aquarelle,lavis);
  c=vec4(mix(o,photo,net),1.);
}`;

const DUREE = 4200;

export default function HeroImage({ alt }: { alt: string }) {
  const toile = useRef<HTMLCanvasElement>(null);
  const trait = useRef<HTMLImageElement>(null);
  const photo = useRef<HTMLImageElement>(null);
  const vers = useRef<(cible: number, duree?: number) => void>(() => {});
  const [dessin, setDessin] = useState(true);

  useEffect(() => {
    const cv = toile.current!;
    let fini = false;
    let image = 0;
    const nettoyer: (() => void)[] = [];

    (async () => {
      await Promise.all([trait.current!.decode(), photo.current!.decode()]).catch(() => {});
      if (fini) return;
      // Le texte et les liens d'abord, l'image ensuite.
      await new Promise<void>((ok) => ("requestIdleCallback" in window ? requestIdleCallback(() => ok(), { timeout: 700 }) : setTimeout(ok, 120)));
      if (fini) return;

      const gl = cv.getContext("webgl2", { antialias: false, powerPreference: "low-power" });
      if (!gl) return setDessin(false);

      const prog = gl.createProgram()!;
      for (const [type, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]] as const) {
        const s = gl.createShader(type)!;
        gl.shaderSource(s, src);
        gl.compileShader(s);
        gl.attachShader(prog, s);
      }
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return setDessin(false);
      gl.useProgram(prog);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      const sommet = gl.getAttribLocation(prog, "p");
      gl.enableVertexAttribArray(sommet);
      gl.vertexAttribPointer(sommet, 2, gl.FLOAT, false, 0, 0);
      [photo.current!, trait.current!].forEach((img, i) => {
        gl.activeTexture(gl.TEXTURE0 + i);
        gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
        gl.generateMipmap(gl.TEXTURE_2D);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      });
      const u = (nom: string) => gl.getUniformLocation(prog, nom);
      gl.uniform1i(u("uPhoto"), 0);
      gl.uniform1i(u("uTrait"), 1);
      gl.uniform1f(u("uImg"), 2600 / 1733);
      const uP = u("uP"), uRes = u("uRes"), uFocus = u("uFocus"), uZoom = u("uZoom");

      const mouvement = animationsActives();
      let p = 0;
      let trajet: { de: number; a: number; t0: number; duree: number } | null = null;

      const rendu = (t: number) => {
        image = 0;
        if (trajet) {
          const k = Math.min(1, Math.max(0, (t - trajet.t0) / trajet.duree));
          p = trajet.de + (trajet.a - trajet.de) * (k * k * (3 - 2 * k));
          if (k === 1) trajet = null;
        }
        gl.uniform1f(uP, p);
        gl.uniform1f(uZoom, mouvement ? 1.05 - 0.05 * p : 1);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        if (trajet) demander();
      };
      const demander = () => { if (!image && !fini) image = requestAnimationFrame(rendu); };
      const taille = () => {
        const { clientWidth: l, clientHeight: ht } = cv;
        if (!l || !ht) return;
        const dpr = Math.min(devicePixelRatio, 2, Math.sqrt((l < 900 ? 1.6e6 : 5e6) / (l * ht)));
        cv.width = Math.round(l * dpr);
        cv.height = Math.round(ht * dpr);
        gl.viewport(0, 0, cv.width, cv.height);
        gl.uniform2f(uRes, cv.width, cv.height);
        const [fx, fy] = getComputedStyle(photo.current!).objectPosition.split(" ").map((v) => parseFloat(v) / 100);
        gl.uniform2f(uFocus, fx, fy);
        demander();
      };
      const ro = new ResizeObserver(taille);
      ro.observe(cv);
      nettoyer.push(() => ro.disconnect());

      vers.current = (a, duree = DUREE) => {
        trajet = { de: p, a, t0: performance.now(), duree };
        demander();
      };
      taille();
      cv.classList.add("pret");
      setTimeout(() => {
        if (fini) return;
        setDessin(false);
        vers.current(1);
      }, 800);
    })();

    return () => {
      fini = true;
      cancelAnimationFrame(image);
      nettoyer.forEach((f) => f());
    };
  }, []);

  const basculer = () => {
    vers.current(dessin ? 1 : 0, dessin ? DUREE : 1800);
    setDessin(!dessin);
  };

  return (
    <div className={`hero-cadre${dessin ? " hero-cadre--dessin" : ""}`}>
      <div className="hero-vue">
        {/* Premier affichage : le dessin. La photo suit, calée au pixel près. Ces deux <img> servent aussi de textures. */}
        {/* eslint-disable @next/next/no-img-element */}
        <img ref={trait} src="/images/trait-architecte-m.webp" srcSet="/images/trait-architecte-s.webp 800w, /images/trait-architecte-m.webp 1200w, /images/trait-architecte.webp 2600w" sizes="(max-width: 899px) 120vw, 100vw" width={2600} height={1733} alt="" fetchPriority="high" />
        <img ref={photo} className="hero-photo" src="/images/salle-a-manger-haussmannienne-m.webp" srcSet="/images/salle-a-manger-haussmannienne-s.webp 800w, /images/salle-a-manger-haussmannienne-m.webp 1200w, /images/salle-a-manger-haussmannienne.webp 2600w" sizes="(max-width: 899px) 120vw, 100vw" width={2600} height={1733} alt={alt} fetchPriority="low" />
        {/* eslint-enable @next/next/no-img-element */}
        <canvas ref={toile} aria-hidden="true" />
      </div>
      <div className="hero-outils">
      <button type="button" className="hero-bascule" onClick={basculer} aria-pressed={dessin}>
        <span className="vers-dessin">Revoir le dessin</span>
        <span className="vers-photo">Voir la pièce finie</span>
      </button>
      </div>
    </div>
  );
}
