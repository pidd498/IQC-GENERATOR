const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

// serve frontend
app.use(express.static(path.join(__dirname, "public")));

// generate API (PAKAI GAMBAR YANG SUDAH ADA)
app.get("/api/generate", (req, res) => {
  console.log("🔥 /api/generate hit");

  // PAKAI GAMBAR BACKGROUND YANG SUDAH ADA
  res.json({
    success: true,
    imageUrl: "/background.jpg" // 👈 SESUAIKAN NAMA FILE
  });
});

app.listen(PORT, () => {
  console.log(`✅ Server running http://localhost:${PORT}`);
});
