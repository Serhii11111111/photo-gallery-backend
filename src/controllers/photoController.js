const pool = require('../db/db');
const path = require('path');

/**
 * Отримання списку фотографій поточного користувача
 */
const getPhotos = async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM photos WHERE user_id = $1 ORDER BY created_at DESC',
      [req.user.id]
    );
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ message: 'Помилка сервера', error: error.message });
  }
};

/**
 * Завантаження нової фотографії
 */
const uploadPhoto = async (req, res) => {
  try {
    const { title } = req.body;
    const file_path = req.file ? req.file.filename : null;

    if (!file_path) {
      return res.status(400).json({ message: 'Файл не завантажено' });
    }

    const result = await pool.query(
      'INSERT INTO photos (user_id, file_path, title) VALUES ($1, $2, $3) RETURNING *',
      [req.user.id, file_path, title]
    );

    res.status(201).json({ message: 'Фото завантажено', photo: result.rows[0] });
  } catch (error) {
    res.status(500).json({ message: 'Помилка сервера', error: error.message });
  }
};

/**
 * Видалення фотографії за ID
 */
const deletePhoto = async (req, res) => {
  try {
    const { id } = req.params;

    const photo = await pool.query(
      'SELECT * FROM photos WHERE id = $1 AND user_id = $2',
      [id, req.user.id]
    );

    if (photo.rows.length === 0) {
      return res.status(404).json({ message: 'Фото не знайдено' });
    }

    await pool.query('DELETE FROM photos WHERE id = $1', [id]);
    res.json({ message: 'Фото видалено' });
  } catch (error) {
    res.status(500).json({ message: 'Помилка сервера', error: error.message });
  }
};

module.exports = { getPhotos, uploadPhoto, deletePhoto };