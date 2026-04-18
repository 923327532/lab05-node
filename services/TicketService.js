const { v4: uuidv4 } = require("uuid");
const TicketRepository = require("../repositories/TicketRepository");
const NotificationRepository = require("../repositories/NotificationRepository"); // Importante
const NotificationService = require("./NotificationService");

class TicketService {
  constructor() {
    this.repo = new TicketRepository();
    this.notificationRepo = new NotificationRepository(); // Para el historial
    this.notificationService = new NotificationService();
  }

  createTicket(data) {
    const ticket = {
      id: uuidv4(),
      title: data.title,
      description: data.description,
      status: "nuevo",
      priority: data.priority || "medium",
      assignedUser: null
    };
    this.repo.save(ticket);
    this.notificationService.create("email", `Nuevo ticket creado: ${ticket.title}`, ticket.id);
    return ticket;
  }

  // Tarea: Paginación
  list(page = 1, limit = 5) {
    const allTickets = this.repo.findAll();
    const startIndex = (page - 1) * limit;
    const endIndex = page * limit;

    return {
      total: allTickets.length,
      page: Number(page),
      limit: Number(limit),
      data: allTickets.slice(startIndex, endIndex)
    };
  }

  // Tarea: Historial de notificaciones
  getNotificationsByTicket(ticketId) {
    return this.notificationRepo.findAll().filter(n => n.ticketId === ticketId);
  }

  assignTicket(id, user) {
    const ticket = this.repo.update(id, { assignedUser: user });
    if (ticket) {
      this.notificationService.create("email", `El ticket ${ticket.id} fue asignado a ${user}`, ticket.id);
    }
    return ticket;
  }

  changeStatus(id, newStatus) {
    const ticket = this.repo.update(id, { status: newStatus });
    if (ticket) {
      this.notificationService.create("push", `El ticket ${ticket.id} cambió a ${newStatus}`, ticket.id);
    }
    return ticket;
  }

  deleteTicket(id) {
    const deleted = this.repo.delete(id);
    if (!deleted) {
      const error = new Error("Ticket no encontrado");
      error.statusCode = 404;
      throw error;
    }
    return true;
  }
}

module.exports = TicketService;