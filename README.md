# Photo App Backend

Серверна частина вебзастосунку для роботи з фотографіями та колекціями користувачів.

## Технології
- Node.js
- Express.js
- PostgreSQL
- JWT
- Multer

## Запуск проєкту
npm install
npm start

## Основні маршрути API
POST /api/auth/register — реєстрація користувача
POST /api/auth/login — вхід до системи
GET /api/photos — список фотографій
POST /api/photos/upload — завантаження фото
DELETE /api/photos/:id — видалення фото
GET /api/collections — список колекцій
POST /api/collections — створення колекції
POST /api/collections/:id/photos — додавання фото до колекції

## Тестування
npm test
npm test -- --coverage