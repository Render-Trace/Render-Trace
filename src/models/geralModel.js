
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
    var instrucaoSql = `
        SELECT fk_tolva, tempo_alerta_min
        FROM vw_ranking_tolva_dia
        WHERE fk_empresa = ${empresaId}
        ORDER BY tempo_alerta_min DESC
        LIMIT 1`;

    return database.executar(instrucaoSql);
}





module.exports = {
    tolvasEmAlerta,
    tolvaMaisCritica
};
