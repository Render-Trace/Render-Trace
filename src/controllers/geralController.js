var geralModel = require("../models/geralModel");
var database = require("../database/config");

function alertasAtualmente(req, res) {
    var idEmpresa = Number(req.params.idEmpresa);

    if (!Number.isInteger(idEmpresa) || idEmpresa <= 0) {
        return res.status(400).json({
            mensagem: "Empresa inválida."
        });
    }

    geralModel.tolvasEmAlerta(idEmpresa)
        .then(function (resultado) {
            res.status(200).json(resultado);
        })
        .catch(function (erro) {
            console.log("Erro ao buscar quantidade de alertas:", erro);

            res.status(500).json({
                mensagem: "Erro ao buscar quantidade de alertas."
            });
        });
}

function tolvaMaisCritica(req, res) {
    var idEmpresa = Number(req.params.idEmpresa);

    if (!Number.isInteger(idEmpresa) || idEmpresa <= 0) {
        return res.status(400).json({
            mensagem: "Empresa inválida."
        });
    }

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

    database.executar(instrucaoSql)
        .then(function (resultado) {
            res.status(200).json(resultado);
        })
        .catch(function (erro) {
            console.log("Erro ao buscar tolva mais crítica:", erro);

            res.status(500).json({
                mensagem: "Erro ao buscar tolva mais crítica."
            });
        });
}

function ocupacaoAtual(req, res) {
    var idEmpresa = Number(req.params.idEmpresa);

    if (!Number.isInteger(idEmpresa) || idEmpresa <= 0) {
        return res.status(400).json({
            mensagem: "Empresa inválida."
        });
    }

    geralModel.buscarOcupacaoAtual(idEmpresa)
        .then(function (resultado) {
            res.status(200).json(resultado);
        })
        .catch(function (erro) {
            console.log("Erro ao buscar ocupação das tolvas:", erro);

            res.status(500).json({
                mensagem: "Erro ao buscar ocupação das tolvas."
            });
        });
}

module.exports = {
    alertasAtualmente,
    tolvaMaisCritica,
    ocupacaoAtual
};
