import type { ReactNode } from "react";
import s from "./template.module.css";

/**
 * Karakter tema Teman Pesta. Semuanya rancangan sendiri, bukan karakter milik pihak lain.
 * Setiap karakter digambar di kanvas 300 x 380 dengan titik yang sama: kepala di (150, 140),
 * mata di sekitar y 146, dagu di y 224, kaki di y 350. Jadi sampul, foto, dan hiasan judul
 * bisa memakai karakter mana pun tanpa mengatur ulang posisinya.
 */
export type Kind = "kucing" | "peri" | "dino" | "astronot" | "unicorn" | "lila";

type Look = {
  line: string;
  fur: string;
  belly: string;
  paw: string;
  /** Di belakang badan: ekor, sayap. */
  back?: ReactNode;
  /** Di belakang kepala: telinga, duri, surai. */
  behind?: ReactNode;
  face: ReactNode;
  /** Di depan kepala: pita, topi, tanduk. */
  front?: ReactNode;
  chest?: ReactNode;
  /** Benda di tangan yang melambai, ikut terayun. */
  hold?: ReactNode;
};

/** Pita polkadot, berpusat di (0, 0). */
export const DotBow = ({ x, y, r, k = 1, a, b, line }: { x: number; y: number; r: number; k?: number; a: string; b: string; line: string }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${k})`} stroke={line} strokeWidth={5 / k} strokeLinejoin="round">
    <path d="M0 0C-12 -22 -40 -26 -44 -12C-47 2 -45 18 -37 20C-26 22 -10 12 0 4C10 12 26 22 37 20C45 18 47 2 44 -12C40 -26 12 -22 0 0Z" fill={a} />
    <g fill={b} stroke="none">
      <circle cx="-32" cy="-8" r="4.5" />
      <circle cx="-22" cy="5" r="4" />
      <circle cx="-35" cy="9" r="3.4" />
      <circle cx="32" cy="-8" r="4.5" />
      <circle cx="22" cy="5" r="4" />
      <circle cx="35" cy="9" r="3.4" />
    </g>
    <rect x="-10" y="-11" width="20" height="24" rx="8" fill={b} />
  </g>
);

const HEAD = "M150 56C214 56 252 92 252 142C252 198 206 224 150 224C94 224 48 198 48 142C48 92 86 56 150 56Z";
const STAR = "M0 -10L2.9 -3.6L9.8 -3L4.6 1.6L6.2 8.4L0 4.8L-6.2 8.4L-4.6 1.6L-9.8 -3L-2.9 -3.6Z";

/** Sepasang mata yang berkedip. */
function Eyes({ y = 148, gap = 44, rx = 14, ry = 18, ink = "#22172e", white }: { y?: number; gap?: number; rx?: number; ry?: number; ink?: string; white?: string }) {
  return (
    <g className={s.eyes}>
      {[150 - gap, 150 + gap].map((x) => (
        <g key={x}>
          {white ? <ellipse cx={x} cy={y} rx={rx + 6} ry={ry + 5} fill={white} /> : null}
          <ellipse cx={x} cy={y} rx={rx} ry={ry} fill={ink} />
          <circle cx={x + 5} cy={y - 7} r={rx * 0.37} fill="#fff" />
          <circle cx={x - 5} cy={y + 7} r={rx * 0.19} fill="#fff" opacity="0.85" />
        </g>
      ))}
    </g>
  );
}

const Cheeks = ({ color, y = 178, gap = 70 }: { color: string; y?: number; gap?: number }) => (
  <g fill={color}>
    <ellipse cx={150 - gap} cy={y} rx="15" ry="9.5" />
    <ellipse cx={150 + gap} cy={y} rx="15" ry="9.5" />
  </g>
);

const LOOKS: Record<Kind, Look> = {
  // Kucing malam bersayap kecil, agak jahil: satu taring dan alis naik sebelah.
  kucing: {
    line: "#1f1330",
    fur: "#443060",
    belly: "#5d4482",
    paw: "#c7a2f5",
    back: (
      <g strokeWidth="5" strokeLinejoin="round" stroke="#1f1330">
        <path className={s.tail} d="M196 330C246 336 266 300 250 270C243 256 224 262 230 276C238 298 222 310 192 306Z" fill="#443060" />
        <path className={s.wingL} d="M104 262C74 232 44 232 24 246C38 250 40 260 36 272C50 268 58 274 60 286C74 280 90 284 100 292Z" fill="#c7a2f5" />
        <path className={s.wingR} d="M196 262C226 232 256 232 276 246C262 250 260 260 264 272C250 268 242 274 240 286C226 280 210 284 200 292Z" fill="#c7a2f5" />
      </g>
    ),
    behind: (
      <g strokeWidth="5" strokeLinejoin="round">
        <path d="M58 118C48 82 46 46 52 24C54 14 64 12 72 18C94 34 114 50 128 68Z" fill="#443060" stroke="#1f1330" />
        <path d="M242 118C252 82 254 46 248 24C246 14 236 12 228 18C206 34 186 50 172 68Z" fill="#443060" stroke="#1f1330" />
        <path d="M68 94C62 72 61 52 64 38C80 48 94 60 104 72Z" fill="#c7a2f5" />
        <path d="M232 94C238 72 239 52 236 38C220 48 206 60 196 72Z" fill="#c7a2f5" />
      </g>
    ),
    face: (
      <>
        <path d="M150 58C142 74 144 86 150 96C156 86 158 74 150 58Z" fill="#c7a2f5" />
        <path d="M126 60C122 70 124 78 130 86C133 78 132 68 126 60ZM174 60C178 70 176 78 170 86C167 78 168 68 174 60Z" fill="#5d4482" />
        <Eyes white="#fff6d8" ink="#2a1a3f" rx={14} ry={18} />
        <path d="M84 118C94 110 108 110 118 116" fill="none" stroke="#1f1330" strokeWidth="5" strokeLinecap="round" />
        <path d="M184 110C194 104 208 106 218 116" fill="none" stroke="#1f1330" strokeWidth="5" strokeLinecap="round" />
        <Cheeks color="#f08bbd" y={182} gap={72} />
        <path d="M143 172H157C159 172 160 174 158 176L152 182C151 183 149 183 148 182L142 176C140 174 141 172 143 172Z" fill="#f08bbd" />
        <path d="M150 183C150 196 132 198 128 188M150 183C150 196 168 198 172 188" fill="none" stroke="#f3e6ff" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M159 194L164 206L169 193Z" fill="#fff" />
        <path d="M66 164L36 158M66 174L36 178M234 164L264 158M234 174L264 178" stroke="#cbb3ea" strokeWidth="3.5" strokeLinecap="round" />
      </>
    ),
    front: (
      <g className={s.bow} transform="rotate(-14 220 70)" stroke="#1f1330" strokeWidth="5" strokeLinejoin="round">
        <path d="M202 70L176 52L182 70L176 88ZM238 70L264 52L258 70L264 88Z" fill="#ffc4e1" />
        <circle cx="220" cy="70" r="21" fill="#f77fb8" />
        <path d="M220 70C214 62 226 56 231 64C237 76 222 86 211 79" fill="none" stroke="#fff" strokeWidth="4.5" strokeLinecap="round" />
      </g>
    ),
    chest: (
      <>
        <path d="M106 236C132 250 168 250 194 236L192 250C168 262 132 262 108 250Z" fill="#f49ac8" stroke="#1f1330" strokeWidth="4" strokeLinejoin="round" />
        <g transform="translate(150 264) scale(1.35)">
          <path d={STAR} fill="#ffe08a" stroke="#1f1330" strokeWidth="2.6" strokeLinejoin="round" />
        </g>
      </>
    ),
  },

  // Kucing peri: bulu ungu muda berponi, pita polkadot di telinga, gaun biru, dan tongkat bintang.
  peri: {
    line: "#5b3f9c",
    fur: "#cdb4f6",
    belly: "#f3eaff",
    paw: "#fff7ff",
    back: (
      <g stroke="#5b3f9c" strokeWidth="5" strokeLinejoin="round">
        <path className={s.wingL} d="M106 258C74 214 34 214 26 238C20 256 36 266 48 268C36 276 38 296 56 298C76 300 96 288 108 276Z" fill="#e6f6ff" />
        <path className={s.wingR} d="M194 258C226 214 266 214 274 238C280 256 264 266 252 268C264 276 262 296 244 298C224 300 204 288 192 276Z" fill="#e6f6ff" />
        <path className={s.tail} d="M194 334C246 344 274 312 262 280C257 266 238 270 242 284C248 306 228 318 192 308Z" fill="#cdb4f6" />
      </g>
    ),
    behind: (
      <g strokeWidth="5" strokeLinejoin="round">
        <path d="M58 118C46 84 44 50 52 28C56 18 66 18 74 24C96 38 114 52 128 70Z" fill="#cdb4f6" stroke="#5b3f9c" />
        <path d="M242 118C254 84 256 50 248 28C244 18 234 18 226 24C204 38 186 52 172 70Z" fill="#cdb4f6" stroke="#5b3f9c" />
        <path d="M70 94C64 74 63 56 66 44C80 52 94 62 104 74Z" fill="#ffc4e1" />
        <path d="M230 94C236 74 237 56 234 44C220 52 206 62 196 74Z" fill="#ffc4e1" />
      </g>
    ),
    face: (
      <>
        <path d="M150 122C186 122 226 134 226 166C226 200 190 221 150 221C110 221 74 200 74 166C74 134 114 122 150 122Z" fill="#fffaff" />
        <path d="M51 132C54 92 88 59 150 59C212 59 246 92 249 132C236 128 222 118 212 104C206 120 192 128 176 130C180 120 180 110 176 102C164 124 138 134 104 132C110 126 114 118 114 110C98 124 74 134 51 132Z" fill="#a987e8" />
        <path d="M104 132C138 134 164 124 176 102M176 130C192 128 206 120 212 104" fill="none" stroke="#5b3f9c" strokeWidth="4" strokeLinecap="round" />
        <path d="M92 84C106 74 122 70 138 70" fill="none" stroke="#cbb2f7" strokeWidth="7" strokeLinecap="round" />
        <g className={s.eyes}>
          <ellipse cx="106" cy="160" rx="16" ry="19" fill="#4a2f8a" />
          <ellipse cx="106" cy="168" rx="10" ry="9" fill="#9a74e6" />
          <circle cx="112" cy="152" r="6" fill="#fff" />
          <circle cx="100" cy="169" r="3" fill="#fff" />
          <path d="M91 149L80 142M92 158L80 155" stroke="#4a2f8a" strokeWidth="4.5" strokeLinecap="round" />
        </g>
        <path d="M178 164C186 152 204 152 212 164M212 164L222 158M208 158L215 149" fill="none" stroke="#4a2f8a" strokeWidth="5.5" strokeLinecap="round" />
        <Cheeks color="#ffb3d3" y={186} gap={62} />
        <path d="M144 178H156C158 178 159 180 157 182L152 187C151 188 149 188 148 187L143 182C141 180 142 178 144 178Z" fill="#f277b4" />
        <path d="M150 188C150 200 134 201 130 192M150 188C150 200 166 201 170 192" fill="none" stroke="#5b3f9c" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M56 176L30 172M58 187L32 192M244 176L270 172M242 187L268 192" stroke="#8f6fd0" strokeWidth="3.5" strokeLinecap="round" />
      </>
    ),
    front: (
      <g className={s.bow}>
        <DotBow x={74} y={68} r={-34} k={0.86} a="#ff9ccb" b="#fff0f8" line="#5b3f9c" />
        <DotBow x={226} y={68} r={34} k={0.86} a="#ff9ccb" b="#fff0f8" line="#5b3f9c" />
        <g transform="translate(150 84) scale(1.25)">
          <path d={STAR} fill="#ffe08a" stroke="#5b3f9c" strokeWidth="2.8" strokeLinejoin="round" />
        </g>
      </g>
    ),
    chest: (
      <>
        <path d="M112 234C130 244 170 244 188 234C196 262 214 292 228 312C222 326 210 326 202 318C196 330 182 332 174 322C168 334 152 336 150 324C148 336 132 334 126 322C118 332 104 330 98 318C90 326 78 326 72 312C86 292 104 262 112 234Z" fill="#fff0f8" stroke="#5b3f9c" strokeWidth="5" strokeLinejoin="round" />
        <path d="M112 234C130 244 170 244 188 234C194 258 206 282 219 300C176 316 124 316 81 300C94 282 106 258 112 234Z" fill="#9fd4f7" stroke="#5b3f9c" strokeWidth="4" strokeLinejoin="round" />
        <path d="M94 286C130 300 170 300 206 286" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
        <DotBow x={150} y={244} r={0} k={0.72} a="#ff9ccb" b="#fff0f8" line="#5b3f9c" />
      </>
    ),
    hold: (
      <g strokeLinejoin="round" stroke="#5b3f9c">
        <path d="M242 244L282 132" strokeWidth="15" strokeLinecap="round" />
        <path d="M242 244L282 132" stroke="#fff0f8" strokeWidth="6" strokeLinecap="round" />
        <g transform="translate(290 108) rotate(18) scale(3.1)">
          <path d={STAR} fill="#ffe08a" strokeWidth="1.9" />
        </g>
      </g>
    ),
  },

  // Dino kecil bertopi pesta.
  dino: {
    line: "#1f5138",
    fur: "#74c77a",
    belly: "#fbefc4",
    paw: "#74c77a",
    back: (
      <g stroke="#1f5138" strokeWidth="5" strokeLinejoin="round">
        <path d="M232 296L250 280L252 302ZM256 304L276 294L272 314Z" fill="#ff9d5c" />
        <path className={s.tail} d="M190 342C230 350 266 340 288 306C262 316 236 308 200 282Z" fill="#74c77a" />
      </g>
    ),
    behind: (
      <g fill="#ff9d5c" stroke="#1f5138" strokeWidth="5" strokeLinejoin="round">
        <path d="M62 104C44 94 34 80 32 66C50 64 70 70 84 82Z" />
        <path d="M50 142C34 138 22 128 16 116C32 108 50 110 62 118Z" />
        <path d="M238 104C256 94 266 80 268 66C250 64 230 70 216 82Z" />
        <path d="M250 142C266 138 278 128 284 116C268 108 250 110 238 118Z" />
      </g>
    ),
    face: (
      <>
        <g fill="#5cb167">
          <ellipse cx="86" cy="96" rx="11" ry="8" transform="rotate(-24 86 96)" />
          <ellipse cx="108" cy="80" rx="7" ry="5" />
          <ellipse cx="222" cy="104" rx="9" ry="7" transform="rotate(24 222 104)" />
        </g>
        <ellipse cx="150" cy="183" rx="68" ry="37" fill="#a5e09b" />
        <Eyes y={134} gap={50} ink="#1c3528" />
        <Cheeks color="#ff9f8a" y={164} gap={82} />
        <ellipse cx="136" cy="164" rx="4" ry="5" fill="#1f5138" />
        <ellipse cx="164" cy="164" rx="4" ry="5" fill="#1f5138" />
        <path d="M112 182C124 210 176 210 188 182Z" fill="#8d2f3c" stroke="#1f5138" strokeWidth="4.5" strokeLinejoin="round" />
        <path d="M132 200C142 193 158 193 168 200C158 205 142 205 132 200Z" fill="#ff8f8f" />
        <path d="M122 184L128 194L134 184ZM166 184L172 194L178 184Z" fill="#fff" />
      </>
    ),
    front: (
      <g className={s.bow} transform="rotate(9 160 62)" stroke="#1f5138" strokeWidth="5" strokeLinejoin="round">
        <path d="M122 68L158 -4L196 66C174 78 142 80 122 68Z" fill="#ffd24f" />
        <path d="M138 38L176 28L184 44L130 54Z" fill="#ff7b6b" stroke="none" />
        <path d="M122 68L158 -4L196 66C174 78 142 80 122 68Z" fill="none" />
        <circle cx="158" cy="-6" r="13" fill="#fff" />
      </g>
    ),
  },

  // Beruang di dalam helm astronot.
  astronot: {
    line: "#223056",
    fur: "#f5f8ff",
    belly: "#ffffff",
    paw: "#ff8f5a",
    back: (
      <g stroke="#223056" strokeWidth="5" strokeLinejoin="round">
        <rect x="82" y="236" width="136" height="82" rx="20" fill="#8fa6d6" />
      </g>
    ),
    behind: (
      <g stroke="#223056" strokeWidth="5">
        <path d="M150 34V10" strokeLinecap="round" />
        <circle cx="150" cy="4" r="10" fill="#ffd24f" />
        <rect x="24" y="118" width="26" height="52" rx="12" fill="#ff8f5a" />
        <rect x="250" y="118" width="26" height="52" rx="12" fill="#ff8f5a" />
        <circle cx="150" cy="136" r="106" fill="#f5f8ff" />
      </g>
    ),
    face: (
      <>
        <ellipse cx="150" cy="142" rx="90" ry="82" fill="#2f4a8a" stroke="#223056" strokeWidth="5" />
        <g stroke="#5a3620" strokeWidth="5">
          <circle cx="96" cy="92" r="21" fill="#c98a55" />
          <circle cx="204" cy="92" r="21" fill="#c98a55" />
        </g>
        <circle cx="96" cy="92" r="10" fill="#f3cfa2" />
        <circle cx="204" cy="92" r="10" fill="#f3cfa2" />
        <path d="M150 80C196 80 226 108 226 148C226 190 192 212 150 212C108 212 74 190 74 148C74 108 104 80 150 80Z" fill="#c98a55" stroke="#5a3620" strokeWidth="5" />
        <ellipse cx="150" cy="180" rx="37" ry="27" fill="#f7dcb6" />
        <Eyes y={146} gap={38} rx={12.5} ry={16} ink="#38200f" />
        <Cheeks color="#f0876b" y={174} gap={57} />
        <ellipse cx="150" cy="168" rx="11" ry="8" fill="#5a3620" />
        <path d="M150 176C150 190 134 191 131 183M150 176C150 190 166 191 169 183" fill="none" stroke="#5a3620" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M82 104C92 84 108 74 126 70" fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round" opacity="0.75" />
        <path d="M74 126L76 120" stroke="#fff" strokeWidth="9" strokeLinecap="round" opacity="0.75" />
      </>
    ),
    chest: (
      <>
        <path d="M100 236C128 252 172 252 200 236" fill="none" stroke="#ff8f5a" strokeWidth="11" strokeLinecap="round" />
        <rect x="122" y="268" width="56" height="36" rx="10" fill="#d5dff2" stroke="#223056" strokeWidth="4" />
        <circle cx="136" cy="286" r="6" fill="#ff6f6f" />
        <circle cx="150" cy="286" r="6" fill="#ffd24f" />
        <circle cx="164" cy="286" r="6" fill="#5fc9a5" />
      </>
    ),
  },

  // Unicorn bersurai tiga warna.
  unicorn: {
    line: "#8a4477",
    fur: "#fffafd",
    belly: "#fff0f8",
    paw: "#ffc861",
    back: (
      <g className={s.tail} stroke="#8a4477" strokeWidth="5" strokeLinejoin="round">
        <path d="M194 314C232 352 280 340 278 296C276 268 252 262 246 278C262 300 232 312 200 286Z" fill="#ff9cc6" />
        <path d="M200 304C226 326 256 322 262 298" fill="none" stroke="#b99af0" strokeWidth="9" strokeLinecap="round" />
      </g>
    ),
    behind: (
      <g stroke="#8a4477" strokeWidth="5" strokeLinejoin="round">
        <path d="M196 60C250 40 292 84 280 132C300 158 290 204 256 212C240 220 226 208 230 190Z" fill="#ff9cc6" />
        <path d="M246 88C264 112 262 146 252 184" fill="none" stroke="#b99af0" strokeWidth="13" strokeLinecap="round" />
        <path d="M266 100C274 126 274 158 264 186" fill="none" stroke="#8fdcd0" strokeWidth="9" strokeLinecap="round" />
        <path d="M70 92C56 66 56 42 64 26C84 34 100 50 106 72Z" fill="#fffafd" />
        <path d="M230 92C244 66 244 42 236 26C216 34 200 50 194 72Z" fill="#fffafd" />
        <path d="M76 78C70 62 70 50 73 42C84 50 92 60 95 72ZM224 78C230 62 230 50 227 42C216 50 208 60 205 72Z" fill="#ffb9d8" stroke="none" />
      </g>
    ),
    face: (
      <>
        <path d="M150 158C190 158 214 172 214 192C214 212 188 221 150 221C112 221 86 212 86 192C86 172 110 158 150 158Z" fill="#ffdcec" />
        <Eyes y={140} gap={50} ink="#4a2348" />
        <path d="M84 128L72 120M82 138L69 134M216 128L228 120M218 138L231 134" stroke="#8a4477" strokeWidth="4.5" strokeLinecap="round" />
        <Cheeks color="#ff9cc6" y={170} gap={78} />
        <ellipse cx="134" cy="184" rx="4" ry="5" fill="#c06a9d" />
        <ellipse cx="166" cy="184" rx="4" ry="5" fill="#c06a9d" />
        <path d="M134 199C142 208 158 208 166 199" fill="none" stroke="#8a4477" strokeWidth="4.5" strokeLinecap="round" />
      </>
    ),
    front: (
      <g stroke="#8a4477" strokeWidth="5" strokeLinejoin="round">
        <path d="M130 66L150 -22L170 66C158 72 142 72 130 66Z" fill="#ffd76f" />
        <path d="M136 44L166 34M141 20L160 13" stroke="#e39a2f" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M172 58C156 48 124 50 104 74C92 90 100 108 118 102C136 96 150 88 172 58Z" fill="#b99af0" />
        <path d="M168 58C184 50 208 58 214 78C216 92 204 98 194 92C182 86 174 76 168 58Z" fill="#8fdcd0" />
        <path d="M166 60C150 58 132 66 122 82" fill="none" stroke="#dccbfb" strokeWidth="6" strokeLinecap="round" />
      </g>
    ),
  },

  // Lila si kelelawar: telinga lebar, sayap berlekuk, syal rajut mint, dan jepit bulan sabit.
  lila: {
    line: "#2a1746",
    fur: "#6d4ba3",
    belly: "#b99ee8",
    paw: "#9272cc",
    back: (
      <g fill="#8a67c6" stroke="#2a1746" strokeWidth="5" strokeLinejoin="round">
        <g className={s.wingL}>
          <path d="M110 260C86 212 42 192 -2 200C10 218 9 236 0 252C18 248 30 257 34 273C48 263 62 269 68 287C82 278 96 283 108 298Z" />
          <path d="M104 262C72 244 40 236 0 252M104 268C76 260 54 262 34 273" fill="none" strokeWidth="3.5" strokeLinecap="round" />
        </g>
        <g className={s.wingR}>
          <path d="M190 260C214 212 258 192 302 200C290 218 291 236 300 252C282 248 270 257 266 273C252 263 238 269 232 287C218 278 204 283 192 298Z" />
          <path d="M196 262C228 244 260 236 300 252M196 268C224 260 246 262 266 273" fill="none" strokeWidth="3.5" strokeLinecap="round" />
        </g>
      </g>
    ),
    behind: (
      <g strokeWidth="5" strokeLinejoin="round">
        <path d="M62 128C22 104 -4 58 6 18C9 6 22 2 34 8C74 24 112 46 128 74Z" fill="#6d4ba3" stroke="#2a1746" />
        <path d="M238 128C278 104 304 58 294 18C291 6 278 2 266 8C226 24 188 46 172 74Z" fill="#6d4ba3" stroke="#2a1746" />
        <path d="M64 102C38 82 22 54 26 30C54 40 84 56 100 76Z" fill="#ffc3a3" />
        <path d="M236 102C262 82 278 54 274 30C246 40 216 56 200 76Z" fill="#ffc3a3" />
        <path d="M40 46C52 56 62 68 70 82M260 46C248 56 238 68 230 82" fill="none" stroke="#f0a27e" strokeWidth="4" strokeLinecap="round" />
      </g>
    ),
    face: (
      <>
        <path d="M150 112C170 82 228 92 233 146C236 193 196 217 150 217C104 217 64 193 67 146C72 92 130 82 150 112Z" fill="#d9c6f7" />
        <g className={s.eyes}>
          {[108, 192].map((x) => (
            <g key={x}>
              <ellipse cx={x} cy="148" rx="20" ry="23" fill="#2a1746" />
              <path d={`M${x - 14} 156C${x - 8} 170 ${x + 8} 170 ${x + 14} 156C${x + 8} 161 ${x - 8} 161 ${x - 14} 156Z`} fill="#f5b04a" />
              <circle cx={x + 7} cy="139" r="7" fill="#fff" />
              <circle cx={x - 7} cy="150" r="3" fill="#fff" />
            </g>
          ))}
        </g>
        <path d="M90 116C98 109 110 108 118 112M182 112C190 108 202 109 210 116" fill="none" stroke="#2a1746" strokeWidth="4.5" strokeLinecap="round" />
        <Cheeks color="#ffa994" y={180} gap={64} />
        <path d="M140 170C138 162 147 160 150 165C153 160 162 162 160 170C158 177 153 179 150 181C147 179 142 177 140 170Z" fill="#6d4ba3" />
        <path d="M126 187C134 202 166 202 174 187" fill="none" stroke="#2a1746" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M157 198L163 210L170 192Z" fill="#fff" stroke="#2a1746" strokeWidth="3" strokeLinejoin="round" />
      </>
    ),
    front: (
      <g stroke="#2a1746" strokeWidth="5" strokeLinejoin="round">
        <path d="M124 66C124 48 134 36 146 26C147 36 154 41 166 36C163 45 168 54 178 58C174 72 134 78 124 66Z" fill="#6d4ba3" />
        <path d="M128 69C142 74 160 73 174 64" fill="none" stroke="#6d4ba3" strokeWidth="8" />
        <path d="M206 58A25 25 0 1 0 229 92A21 21 0 0 1 206 58Z" fill="#ffd76a" strokeWidth="4.5" />
      </g>
    ),
    chest: (
      <g stroke="#2a1746" strokeWidth="5" strokeLinejoin="round">
        <path d="M168 250L208 304L182 318L150 260Z" fill="#7fd9c0" />
        <path d="M176 277L191 268M186 296L202 286" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
        <path d="M184 319L180 330M194 314L193 326M204 308L206 319" fill="none" stroke="#7fd9c0" strokeLinecap="round" />
        <path d="M102 228C130 246 170 246 198 228C208 236 208 248 200 254C170 274 130 274 100 254C92 248 92 236 102 228Z" fill="#7fd9c0" />
        <path d="M122 245L118 258M150 249V263M178 245L182 258" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
      </g>
    ),
  },
};

function Head({ k }: { k: Kind }) {
  const f = LOOKS[k];
  return (
    <g className={s.head}>
      {f.behind}
      {k === "astronot" ? null : <path d={HEAD} fill={f.fur} stroke={f.line} strokeWidth="5" />}
      {f.face}
      {f.front}
    </g>
  );
}

/** Karakter utuh, tangan kanannya melambai. */
export function FriendBody({ k }: { k: Kind }) {
  const f = LOOKS[k];
  const arm = f.fur;
  return (
    <g>
      {f.back}
      {/* Tangan di belakang badan, supaya bahunya menyatu. */}
      <g stroke={f.line} strokeWidth="5" strokeLinejoin="round">
        <g transform="rotate(24 100 246)">
          <rect x="82" y="236" width="36" height="74" rx="18" fill={arm} />
          <path d="M82 286H118V292C118 316 82 316 82 292Z" fill={f.paw} />
        </g>
        <g className={s.wave}>
          {f.hold ? <g className={s.hold}>{f.hold}</g> : null}
          <g transform="rotate(-116 200 250)">
            <rect x="182" y="238" width="36" height="78" rx="18" fill={arm} />
            <path d="M182 292H218V298C218 322 182 322 182 298Z" fill={f.paw} />
          </g>
        </g>
        <path d="M112 212C84 262 84 326 112 344H188C216 326 216 262 188 212Z" fill={f.fur} />
        <ellipse cx="150" cy="302" rx="37" ry="37" fill={f.belly} stroke="none" />
        <ellipse cx="116" cy="350" rx="30" ry="18" fill={f.paw} />
        <ellipse cx="184" cy="350" rx="30" ry="18" fill={f.paw} />
      </g>
      {f.chest}
      <Head k={k} />
    </g>
  );
}

export function Friend({ k, className }: { k: Kind; className?: string }) {
  return (
    <svg viewBox="-10 -30 320 404" className={className} aria-hidden="true">
      <FriendBody k={k} />
    </svg>
  );
}

/** Kepala dan dua tangan yang bertengger di tepi atas foto. Tepi foto ada di y 206. */
export function Peek({ k, className }: { k: Kind; className?: string }) {
  const f = LOOKS[k];
  return (
    <svg viewBox="-10 -30 320 260" className={className} aria-hidden="true">
      <clipPath id={`kk-tepi-${k}`}>
        <rect x="-10" y="-40" width="320" height="246" />
      </clipPath>
      <g clipPath={`url(#kk-tepi-${k})`}>
        <Head k={k} />
      </g>
      <g fill={f.paw} stroke={f.line} strokeWidth="5" strokeLinejoin="round">
        {[76, 224].map((x) => (
          <g key={x}>
            <path d={`M${x - 25} 206C${x - 25} 180 ${x + 25} 180 ${x + 25} 206C${x + 25} 232 ${x - 25} 232 ${x - 25} 206Z`} />
            <path d={`M${x - 8} 212V221M${x + 8} 212V221`} fill="none" strokeWidth="4" strokeLinecap="round" />
          </g>
        ))}
      </g>
    </svg>
  );
}

/** Satu tangan yang bertumpu di tepi sesuatu. (x, y) = garis tepinya. */
export function Paw({ k, x, y, className }: { k: Kind; x: number; y: number; className?: string }) {
  const f = LOOKS[k];
  return (
    <g className={className} fill={f.paw} stroke={f.line} strokeWidth="5" strokeLinejoin="round">
      <path d={`M${x - 24} ${y}C${x - 24} ${y - 26} ${x + 24} ${y - 26} ${x + 24} ${y}C${x + 24} ${y + 26} ${x - 24} ${y + 26} ${x - 24} ${y}Z`} />
      <path d={`M${x - 8} ${y + 6}V${y + 15}M${x + 8} ${y + 6}V${y + 15}`} fill="none" strokeWidth="4" strokeLinecap="round" />
    </g>
  );
}

/** Kepala kecil untuk hiasan judul bagian. */
export function Face({ k, className }: { k: Kind; className?: string }) {
  return (
    <svg viewBox="-10 -30 320 262" className={className} aria-hidden="true">
      <Head k={k} />
    </svg>
  );
}
