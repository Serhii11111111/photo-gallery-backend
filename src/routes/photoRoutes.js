const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const authMiddleware = require('../middleware/authMiddleware');
const photoController = require('../controllers/photoController');

// Налаштування збереження файлів
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({ storage });

// Маршрути фотографій (захищені JWT)
router.get('/', authMiddleware, photoController.getPhotos);
router.post('/upload', authMiddleware, upload.single('photo'), photoController.uploadPhoto);
router.delete('/:id', authMiddleware, photoController.deletePhoto);

module.exports = router;