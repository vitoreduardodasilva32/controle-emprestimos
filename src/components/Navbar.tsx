"use client";

import { useState } from "react";
import { FiltroStatus } from "@/lib/tipos";

type Props = {
  atrasados: number;
  onIrParaStatus: (s: FiltroStatus) => void;
};

export default function Navbar({ atrasados, onIrParaStatus }: Props) {
  const [aberto, setAberto] = useState(false);

  function fechar() {
    setAberto(false);
  }

  return (
    <header className="navbar">
      <div className="navbar-interna">
        <a href="#inicio" className="logo" onClick={fechar}>
          <span className="logo-icone" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 5a2 2 0 0 1 2-2h12v16H6a2 2 0 0 0-2 2V5z" />
              <path d="M8 7h6M8 11h4" />
            </svg>
          </span>
          <span className="logo-texto">
            Controle<strong>Livros</strong>
          </span>
        </a>

        <button
          type="button"
          className="menu-botao"
          aria-label="Abrir menu"
          aria-expanded={aberto}
          onClick={() => setAberto((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={`navbar-links ${aberto ? "aberto" : ""}`} aria-label="Navegação principal">
          <a href="#inicio" onClick={fechar}>
            Início
          </a>
          <a href="#emprestimos" onClick={() => { onIrParaStatus("todos"); fechar(); }}>
            Empréstimos
          </a>
          <a href="#emprestimos" onClick={() => { onIrParaStatus("atrasado"); fechar(); }}>
            Atrasados
            {atrasados > 0 && <span className="nav-badge">{atrasados}</span>}
          </a>
          <a href="#emprestimos" onClick={() => { onIrParaStatus("devolvido"); fechar(); }}>
            Devoluções
          </a>
          <a href="#cadastrar" className="nav-cta" onClick={fechar}>
            + Novo empréstimo
          </a>
        </nav>
      </div>
    </header>
  );
}
