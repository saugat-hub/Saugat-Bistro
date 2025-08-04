import request from 'supertest';
import { expect } from 'chai';
import app from '../app.js';
import { sequelize } from '../config/db.js';

// Ensure we're using the test database
process.env.NODE_ENV = 'test';

describe('API Tests', () => {
  // Before all tests, sync the database
  before(async () => {
    try {
      await sequelize.sync({ force: true });
      console.log('Database synced for testing');
    } catch (error) {
      console.error('Error syncing database:', error);
    }
  });

  // After all tests, close the database connection
  after(async () => {
    await sequelize.close();
  });

  // Test the root endpoint
  describe('GET /', () => {
    it('should return API working message', async () => {
      const res = await request(app).get('/');
      expect(res.status).to.equal(200);
      expect(res.text).to.equal('API working');
    });
  });

  // Test user registration
  describe('User Registration', () => {
    it('should register a new user', async () => {
      const userData = {
        name: 'Test User',
        email: 'test@example.com',
        password: 'password123'
      };

      const res = await request(app)
        .post('/api/user/register')
        .send(userData);

      expect(res.status).to.equal(200);
      expect(res.body).to.have.property('message');
    });

    it('should not register a user with duplicate email', async () => {
      const userData = {
        name: 'Another User',
        email: 'test@example.com', // Same email as previous test
        password: 'password123'
      };

      const res = await request(app)
        .post('/api/user/register')
        .send(userData);

      expect(res.status).to.equal(500);
    });
  });

  // Test user login
  describe('User Login', () => {
    it('should login a registered user', async () => {
      const loginData = {
        email: 'test@example.com',
        password: 'password123'
      };

      const res = await request(app)
        .post('/api/user/login')
        .send(loginData);

      expect(res.status).to.equal(200);
      expect(res.body).to.have.property('token');
    });

    it('should not login with incorrect credentials', async () => {
      const loginData = {
        email: 'test@example.com',
        password: 'wrongpassword'
      };

      const res = await request(app)
        .post('/api/user/login')
        .send(loginData);

      expect(res.status).to.equal(400);
    });
  });

  // Test admin login
  describe('Admin Login', () => {
    it('should login as admin with correct credentials', async () => {
      const adminData = {
        email: process.env.ADMIN_EMAIL,
        password: process.env.ADMIN_PASSWORD
      };

      const res = await request(app)
        .post('/api/user/admin')
        .send(adminData);

      expect(res.status).to.equal(200);
      expect(res.body.success).to.equal(true);
      expect(res.body).to.have.property('token');
    });

    it('should not login as admin with incorrect credentials', async () => {
      const adminData = {
        email: 'wrong@example.com',
        password: 'wrongpassword'
      };

      const res = await request(app)
        .post('/api/user/admin')
        .send(adminData);

      expect(res.status).to.equal(200);
      expect(res.body.success).to.equal(false);
    });
  });
});