const express = require('express')
const app = express()
const PORT = 3000

const posts = [
    {
        id: 1,
        titolo: "ciambellone",
        contenuto: "super meow",
        immagine: "/images/ciambellone.jpeg",
        tags: ["dolce", "colazione"]
    },
    {
        id: 2,
        titolo: "cracker alla barbabietola",
        contenuto: "prrrrrr",
        immagine: "/images/cracker_barbabietola.jpeg",
        tags: ["snack", "barbabietola"]
    },
    {
        id: 3,
        titolo: "pane fritto dolce",
        contenuto: "puciu",
        immagine: "/images/pane_fritto_dolce.jpeg",
        tags: ["dolce", "tradizione"]
    },
    {
        id: 4,
        titolo: "pasta alla barbabietola",
        contenuto: "meow meow",
        immagine: "/images/pasta_barbabietola.jpeg",
        tags: ["pasta", "barbabietola"]
    },
    {
        id: 5,
        titolo: "torta paesana",
        contenuto: "grrrr",
        immagine: "/images/torta_paesana.jpeg",
        tags: ["dolce", "tradizione"]
    }
];

app.use(express.static(`public`))

app.get('/', (req, res) => {
    res.send('Server del mio blog')
})


app.get('/bacheca', (req, res) => {
    res.json({ posts })
})


app.listen(PORT, () => {
    console.log(`http://localhost:${PORT}`)
})
