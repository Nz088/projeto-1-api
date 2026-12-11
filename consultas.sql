SELECT despesas.descricao, despesas.valor,
despesas.data, categorias.nome
FROM despesas
JOIN categorias ON despesas.categoria_id = categorias.id
ORDER BY despesas.data DESC;

SELECT categorias.nome, SUM(despesas.valor) AS total_centavos
FROM despesas
JOIN categorias ON despesas.categoria_id = categorias.id
GROUP BY categorias.nome
ORDER BY total_centavos DESC;
