
import produtoRoutes from './src/routes/produtoRoutes'
import {pool} from './src/config/database'
import express from 'express'

import path from 'path'

const PORT = 3000;

const app = express();

app.use(express.json())

app.use('/api', produtoRoutes)

pool.getConnection()
  .then(() => {
    console.log("Conectado ao MYSQL")
    app.listen(PORT, ()=> {
      console.log(`Server rodando em https://localhost:${PORT}`);
      
    })
    
  })
  .catch((error: any) => {
      console.log("Erro ao contectar ao banco", error);
      
      
    })
    