const express = require('express');
const app = express();
const PORT = 5002;

// Middleware para parsear JSON
app.use(express.json());

// Importar rutas
const studentRoutes = require('./routes/students');
const cursoRoutes = require('./routes/cursos');

// Usar rutas
app.use('/api/estudiantes', studentRoutes);
app.use('/api/cursos', cursoRoutes);

// Ruta de prueba
app.get('/', (req, res) => {
    res.json({ message: 'API funcionando' });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});