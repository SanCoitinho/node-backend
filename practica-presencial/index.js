
//express

const express = require('express');
const app = express();

app.use(express.json());

//array de jugadores de torneo (base de datos temporal)
let jugadores = [
    { id: 1, nickname: 'Pepito', ranking: 2, clase: 'S', pais: 'Uruguay' },
    { id: 2, nickname: 'SuperPro', ranking: 1300, clase: 'B', pais: 'Argentina' },
    { id: 3, nickname: 'dasoids', ranking: 1232, clase: 'B', pais: 'Chile' },
    { id: 4, nickname: 'juan10239x', ranking: 53, clase: 'A', pais: 'Paraguay' },
    { id: 5, nickname: 'AnaJuana9213', ranking: 432, clase: 'A', pais: 'Japón' },
    { id: 6, nickname: 'GamerGod103', ranking: 1, clase: 'A', pais: 'Colombia' },
]

//obtener jugador
app.get('/jugadores/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const jugador = jugadores.find(j => j.id === id);

    if (!jugador) {
        return res.status(404).json({ error: 'Jugador no encontrado' });
    }

    res.json(jugador);
});

app.listen(3000, () => {
    console.log('API torneo gaming en https://localhost:3000');
});

//QUERY PARAMS
//obtener jugadores por filtro

app.get('/jugadores', (req, res) => {
    let resultados = jugadores;

    const nickname = req.query.nickname;
    const ranking = req.query.ranking;
    const clase = req.query.clase;
    const pais = req.query.pais;



// filtrar por nickname
    if (nickname) {
        resultados = resultados.filter(j =>
            j.nickname.toLowerCase().includes(nickname.toLowerCase()));
    }

    // filtrar por ranking
    if (ranking) {
        resultados = resultados.filter(j =>
            j.ranking == ranking);
    }

    // filtrar por clase
    if (clase) {
        resultados = resultados.filter(j =>
            j.clase.toLowerCase() === clase.toLowerCase());
    }

    // filtrar por pais
    if (pais) {
        resultados = resultados.filter(j =>
            j.pais.toLowerCase() === pais.toLowerCase());
    }

    res.json({
        total: resultados.length,
        jugadores: resultados
    });
});