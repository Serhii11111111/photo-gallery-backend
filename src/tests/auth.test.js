const request = require('supertest');
const app = require('../app');

/**
 * Тести модуля авторизації
 */
describe('Авторизація користувачів', () => {

  test('Помилка при реєстрації з існуючим email', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({
        username: 'testuser',
        email: 'test@gmail.com',
        password: '123456'
      });

    expect(res.statusCode).toBe(400);
    expect(res.body).toHaveProperty('message', 'Користувач вже існує');
  });

  test('Успішний вхід до системи', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'test@gmail.com',
        password: '123456'
      });

    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('token');
  });

  test('Помилка при невірному паролі', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'test@gmail.com',
        password: 'невірний'
      });

    expect(res.statusCode).toBe(401);
    expect(res.body).toHaveProperty('message', 'Невірний email або пароль');
  });

});