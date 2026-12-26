import {Item} from "./item";
import {existsSync, readFileSync, writeFileSync} from "node:fs";

const arquivo = "itens.json";
   function carregar(): Item[] {
    if (!existsSync(arquivo)) {
        return [];
    }
    return JSON.parse(readFileSync(arquivo, "utf8"));
   }
   
function salvar(): void {
    writeFileSync(arquivo,JSON.stringify(lista));
}

const lista: Item[] = carregar();

function cadastrar(nome: string, quantidade: number, observacao?: string): Item{
    const novoItem: Item = {
        id: lista.length + 1,
        nome,
        quantidade,
        observacao,
        };
      lista.push(novoItem);
      salvar();
        return novoItem;
    }
function listar (): void {
for (const item of lista) {
console.log (item);
    }
}

const comando = process.argv[2];
if (comando === "listar") {
    listar();
}   else if (comando === "cadastrar") {
    const nome = process.argv[3];
    const quantidade = Number (process.argv[4]);
    console.log(cadastrar(nome, quantidade));
}