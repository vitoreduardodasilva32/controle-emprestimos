export type Emprestimo = {
  id: string;
  titulo: string;
  autor: string;
  leitor: string;
  categoria: string;
  dataEmprestimo: string; // AAAA-MM-DD
  dataPrevista: string; // AAAA-MM-DD
  devolvido: boolean;
  dataDevolucao?: string; // AAAA-MM-DD
  foto?: string; // capa do livro (imagem em base64, opcional)
};

export type Situacao = "emprestado" | "devolvido" | "atrasado";

export type FiltroStatus = "todos" | "emprestado" | "atrasado" | "devolvido";

export const CATEGORIAS = [
  "Romance",
  "Ficção científica",
  "Fantasia",
  "Terror",
  "Suspense",
  "Biografia",
  "História",
  "Didático",
  "Infantil",
  "Outro",
];

export function hoje(): string {
  const d = new Date();
  const mes = String(d.getMonth() + 1).padStart(2, "0");
  const dia = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${mes}-${dia}`;
}

export function situacaoDe(e: Emprestimo): Situacao {
  if (e.devolvido) return "devolvido";
  return e.dataPrevista < hoje() ? "atrasado" : "emprestado";
}

export function diasDeAtraso(e: Emprestimo): number {
  if (e.devolvido) return 0;
  const prevista = new Date(e.dataPrevista + "T00:00:00");
  const agora = new Date(hoje() + "T00:00:00");
  const dias = Math.round((agora.getTime() - prevista.getTime()) / 86400000);
  return dias > 0 ? dias : 0;
}

export function formatarData(iso: string): string {
  const [a, m, d] = iso.split("-");
  return `${d}/${m}/${a}`;
}

// Lê uma imagem escolhida pelo usuário e a reduz (para não encher o localStorage)
export function redimensionarImagem(arquivo: File, maximo = 360): Promise<string> {
  return new Promise((resolve, reject) => {
    if (!arquivo.type.startsWith("image/")) {
      reject(new Error("Escolha um arquivo de imagem."));
      return;
    }

    const leitor = new FileReader();
    leitor.onerror = () => reject(new Error("Não foi possível ler a imagem."));
    leitor.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("Arquivo de imagem inválido."));
      img.onload = () => {
        const escala = Math.min(1, maximo / Math.max(img.width, img.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * escala);
        canvas.height = Math.round(img.height * escala);
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          reject(new Error("Não foi possível processar a imagem."));
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.8));
      };
      img.src = leitor.result as string;
    };
    leitor.readAsDataURL(arquivo);
  });
}
