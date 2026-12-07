import { Emprestimo, diasDeAtraso, formatarData, situacaoDe } from "@/lib/tipos";

type Props = {
  emprestimo: Emprestimo;
  onDevolver: (id: string) => void;
  onExcluir: (id: string) => void;
};

const ROTULOS = {
  emprestado: "Emprestado",
  devolvido: "Devolvido",
  atrasado: "Atrasado",
};

export default function ItemEmprestimo({ emprestimo, onDevolver, onExcluir }: Props) {
  const situacao = situacaoDe(emprestimo);
  const atraso = diasDeAtraso(emprestimo);

  return (
    <tr className={`linha ${situacao}`}>
      <td data-label="Livro" className="col-livro">
        <div className="livro-celula">
          <div className="miniatura" aria-hidden="true">
            {emprestimo.foto ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={emprestimo.foto} alt="" />
            ) : (
              <span>{emprestimo.titulo.charAt(0).toUpperCase()}</span>
            )}
          </div>
          <div className="livro-textos">
            <strong>{emprestimo.titulo}</strong>
            <span>{emprestimo.autor}</span>
          </div>
        </div>
      </td>
      <td data-label="Leitor">{emprestimo.leitor}</td>
      <td data-label="Categoria">
        <span className="etiqueta">{emprestimo.categoria}</span>
      </td>
      <td data-label="Emprestado em">{formatarData(emprestimo.dataEmprestimo)}</td>
      <td data-label="Devolução prevista">
        {formatarData(emprestimo.dataPrevista)}
        {emprestimo.devolvido && emprestimo.dataDevolucao && (
          <small className="devolvido-em">
            devolvido em {formatarData(emprestimo.dataDevolucao)}
          </small>
        )}
      </td>
      <td data-label="Situação">
        <span className={`selo ${situacao}`}>{ROTULOS[situacao]}</span>
        {situacao === "atrasado" && (
          <small className="atraso-dias">
            ⚠ {atraso} {atraso === 1 ? "dia" : "dias"} de atraso
          </small>
        )}
      </td>
      <td data-label="Ações" className="col-acoes">
        {!emprestimo.devolvido && (
          <button
            className="botao-mini sucesso"
            title="Marcar como devolvido"
            aria-label={`Marcar "${emprestimo.titulo}" como devolvido`}
            onClick={() => onDevolver(emprestimo.id)}
          >
            ✓ Devolver
          </button>
        )}
        <button
          className="botao-mini perigo"
          title="Excluir empréstimo"
          aria-label={`Excluir empréstimo de "${emprestimo.titulo}"`}
          onClick={() => {
            if (window.confirm(`Excluir o empréstimo de "${emprestimo.titulo}"?`)) {
              onExcluir(emprestimo.id);
            }
          }}
        >
          Excluir
        </button>
      </td>
    </tr>
  );
}
