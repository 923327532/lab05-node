const express = require("express");
const router = express.Router();
const NotificationController = require("../controllers/NotificationController");

// Creamos una instancia del controlador
const controller = new NotificationController();

// Ruta para listar (la que ya tenías)
router.get("/", (req, res) => controller.list(req, res));

// ESTA ES LA QUE TE FALTA: Ruta para crear/enviar correos
router.post("/", (req, res) => controller.create(req, res));

module.exports = router;