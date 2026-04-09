import express from 'express'; // importa
import mongoose from 'mongoose';

const app = express(); // carrega em uma variável

// importando o módulo
import Disco from "./models/Discos.js"

// Importando o model de usuários
import User from './models/Users.js';

// importando routes
import discoRoutes from './routes/discoRoutes.js';

// importando rotas do usuario
import userRoutes from './routes/userRoutes.js';

// importando o cors
import cors from 'cors'

// configurações do express
app.use(express.json()) //  Permite o uso de JSON na aplicação

// configurando o cors()
app.use(cors())

// ativando a utilização das rotas
app.use("/", discoRoutes)
app.use("/", userRoutes)

// rodando a API na porta 4000
const port = 4000
app.listen(port, (error) => {
    if(error){
        console.log(error)
    }
    else{
        console.log(`API rodando em http://localhost:${port}`)
    }
})

