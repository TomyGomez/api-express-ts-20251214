import 'dotenv/config';
// import express from 'express';
const PORT = process.env.PORT;
// import { facts } from './data';
import app from './app';

app.listen(PORT, () => {
    console.log(`La api se inicio en el puerto ${PORT}`);
    console.log(`http://localhost:${PORT}`);
})



// const app = express();

// middleware para parsear el json
// app.use(express.json());

//get y post

//get -- 
// app.get('/', (_req, res)=>{
//     res.send('La API esta funcionando correctamente');
// })


//get de facts

// app.get('/api/facts', (_req, res) =>{
//     res.json(facts);
// })

// fact random

// app.get('/api/facts/random', (_req, res) =>{
//     // esto devuelve un numero aleteatorio entre random y la long del array de facts
//     // lo que hace es definir la posicion del array 
//     const randomFact = facts[Math.floor(Math.random() * facts.length)];
//     res.json(randomFact)
// });


// post para fact
// app.post('/api/facts/add', (req, res) => {
// })
