
require("dotenv").config();

const express = require("express");
const contactHandler = require("./api/contact");

const app = express();

app.disable("x-powered-by");
app.use(express.json({ limit: "20kb" }));

// Backend health check
app.get("/health", (req, res) => {
  res.status(200).json({
    status: "OK",
    service: "Portfolio Backend"
  });
});

// Existing contact form API
app.all("/api/contact", contactHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Portfolio Backend running on port ${PORT}`);
});
