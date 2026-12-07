// Ilustração original (SVG): três jovens lendo, cada um em uma pose diferente.

type Livro = { cx: number; cy: number; w: number; h: number; capa: string; capa2: string };

function LivroAberto({ cx, cy, w, h, capa, capa2 }: Livro) {
  // Livro visto de trás (capa para nós), segurado na frente do peito
  return (
    <g>
      <path d={`M${cx - w} ${cy + 4} L${cx} ${cy} L${cx} ${cy + h} L${cx - w} ${cy + h + 4}Z`} fill={capa} />
      <path d={`M${cx + w} ${cy + 4} L${cx} ${cy} L${cx} ${cy + h} L${cx + w} ${cy + h + 4}Z`} fill={capa2} />
      <path
        d={`M${cx - w} ${cy + 4} L${cx} ${cy} L${cx + w} ${cy + 4}`}
        fill="none"
        stroke="#fff8e7"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <rect x={cx + 8} y={cy + 14} width={w - 18} height="4" rx="2" fill="rgba(255,255,255,0.7)" />
      <rect x={cx + 8} y={cy + 22} width={w - 26} height="4" rx="2" fill="rgba(255,255,255,0.45)" />
    </g>
  );
}

type Cabelo = "curto" | "longo" | "coque" | "cacheado";

type PessoaProps = {
  x: number;
  pose: "chao" | "empe";
  pele: string;
  cabelo: Cabelo;
  corCabelo: string;
  camisa: string;
  calca: string;
  capa: string;
  capa2: string;
};

function Pessoa({ x, pose, pele, cabelo, corCabelo, camisa, calca, capa, capa2 }: PessoaProps) {
  const ch = pose === "chao" ? 186 : 152; // centro da cabeça
  const torsoY = ch + 26;
  const torsoH = pose === "chao" ? 96 : 98;
  const livroY = ch + 42;
  const ombroY = ch + 40;
  const maoY = livroY + 22;

  return (
    <g>
      {/* sombra no chão */}
      {pose === "empe" && <ellipse cx={x} cy="331" rx="42" ry="5" fill="rgba(0,0,0,0.25)" />}

      {/* cabelo comprido (atrás da cabeça) */}
      {cabelo === "longo" && (
        <>
          <rect x={x - 29} y={ch - 10} width="13" height="58" rx="6" fill={corCabelo} />
          <rect x={x + 16} y={ch - 10} width="13" height="58" rx="6" fill={corCabelo} />
        </>
      )}
      {cabelo === "cacheado" && (
        <>
          <circle cx={x - 19} cy={ch - 20} r="12" fill={corCabelo} />
          <circle cx={x} cy={ch - 30} r="14" fill={corCabelo} />
          <circle cx={x + 19} cy={ch - 20} r="12" fill={corCabelo} />
          <circle cx={x - 27} cy={ch - 6} r="8" fill={corCabelo} />
          <circle cx={x + 27} cy={ch - 6} r="8" fill={corCabelo} />
        </>
      )}

      {/* pernas */}
      {pose === "chao" ? (
        <>
          <path
            d={`M${x - 58} 326 Q${x - 50} 296 ${x} 298 Q${x + 50} 296 ${x + 58} 326 Q${x} 336 ${x - 58} 326Z`}
            fill={calca}
          />
          <ellipse cx={x - 30} cy="326" rx="17" ry="7" fill="#f8fafc" />
          <ellipse cx={x + 30} cy="326" rx="17" ry="7" fill="#f8fafc" />
        </>
      ) : (
        <>
          <rect x={x - 21} y="266" width="18" height="60" rx="8" fill={calca} />
          <rect x={x + 3} y="266" width="18" height="60" rx="8" fill={calca} />
          <ellipse cx={x - 12} cy="328" rx="15" ry="6" fill="#f8fafc" />
          <ellipse cx={x + 12} cy="328" rx="15" ry="6" fill="#f8fafc" />
        </>
      )}

      {/* tronco */}
      <rect x={x - 27} y={torsoY} width="54" height={torsoH} rx="24" fill={camisa} />

      {/* pescoço, orelhas e cabeça */}
      <rect x={x - 6} y={ch + 12} width="12" height="16" fill={pele} />
      <circle cx={x - 24} cy={ch + 2} r="4.5" fill={pele} />
      <circle cx={x + 24} cy={ch + 2} r="4.5" fill={pele} />
      <circle cx={x} cy={ch} r="24" fill={pele} />

      {/* cabelo (franja/topo) */}
      <path
        d={`M${x - 25} ${ch - 2} Q${x - 27} ${ch - 28} ${x} ${ch - 28} Q${x + 27} ${ch - 28} ${x + 25} ${ch - 2} Q${x + 14} ${ch - 16} ${x} ${ch - 14} Q${x - 14} ${ch - 16} ${x - 25} ${ch - 2}Z`}
        fill={corCabelo}
      />
      {cabelo === "coque" && <circle cx={x} cy={ch - 32} r="11" fill={corCabelo} />}

      {/* rosto: olhando para o livro */}
      <path d={`M${x - 12} ${ch + 4} q4 3 8 0`} fill="none" stroke="#2b1b17" strokeWidth="2" strokeLinecap="round" />
      <path d={`M${x + 4} ${ch + 4} q4 3 8 0`} fill="none" stroke="#2b1b17" strokeWidth="2" strokeLinecap="round" />
      <path d={`M${x - 4} ${ch + 14} q4 3 8 0`} fill="none" stroke="#2b1b17" strokeWidth="2" strokeLinecap="round" />
      <circle cx={x - 15} cy={ch + 10} r="3.5" fill="rgba(244,63,94,0.25)" />
      <circle cx={x + 15} cy={ch + 10} r="3.5" fill="rgba(244,63,94,0.25)" />

      {/* livro */}
      <LivroAberto cx={x} cy={livroY} w={34} h={36} capa={capa} capa2={capa2} />

      {/* braços e mãos */}
      <line x1={x - 22} y1={ombroY} x2={x - 34} y2={maoY} stroke={camisa} strokeWidth="13" strokeLinecap="round" />
      <line x1={x + 22} y1={ombroY} x2={x + 34} y2={maoY} stroke={camisa} strokeWidth="13" strokeLinecap="round" />
      <circle cx={x - 34} cy={maoY} r="7" fill={pele} />
      <circle cx={x + 34} cy={maoY} r="7" fill={pele} />
    </g>
  );
}

function LivroFlutuante({ x, y, giro, cor, atraso }: { x: number; y: number; giro: number; cor: string; atraso: string }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${giro})`}>
      <g className="flutua" style={{ animationDelay: atraso }}>
        <rect x="-17" y="-22" width="34" height="44" rx="4" fill={cor} />
        <rect x="-17" y="-22" width="7" height="44" rx="3" fill="rgba(0,0,0,0.2)" />
        <rect x="-4" y="-12" width="16" height="4" rx="2" fill="rgba(255,255,255,0.75)" />
        <rect x="-4" y="-4" width="11" height="4" rx="2" fill="rgba(255,255,255,0.45)" />
      </g>
    </g>
  );
}

export default function IlustracaoLeitores() {
  return (
    <svg
      className="auth-ilustracao"
      viewBox="0 0 600 354"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      {/* estrelinhas */}
      <g fill="#ffd60a">
        <circle cx="60" cy="40" r="3" className="pisca" />
        <circle cx="240" cy="30" r="2.5" className="pisca" style={{ animationDelay: "0.8s" }} />
        <circle cx="430" cy="48" r="3" className="pisca" style={{ animationDelay: "1.5s" }} />
        <circle cx="570" cy="20" r="2.5" className="pisca" style={{ animationDelay: "0.4s" }} />
      </g>

      {/* livros flutuando */}
      <LivroFlutuante x={120} y={78} giro={-14} cor="#ff6a13" atraso="0s" />
      <LivroFlutuante x={310} y={40} giro={10} cor="#ffd60a" atraso="1.2s" />
      <LivroFlutuante x={505} y={86} giro={-8} cor="#2dd4bf" atraso="2.2s" />

      {/* pilha de livros (esquerda) */}
      <g>
        <rect x="186" y="310" width="74" height="20" rx="3" fill="#2dd4bf" />
        <rect x="192" y="290" width="62" height="20" rx="3" fill="#ff6a13" />
        <rect x="188" y="270" width="68" height="20" rx="3" fill="#60a5fa" />
        <rect x="196" y="316" width="30" height="3" rx="1.5" fill="rgba(255,255,255,0.6)" />
        <rect x="200" y="296" width="24" height="3" rx="1.5" fill="rgba(255,255,255,0.6)" />
        <rect x="194" y="276" width="28" height="3" rx="1.5" fill="rgba(255,255,255,0.6)" />
      </g>

      {/* pilha com caneca (direita) */}
      <g>
        <rect x="364" y="310" width="76" height="20" rx="3" fill="#f43f5e" />
        <rect x="370" y="290" width="64" height="20" rx="3" fill="#ffd60a" />
        <rect x="374" y="316" width="30" height="3" rx="1.5" fill="rgba(255,255,255,0.6)" />
        <rect x="378" y="296" width="24" height="3" rx="1.5" fill="rgba(0,0,0,0.25)" />
        <rect x="388" y="266" width="22" height="24" rx="5" fill="#fff8e7" />
        <path d="M410 272 q10 0 10 9 q0 9 -10 9" fill="none" stroke="#fff8e7" strokeWidth="4" />
        <path d="M394 258 q-4 -8 0 -14 M404 258 q-4 -8 0 -14" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="2.5" strokeLinecap="round" className="vapor" />
      </g>

      {/* almofada da jovem da direita */}
      <ellipse cx="495" cy="322" rx="76" ry="19" fill="#ffd60a" />
      <ellipse cx="495" cy="318" rx="76" ry="19" fill="#ffe34d" />

      {/* os três jovens */}
      <Pessoa
        x={105}
        pose="chao"
        pele="#f2c9a0"
        cabelo="coque"
        corCabelo="#2b1b17"
        camisa="#ff6a13"
        calca="#23307a"
        capa="#6d28d9"
        capa2="#8b5cf6"
      />
      <Pessoa
        x={300}
        pose="empe"
        pele="#8d5a3b"
        cabelo="cacheado"
        corCabelo="#1a1326"
        camisa="#ffd60a"
        calca="#3b4a9a"
        capa="#14b8a6"
        capa2="#2dd4bf"
      />
      <g transform="translate(0 -12)">
        <Pessoa
          x={495}
          pose="chao"
          pele="#d9a074"
          cabelo="longo"
          corCabelo="#5a2e1a"
          camisa="#60a5fa"
          calca="#1e2a5e"
          capa="#ea580c"
          capa2="#ff6a13"
        />
      </g>

      {/* chão */}
      <rect x="-120" y="330" width="840" height="30" fill="rgba(0,0,0,0.35)" />
    </svg>
  );
}
