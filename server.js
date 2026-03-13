const express = require('express');
const app = express();

app.use(express.urlencoded({ extended: true }));

app.use(express.static('public'));

app.get('/', (req, res) => {
    res.sendFile(__dirname + '/public/index.html');
});

app.post('/submit', (req, res) => {
    const userName = req.body.name; 
    res.redirect(`/welcome?user=${userName}`); 
});

app.get('/welcome', (req, res) => {
    const name = req.query.user;
    res.send(`<h1>Hello, ${name}!</h1><a href="/">Go Back</a>`);
});

app.listen(3000, () => console.log('Server running on http://localhost:3000'));