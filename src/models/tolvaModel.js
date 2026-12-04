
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
        SELECT perc_cheia,
        (SELECT capacidade_maxima FROM tolva WHERE fk_empresa = ${idEmpresa} AND id = ${idTolva}) as capacidade_maxima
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
        WITH leituras_com_estado AS (
            SELECT l.id, l.fk_sensor, l.dt_leitura,
                CASE
                    WHEN ROUND((t.distancia_maxima - l.distancia) / t.distancia_maxima * 100, 2) >= 85 THEN 'Sobrecarga'
                    WHEN ROUND((t.distancia_maxima - l.distancia) / t.distancia_maxima * 100, 2) < 10 THEN 'Ociosidade'
                    ELSE 'Normal'
                END AS estado
            FROM leitura l
            JOIN sensor s ON s.id = l.fk_sensor
            JOIN tolva t ON t.id = s.fk_tolva AND t.fk_empresa = s.fk_tolva_empresa
            WHERE t.fk_empresa = ${idEmpresa} AND t.id = ${idTolva}
        ), ultima_leitura AS (
            -- A view de ocupação atual também identifica a última leitura pelo maior ID.
            SELECT * FROM leituras_com_estado ORDER BY id DESC LIMIT 1
        ), inicio_atual AS (
            SELECT MIN(l.dt_leitura) AS inicio
            FROM leituras_com_estado l
            JOIN ultima_leitura u ON u.fk_sensor = l.fk_sensor AND u.estado = l.estado
            -- O episódio atual contém apenas leituras após a última mudança de estado.
            WHERE l.id > COALESCE((
                SELECT MAX(anterior.id)
                FROM leituras_com_estado anterior
                WHERE anterior.fk_sensor = u.fk_sensor AND anterior.estado <> u.estado
            ), 0)
        )
        SELECT
            CASE WHEN u.estado = 'Normal' THEN 'Sem alerta'
                ELSE CAST(GREATEST(0, TIMESTAMPDIFF(MINUTE, i.inicio, u.dt_leitura)) AS CHAR)
            END AS alerta_atual,
            CASE WHEN u.estado = 'Normal' THEN NULL ELSE TIME(i.inicio) END AS inicio
        FROM ultima_leitura u CROSS JOIN inicio_atual i;
    `;
    return database.executar(instrucaoSql);
}

function buscarAlertaMaisLongo(idEmpresa, idTolva) {
    var instrucaoSql = `
        SELECT duracao_minutos, tipo_alerta, inicio_alerta
        FROM vw_alertas
        WHERE id_empresa = ${idEmpresa}
        AND id_tolva = ${idTolva}
        AND inicio_alerta >= NOW() - INTERVAL 1 DAY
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
    ORDER BY dt_leitura DESC
    LIMIT 20;
    `

    return database.executar(instrucaoSql)
}

function listarPorEmpresa(idEmpresa) {
    var instrucaoSql = `
        SELECT
            t.id AS id_tolva,
            t.distancia_maxima,
            t.capacidade_maxima,
            s.codigo AS codigo_sensor
        FROM tolva t
        LEFT JOIN sensor s
            ON s.fk_tolva = t.id
            AND s.fk_tolva_empresa = t.fk_empresa
        WHERE t.fk_empresa = ${idEmpresa}
        ORDER BY t.id;
    `;

    return database.executar(instrucaoSql);
}

function buscarSensorPorCodigo(codigoSensor) {
    var instrucaoSql = `
        SELECT id FROM sensor
        WHERE codigo = '${codigoSensor}';
    `;

    return database.executar(instrucaoSql);
}

function cadastrar(idEmpresa, distanciaMaxima, capacidadeMaxima, codigoSensor, statusSensor, dtManutencao, dtInstalacao) {
    var instrucaoSql = `
        SELECT IFNULL(MAX(id), 0) + 1 AS id_tolva
        FROM tolva
        WHERE fk_empresa = ${idEmpresa};
    `;

    return database.executar(instrucaoSql).then(function (resultado) {
        var idTolva = resultado[0].id_tolva;
        var instrucaoTolva = `
            INSERT INTO tolva (id, distancia_maxima, capacidade_maxima, fk_empresa)
            VALUES (${idTolva}, ${distanciaMaxima}, ${capacidadeMaxima}, ${idEmpresa});
        `;

        return database.executar(instrucaoTolva).then(function () {
            var instrucaoSensor = `
                INSERT INTO sensor (codigo, status_sensor, dt_manutencao, dt_instalacao, fk_tolva, fk_tolva_empresa)
                VALUES ('${codigoSensor}', ${statusSensor}, '${dtManutencao}', '${dtInstalacao}', ${idTolva}, ${idEmpresa});
            `;

            return database.executar(instrucaoSensor);
        });
    });
}

function editar(idEmpresa, idTolva, distanciaMaxima, capacidadeMaxima) {
    var instrucaoSql = `
        UPDATE tolva SET distancia_maxima = ${distanciaMaxima}, capacidade_maxima = ${capacidadeMaxima}
        WHERE id = ${idTolva} AND fk_empresa = ${idEmpresa};
    `;

    return database.executar(instrucaoSql);
}

function excluir(idEmpresa, idTolva) {
    var instrucaoLeituras = `
        DELETE leitura
        FROM leitura
        JOIN sensor ON leitura.fk_sensor = sensor.id
        WHERE sensor.fk_tolva = ${idTolva}
        AND sensor.fk_tolva_empresa = ${idEmpresa};
    `;

    return database.executar(instrucaoLeituras).then(function () {
        var instrucaoSensores = `
            DELETE FROM sensor
            WHERE fk_tolva = ${idTolva}
            AND fk_tolva_empresa = ${idEmpresa};
        `;

        return database.executar(instrucaoSensores).then(function () {
            var instrucaoTolva = `
                DELETE FROM tolva
                WHERE id = ${idTolva}
                AND fk_empresa = ${idEmpresa};
            `;

            return database.executar(instrucaoTolva);
        });
    });
}

function buscarHistoricoAlertas(idEmpresa, idTolva) {
    var instrucaoSql = `
        SELECT tipo_alerta, inicio_alerta, fim_alerta, duracao_minutos
        FROM vw_alertas
        WHERE inicio_alerta >= NOW() - INTERVAL 1 DAY
        AND id_empresa = ${idEmpresa}
        AND id_tolva = ${idTolva}
        ORDER BY inicio_alerta;
        `

    return database.executar(instrucaoSql)
}

function buscarGraficoSemanal(idEmpresa, idTolva) {
    var instrucaoSql = `
        SELECT dt, manha, tarde, noite
        FROM vw_grafico_tolva
        WHERE fk_empresa = ${idEmpresa}
        AND fk_tolva = ${idTolva}
        AND dt >= DATE_SUB(CURDATE(), INTERVAL 6 DAY)
        ORDER BY dt;`;

    return database.executar(instrucaoSql)
}

function buscarAlertasTabela(idEmpresa, idTolva) {
    var instrucaoSql = `
        SELECT dt, alertas_ociosidade, alertas_sobrecarga, alertas_totais
        FROM vw_tabela_tolva
        WHERE fk_empresa = ${idEmpresa}
        AND fk_tolva = ${idTolva}
        AND dt >= DATE_SUB(CURDATE(), INTERVAL 6 DAY)
        ORDER BY dt;
        `;

    return database.executar(instrucaoSql)
}

module.exports = {
    buscarUltimaLeitura,
    buscarEstadoAtual,
    buscarQuantidadeAlertas,
    buscarTempoAlerta,
    buscarAlertaMaisLongo,
    buscarLeituras,
    listarPorEmpresa,
    buscarSensorPorCodigo,
    cadastrar,
    editar,
    excluir,
    buscarHistoricoAlertas,
    buscarGraficoSemanal,
    buscarAlertasTabela
};
