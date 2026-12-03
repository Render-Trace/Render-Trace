var express = require("express");
var router = express.Router();

var geralController = require("../controllers/geralController");

router.get("/qtd-alertas/:idEmpresa", function (req, res) {
    geralController.alertasAtualmente(req, res);
});

router.get("/pior-alertas/:idEmpresa", function (req, res) {
    geralController.tolvaMaisCritica(req, res);
});

router.get("/ocupacao-atual/:idEmpresa", function (req, res) {
    geralController.ocupacaoAtual(req, res);
});

router.get("/grafico-semanal/:idEmpresa", function (req, res) {
    geralController.GraficoSemanal(req, res);
});

router.get("/tabela-semanal/:idEmpresa", function (req, res) {
    geralController.tabelaSemanal(req, res);
});
module.exports = router;
