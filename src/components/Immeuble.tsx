/**
 * Coupe d'un immeuble haussmannien et d'un pavillon, dessinée au trait.
 * Chaque pièce a deux couches : `.peint` (couleurs, visibles quand la pièce est choisie)
 * et le trait, toujours visible.
 */
type P = { x: number; y: number };

const R = (x: number, y: number, w: number, h: number, f?: string) => <rect x={x} y={y} width={w} height={h} fill={f} />;

/** Fenêtre à petits bois, posée au sol ou sur allège. */
const Fenetre = ({ x, y, w = 34, h = 70 }: P & { w?: number; h?: number }) => (
  <g>
    {R(x, y, w, h, "#fff")}
    <path d={`M${x + w / 2} ${y}v${h}M${x} ${y + h / 3}h${w}M${x} ${y + (2 * h) / 3}h${w}`} />
  </g>
);

const Porte = ({ x, y, w = 30, h = 72 }: P & { w?: number; h?: number }) => (
  <g>
    {R(x, y, w, h, "#fff")}
    <path d={`M${x + 5} ${y + 6}h${w - 10}v${h * 0.4}h-${w - 10}zM${x + 5} ${y + h * 0.56}h${w - 10}v${h * 0.34}h-${w - 10}z`} />
    <circle cx={x + w - 4} cy={y + h * 0.52} r="1.4" />
  </g>
);

const Hachures = ({ x, y, w, h, pas = 9 }: P & { w: number; h: number; pas?: number }) => (
  <path
    className="fin"
    d={Array.from({ length: Math.floor(w / pas) }, (_, i) => `M${x + i * pas} ${y + h}l${Math.min(h, pas)} -${h}`).join("")}
  />
);

const Suspension = ({ x, y, l }: P & { l: number }) => (
  <g>
    <path d={`M${x} ${y}v${l}`} />
    <path d={`M${x - 11} ${y + l + 9}a11 11 0 0 1 22 0z`} fill="#fff" />
  </g>
);

const Chaise = ({ x, y, s = 1 }: P & { s?: number }) => (
  <path d={`M${x} ${y - 34}v34M${x} ${y - 16}h${14 * s}v16`} />
);

const Arbre = ({ x, y, h }: P & { h: number }) => (
  <g>
    <path d={`M${x} ${y}V${y - h}M${x} ${y - h * 0.5}l14 -18M${x} ${y - h * 0.62}l-13 -16`} />
    <path d={`M${x - 34} ${y - h * 0.72}c-10 -26 8 -48 30 -46c14 -18 42 -8 40 14c16 12 8 38 -12 38c-14 14 -48 12 -58 -6z`} />
  </g>
);

export const pieces: Record<string, { peint: React.ReactNode; trait: React.ReactNode; cible: string }> = {
  toiture: {
    cible: "M92 235 122 138 365 96 608 138 638 235H590L575 152H155L140 235Z M150 60h46v60h-46zM300 46h60v56h-60zM520 60h46v66h-46z",
    peint: (
      <>
        <path d="M92 235 122 138 365 96 608 138 638 235H612L586 148 365 110 144 148 118 235Z" fill="#9fb0bb" />
        <path d="M152 70h42v58l-42 8zM302 56h56v42l-56 9zM522 70h42v58l-42 -8z" fill="#d9a184" />
      </>
    ),
    trait: (
      <>
        <path d="M92 235 122 138 365 96 608 138 638 235" />
        <path d="M118 235 144 148 365 110 586 148 612 235" />
        <path className="fin" d="M165 131v13M210 123v13M255 115v13M410 104v13M455 112v13M500 119v13M545 127v13" />
        <path d="M152 133V70h42v55M302 106V56h56v41M522 123V70h42v60" />
        <path d="M156 70V58h9v12M168 70V58h9v12M180 70V58h9v12M307 56V43h10v13M321 56V43h10v13M335 56V43h10v13M527 70V58h9v12M540 70V58h9v12" />
        <path className="fin" d="M152 84h42M152 98h42M152 112h42M302 70h56M302 84h56M522 84h42M522 98h42M522 112h42" />
        <path d="M86 235h558v7H86z" fill="#fff" />
        <path d="M440 96V66M430 70h20M433 76h14" />
      </>
    ),
  },
  studio: {
    cible: "M122 235 146 152 330 118V235Z",
    peint: (
      <>
        <path d="M122 235 146 152 340 115V235Z" fill="#f3e6cf" />
        {R(122, 228, 218, 7, "#c9924e")}
        {R(232, 204, 70, 14, "#1c3f94")}
        {R(160, 190, 44, 38, "#cfdde2")}
      </>
    ),
    trait: (
      <>
        <path d="M340 115V235" />
        <path d="M172 174 206 167v24l-34 6z" fill="#fff" /><path d="M189 170v24" />
        <path d="M230 228v-34M230 204h74v24M232 204c0 -9 18 -9 18 0M230 218h74" />
        <path d="M160 206h46v22h-46zM183 206v22M166 206v-7h9" />
        <path d="M312 228v-84M312 160h26M312 178h26M312 196h26M318 160v-9h5v9M326 178v-11h5v11M316 196v-8h12v8" />
        <path d="M268 130v22M260 160a8 8 0 0 1 16 0z" />
      </>
    ),
  },
  grenier: {
    cible: "",
    peint: null,
    trait: (
      <>
        <path d="M497 133V235" />
        <path d="M352 228h128M372 228v-26h44v26M380 202v-12h28v12M430 228v-40h34v40M430 201h34" />
        <path d="M400 150h44v26h-44zM422 150v26" />
      </>
    ),
  },
  bain: {
    cible: "M110 242H300V350H110Z",
    peint: (
      <>
        {R(110, 242, 190, 108, "#dfe9e8")}
        {R(110, 296, 190, 47, "#7fa8a6")}
        {R(110, 343, 190, 7, "#5f6f78")}
        <path d="M124 318h74v10c0 9 -6 13 -12 13h-50c-6 0 -12 -4 -12 -13z" fill="#fff" />
      </>
    ),
    trait: (
      <>
        <path className="fin" d="M110 296h190M110 308h190M110 320h190M110 332h190M134 296v47M158 296v47M182 296v47M206 296v47M230 296v47M254 296v47M278 296v47" />
        <path d="M122 318h78v8c0 10 -6 15 -13 15h-52c-7 0 -13 -5 -13 -15z" fill="#fff" />
        <path d="M128 318v-52c0 -8 12 -8 12 0v4M134 271h12M136 275l-2 8M140 275v9M144 275l2 8" />
        {R(232, 258, 34, 30, "#fff")}
        <path d="M224 312h50v31h-50zM249 312v31M240 312v-9h10" fill="#fff" />
        <path d="M280 326h16v-14M280 326c0 8 4 10 8 10v7M291 312v-14" />
        <path d="M204 262h16v30h-16z" /><path className="fin" d="M204 270h16M204 278h16" />
      </>
    ),
  },
  chambre: {
    cible: "",
    peint: null,
    trait: (
      <>
        <path d="M300 242V350" />
        <Fenetre x={440} y={262} w={36} h={62} />
        <path d="M322 343v-44M322 318h92v25M322 330h92M326 318c0 -10 24 -10 24 0" />
        <path d="M372 242v14M362 264a10 10 0 0 1 20 0z" />
      </>
    ),
  },
  cuisine: {
    cible: "M110 357H318V480H110Z",
    peint: (
      <>
        {R(110, 357, 208, 116, "#e9ede6")}
        {R(124, 428, 132, 45, "#1f4a43")}
        {R(124, 372, 96, 30, "#1f4a43")}
        {R(124, 404, 132, 20, "#e2b98a")}
        {R(110, 473, 208, 7, "#c9924e")}
        {R(264, 380, 42, 93, "#dfe4e6")}
      </>
    ),
    trait: (
      <>
        <path d="M120 424h140v5H120z" fill="#fff" />
        <path d="M124 429v44h132v-44M157 429v44M190 429v44M223 429v44M194 436h25v22h-25z" />
        <path d="M124 372h96v30h-96zM148 372v30M172 372v30M196 372v30" />
        <path className="fin" d="M124 410h132M124 417h132M140 403v21M160 403v21M180 403v21M200 403v21M220 403v21M240 403v21" />
        <path d="M136 424v-11h8v4M228 402l6 -26h14l6 26zM241 376v-19" />
        {R(264, 380, 42, 93)}<path d="M264 412h42M270 390v14M270 420v18" />
      </>
    ),
  },
  sejour: {
    cible: "",
    peint: null,
    trait: (
      <>
        <path d="M318 357v22M318 379h6v-22" />
        <Fenetre x={440} y={378} w={38} h={76} />
        <path d="M338 473v-30h84v30M338 452h-6v21M422 452h6v21M338 458h84M380 443v15" />
        <path d="M352 384h52v30h-52z" /><path className="fin" d="M358 408l12 -14 10 10 8 -6 10 10" />
      </>
    ),
  },
  appartement: {
    cible: "M110 487H497V630H110Z",
    peint: (
      <>
        {R(110, 487, 387, 136, "#c9d6d3")}
        {R(110, 487, 387, 12, "#fff")}
        {R(110, 590, 387, 33, "#b3c4c1")}
        <path d="M110 623h387v7H110z" fill="#c9924e" />
        <path d="M262 558h76v65h-76z" fill="#fff" />
        <path d="M364 590h92v33h-92z" fill="#8e2f3c" />
        {R(268, 506, 64, 46, "#eef4f6")}
      </>
    ),
    trait: (
      <>
        <path d="M110 499h387M110 494h387" /><path className="fin" d="M110 590h387" />
        <Fenetre x={126} y={512} w={42} h={111} /><Fenetre x={198} y={512} w={42} h={111} />
        <path d="M120 508h54M192 508h54M118 508c6 30 4 70 0 108M176 508c-6 30 -4 70 0 108M190 508c6 30 4 70 0 108M248 508c-6 30 -4 70 0 108" />
        <path d="M256 558h88v6h-88zM262 564v59M338 564v59M276 623v-40c0 -12 48 -12 48 0v40" />
        <path d="M268 552v-40c0 -10 64 -10 64 0v40z" />
        <path d="M290 558v-9c0 -5 20 -5 20 0v9" />
        <path d="M410 499v14M392 520c0 10 36 10 36 0M385 516c0 20 50 20 50 0M392 520v-6M428 520v-6M410 513v22M385 516v-6M435 516v-6" />
        <path d="M364 623v-5M456 623v-5M358 618v-26c0 -7 10 -7 10 0v8h84v-8c0 -7 10 -7 10 0v26zM368 600c0 -18 84 -18 84 0M410 587v13" />
        <Porte x={466} y={544} w={26} h={79} />
      </>
    ),
  },
  bureaux: {
    cible: "M110 637H497V735H110Z",
    peint: (
      <>
        {R(110, 637, 387, 92, "#f0efe9")}
        {R(110, 722, 387, 13, "#6f7f8a")}
        {R(300, 650, 4, 72, "#0f1b2d")}
        {R(330, 668, 60, 26, "#1c3f94")}
        {R(132, 700, 130, 4, "#c9924e")}{R(322, 702, 150, 4, "#c9924e")}
      </>
    ),
    trait: (
      <>
        <path d="M302 637v91M302 650h-20v78M302 690h-20" />
        <path d="M130 700h134v5H130zM138 705v23M256 705v23M320 702h154v4H320zM330 706v22M464 706v22" fill="#fff" />
        <path d="M150 700v-5M140 695h22v-15h-22zM206 700v-5M196 695h22v-15h-22z" />
        <Chaise x={178} y={728} /><Chaise x={236} y={728} /><Chaise x={352} y={728} /><Chaise x={392} y={728} /><Chaise x={432} y={728} />
        <path d="M330 668h60v26h-60zM410 660h56M410 668h40M410 676h48" />
        <path d="M130 637v7h134v-7M330 637v7h134v-7" />
      </>
    ),
  },
  boutique: {
    cible: "M110 742H380V880H110Z",
    peint: (
      <>
        {R(110, 742, 270, 138, "#f6e9d5")}
        {R(110, 742, 270, 26, "#0b5a47")}
        {R(110, 872, 270, 8, "#8c99a3")}
        {R(286, 836, 78, 36, "#c9924e")}
      </>
    ),
    trait: (
      <>
        <path d="M110 768h270M104 742v138M104 768l-40 22v8l40 -14" />
        <path d="M126 780h92v84h-92zM172 780v84M126 808h92" />
        <path d="M140 808v-12h10v12M156 808v-16h8v16M186 808v-10h14v10M140 864v-22h16v22M188 864v-30h14v30" />
        <path d="M286 836h78v36h-78zM286 846h78M300 836v-10h16v10" />
        <path d="M250 786h114M250 806h114M250 786v20M364 786v20M262 806v-10h8v10M280 806v-13h8v13M298 806v-8h12v8M322 806v-12h8v12M342 806v-9h10v9" />
        <Suspension x={240} y={768} l={22} />
      </>
    ),
  },
  communs: {
    cible: "M504 133 586 150 612 235V880H387V742H504Z",
    peint: (
      <>
        <path d="M504 138 586 152 610 235V872H504Z" fill="#efe3cc" />
        {R(387, 742, 117, 130, "#efe3cc")}
        {R(387, 872, 225, 8, "#8c99a3")}
      </>
    ),
    trait: (
      <>
        {[
          [242, 350],
          [357, 480],
          [487, 630],
          [637, 735],
          [742, 872],
        ].map(([h, b]) => {
          const n = 9;
          const pasY = (b - h) / n;
          const marche = Array.from({ length: n }, () => `h7v-${pasY.toFixed(2)}`).join("");
          return (
            <g key={h}>
              <path d={`M540 ${b}${marche}`} />
              <path className="fin" d={Array.from({ length: n }, (_, i) => `M${543.5 + i * 7} ${(b - i * pasY).toFixed(1)}v-24`).join("")} />
              <path d={`M540 ${b - 24}L${540 + n * 7} ${h - 24 + 6}`} />
            </g>
          );
        })}
        <Porte x={508} y={284} w={24} h={66} /><Porte x={508} y={412} w={24} h={68} /><Porte x={508} y={556} w={24} h={74} />
        <path d="M387 742v138M404 872v-92c0 -18 46 -18 46 0v92M427 766v106M404 796h46" />
        <path d="M466 800h28v34h-28zM480 800v34M466 811h28M466 822h28" />
      </>
    ),
  },
  facade: {
    cible: "M20 242H104V880H20Z",
    peint: (
      <>
        <path d="M96 242h14v638H96z" fill="#e7d3b1" />
        {[343, 473, 623, 728].map((y) => <path key={y} d={`M26 ${y}h64v6H26z`} fill="#c9924e" />)}
      </>
    ),
    trait: (
      <>
        <path d="M96 242v638M110 242v638" />
        <path d="M30 880V262M86 880V262" />
        <path d="M26 343h64v6H26zM26 473h64v6H26zM26 623h64v6H26zM26 728h64v6H26z" fill="#fff" />
        <path className="fin" d="M30 343 86 262M30 473 86 349M30 623 86 479M30 728 86 629M30 880 86 734M30 320h56M30 450h56M30 600h56M30 704h56" />
        <path d="M58 600v-34M50 600v-26h16v26M58 566c-6 0 -6 -10 0 -10s6 10 0 10M66 578l20 -10" />
      </>
    ),
  },
  maison: {
    cible: "M752 705 880 590 1008 705V766H1170V880H752Z",
    peint: (
      <>
        <path d="M766 694 880 592 994 694V880H766Z" fill="#f2ebdd" />
        <path d="M748 708 880 590 1012 708 1004 716 880 606 756 716Z" fill="#b4573f" />
        <path d="M928 633v-38h24v60z" fill="#d9a184" />
        {R(1000, 766, 160, 114, "#dcae75")}
        {R(1014, 786, 104, 94, "#e6f0f3")}
        {R(996, 758, 170, 9, "#0f1b2d")}
        {R(776, 872, 384, 8, "#c9924e")}
        {R(790, 826, 78, 46, "#1f4a43")}
      </>
    ),
    trait: (
      <>
        <path d="M748 708 880 590 1012 708 1004 716 880 606 756 716Z" />
        <path d="M766 708v172M994 708v172M766 716h228M766 792h228M766 798h228" />
        <path d="M928 633v-38h24v60M926 595h28" />
        <path d="M858 650h44v30h-44zM880 650v30M820 716v-12h40v12M902 716v-16h30v16" />
        <Fenetre x={790} y={736} w={38} h={40} /><path d="M862 792v-30h78v30M862 776h78M866 762c0 -8 22 -8 22 0" />
        <path d="M790 826h78v46h-78zM816 826v46M842 826v46M786 826h86" />
        <path d="M896 846h64v4h-64zM904 850v22M952 850v22" /><Chaise x={886} y={872} /><Chaise x={972} y={872} s={-1} />
        <Suspension x={928} y={798} l={14} />
        <path d="M996 758h170v9H996zM1160 767v113" />
        <path d="M1014 786h104v94h-104zM1048 786v94M1083 786v94" />
        <path className="fin" d="M1126 767v113M1134 767v113M1142 767v113M1150 767v113M1126 767" />
        <path d="M1024 880v-26h18M1060 862h42v10h-42zM1064 862v-8h34v8" />
      </>
    ),
  },
};

const decor = ["grenier", "chambre", "sejour"];

export default function Immeuble({ actif, peints, choisir }: { actif: string | null; peints: string[]; choisir?: (id: string) => void }) {
  return (
    <g className="immeuble">
      <g className="structure">
        <path d="M96 242H626V880H96Z" fill="#f8f9f8" />
        <path d="M118 235 144 148 365 110 586 148 612 235Z" fill="#f8f9f8" />
        <path d="M748 708 880 590 1012 708 994 716V880H766V716ZM928 633v-38h24v60zM996 766h164v114H996Z" fill="#f8f9f8" />
      </g>
      {Object.entries(pieces).map(([id, p]) => (
        <g
          key={id}
          className={`piece${actif === id ? " piece--active" : ""}${peints.includes(id) ? " piece--peinte" : ""}${decor.includes(id) ? " piece--decor" : ""}`}
          onClick={p.cible && choisir ? () => choisir(id) : undefined}
        >
          {p.peint && <g className="peint">{p.peint}</g>}
          <g className="trait">{p.trait}</g>
          {p.cible && <path className="cible" d={p.cible} />}
        </g>
      ))}
      <g className="trait planchers">
        <path d="M110 350H540v7H110zM110 480H540v7H110zM110 630H540v7H110zM110 735H540v7H110z" fill="#fff" />
        <path d="M497 242V735M504 242V742M612 242v638M626 242v638" />
        <path className="sol" d="M0 880H1200" />
      </g>
      <g className="trait fin-groupe">
        <Hachures x={0} y={880} w={1200} h={10} pas={12} />
        <Arbre x={690} y={880} h={150} />
        <path d="M1168 880v-34h32M1180 846v34M1192 846v34" />
      </g>
    </g>
  );
}
