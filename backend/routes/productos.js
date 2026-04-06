const express = require('express');
const router = express.Router();
const db = require('../db');
const multer = require('multer');
const path = require('path');

// Configuración de almacenamiento
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});

const upload = multer({ storage });

// Obtener productos
router.get('/', (req, res) => {
    db.query('SELECT * FROM productos', (err, results) => {
        if (err) return res.status(500).json(err);
        res.json(results);
    });
});

// Crear producto con imagen
router.post('/', upload.single('imagen'), (req, res) => {
    const { nombre, precio, stock } = req.body;
    const imagen = req.file ? req.file.filename : null;

    const sql = 'INSERT INTO productos (nombre, precio, stock, imagen) VALUES (?, ?, ?, ?)';

    db.query(sql, [nombre, precio, stock, imagen], (err) => {
        if (err) return res.status(500).json(err);
        res.json({ message: 'Producto creado con imagen' });
    });
});

module.exports = router;