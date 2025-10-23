const express = require('express');
const fs = require('fs');
const router = express.Router();
const DB_PATH = './db.json';

function leerDB() {
  const data = fs.readFileSync(DB_PATH, 'utf-8');
  return JSON.parse(data);
}

function escribirDB(data) {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
}

router.get('/', (req, res) => {
  const db = leerDB();
  res.json(db.libros);
});

router.post('/', (req, res) => {
  const db = leerDB();
  const nuevo = req.body;
  nuevo.id = db.libros.length ? db.libros[db.libros.length - 1].id + 1 : 1;
  db.libros.push(nuevo);
  escribirDB(db);
  res.status(201).json(nuevo);
});

router.put('/:id', (req, res) => {
  const db = leerDB();
  const id = parseInt(req.params.id);
  const index = db.libros.findIndex(x => x.id === id);
  if (index === -1) return res.status(404).json({ mensaje: 'Libros no encontrado' });
  db.libros[index] = { ...db.libros[index], ...req.body };
  escribirDB(db);
  res.json(db.libros[index]);
});

router.delete('/:id', (req, res) => {
  const db = leerDB();
  const id = parseInt(req.params.id);
  db.libros = db.libros.filter(x => x.id !== id);
  escribirDB(db);
  res.json({ mensaje: 'Libros eliminado correctamente' });
});

module.exports = router;
