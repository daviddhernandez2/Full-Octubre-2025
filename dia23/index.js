// index.js
const express = require("express");
const app = express();
const PORT = 3000;

// Contador global
let requestCount = 0;
const IP_BLOQUEADA = "192.168.1.100";

app.use(express.json());

// MIDDLEWARE 1: Log fecha + URL
app.use((req, res, next) => {
  const fecha = new Date().toISOString();
  console.log(`[${fecha}] ${req.method} ${req.originalUrl}`);
  next();
});

// MIDDLEWARE 3: Contador de solicitudes
app.use((req, res, next) => {
  requestCount++;
  console.log(`Número total de solicitudes recibidas: ${requestCount}`);
  next();
});

// MIDDLEWARE 4: Tiempo de respuesta
app.use((req, res, next) => {
  const start = Date.now();

  res.on("finish", () => {
    const end = Date.now();
    const tiempo = end - start;
    console.log(`⏱️ ${req.method} ${req.originalUrl} tardó ${tiempo} ms`);
  });

  next();
});

// MIDDLEWARE 5: Bloquear IP específica
app.use((req, res, next) => {
  const ip = req.ip || req.connection.remoteAddress;
  if (ip === IP_BLOQUEADA) {
    console.log(`🚫 Solicitud bloqueada desde la IP: ${ip}`);
    return res.status(403).json({
      success: false,
      message: "Acceso bloqueado desde esta IP",
    });
  }
  next();
});

// MIDDLEWARE 2: Autenticación por token
const authMiddleware = (req, res, next) => {
  const token = req.headers["x-auth-token"];

  if (!token) {
    return res.status(403).json({
      success: false,
      message: "Acceso prohibido: falta el token de autenticación",
    });
  }

  next();
};

// Rutas
app.get("/", (req, res) => {
  res.send("Servidor Día 23 funcionando ✅");
});

app.get("/private", authMiddleware, (req, res) => {
  res.json({
    success: true,
    message: "Has accedido a la ruta privada ✅",
  });
});

app.get("/error", (req, res, next) => {
  const error = new Error("Algo salió mal en el servidor");
  next(error);
});

// MIDDLEWARE 6: Manejo de errores (SIEMPRE al final)
app.use((err, req, res, next) => {
  console.error("💥 Error capturado por el middleware:", err.message);

  res.status(500).json({
    success: false,
    message: "Ha ocurrido un error en el servidor",
  });
});

// Arranque del servidor
app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});