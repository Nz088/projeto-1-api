export interface Usuario {
    id: string;
    nome: string;
    email: string;
    senhaHash: string;
    criadoEm: Date;

}

export interface Categoria {
    id: string;
    nome: string;
    limiteMensal: number;
    dono: string;

}

export interface Despesa {
    id: string;
    descricao: string;
    valor: number;
    categoria: string;
    data: Date;
    dono: string;

}