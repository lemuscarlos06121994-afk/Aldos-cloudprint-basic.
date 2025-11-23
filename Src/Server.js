// src/server.js
const express = require("express");
const app = express();

// para leer JSON del cuerpo (por si lo usamos luego)
app.use(express.json());

// Puerto que Render usa automáticamente, o 3000 si pruebas en local
const PORT = process.env.PORT || 3000;

// Página simple para probar que el servidor está vivo
app.get("/", (req, res) => {
  res.send("Aldo's CloudPRNT basic. server is running ✅");
});

// Endpoint de prueba para CloudPRNT (luego lo haremos real)
app.get("/cloudprnt", (req, res) => {
  // Por ahora solo respondemos algo simple
  res.json({
    ok: true,
    message: "CloudPRNT endpoint is alive"
  });
});

// Aquí en el futuro recibiremos la orden desde tu kiosko
app.post("/order", (req, res) => {
  console.log("New order received:", req.body);

  // Devolvemos OK al kiosko
  res.json({ ok: true });
});

// Arrancar servidor
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
