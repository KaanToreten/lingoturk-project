const express = require('express');
const authRoutes = require('./routes/auth'); // <-- YENİ: Auth rotasını import et

const app = express();
const PORT = 3000;

// MIDDLEWARE
// Gelen isteklerin body kısmındaki JSON verisini Express'in okuyabilmesi için.
app.use(express.json()); // <-- YENİ

// ROUTES
// /api/auth ile başlayan tüm istekleri authRoutes'a yönlendir.
app.use('/api/auth', authRoutes); // <-- YENİ

app.listen(PORT, () => {
  console.log(`Sunucu http://localhost:${PORT} adresinde başlatıldı.`);
});