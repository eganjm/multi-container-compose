const express = require('express');
const app = express();
const axios = require('axios');

const QUOTES_SERVICE = process.env.QUOTES_SERVICE || 'http://wiremock:8080';

app.get('/quotes', async (req, res) => {
    try {
        const response = await axios.get(QUOTES_SERVICE);
        res.send(`Response from Wiremock: ${response.data}`);
    } catch (error) {
        res.status(500).send('Error connecting to Wiremock');
    }
});

app.listen(8080, () => {
    console.log('Quotes API listening on port 8080');
});
