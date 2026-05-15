const pool = require('../db/db');

/**
 * Отримання списку колекцій поточного користувача
 */
const getCollections = async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM collections WHERE user_id = $1 ORDER BY created_at DESC',
      [req.user.id]
    );
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ message: 'Помилка сервера', error: error.message });
  }
};

/**
 * Створення нової колекції
 */
const createCollection = async (req, res) => {
  try {
    const { name } = req.body;

    if (!name) {
      return res.status(400).json({ message: 'Назва колекції обовязкова' });
    }

    const result = await pool.query(
      'INSERT INTO collections (user_id, name) VALUES ($1, $2) RETURNING *',
      [req.user.id, name]
    );

    res.status(201).json({ message: 'Колекцію створено', collection: result.rows[0] });
  } catch (error) {
    res.status(500).json({ message: 'Помилка сервера', error: error.message });
  }
};

/**
 * Додавання фото до колекції
 */
const addPhotoToCollection = async (req, res) => {
  try {
    const { id } = req.params;
    const { photo_id } = req.body;

    await pool.query(
      'INSERT INTO collection_photos (collection_id, photo_id) VALUES ($1, $2)',
      [id, photo_id]
    );

    res.status(201).json({ message: 'Фото додано до колекції' });
  } catch (error) {
    res.status(500).json({ message: 'Помилка сервера', error: error.message });
  }
};

module.exports = { getCollections, createCollection, addPhotoToCollection };