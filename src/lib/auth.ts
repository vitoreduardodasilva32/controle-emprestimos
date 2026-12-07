// Autenticação simples no navegador (localStorage).
// Serve para a atividade: não há servidor, então os dados ficam neste navegador.

export type Usuario = { id: string; nome: string; email: string };

type Registro = Usuario & { sal: string; hash: string };

const CHAVE_USUARIOS = "controle-emprestimos:usuarios";
const CHAVE_SESSAO = "controle-emprestimos:sessao";

export function chaveDados(idUsuario: string): string {
  return `controle-emprestimos:v2:${idUsuario}`;
}

function lerUsuarios(): Registro[] {
  try {
    const bruto = localStorage.getItem(CHAVE_USUARIOS);
    return bruto ? (JSON.parse(bruto) as Registro[]) : [];
  } catch {
    return [];
  }
}

function salvarUsuarios(lista: Registro[]) {
  localStorage.setItem(CHAVE_USUARIOS, JSON.stringify(lista));
}

async function gerarHash(senha: string, sal: string): Promise<string> {
  const dados = new TextEncoder().encode(sal + senha);
  const buffer = await crypto.subtle.digest("SHA-256", dados);
  return Array.from(new Uint8Array(buffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function publico(r: Registro): Usuario {
  return { id: r.id, nome: r.nome, email: r.email };
}

function iniciarSessao(u: Usuario) {
  localStorage.setItem(CHAVE_SESSAO, JSON.stringify(u));
}

export function sessaoAtual(): Usuario | null {
  try {
    const bruto = localStorage.getItem(CHAVE_SESSAO);
    return bruto ? (JSON.parse(bruto) as Usuario) : null;
  } catch {
    return null;
  }
}

export function encerrarSessao() {
  localStorage.removeItem(CHAVE_SESSAO);
}

export async function cadastrar(
  nome: string,
  email: string,
  senha: string
): Promise<Usuario> {
  const emailLimpo = email.trim().toLowerCase();
  const usuarios = lerUsuarios();

  if (usuarios.some((u) => u.email === emailLimpo)) {
    throw new Error("Já existe uma conta com este e-mail.");
  }

  const sal = crypto.randomUUID();
  const registro: Registro = {
    id: crypto.randomUUID(),
    nome: nome.trim(),
    email: emailLimpo,
    sal,
    hash: await gerarHash(senha, sal),
  };

  salvarUsuarios([...usuarios, registro]);
  const usuario = publico(registro);
  iniciarSessao(usuario);
  return usuario;
}

export async function entrar(email: string, senha: string): Promise<Usuario> {
  const emailLimpo = email.trim().toLowerCase();
  const registro = lerUsuarios().find((u) => u.email === emailLimpo);

  if (!registro) {
    throw new Error("E-mail ou senha incorretos.");
  }

  const hash = await gerarHash(senha, registro.sal);
  if (hash !== registro.hash) {
    throw new Error("E-mail ou senha incorretos.");
  }

  const usuario = publico(registro);
  iniciarSessao(usuario);
  return usuario;
}
