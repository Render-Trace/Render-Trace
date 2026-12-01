var geralModel = require("../models/geralModel");


function alertasAtualmente(req, res) {
    // Crie uma variável que vá recuperar os valores do arquivo cadastro.html
    var idEmpresa = req.params.idEmpresa;

    // Faça as validações dos valores
    if (idEmpresa == undefined) {
        res.status(400).send("Você não está vinculado a uma empresa!");
    } else {

        // Passe os valores como parâmetro e vá para o arquivo geralModel.js
        geralModel.tolvasEmAlerta(idEmpresa)
            .then(
                function (resultado) {

                    if (resultado.length > 0) {
                        res.status(200).json(resultado);
                    } else {
                        res.status(204).send("Sem tolvas em alerta");
                    }

                }
            ).catch(
                function (erro) {
                    console.log(erro);
                    console.log(
                        "\nHouve um erro ao listar as tolvas! Erro: ",
                        erro.sqlMessage
                    );
                    res.status(500).json(erro.sqlMessage);
                }
            );
    }
    
    


        // Passe os valores como parâmetro e vá para o arquivo geralModel.js
        geralModel.tolvaMaisCritica(idEmpresa)
            .then(
                function (resultado) {

                    if (resultado.length > 0) {
                        res.status(200).json(resultado);
                    } else {
                        res.status(204).send("Sem tolvas em alerta");
                    }

                }
            ).catch(
                function (erro) {
                    console.log(erro);
                    console.log(
                        "\nHouve um erro ao listar as tolvas! Erro: ",
                        erro.sqlMessage
                    );
                    res.status(500).json(erro.sqlMessage);
                }
            );
        }
        
    


module.exports = {
    alertasAtualmente
}