/** Élévation d'une salle de bain, 20 px pour 10 cm : les volumes 0, 1 et 2 autour d'un receveur de 120 cm. */
export default function VolumesBain() {
  return (
    <svg className="volumes-dessin" viewBox="-10 -14 700 560" role="img" aria-label="Élévation d’une salle de bain : volume 0 dans le receveur, volume 1 au-dessus jusqu’à 2,25 m, volume 2 sur 60 cm autour, puis la zone libre où se placent les prises">
      <rect className="v-hors" x="0" y="0" width="680" height="500" />
      <rect className="v-2" x="240" y="50" width="120" height="450" />
      <rect className="v-1" x="0" y="50" width="240" height="440" />
      <rect className="v-0" x="0" y="490" width="240" height="10" />
      <g className="v-trait">
        <path d="M0 0H680V500H0Z" /><path d="M240 100V490" />
        <path d="M30 490V160H74M74 160V168" /><path d="M58 168H90L96 176H52Z" /><path d="M24 290H44" />
        <path d="M290 320H410V400H290Z" /><path d="M300 320q50 -26 100 0" /><path d="M350 320V284H366V292" />
        <rect x="310" y="130" width="80" height="120" rx="40" />
        <path d="M560 500V90H650V500" /><circle cx="572" cy="300" r="3.5" />
      </g>
      <g className="v-prise"><rect x="440" y="284" width="30" height="30" /><circle cx="455" cy="299" r="9" /><rect x="520" y="284" width="26" height="30" /><path d="M527 299H539" /></g>
      <g className="v-cotes"><path d="M240 524H360M240 516V532M360 516V532" /><text x="300" y="545">60 cm</text><path d="M-4 50H246" strokeDasharray="5 5" /><text x="120" y="41">2,25 m</text></g>
      <g className="v-noms"><text x="120" y="250">1</text><text x="270" y="250">2</text><text x="120" y="484">0</text></g>
    </svg>
  );
}
