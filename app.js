const express = require('express');
const { randomInt } = require('crypto');

// call fonction express pour une instace de l'app
// app represents notre server web
const app = express();

// port d'écoute du serveur de client à serveur
const port = 3000;

const pokemon = [
    { id: 1, name: 'Pikachu', type: 'Electric' },
    { id: 2, name: 'Bulbasaur', type: 'Grass' },
    { id: 3, name: 'Charmander', type: 'feu' },
    { id: 4, name: 'Squirtle', type: 'Eau' }
];

// def la route get
app.get('/', (req, res) => {
    // renvoie un message au client ( varchar )
    res.send('Hello, Express');
});

// renvoie la liste des pokemons en format JSON
app.get('/api/pokemon', (req, res) => {
    const type = req.query.type;
    if (type) {
        const result = pokemon.filter(p => p.type === type);
        return res.json(result);
    }
    res.json(pokemon);
});

// renvoie pokemon choisi au hasard
app.get('/api/pokemon/aleatoire', (req, res) => {
    const index = randomInt(pokemon.length);
    res.json(pokemon[index]); 
});

// renvoie un pokemon par son id
app.get('/api/pokemon/:id', (req, res) => {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) {
        return res.status(400).json({ message: 'ID invalide not a number' });
    }
    const pokemons = pokemon.find(p => p.id === id);
    if (!pokemons) {
        return res.status(404).json({ message: 'Pokemon non trouvé' });
    }
    res.json(pokemons);
});

// demarrer le serveur sur le port 3000
app.listen(port, () => {
    console.log(`Serveur demarré sur http://localhost:${port}`);
});