
var database = require("../database/config");

function tolvasEmAlerta(idEmpresa) {
    var instrucaoSql = `
        SELECT *
        FROM vw_tolvas_geral
        WHERE id_empresa = ${idEmpresa}
    `;

    return database.executar(instrucaoSql);
}

function tolvaMaisCritica(idEmpresa) {
    // Busca a ocupação atual para a KPI, seguindo a ordem de criticidade da página.
    var instrucaoSql = `
        SELECT
            id_tolva AS fk_tolva,
            perc_cheia AS percentual,
            CASE
                WHEN perc_cheia >= 85 THEN 'Sobrecarga'
                WHEN perc_cheia < 10 THEN 'Ociosidade'
                WHEN perc_cheia >= 70 THEN 'Atenção'
                ELSE 'Normal'
            END AS estado
        FROM vw_infos_tolvas_individuais
        WHERE fk_empresa = ${idEmpresa}
        ORDER BY
            CASE
                WHEN perc_cheia >= 85 THEN 1
                WHEN perc_cheia < 10 THEN 2
                WHEN perc_cheia >= 70 THEN 3
                ELSE 4
            END,
            CASE
                WHEN perc_cheia < 10 THEN perc_cheia
                ELSE -perc_cheia
            END,
            id_tolva
        LIMIT 1;
    `;

    return database.executar(instrucaoSql);
}


function buscarOcupacaoAtual(idEmpresa) {
    var instrucaoSql = `
        SELECT
            id_tolva,
            perc_cheia,
            ultima_leitura
        FROM vw_infos_tolvas_individuais
        WHERE fk_empresa = ${idEmpresa}
        ORDER BY id_tolva;
    `;

    return database.executar(instrucaoSql);
}

function GraficoSemanal(idEmpresa) {
    var instrucaoSql = `
    SELECT dt, manha, tarde, noite FROM vw_grafico_geral
    WHERE fk_empresa = ${idEmpresa}
    AND dt >= DATE_SUB(CURDATE(), INTERVAL 6 DAY)
    ORDER BY dt;`;

    return database.executar(instrucaoSql)
}

function tabelaSemanal(idEmpresa) {
    var instrucaoSql = `
     SELECT dt, alertas_ociosidade, alertas_sobrecarga, alertas_totais
     FROM vw_tabela_geral
     WHERE fk_empresa = ${idEmpresa}
     AND dt >= DATE_SUB(CURDATE(), INTERVAL 6 DAY)
     ORDER BY dt;`;

    return database.executar(instrucaoSql)
}

module.exports = {
    tolvasEmAlerta,
    tolvaMaisCritica,
    buscarOcupacaoAtual,
    GraficoSemanal,
    tabelaSemanal
};
