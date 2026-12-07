"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Filtros from "@/components/Filtros";
import FormularioEmprestimo from "@/components/FormularioEmprestimo";
import ListaEmprestimos from "@/components/ListaEmprestimos";
import Modal from "@/components/Modal";
import Resumo from "@/components/Resumo";
import Sidebar from "@/components/Sidebar";
import { Usuario, chaveDados, encerrarSessao, sessaoAtual } from "@/lib/auth";
import { Emprestimo, FiltroStatus, hoje, situacaoDe } from "@/lib/tipos";

export default function Home() {
  const router = useRouter();
  const [usuario, setUsuario] = useState<Usuario | null>(null);
  const [emprestimos, setEmprestimos] = useState<Emprestimo[]>([]);
  const [carregado, setCarregado] = useState(false);
  const [status, setStatus] = useState<FiltroStatus>("todos");
  const [categoria, setCategoria] = useState("todas");
  const [busca, setBusca] = useState("");
  const [modalAberto, setModalAberto] = useState(false);

  // Protege a página: sem sessão, volta para o login. Com sessão, carrega os dados do usuário.
  useEffect(() => {
    const atual = sessaoAtual();
    if (!atual) {
      router.replace("/login");
      return;
    }
    setUsuario(atual);
    try {
      const salvo = localStorage.getItem(chaveDados(atual.id));
      if (salvo) setEmprestimos(JSON.parse(salvo));
    } catch {
      // dados corrompidos: começa vazio
    }
    setCarregado(true);
  }, [router]);

  // Salva sempre que a lista mudar (só depois de carregar, para não apagar os dados)
  useEffect(() => {
    if (!carregado || !usuario) return;
    try {
      localStorage.setItem(chaveDados(usuario.id), JSON.stringify(emprestimos));
    } catch {
      // armazenamento indisponível
    }
  }, [emprestimos, carregado, usuario]);

  function sair() {
    encerrarSessao();
    router.replace("/login");
  }

  function adicionar(novo: Omit<Emprestimo, "id" | "devolvido">) {
    const registro: Emprestimo = {
      ...novo,
      id: crypto.randomUUID(),
      devolvido: false,
    };
    setEmprestimos((atual) => [registro, ...atual]);
    setStatus("todos");
    setCategoria("todas");
    setBusca("");
    setModalAberto(false);
  }

  function devolver(id: string) {
    setEmprestimos((atual) =>
      atual.map((e) =>
        e.id === id ? { ...e, devolvido: true, dataDevolucao: hoje() } : e
      )
    );
  }

  function excluir(id: string) {
    setEmprestimos((atual) => atual.filter((e) => e.id !== id));
  }

  if (!usuario || !carregado) {
    return <div className="carregando">Carregando...</div>;
  }

  const termo = busca.trim().toLowerCase();

  const visiveis = emprestimos
    .filter((e) => {
      if (status === "todos") return true;
      // "Emprestados" = todos os que ainda não foram devolvidos (inclui os atrasados)
      if (status === "emprestado") return !e.devolvido;
      return situacaoDe(e) === status;
    })
    .filter((e) => categoria === "todas" || e.categoria === categoria)
    .filter(
      (e) =>
        termo === "" ||
        e.titulo.toLowerCase().includes(termo) ||
        e.leitor.toLowerCase().includes(termo)
    );

  const filtrando = status !== "todos" || categoria !== "todas" || termo !== "";
  const atrasados = emprestimos.filter((e) => situacaoDe(e) === "atrasado").length;
  const emAberto = emprestimos.filter((e) => !e.devolvido).length;

  const primeiroNome = usuario.nome.split(" ")[0];
  const dataExtenso = new Date().toLocaleDateString("pt-BR", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  return (
    <div className="app">
      <Sidebar
        status={status}
        atrasados={atrasados}
        emAberto={emAberto}
        onStatus={setStatus}
      />

      <div className="principal">
        <header className="topo">
          <div>
            <h1>Olá, {primeiroNome} 👋</h1>
            <p className="topo-data">{dataExtenso}</p>
          </div>

          <div className="topo-acoes">
            <button className="botao amarelo" onClick={() => setModalAberto(true)}>
              + Novo empréstimo
            </button>
            <div className="usuario">
              <span className="avatar" aria-hidden="true">
                {usuario.nome.charAt(0).toUpperCase()}
              </span>
              <button className="sair" onClick={sair}>
                Sair
              </button>
            </div>
          </div>
        </header>

        <Resumo
          emprestimos={emprestimos}
          statusAtivo={status}
          onSelecionar={setStatus}
        />

        <section className="registros">
          <div className="registros-topo">
            <h2>Empréstimos</h2>
            <span className="contagem">
              {visiveis.length} de {emprestimos.length}
            </span>
          </div>

          <Filtros
            status={status}
            categoria={categoria}
            busca={busca}
            onStatus={setStatus}
            onCategoria={setCategoria}
            onBusca={setBusca}
          />

          <ListaEmprestimos
            emprestimos={visiveis}
            vazioPorFiltro={filtrando && emprestimos.length > 0}
            onDevolver={devolver}
            onExcluir={excluir}
          />
        </section>
      </div>

      {modalAberto && (
        <Modal titulo="Novo empréstimo" onFechar={() => setModalAberto(false)}>
          <FormularioEmprestimo
            onAdicionar={adicionar}
            onCancelar={() => setModalAberto(false)}
          />
        </Modal>
      )}
    </div>
  );
}
