const NotificationService = require("../services/NotificationService");
const service = new NotificationService();

class NotificationController {
  list(req, res) {
    const notifications = service.list();
    res.status(200).json(notifications);
  }

  async create(req, res) {
    try {
      const { type, message, ticketId } = req.body;
      const result = await service.create(type, message, ticketId);
      res.status(201).json(result);
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Error al procesar la notificación" });
    }
  }
}

module.exports = NotificationController;