var tolvaModel = require("../models/tolvaModel");

function responderConsulta(req, res, consulta) {
    var idEmpresa = Number(req.params.idEmpresa);
    var idTolva = Number(req.params.idTolva);

    if (idEmpresa <= 0 || idTolva <= 0) {
        return res.status(400).json({ mensagem: "Empresa e tolva devem ter IDs inteiros positivos." });
    }

    return consulta(idEmpresa, idTolva).then(function (resultado) {
        res.status(200).json(resultado[0] || null);
    }).catch(function (erro) {
        console.log("Erro ao buscar KPI da tolva:", erro);
        res.status(500).json({ mensagem: "Erro ao buscar KPI da tolva." });
    });
}

function buscarUltimaLeitura(req, res) {
    return responderConsulta(req, res, tolvaModel.buscarUltimaLeitura);
}

function buscarEstadoAtual(req, res) {
    return responderConsulta(req, res, tolvaModel.buscarEstadoAtual);
}

function buscarTempoAlerta(req, res) {
    return responderConsulta(req, res, tolvaModel.buscarTempoAlerta);
}

function buscarQuantidadeAlertas(req, res) {
    return responderConsulta(req, res, tolvaModel.buscarQuantidadeAlertas);
}

function buscarAlertaMaisLongo(req, res) {
    return responderConsulta(req, res, tolvaModel.buscarAlertaMaisLongo);
}

function buscarLeituras(req, res) {
    var idEmpresa = Number(req.params.idEmpresa);
    var idTolva = Number(req.params.idTolva);

    if (idEmpresa <= 0 || idTolva <= 0) {
        return res.status(400).json({ mensagem: "Empresa e tolva devem ter IDs inteiros positivos." });
    }

    return tolvaModel.buscarLeituras(idEmpresa, idTolva)
    .then(function (resultado) {
        res.status(200).json(resultado || null);
    }).catch(function (erro) {
        console.log("Erro ao buscar KPI da tolva:", erro);
        res.status(500).json({ mensagem: "Erro ao buscar KPI da tolva." });
    });
}

function listarPorEmpresa(req, res) {
    var idEmpresa = Number(req.params.idEmpresa);

    if (idEmpresa <= 0) {
        return res.status(400).json({ mensagem: "Empresa inválida." });
    }

    tolvaModel.listarPorEmpresa(idEmpresa)
        .then(function (resultado) {
            res.status(200).json(resultado);
        })
        .catch(function (erro) {
            console.log("Erro ao listar tolvas:", erro);
            res.status(500).json({ mensagem: "Erro ao listar tolvas." });
        });
}

function editar(req, res) {
    var idEmpresa = Number(req.params.idEmpresa);
    var idTolva = Number(req.params.idTolva);
    var distanciaMaxima = Number(req.body.distanciaMaxima);
    var capacidadeMaxima = Number(req.body.capacidadeMaxima);

    if (idEmpresa <= 0 || idTolva <= 0) {
        return res.status(400).json({ mensagem: "Empresa e tolva devem ter IDs inteiros positivos." });
    } else if (distanciaMaxima <= 0) {
        return res.status(400).json({ mensagem: "A distância máxima da tolva deve ser maior que zero." });
    } else if (capacidadeMaxima <= 0) {
        return res.status(400).json({ mensagem: "A capacidade máxima da tolva deve ser maior que zero." });
    }

    tolvaModel.editar(idEmpresa, idTolva, distanciaMaxima, capacidadeMaxima)
        .then(function (resultado) {
            res.json(resultado);
        })
        .catch(function (erro) {
            console.log(erro);
            console.log("Houve um erro ao editar a tolva:", erro.sqlMessage);
            res.status(500).json(erro.sqlMessage);
        });
}

function buscarHistoricoAlertas(req, res){
    var idEmpresa = Number(req.params.idEmpresa);
    var idTolva = Number(req.params.idTolva);

    if (idEmpresa <= 0 || idTolva <= 0) {
        return res.status(400).json({ mensagem: "Empresa e tolva devem ter IDs inteiros positivos." });
    }

    return tolvaModel.buscarHistoricoAlertas(idEmpresa, idTolva)
    .then(function (resultado) {
        res.status(200).json(resultado || null);
    }).catch(function (erro) {
        console.log("Erro ao buscar KPI da tolva:", erro);
        res.status(500).json({ mensagem: "Erro ao buscar KPI da tolva." });
    });
}

function buscarGraficoSemanal(req, res){
    var idEmpresa = Number(req.params.idEmpresa);
    var idTolva = Number(req.params.idTolva);

    if (idEmpresa <= 0 || idTolva <= 0) {
        return res.status(400).json({ mensagem: "Empresa e tolva devem ter IDs inteiros positivos." });
    }

    return tolvaModel.buscarGraficoSemanal(idEmpresa, idTolva)
    .then(function (resultado) {
        res.status(200).json(resultado || null);
    }).catch(function (erro) {
        console.log("Erro ao buscar KPI da tolva:", erro);
        res.status(500).json({ mensagem: "Erro ao buscar KPI da tolva." });
    });
}

function buscarAlertasTabela(req, res){
    var idEmpresa = Number(req.params.idEmpresa);
    var idTolva = Number(req.params.idTolva);

    if (idEmpresa <= 0 || idTolva <= 0) {
        return res.status(400).json({ mensagem: "Empresa e tolva devem ter IDs inteiros positivos." });
    }

    return tolvaModel.buscarAlertasTabela(idEmpresa, idTolva)
    .then(function (resultado) {
        res.status(200).json(resultado || null);
    }).catch(function (erro) {
        console.log("Erro ao buscar KPI da tolva:", erro);
        res.status(500).json({ mensagem: "Erro ao buscar KPI da tolva." });
    });
}


module.exports = {
    buscarUltimaLeitura,
    buscarEstadoAtual,
    buscarTempoAlerta,
    buscarQuantidadeAlertas,
    buscarAlertaMaisLongo,
    buscarLeituras,
    listarPorEmpresa,
    editar,
    buscarHistoricoAlertas,
    buscarGraficoSemanal,
    buscarAlertasTabela
};
