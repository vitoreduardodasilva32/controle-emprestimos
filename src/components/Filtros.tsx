import { CATEGORIAS, FiltroStatus } from "@/lib/tipos";

type Props = {
  status: FiltroStatus;
  categoria: string;
  busca: string;
  onStatus: (s: FiltroStatus) => void;
  onCategoria: (c: string) => void;
  onBusca: (b: string) => void;
};

const OPCOES: { valor: FiltroStatus; rotulo: string }[] = [
  { valor: "todos", rotulo: "Todos" },
  { valor: "emprestado", rotulo: "Emprestados" },
  { valor: "atrasado", rotulo: "Atrasados" },
  { valor: "devolvido", rotulo: "Devolvidos" },
];

export default function Filtros({
  status,
  categoria,
  busca,
  onStatus,
  onCategoria,
  onBusca,
}: Props) {
  return (
    <section className="filtros" aria-label="Filtros">
      <div className="busca-caixa">
        <span aria-hidden="true">🔍</span>
        <input
          type="search"
          value={busca}
          onChange={(e) => onBusca(e.target.value)}
          placeholder="Buscar por título ou nome do leitor..."
          aria-label="Buscar por título ou leitor"
        />
      </div>

      <select
        className="select-categoria"
        value={categoria}
        onChange={(e) => onCategoria(e.target.value)}
        aria-label="Filtrar por categoria"
      >
        <option value="todas">Todas as categorias</option>
        {CATEGORIAS.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>

      <div className="grupo-status" role="group" aria-label="Filtrar por status">
        {OPCOES.map((o) => (
          <button
            key={o.valor}
            type="button"
            className={`pilula ${status === o.valor ? "ativo" : ""}`}
            onClick={() => onStatus(o.valor)}
          >
            {o.rotulo}
          </button>
        ))}
      </div>
    </section>
  );
}
