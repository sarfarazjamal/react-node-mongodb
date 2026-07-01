const request = require('supertest');

jest.mock('./models/User');
jest.mock('bcryptjs');

const User = require('./models/User');
const bcrypt = require('bcryptjs');
const app = require('./app');

describe('POST /login', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('responds when user is not found instead of hanging', async () => {
        User.findOne.mockReturnValue(Promise.resolve(null));

        const response = await request(app)
            .post('/login')
            .send({ email: 'missing@example.com', password: 'secret123' })
            .timeout({ deadline: 2000 });

        expect(response.status).toBe(200);
        expect(response.text).toBe('USER WAS NOT ABLE TO LOGIN');
    });

    it('returns success when credentials match', async () => {
        User.findOne.mockReturnValue(Promise.resolve({ email: 'test@example.com', password: 'hashed' }));
        bcrypt.compare.mockImplementation((password, hash, callback) => callback(null, true));

        const response = await request(app)
            .post('/login')
            .send({ email: 'test@example.com', password: 'secret123' });

        expect(response.status).toBe(200);
        expect(response.text).toBe('USER WAS ABLE TO LOGIN');
    });

    it('returns failure when password does not match', async () => {
        User.findOne.mockReturnValue(Promise.resolve({ email: 'test@example.com', password: 'hashed' }));
        bcrypt.compare.mockImplementation((password, hash, callback) => callback(null, false));

        const response = await request(app)
            .post('/login')
            .send({ email: 'test@example.com', password: 'wrong' });

        expect(response.status).toBe(200);
        expect(response.text).toBe('USER WAS NOT ABLE TO LOGIN');
    });

    it('requires email and password', async () => {
        const response = await request(app)
            .post('/login')
            .send({ email: 'test@example.com' });

        expect(response.status).toBe(400);
        expect(response.text).toBe('Email and password are required');
        expect(User.findOne).not.toHaveBeenCalled();
    });
});

describe('GET pages', () => {
    it('serves the home page', async () => {
        const response = await request(app).get('/');

        expect(response.status).toBe(200);
        expect(response.text).toContain('<div id="root">');
        expect(response.text).toContain('Login App');
    });

    it('serves the login page', async () => {
        const response = await request(app).get('/login');

        expect(response.status).toBe(200);
        expect(response.text).toContain('<div id="root">');
    });

    it('serves the register page', async () => {
        const response = await request(app).get('/register');

        expect(response.status).toBe(200);
        expect(response.text).toContain('<div id="root">');
    });
});

describe('POST /register', () => {
    beforeEach(() => {
        jest.clearAllMocks();
        bcrypt.genSalt.mockImplementation((rounds, callback) => callback(null, 'salt'));
        bcrypt.hash.mockImplementation((password, salt, callback) => callback(null, 'hashed-password'));
    });

    it('requires email and password', async () => {
        const response = await request(app)
            .post('/register')
            .send({ email: 'test@example.com' });

        expect(response.status).toBe(400);
        expect(response.text).toBe('Email and password are required');
    });

    it('responds when bcrypt hashing fails', async () => {
        bcrypt.hash.mockImplementation((password, salt, callback) => callback(new Error('hash failed')));

        const response = await request(app)
            .post('/register')
            .send({ email: 'test@example.com', password: 'secret123' });

        expect(response.status).toBe(500);
        expect(response.text).toBe('Unable to register user');
    });

    it('saves a valid user', async () => {
        const save = jest.fn().mockResolvedValue({});
        User.mockImplementation(() => ({
            email: undefined,
            password: undefined,
            save
        }));

        const response = await request(app)
            .post('/register')
            .send({ email: 'test@example.com', password: 'secret123' });

        expect(response.status).toBe(200);
        expect(response.text).toBe('USER SAVED');
        expect(save).toHaveBeenCalled();
    });
});
