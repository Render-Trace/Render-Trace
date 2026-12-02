var express = require("express");
var router = express.Router();

var tolvaController = require("../controllers/tolvaController");

router.get("/listar/:idEmpresa", tolvaController.listarPorEmpresa);
router.get("/ultima-leitura/:idEmpresa/:idTolva", tolvaController.buscarUltimaLeitura);
router.get("/estado-atual/:idEmpresa/:idTolva", tolvaController.buscarEstadoAtual);
router.get("/alerta-atual/:idEmpresa/:idTolva", tolvaController.buscarTempoAlerta);
router.get("/quantidade-alertas/:idEmpresa/:idTolva", tolvaController.buscarQuantidadeAlertas);
router.get("/alerta-mais-longo/:idEmpresa/:idTolva", tolvaController.buscarAlertaMaisLongo);
router.get("/buscar-leituras/:idEmpresa/:idTolva", tolvaController.buscarLeituras);

module.exports = router;
