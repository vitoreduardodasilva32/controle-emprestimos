import { Emprestimo, FiltroStatus, situacaoDe } from "@/lib/tipos";

type Props = {
  emprestimos: Emprestimo[];
  statusAtivo: FiltroStatus;
  onSelecionar: (s: FiltroStatus) => void;
};

const RAIO = 52;
const CIRCUNFERENCIA = 2 * Math.PI * RAIO;

export default function Resumo({ emprestimos, statusAtivo, onSelecionar }: Props) {
  // Contadores calculados automaticamente a partir da lista
  const total = emprestimos.length;
  const emAberto = emprestimos.filter((e) => !e.devolvido).length;
  const devolvidos = emprestimos.filter((e) => e.devolvido).length;
  const atrasados = emprestimos.filter((e) => situacaoDe(e) === "atrasado").length;
  const noPrazo = emAberto - atrasados;

  // Fatias do anel (cada livro entra em apenas uma)
  const fatias = [
    { valor: noPrazo, cor: "var(--azul)" },
    { valor: atrasados, cor: "var(--vermelho)" },
    { valor: devolvidos, cor: "var(--verde)" },
  ];

  let acumulado = 0;
  const arcos = fatias.map((f) => {
    const tamanho = total > 0 ? (f.valor / total) * CIRCUNFERENCIA : 0;
    const arco = { ...f, tamanho, deslocamento: -acumulado };
    acumulado += tamanho;
    return arco;
  });

  const linhas: { rotulo: string; valor: number; cor: string; filtro: FiltroStatus }[] = [
    { rotulo: "Total de empréstimos", valor: total, cor: "var(--roxo-2)", filtro: "todos" },
    { rotulo: "Emprestados (em aberto)", valor: emAberto, cor: "var(--azul)", filtro: "emprestado" },
    { rotulo: "Devolvidos", valor: devolvidos, cor: "var(--verde)", filtro: "devolvido" },
    { rotulo: "Atrasados", valor: atrasados, cor: "var(--vermelho)", filtro: "atrasado" },
  ];

  const pctDevolvido = total > 0 ? Math.round((devolvidos / total) * 100) : 0;

  return (
    <section className="visao" aria-label="Resumo geral">
      <div className="anel">
        <svg viewBox="0 0 140 140" role="img" aria-label={`${pctDevolvido}% dos livros já devolvidos`}>
          <circle cx="70" cy="70" r={RAIO} className="anel-fundo" />
          {arcos.map(
            (a, i) =>
              a.tamanho > 0 && (
                <circle
                  key={i}
                  cx="70"
                  cy="70"
                  r={RAIO}
                  className="anel-arco"
                  style={{ stroke: a.cor }}
                  strokeDasharray={`${a.tamanho} ${CIRCUNFERENCIA - a.tamanho}`}
                  strokeDashoffset={a.deslocamento}
                  transform="rotate(-90 70 70)"
                />
              )
          )}
        </svg>
        <div className="anel-centro">
          <strong>{pctDevolvido}%</strong>
          <span>devolvidos</span>
        </div>
      </div>

      <ul className="visao-lista">
        {linhas.map((l) => (
          <li key={l.rotulo}>
            <button
              type="button"
              className={`visao-linha ${statusAtivo === l.filtro ? "ativo" : ""}`}
              onClick={() => onSelecionar(l.filtro)}
            >
              <span className="visao-ponto" style={{ background: l.cor }} />
              <span className="visao-rotulo">{l.rotulo}</span>
              <span className="visao-valor">{l.valor}</span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
