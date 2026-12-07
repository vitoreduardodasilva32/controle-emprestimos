import { FiltroStatus } from "@/lib/tipos";

type Props = {
  status: FiltroStatus;
  atrasados: number;
  emAberto: number;
  onStatus: (s: FiltroStatus) => void;
};

export default function Sidebar({ status, atrasados, emAberto, onStatus }: Props) {
  const itens: { valor: FiltroStatus; rotulo: string; icone: string; contador?: number; alerta?: boolean }[] = [
    { valor: "todos", rotulo: "Todos", icone: "🗂️" },
    { valor: "emprestado", rotulo: "Em aberto", icone: "📖", contador: emAberto },
    { valor: "atrasado", rotulo: "Atrasados", icone: "⏰", contador: atrasados, alerta: true },
    { valor: "devolvido", rotulo: "Devolvidos", icone: "✅" },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <span className="sidebar-logo-icone">📖</span>
        <span className="sidebar-logo-texto">
          Controle<strong>Livros</strong>
        </span>
      </div>

      <p className="sidebar-titulo">Navegação</p>
      <nav className="sidebar-nav" aria-label="Navegação principal">
        {itens.map((i) => (
          <button
            key={i.valor}
            type="button"
            className={`sidebar-item ${status === i.valor ? "ativo" : ""}`}
            onClick={() => onStatus(i.valor)}
          >
            <span className="sidebar-icone" aria-hidden="true">
              {i.icone}
            </span>
            <span className="sidebar-rotulo">{i.rotulo}</span>
            {i.contador !== undefined && i.contador > 0 && (
              <span className={`sidebar-contador ${i.alerta ? "alerta" : ""}`}>{i.contador}</span>
            )}
          </button>
        ))}
      </nav>
    </aside>
  );
}
