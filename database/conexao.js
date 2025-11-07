import mysql from 'mysql2/promise';
import dotenv from 'dotenv'; 

dotenv.config();

const configs = {
    host: process.env.DB_HOST, 
    user: process.env.DB_USER, 
    password: process.env.DB_PASSWORD, 
    database: process.env.DB_NAME, 
    port: process.env.DB_PORT 
}

export async function conectarBanco() {
    try {
        const connection = await mysql.createConnection(configs); // Cria conexão
        console.log('Conectado ao MySQL!'); // Log de sucesso
        return connection; // Retorna a conexão
    } catch (error) {
        console.error('Erro ao conectar:', error.message); // Log de erro
        throw error; // lança o erro
    }
}
export default conectarBanco; 