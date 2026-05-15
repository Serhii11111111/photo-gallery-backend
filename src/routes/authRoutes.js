const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

// Реєстрація нового користувача
router.post('/register', authController.register);

// Вхід до системи
router.post('/login', authController.login);

module.exports = router;