import { Emprestimo } from "@/lib/tipos";
import ItemEmprestimo from "./ItemEmprestimo";

type Props = {
  emprestimos: Emprestimo[];
  vazioPorFiltro: boolean;
  onDevolver: (id: string) => void;
  onExcluir: (id: string) => void;
};

export default function ListaEmprestimos({
  emprestimos,
  vazioPorFiltro,
  onDevolver,
  onExcluir,
}: Props) {
  if (emprestimos.length === 0) {
    return (
      <div className="vazio">
        <span className="vazio-icone" aria-hidden="true">
          📭
        </span>
        <p>
          {vazioPorFiltro
            ? "Nenhum empréstimo corresponde aos filtros escolhidos."
            : "Nenhum empréstimo registrado ainda. Use o botão “Novo empréstimo” para cadastrar o primeiro."}
        </p>
      </div>
    );
  }

  return (
    <div className="tabela-wrap">
      <table className="tabela">
        <thead>
          <tr>
            <th>Livro</th>
            <th>Leitor</th>
            <th>Categoria</th>
            <th>Emprestado em</th>
            <th>Devolução prevista</th>
            <th>Situação</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {emprestimos.map((e) => (
            <ItemEmprestimo
              key={e.id}
              emprestimo={e}
              onDevolver={onDevolver}
              onExcluir={onExcluir}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}
