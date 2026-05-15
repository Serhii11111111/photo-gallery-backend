const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const collectionController = require('../controllers/collectionController');

// Маршрути колекцій (захищені JWT)
router.get('/', authMiddleware, collectionController.getCollections);
router.post('/', authMiddleware, collectionController.createCollection);
router.post('/:id/photos', authMiddleware, collectionController.addPhotoToCollection);

module.exports = router;