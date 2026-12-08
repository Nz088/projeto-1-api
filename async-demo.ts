import { Usuario, Categoria, Despesa } from "./types";
const usuarios: Usuario[] = [
    { id: "u1", nome: "Estanley", email: "est@teste.com", senhaHash: "abc123", criadoEm: new Date() },
];

const despesas: Despesa[] = [
    { id: "d1", descricao: "combustivel", valor: 15000, categoriaId: "c1", data: new Date(), usuarioId: "u1" },
    { id: "d2", descricao: "Almoço", valor: 3500, categoriaId: "c2", data: new Date(), usuarioId: "u1" },
    { id: "d3", descricao: "Lavagem", valor: 4000, categoriaId: "c1", data: new Date(), usuarioId: "u1" },
];

function buscarUsuarioPorId(id: string): Promise<Usuario> {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const usuario = usuarios.find((u) => u.id === id);
            if (usuario) {
                resolve(usuario);
            } else {
                reject(new Error("Usuario não encontrado"));
            }
        }, 500);
    });
}

function listarDespesas(): Promise<Despesa[]> {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(despesas);
        }, 300);
    });
}

class DespesaNaoEncontradaError extends Error {
    constructor(mensagem: string) {
        super(mensagem);
        this.name = "DespesaNaoEncontradaError";
    }
}

async function somarDespesasDaCategoria(categoriaId: string): Promise<number> {
    const todas = await listarDespesas();
    const daCategoria = todas.filter((d) => d.categoriaId === categoriaId);
    if (daCategoria.length === 0) {
        throw new DespesaNaoEncontradaError("Nenhuma despesa nesta categoria");
    }
    return daCategoria.reduce((soma, d) => soma + d.valor, 0);
}

// Forma 1: .then/.catch
somarDespesasDaCategoria("c1")
  .then((total) => console.log("Total com then:", total))
  .catch((erro) => console.log("Erro com catch:", erro.message));

// Forma 2: async/await com try/catch
async function testar() {
  try {
    const total = await somarDespesasDaCategoria("c1");
    console.log("Total com await:", total);
  } catch (erro) {
    console.log("Erro com try/catch:", (erro as Error).message);
  }
}
testar();
somarDespesasDaCategoria("c99")
  .then((total) => console.log("Total:", total))
  .catch((erro) => console.log("Erro esperado:", erro.message));