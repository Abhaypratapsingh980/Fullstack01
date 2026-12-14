import express from 'express'

const app = express()
const port = process.env.PORT || 5000;

// app.get('/', (req, res) => {
//     res.send('server is ready')
// })

//get a list of 5 jokes

app.get('/api/jokes', (req, res) => {
  const jokes = [
    {
      "id": 1,
      "joke": "Why do programmers prefer dark mode? Because light attracts bugs."
    },
    {
      "id": 2,
      "joke": "Why did the AI go to therapy? It had too many unresolved dependencies."
    },
    {
      "id": 3,
      "joke": "Why was the JavaScript developer sad? Because he didn't Node how to Express himself."
    },
    {
      "id": 4,
      "joke": "What do you call a neural network that tells bad jokes? A deep disappointment."
    },
    {
      "id": 5,
      "joke": "Why did the database administrator leave his wife? She had one-to-many relationships."
    }
  ]
  res.send(jokes)

})

app.listen(port, () => {
  console.log(`server at http://localhost:${port}`);

})