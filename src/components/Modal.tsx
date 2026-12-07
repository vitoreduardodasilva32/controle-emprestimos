"use client";

import { ReactNode, useEffect } from "react";

type Props = {
  titulo: string;
  onFechar: () => void;
  children: ReactNode;
};

export default function Modal({ titulo, onFechar, children }: Props) {
  // Fecha com a tecla Esc
  useEffect(() => {
    function aoTeclar(e: KeyboardEvent) {
      if (e.key === "Escape") onFechar();
    }
    window.addEventListener("keydown", aoTeclar);
    return () => window.removeEventListener("keydown", aoTeclar);
  }, [onFechar]);

  return (
    <div className="modal-fundo" onClick={onFechar}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-label={titulo}
        onClick={(e) => e.stopPropagation()}
      >
        <button type="button" className="modal-fechar" onClick={onFechar} aria-label="Fechar">
          ✕
        </button>
        {children}
      </div>
    </div>
  );
}
