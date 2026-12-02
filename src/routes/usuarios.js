var express = require("express");
var router = express.Router();

var usuarioController = require("../controllers/usuarioController");

//Recebendo os dados do html e direcionando para a função cadastrar de usuarioController.js
router.post("/cadastrar", function (req, res) {
    usuarioController.cadastrar(req, res);
})

router.post("/autenticar", function (req, res) {
    usuarioController.autenticar(req, res);
});

router.get("/listar/:idEmpresa", function (req, res) {
    usuarioController.listar(req, res);
});

router.post("/excluir", function (req, res) {
    usuarioController.excluir(req, res);
});

router.post("/editarInfoUsuario", function(req, res) {
    usuarioController.editarInfoUsuario(req, res);
});

module.exports = router;