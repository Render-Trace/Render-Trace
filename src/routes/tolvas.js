var express = require("express");
var router = express.Router();

var tolvaController = require("../controllers/tolvaController");

router.get("/listar/:idEmpresa", function (req, res) {
    tolvaController.listarPorEmpresa(req, res);
});
router.post("/cadastrar", function (req, res) {
    tolvaController.cadastrar(req, res);
});
router.put("/editar/:idEmpresa/:idTolva", function (req, res) {
    tolvaController.editar(req, res);
});
router.delete("/excluir/:idEmpresa/:idTolva", function (req, res) {
    tolvaController.excluir(req, res);
});
router.get("/ultima-leitura/:idEmpresa/:idTolva", tolvaController.buscarUltimaLeitura);
router.get("/estado-atual/:idEmpresa/:idTolva", tolvaController.buscarEstadoAtual);
router.get("/alerta-atual/:idEmpresa/:idTolva", tolvaController.buscarTempoAlerta);
router.get("/quantidade-alertas/:idEmpresa/:idTolva", tolvaController.buscarQuantidadeAlertas);
router.get("/alerta-mais-longo/:idEmpresa/:idTolva", tolvaController.buscarAlertaMaisLongo);
router.get("/buscar-leituras/:idEmpresa/:idTolva", tolvaController.buscarLeituras);
router.get("/buscar-historico/:idEmpresa/:idTolva", tolvaController.buscarHistoricoAlertas);
router.get("/buscar-grafico-semanal/:idEmpresa/:idTolva", tolvaController.buscarGraficoSemanal);
router.get("/buscar-alertas-tabela/:idEmpresa/:idTolva", tolvaController.buscarAlertasTabela);

module.exports = router;
