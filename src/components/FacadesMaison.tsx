import type { Epoque } from "@/content/maison";

/** Quatre façades au trait, à la même échelle. */
const pierres = [80, 94, 108, 122, 136].flatMap((y, r) => Array.from({ length: 7 }, (_, i) => `M${44 + i * 19 + (r % 2) * 7} ${y}h9`)).join("");
const briques = Array.from({ length: 10 }, (_, r) => `M50 ${84 + r * 7}H150`).join("");
const fen = (x: number, y: number, l = 18, h = 24) => `M${x} ${y}h${l}v${h}h-${l}zM${x + l / 2} ${y}v${h}`;

export default function FacadesMaison({ id }: { id: Epoque["id"] }) {
  return (
    <svg viewBox="0 0 220 160" aria-hidden="true" className="epoque">
      {id === "meuliere" && <>
        <path fill="#dcc7a0" d="M40 152V72H112V152ZM112 152V88H180V152Z" /><path className="fin" d={pierres} />
        <path fill="#b9573c" d="M32 74L76 22L120 74ZM112 90L120 62H172L188 90Z" /><path fill="#b98d62" d="M132 62V36h13v26z" />
        <path fill="#fff" d={`${fen(56, 84)}${fen(84, 84)}${fen(128, 100)}${fen(152, 100)}${fen(68, 48, 14, 16)}`} /><path fill="#1c3f94" d="M66 152v-30q9 -10 18 0v30z" /><path fill="#b9573c" d="M54 80h22v4h-22zM82 80h22v4h-22zM126 96h22v4h-22zM150 96h22v4h-22z" />
      </>}
      {id === "pavillon" && <>
        <path fill="#d99a7e" d="M50 152V80H150V152Z" /><path className="fin" d={briques} />
        <path fill="#8d5a48" d="M38 82L70 44H130L162 82Z" /><path fill="#d99a7e" d="M84 82V56L100 40L116 56V82Z" /><path fill="none" d="M80 58L100 36L120 58" /><path fill="#b98d62" d="M136 58V30h12v38z" />
        <path fill="#fff" d={`${fen(91, 58)}${fen(60, 100, 22, 26)}${fen(118, 100, 22, 26)}`} /><path fill="#1c3f94" d="M92 152v-36h17v36z" /><path fill="none" d="M88 112h25l-4 -8h-17z" />
      </>}
      {id === "trente" && <>
        <path fill="#f1efe9" d="M26 152V78H178V152Z" /><path fill="#9aa6ae" d="M16 80L96 52L190 80V86H16Z" />
        <path fill="#cfe0f0" d="M40 94h52v30h-52zM57 94v30M74 94v30" /><path fill="#cfe0f0" d="M106 94h26v30h-26zM119 94v30" /><path fill="#dfe5e7" d="M140 110h32v42h-32zM140 120h32M140 130h32M140 140h32" /><path fill="none" d="M34 130h66v22M34 130v22M46 130v22M58 130v22M70 130v22M82 130v22" />
      </>}
      {id === "recente" && <>
        <path fill="#f6e8d0" d="M34 152V92H146V152ZM146 152V106H192V152Z" /><path fill="#b9573c" d="M24 94L52 48H128L156 94ZM142 108L152 86H186L200 108Z" />
        <path fill="#f6e8d0" d="M60 88V66L72 54L84 66V88ZM98 88V66L110 54L122 66V88Z" /><path fill="#fff" d={`${fen(65, 68, 14, 18)}${fen(103, 68, 14, 18)}${fen(46, 108, 22, 22)}${fen(112, 108, 22, 22)}`} /><path fill="#1c3f94" d="M82 152v-38h16v38z" /><path fill="#fff" d="M154 118h30v34h-30zM154 127h30M154 136h30M154 144h30" />
      </>}
      <path d="M4 152H216" fill="none" />
    </svg>
  );
}
