var geralModel = require("../models/geralModel");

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

    geralModel.tolvaMaisCritica(idEmpresa)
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

function GraficoSemanal(req, res) {
    var idEmpresa = Number(req.params.idEmpresa);

    if (!Number.isInteger(idEmpresa) || idEmpresa <= 0) {
        return res.status(400).json({
            mensagem: "Empresa inválida."
        });
    }
geralModel.GraficoSemanal(idEmpresa)
    .then(function (resultado) {
        res.status(200).json(resultado);
    })
    .catch(function (erro) {
        console.log("Erro ao buscar historico das tolvas:", erro);

        res.status(500).json({
            mensagem: "Erro ao buscar ocupação das tolvas."
        });
    });
}

function tabelaSemanal(req, res) {
    var idEmpresa = Number(req.params.idEmpresa);

    if (!Number.isInteger(idEmpresa) || idEmpresa <= 0) {
        return res.status(400).json({
            mensagem: "Empresa inválida."
        });
    }
geralModel.tabelaSemanal(idEmpresa)
    .then(function (resultado) {
        res.status(200).json(resultado);
    })
    .catch(function (erro) {
        console.log("Erro ao buscar historico semanal das tolvas:", erro);

        res.status(500).json({
            mensagem: "Erro ao buscar ocupação das tolvas."
        });
    });
}

module.exports = {
    alertasAtualmente,
    tolvaMaisCritica,
    ocupacaoAtual,
    GraficoSemanal,
    tabelaSemanal
};
