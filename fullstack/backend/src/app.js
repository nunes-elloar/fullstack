import express from "express"
import cors from "cors";
import { errorHandle } from "./middleware/errorHandle.js";

import { conn } from "./config/sequelize.js";

import { tarefaModel } from "./feature/tarefa/tarefaModel.js";

import tarefaRoutes from "./feature/tarefa/tarefaRouter.js"

const app = express()

conn.sync()

app.use(express.json())
app.use(cors({
  methods: [" GET", "PUT", "POST", "DELETE", "PATCH"],
  origin: "*",
  credentials: true
}))

app.use("/api/tarefas", tarefaRoutes)

//ROTA 404
app.use((request, response)=>{
  response.status(404).json({mensagem: "Rota não existe"})
})

//ERRO GLOBAL
app.use(errorHandle)

export default app
