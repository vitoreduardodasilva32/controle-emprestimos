"use client";

import { ChangeEvent, FormEvent, useState } from "react";
import { CATEGORIAS, Emprestimo, hoje, redimensionarImagem } from "@/lib/tipos";

type Props = {
  onAdicionar: (novo: Omit<Emprestimo, "id" | "devolvido">) => void;
  onCancelar?: () => void;
};

function dataPadraoDevolucao(): string {
  const d = new Date();
  d.setDate(d.getDate() + 14);
  const mes = String(d.getMonth() + 1).padStart(2, "0");
  const dia = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${mes}-${dia}`;
}

export default function FormularioEmprestimo({ onAdicionar, onCancelar }: Props) {
  const [titulo, setTitulo] = useState("");
  const [autor, setAutor] = useState("");
  const [leitor, setLeitor] = useState("");
  const [categoria, setCategoria] = useState(CATEGORIAS[0]);
  const [dataEmprestimo, setDataEmprestimo] = useState(hoje());
  const [dataPrevista, setDataPrevista] = useState(dataPadraoDevolucao());
  const [foto, setFoto] = useState<string | undefined>(undefined);
  const [erro, setErro] = useState("");

  async function escolherFoto(e: ChangeEvent<HTMLInputElement>) {
    const arquivo = e.target.files?.[0];
    e.target.value = ""; // permite escolher o mesmo arquivo de novo
    if (!arquivo) return;
    try {
      setFoto(await redimensionarImagem(arquivo));
      setErro("");
    } catch (err) {
      setErro(err instanceof Error ? err.message : "Não foi possível usar a imagem.");
    }
  }

  function enviar(e: FormEvent) {
    e.preventDefault();

    if (!titulo.trim() || !autor.trim() || !leitor.trim()) {
      setErro("Preencha o título, o autor e o nome do leitor.");
      return;
    }
    if (dataPrevista < dataEmprestimo) {
      setErro("A data prevista de devolução não pode ser anterior à data do empréstimo.");
      return;
    }

    onAdicionar({
      titulo: titulo.trim(),
      autor: autor.trim(),
      leitor: leitor.trim(),
      categoria,
      dataEmprestimo,
      dataPrevista,
      foto,
    });

    setFoto(undefined);
    setTitulo("");
    setAutor("");
    setLeitor("");
    setCategoria(CATEGORIAS[0]);
    setDataEmprestimo(hoje());
    setDataPrevista(dataPadraoDevolucao());
    setErro("");
  }

  return (
    <form className="formulario" onSubmit={enviar}>
      <h2>Novo empréstimo</h2>

      <div className="campos">
        <label>
          Título do livro
          <input
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
            placeholder="Ex.: Dom Casmurro"
            autoFocus
          />
        </label>

        <label>
          Autor
          <input
            value={autor}
            onChange={(e) => setAutor(e.target.value)}
            placeholder="Ex.: Machado de Assis"
          />
        </label>

        <label>
          Nome do leitor
          <input
            value={leitor}
            onChange={(e) => setLeitor(e.target.value)}
            placeholder="Quem pegou emprestado"
          />
        </label>

        <label>
          Categoria
          <select value={categoria} onChange={(e) => setCategoria(e.target.value)}>
            {CATEGORIAS.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </label>

        <label>
          Data do empréstimo
          <input
            type="date"
            value={dataEmprestimo}
            onChange={(e) => setDataEmprestimo(e.target.value)}
          />
        </label>

        <label>
          Devolução prevista
          <input
            type="date"
            value={dataPrevista}
            onChange={(e) => setDataPrevista(e.target.value)}
          />
        </label>
      </div>

      <div className="foto-campo">
        <div className="foto-previa">
          {foto ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={foto} alt="Capa do livro" />
          ) : (
            <span aria-hidden="true">📕</span>
          )}
        </div>
        <div className="foto-texto">
          <strong>Foto da capa (opcional)</strong>
          <span>Escolha uma imagem do livro.</span>
          <div className="foto-botoes">
            <label className="botao secundario foto-escolher">
              {foto ? "Trocar foto" : "Escolher foto"}
              <input type="file" accept="image/*" onChange={escolherFoto} hidden />
            </label>
            {foto && (
              <button type="button" className="botao-mini perigo" onClick={() => setFoto(undefined)}>
                Remover
              </button>
            )}
          </div>
        </div>
      </div>

      {erro && <p className="erro">{erro}</p>}

      <div className="form-acoes">
        {onCancelar && (
          <button type="button" className="botao secundario" onClick={onCancelar}>
            Cancelar
          </button>
        )}
        <button type="submit" className="botao primario">
          Registrar empréstimo
        </button>
      </div>
    </form>
  );
}
