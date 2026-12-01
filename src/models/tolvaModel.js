
var database = require("../database/config");

function buscarUltimaLeitura(idEmpresa, idTolva) {
    var instrucaoSql = `
        SELECT ultima_leitura
        FROM vw_infos_tolvas_individuais
        WHERE fk_empresa = ${idEmpresa}
        AND id_tolva = ${idTolva}
        ORDER BY ultima_leitura DESC
        LIMIT 1;
    `;

    return database.executar(instrucaoSql);
}

function buscarEstadoAtual(idEmpresa, idTolva) {
    var instrucaoSql = `
        SELECT perc_cheia
        FROM vw_infos_tolvas_individuais
        WHERE fk_empresa = ${idEmpresa}
        AND id_tolva = ${idTolva}
        ORDER BY ultima_leitura DESC
        LIMIT 1;
    `;

    return database.executar(instrucaoSql);
}

function buscarQuantidadeAlertas(idEmpresa, idTolva) {
    var instrucaoSql = `
        SELECT alertas_total, alertas_sobrecarga, alertas_ociosidade
        FROM vw_alertas_por_tolva
        WHERE id_empresa = ${idEmpresa}
          AND id_tolva = ${idTolva};
    `;

    return database.executar(instrucaoSql);
}

function buscarTempoAlerta(idEmpresa, idTolva) {
    var instrucaoSql = `
       SELECT
            tempo_alerta_total,
            tempo_sobrecarga_total,
            tempo_ociosidade_total
        FROM vw_tempo_alerta_por_tolva
        WHERE id_empresa = ${idEmpresa}
          AND id_tolva = ${idTolva};
    `;
    return database.executar(instrucaoSql);
}

function buscarAlertaMaisLongo(idEmpresa, idTolva) {
    var instrucaoSql = `
        SELECT duracao_minutos, tipo_alerta, inicio_alerta
        FROM vw_alertas
        WHERE id_empresa = ${idEmpresa}
        AND id_tolva = ${idTolva}
        ORDER BY duracao_minutos DESC, inicio_alerta DESC
        LIMIT 1;
    `;

    return database.executar(instrucaoSql);
}

function buscarLeituras(idEmpresa, idTolva) {
    var instrucaoSql = `
    SELECT (t.distancia_maxima - l.distancia) / t.distancia_maxima * 100 distancia, TIME(dt_leitura) hr_leitura FROM leitura l
    JOIN sensor s On s.id = l.fk_sensor
    JOIN tolva t ON t.fk_empresa = s.fk_tolva_empresa AND t.id = s.fk_tolva
    WHERE t.fk_empresa = ${idEmpresa} AND t.id = ${idTolva}
    LIMIT 10;
    `

    return database.executar(instrucaoSql)
}

module.exports = {
    buscarUltimaLeitura,
    buscarEstadoAtual,
    buscarQuantidadeAlertas,
    buscarTempoAlerta,
    buscarAlertaMaisLongo,
    buscarLeituras
};
