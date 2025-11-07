import express from 'express';
import dotenv from 'dotenv';
import http from 'http';
import routerTarefas from './routes/routerTarefas';

dotenv.config();
const app = express();
app.use(express.static('views'));
app.use('/tarefas', routerTarefas);
app.get('/', (req, res) => {
    res.sendFile('viwes/index.html', {root: '.'});
});

const server = http.createServer(app);
server.listen(process.env.PORTA, () => {
    console.log(`Servidor rodando. Acesse em http://localhost:${process.env.PORTA}`);
})