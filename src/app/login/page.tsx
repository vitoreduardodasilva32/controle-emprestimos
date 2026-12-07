"use client";

import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import IlustracaoLeitores from "@/components/IlustracaoLeitores";
import { cadastrar, entrar, sessaoAtual } from "@/lib/auth";

type Modo = "entrar" | "criar";

export default function LoginPage() {
  const router = useRouter();
  const [verificado, setVerificado] = useState(false);
  const [modo, setModo] = useState<Modo>("entrar");
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [confirmar, setConfirmar] = useState("");
  const [mostrar, setMostrar] = useState(false);
  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(false);

  // Se já houver sessão, vai direto para o painel
  useEffect(() => {
    if (sessaoAtual()) {
      router.replace("/");
    } else {
      setVerificado(true);
    }
  }, [router]);

  function trocarModo(novo: Modo) {
    setModo(novo);
    setErro("");
    setSenha("");
    setConfirmar("");
  }

  async function enviar(e: FormEvent) {
    e.preventDefault();
    setErro("");

    if (modo === "criar" && nome.trim().length < 2) {
      setErro("Informe seu nome.");
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      setErro("Informe um e-mail válido.");
      return;
    }
    if (senha.length < 6) {
      setErro("A senha deve ter pelo menos 6 caracteres.");
      return;
    }
    if (modo === "criar" && senha !== confirmar) {
      setErro("As senhas não coincidem.");
      return;
    }

    setCarregando(true);
    try {
      if (modo === "criar") {
        await cadastrar(nome, email, senha);
      } else {
        await entrar(email, senha);
      }
      router.replace("/");
    } catch (err) {
      setErro(err instanceof Error ? err.message : "Não foi possível continuar.");
      setCarregando(false);
    }
  }

  if (!verificado) {
    return <div className="carregando">Carregando...</div>;
  }

  return (
    <main className="auth">
      <section className="auth-arte" aria-hidden="true">
        <div className="auth-arte-texto">
          <span className="auth-selo">Biblioteca</span>
          <h1>
            Cada livro,
            <br />
            <span>no seu lugar.</span>
          </h1>
          <p>Registre empréstimos, acompanhe devoluções e nunca mais perca um prazo.</p>
        </div>

        <IlustracaoLeitores />
      </section>

      <section className="auth-painel">
        <div className="auth-caixa">
          <div className="auth-logo">
            <span className="auth-logo-icone">📖</span>
            <span>
              Controle<strong>Livros</strong>
            </span>
          </div>

          <h2>{modo === "entrar" ? "Bem-vindo de volta" : "Crie sua conta"}</h2>
          <p className="auth-sub">
            {modo === "entrar"
              ? "Entre para gerenciar seus empréstimos."
              : "Leva menos de um minuto."}
          </p>

          <div className="auth-abas" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={modo === "entrar"}
              className={modo === "entrar" ? "ativo" : ""}
              onClick={() => trocarModo("entrar")}
            >
              Entrar
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={modo === "criar"}
              className={modo === "criar" ? "ativo" : ""}
              onClick={() => trocarModo("criar")}
            >
              Criar conta
            </button>
          </div>

          <form onSubmit={enviar} noValidate>
            {modo === "criar" && (
              <label>
                Nome
                <input
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  placeholder="Seu nome"
                  autoComplete="name"
                />
              </label>
            )}

            <label>
              E-mail
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="voce@exemplo.com"
                autoComplete="email"
              />
            </label>

            <label>
              Senha
              <div className="campo-senha">
                <input
                  type={mostrar ? "text" : "password"}
                  value={senha}
                  onChange={(e) => setSenha(e.target.value)}
                  placeholder="Mínimo 6 caracteres"
                  autoComplete={modo === "entrar" ? "current-password" : "new-password"}
                />
                <button
                  type="button"
                  className="ver-senha"
                  onClick={() => setMostrar((v) => !v)}
                  aria-label={mostrar ? "Ocultar senha" : "Mostrar senha"}
                >
                  {mostrar ? "Ocultar" : "Mostrar"}
                </button>
              </div>
            </label>

            {modo === "criar" && (
              <label>
                Confirmar senha
                <input
                  type={mostrar ? "text" : "password"}
                  value={confirmar}
                  onChange={(e) => setConfirmar(e.target.value)}
                  placeholder="Repita a senha"
                  autoComplete="new-password"
                />
              </label>
            )}

            {erro && (
              <p className="erro" role="alert">
                {erro}
              </p>
            )}

            <button type="submit" className="botao primario grande" disabled={carregando}>
              {carregando ? "Aguarde..." : modo === "entrar" ? "Entrar" : "Criar conta e entrar"}
            </button>
          </form>

          <p className="auth-troca">
            {modo === "entrar" ? "Ainda não tem conta?" : "Já tem uma conta?"}{" "}
            <button
              type="button"
              onClick={() => trocarModo(modo === "entrar" ? "criar" : "entrar")}
            >
              {modo === "entrar" ? "Criar agora" : "Entrar"}
            </button>
          </p>
        </div>
      </section>
    </main>
  );
}
