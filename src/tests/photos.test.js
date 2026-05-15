const request = require('supertest');
const app = require('../app');

/**
 * Тести модуля фотографій та колекцій
 */
describe('Фотографії та колекції', () => {
  let token;

  // Отримуємо токен перед тестами
  beforeAll(async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'test@gmail.com',
        password: '123456'
      });
    token = res.body.token;
  });

  test('Отримання списку фото без токена — помилка 401', async () => {
    const res = await request(app)
      .get('/api/photos');
    expect(res.statusCode).toBe(401);
    expect(res.body).toHaveProperty('message', 'Токен відсутній');
  });

  test('Отримання списку фото з токеном — успішно', async () => {
    const res = await request(app)
      .get('/api/photos')
      .set('Authorization', `Bearer ${token}`);
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  test('Створення колекції без токена — помилка 401', async () => {
    const res = await request(app)
      .post('/api/collections')
      .send({ name: 'Тестова колекція' });
    expect(res.statusCode).toBe(401);
  });

  test('Створення колекції з токеном — успішно', async () => {
    const res = await request(app)
      .post('/api/collections')
      .set('Authorization', `Bearer ${token}`)
      .send({ name: 'Тестова колекція' });
    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty('message', 'Колекцію створено');
  });

  test('Отримання списку колекцій з токеном — успішно', async () => {
    const res = await request(app)
      .get('/api/collections')
      .set('Authorization', `Bearer ${token}`);
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

});