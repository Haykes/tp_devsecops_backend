const express = require('express');
const app = express();
app.disable('x-powered-by');
const db = require('./config/db.config.js');
const PORT = process.env.PORT || 8080;

app.get('/', (req, res) => {
    res.send('Hello, HealthConnect!');
});

app.listen(Number(PORT), process.env.HOST || '127.0.0.1', () => {
    console.log(`Server is running on port ${PORT}`);
});
