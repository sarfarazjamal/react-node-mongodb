const express = require('express');
const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
const config = require('./config');
const authRoutes = require('./routes/auth');

const app = express();
const distDir = path.join(__dirname, 'dist');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(authRoutes);

if (fs.existsSync(distDir)) {
    app.use(express.static(distDir));

    app.get(['/', '/login', '/register'], (req, res) => {
        res.sendFile(path.join(distDir, 'index.html'));
    });
}

module.exports = app;

if (require.main === module) {
    mongoose.Promise = global.Promise;

    mongoose.connect(config.mongoUri, {
        useNewUrlParser: true,
        useUnifiedTopology: true
    }, () => {
        console.log('CONNECTED');
    });

    app.listen(config.port, () => {
        console.log(`listening the port ${config.port}`);
    });
}
