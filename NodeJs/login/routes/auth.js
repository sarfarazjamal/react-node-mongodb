const express = require('express');
const { promisify } = require('util');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const { respond, validateCredentials } = require('../lib/respond');

const genSalt = promisify(bcrypt.genSalt);
const hashPassword = promisify(bcrypt.hash);
const comparePassword = promisify(bcrypt.compare);

const router = express.Router();

router.post('/register', async (req, res) => {
    const credentials = validateCredentials(req, res, 'register');
    if (!credentials) {
        return;
    }

    let hashedPassword;

    try {
        const salt = await genSalt(10);
        hashedPassword = await hashPassword(credentials.password, salt);
    } catch (err) {
        return respond(req, res, {
            page: 'register',
            message: 'Unable to register user',
            success: false,
            statusCode: 500
        });
    }

    try {
        const newUser = new User();
        newUser.email = credentials.email;
        newUser.password = hashedPassword;
        await newUser.save();

        respond(req, res, {
            page: 'register',
            message: 'USER SAVED',
            success: true
        });
    } catch (err) {
        respond(req, res, {
            page: 'register',
            message: `user not save because ...${err.message}`,
            success: false,
            statusCode: 404
        });
    }
});

router.post('/login', async (req, res) => {
    const credentials = validateCredentials(req, res, 'login');
    if (!credentials) {
        return;
    }

    try {
        const user = await User.findOne({ email: credentials.email });

        if (!user) {
            return respond(req, res, {
                page: 'login',
                message: 'USER WAS NOT ABLE TO LOGIN',
                success: false
            });
        }

        const matched = await comparePassword(credentials.password, user.password);
        const message = matched ? 'USER WAS ABLE TO LOGIN' : 'USER WAS NOT ABLE TO LOGIN';

        respond(req, res, {
            page: 'login',
            message,
            success: matched
        });
    } catch (err) {
        respond(req, res, {
            page: 'login',
            message: 'Unable to login',
            success: false,
            statusCode: 500
        });
    }
});

module.exports = router;
