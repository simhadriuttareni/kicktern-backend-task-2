const express = require("express");
const cors = require("cors");
const morgan = require("morgan");

const contactRoutes = require("./routes/contact.routes");
const serviceRoutes = require("./routes/service.routes");
const authRoutes = require("./routes/auth.routes");
const adminRoutes = require("./routes/admin.routes");

const errorHandler = require("./middlewares/error.middleware");

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

app.use("/api/contact", contactRoutes);
app.use("/api/service", serviceRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);

app.use(errorHandler);

module.exports = app;
