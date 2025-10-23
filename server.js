const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(express.json());

const librosRouter = require('./routes/libros');
const usuariosRouter = require('./routes/usuarios');
const prestamosRouter = require('./routes/prestamos');

app.use('/api/libros', librosRouter);
app.use('/api/usuarios', usuariosRouter);
app.use('/api/prestamos', prestamosRouter);

app.get('/', (req, res) => {
  res.send('Servidor backend de biblioteca funcionando correctamente ✅');
});

app.listen(PORT, () => console.log(`Servidor ejecutándose en http://localhost:${PORT}`));
