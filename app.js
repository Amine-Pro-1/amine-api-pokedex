const express = require('express');

// call fonction express pour une instace de l'app
// app represents notre server web
const app = express();

// port d'écoute du serveur de client à serveur
const port = 3000;

// def la route get
app.get('/', (req, res) => {
    // renvoie un message au client ( varchar )
    res.send('Hello, Express');
});

app.listen(port, () => {
    console.log(`Serveur demarré sur http://localhost:${port}`);
});