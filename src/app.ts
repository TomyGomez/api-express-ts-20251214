import express from 'express';
import factsRouter from './routes/facts.routes';

const app = express();
// middleware para parsear el json
app.use(express.json());
app.use(factsRouter);

app.get('/', (_req, res)=>{
    res.send('La API esta funcionando correctamente');
})



export default app;
