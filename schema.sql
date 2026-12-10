CREATE TABLE usuarios (
    id TEXT PRIMARY KEY,
    nome TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    senha TEXT NOT NULL,
    criado_em TIMESTAMP NOT NULL DEFAULT NOW());
CREATE TABLE categorias (
    id TEXT PRIMARY KEY,
    nome TEXT NOT NULL,
    usuario_id TEXT NOT NULL REFERENCES usuarios(id)
);
CREATE TABLE despesas (
    id TEXT PRIMARY KEY,
    descricao TEXT NOT NULL,
    valor INTEGER NOT NULL,
    data DATE NOT NULL,
    categoria_id TEXT NOT NULL REFERENCES categorias(id),
    usuario_id TEXT NOT NULL REFERENCES usuarios(id)   
);