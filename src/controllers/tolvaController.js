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

function cadastrar(req, res) {
    var idEmpresa = Number(req.body.idEmpresa);
    var distanciaMaxima = Number(req.body.distanciaMaxima);
    var capacidadeMaxima = Number(req.body.capacidadeMaxima);
    var codigoSensor = req.body.codigoSensor;
    var statusSensor = Number(req.body.statusSensor);
    var dtManutencao = req.body.dtManutencao;
    var dtInstalacao = req.body.dtInstalacao;

    if (req.body.idEmpresa == undefined || idEmpresa <= 0) {
        return res.status(400).json({ mensagem: "Empresa inválida." });
    } else if (req.body.distanciaMaxima == undefined || distanciaMaxima <= 0) {
        return res.status(400).json({ mensagem: "A distância máxima da tolva deve ser maior que zero." });
    } else if (req.body.capacidadeMaxima == undefined || capacidadeMaxima <= 0) {
        return res.status(400).json({ mensagem: "A capacidade máxima da tolva deve ser maior que zero." });
    } else if (codigoSensor == undefined || codigoSensor == "") {
        return res.status(400).json({ mensagem: "O código do sensor é obrigatório." });
    } else if (req.body.statusSensor == undefined || (statusSensor != 0 && statusSensor != 1)) {
        return res.status(400).json({ mensagem: "O status do sensor é inválido." });
    } else if (dtManutencao == undefined || dtManutencao == "" || dtInstalacao == undefined || dtInstalacao == "") {
        return res.status(400).json({ mensagem: "As datas do sensor são obrigatórias." });
    }

    tolvaModel.buscarSensorPorCodigo(codigoSensor)
        .then(function (resultado) {
            if (resultado.length > 0) {
                return res.status(400).json({ mensagem: "Esse código de sensor já está cadastrado." });
            }

            tolvaModel.cadastrar(idEmpresa, distanciaMaxima, capacidadeMaxima, codigoSensor, statusSensor, dtManutencao, dtInstalacao)
                .then(function (resultadoCadastro) {
                    res.status(201).json(resultadoCadastro);
                })
                .catch(function (erro) {
                    console.log(erro);
                    console.log("Houve um erro ao cadastrar a tolva:", erro.sqlMessage);
                    res.status(500).json(erro.sqlMessage);
                });
        })
        .catch(function (erro) {
            console.log(erro);
            console.log("Houve um erro ao verificar o código do sensor:", erro.sqlMessage);
            res.status(500).json(erro.sqlMessage);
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

function excluir(req, res) {
    var idEmpresa = Number(req.params.idEmpresa);
    var idTolva = Number(req.params.idTolva);

    if (idEmpresa <= 0 || idTolva <= 0) {
        return res.status(400).json({ mensagem: "Empresa e tolva devem ter IDs inteiros positivos." });
    }

    tolvaModel.excluir(idEmpresa, idTolva)
        .then(function (resultado) {
            res.status(200).json(resultado);
        })
        .catch(function (erro) {
            console.log(erro);
            console.log("Houve um erro ao excluir a tolva:", erro.sqlMessage);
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
    cadastrar,
    editar,
    excluir,
    buscarHistoricoAlertas,
    buscarGraficoSemanal,
    buscarAlertasTabela
};
