import express from 'express'
import conexao from '../src/app/database/index.js'
import SelecaoControllers from './app/controllers/SelecaoControllers.js'
const app = express()

app.use(express.json())


app.get('/selecoes', SelecaoControllers.index)

app.get('/selecoes/:id', SelecaoControllers.show)

app.post('/selecoes', SelecaoControllers.store)

app.delete('/selecoes/:id', SelecaoControllers.delete)

app.put('/selecoes/:id', SelecaoControllers.update)

app.put('/buscar/:nome', SelecaoControllers.search)




export default app