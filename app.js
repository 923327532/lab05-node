const express = require("express");
const app = express();
const cors = require("cors");
const morgan = require("morgan");
const errorHandler = require('./middlewares/errorHandler');

app.use(express.json());
app.use(cors());
app.use(morgan("dev"));

// 2. Rutas
app.get("/", (req, res) => {
  res.send("¡Bienvenido a la API RESTful!");
});

const ticketRoutes = require("./routes/ticket.routes");
const notificationRoutes = require("./routes/notification.routes");

app.use("/tickets", ticketRoutes);
app.use("/notifications", notificationRoutes);

app.use(errorHandler);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});