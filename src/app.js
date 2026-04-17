const express = require("express");
const cors = require("cors");
const path = require("path");

const petRoutes = require("./routes/petRoutes");
const customerRoutes = require("./routes/customerRoutes");
const adoptionRoutes = require("./routes/adoptionRoutes");
const reportRoutes = require("./routes/reportRoutes");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "../uploads")));

app.use("/", petRoutes);
app.use("/", customerRoutes);
app.use("/", adoptionRoutes);
app.use("/", reportRoutes);

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Internal server error" });
});

module.exports = app;
