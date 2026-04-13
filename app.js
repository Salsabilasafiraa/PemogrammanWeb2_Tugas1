const express = require('express');
const app = express();

// Middleware
app.use(express.json());

// Data sementara (database sederhana)
let books = [
  { id: 1, judul: "Laskar Pelangi", penulis: "Andrea Hirata", status: "tersedia" },
  { id: 2, judul: "Bumi", penulis: "Tere Liye", status: "dipinjam" }
];

// ===============================
// CREATE - Tambah Buku
// ===============================
app.post('/books', (req, res) => {
  const { judul, penulis } = req.body;

  if (!judul || !penulis) {
    return res.status(400).json({ message: "Judul dan penulis wajib diisi" });
  }

  const newBook = {
    id: books.length + 1,
    judul,
    penulis,
    status: "tersedia"
  };

  books.push(newBook);
  res.status(201).json({
    message: "Buku berhasil ditambahkan",
    data: newBook
  });
});

// ===============================
// READ ALL - Semua Buku
// ===============================
app.get('/books', (req, res) => {
  res.json({
    message: "Daftar semua buku",
    data: books
  });
});

// ===============================
// READ ONE - Detail Buku
// ===============================
app.get('/books/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const book = books.find(b => b.id === id);

  if (!book) {
    return res.status(404).json({ message: "Buku tidak ditemukan" });
  }

  res.json({
    message: "Detail buku",
    data: book
  });
});

// ===============================
// UPDATE - Edit Buku / Status
// ===============================
app.put('/books/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const book = books.find(b => b.id === id);

  if (!book) {
    return res.status(404).json({ message: "Buku tidak ditemukan" });
  }

  const { judul, penulis, status } = req.body;

  if (judul) book.judul = judul;
  if (penulis) book.penulis = penulis;
  if (status) book.status = status;

  res.json({
    message: "Buku berhasil diupdate",
    data: book
  });
});

// ===============================
// DELETE - Hapus Buku
// ===============================
app.delete('/books/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = books.findIndex(b => b.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Buku tidak ditemukan" });
  }

  const deletedBook = books.splice(index, 1);

  res.json({
    message: "Buku berhasil dihapus",
    data: deletedBook
  });
});

// ===============================
// SERVER
// ===============================
app.listen(3000, () => {
  console.log("Server berjalan di http://localhost:3000");
});