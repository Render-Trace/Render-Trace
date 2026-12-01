
var database = require("../database/config");

function tolvasEmAlerta(idEmpresa) {
    var instrucaoSql = `
        SELECT *
        FROM vw_tolvas_geral
        WHERE id_empresa = ${idEmpresa}
    `;

    return database.executar(instrucaoSql);
}



module.exports = {
   tolvasEmAlerta
};
