const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const pool = require('../db/db');

/**
 * Реєстрація нового користувача
 */
const register = async (req, res) => {
  const { username, email, password } = req.body;

  try {
    // Перевірка чи існує користувач
    const existing = await pool.query(
      'SELECT * FROM users WHERE email = $1', [email]
    );
    if (existing.rows.length > 0) {
      return res.status(400).json({ message: 'Користувач вже існує' });
    }

    // Хешування пароля
    const password_hash = await bcrypt.hash(password, 10);

    // Збереження у базу даних
    const result = await pool.query(
      'INSERT INTO users (username, email, password_hash) VALUES ($1, $2, $3) RETURNING id, username, email',
      [username, email, password_hash]
    );

    res.status(201).json({ message: 'Реєстрація успішна', user: result.rows[0] });
  } catch (error) {
    res.status(500).json({ message: 'Помилка сервера', error: error.message });
  }
};

/**
 * Вхід до системи
 */
const login = async (req, res) => {
  const { email, password } = req.body;

  try {
    // Пошук користувача
    const result = await pool.query(
      'SELECT * FROM users WHERE email = $1', [email]
    );
    if (result.rows.length === 0) {
      return res.status(401).json({ message: 'Невірний email або пароль' });
    }

    const user = result.rows[0];

    // Перевірка пароля
    const isMatch = await bcrypt.compare(password, user.password_hash);
    if (!isMatch) {
      return res.status(401).json({ message: 'Невірний email або пароль' });
    }

    // Генерація JWT-токена
    const token = jwt.sign(
      { id: user.id },
      process.env.JWT_SECRET,
      { expiresIn: '24h' }
    );

    res.json({ message: 'Вхід успішний', token });
  } catch (error) {
    res.status(500).json({ message: 'Помилка сервера', error: error.message });
  }
};

module.exports = { register, login };