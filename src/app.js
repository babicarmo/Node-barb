import express from 'express'
import conexao from '../src/app/database/index.js'
import SelecaoControllers from './app/controllers/SelecaoControllers.js'
const app = express()

// Indicar para o express ler o body como json
app.use(express.json())


//Mock
// const selecoes = [
//     {id:1, selecao: 'Brasil', grupo: 'C'},
//     {id:2, selecao: 'EUA', grupo: 'A'},
//     {id:1, selecao: 'Canada', grupo: 'B'},
//     {id:1, selecao: 'Alemanha', grupo: 'D'},
// ]

function buscarSelecoesPorId(id){
    return selecoes.filter(selecao => selecao.id ==id)
}

function buscarSelecoesIndex(id){
    return selecoes.findIndex(selecao => selecao.id ==id)
}


// Criando uma rota padrão (ou raiz)
// app.get('/', (req, res)=>{    
// res.send(selecoes)
// })

app.get('/selecoes', (req, res)=>{
    // res.status(200).send(selecoes)
    const sql = "SELECT * FROM dbselecao.dbcopa;"
    conexao.query(sql, (erro, resultado) =>{
        if (erro) {
            console.log(erro)
        } else {
            res.status(200).json(resultado)
        }
    })
})

app.get('/selecoes/:id', SelecaoControllers.index)
    // (req, res)=>{
   // let index = req.params.id
    //console.log(index)
    // let index = res.json(buscarSelecoesPorId(req.params.id))
//     const id = req.params.id
//     const sql = "SELECT * FROM dbselecao.dbcopa WHERE id=?;"
//     conexao.query(sql, id, (erro, resultado) =>{
//         if (erro) {
//             console.log(erro)
//         } else {
//             res.status(200).json(resultado)
//         }
//     })
// })

app.post('/selecoes', (req, res)=>{
    const selecao = req.body
    const sql = "INSERT INTO dbselecao.dbcopa SET ?;"
    conexao.query(sql, selecao, (erro, resultado) =>{
        if (erro) {
            console.log(selecao)
        } else {
            res.status(201).json(resultado)
        }
    })
})


app.delete('/selecoes/:id', (req, res)=>{
   // let index = req.params.id
    //console.log(index)
    // let index = res.buscarSelecoesIndex(req.params.id)
    // selecoes.splice(index,1)
    // res.send('Seleção excluida com sucesso')
    const id = req.params.id
    const sql = "DELETE FROM dbselecao.dbcopa WHERE id=?;"
    conexao.query(sql, id, (erro, resultado) =>{
        if (erro) {
            console.log(erro)
        } else {
            res.status(200).json(resultado)
        }
    })
    
})

app.put('/selecoes/:id', (req, res) => {
    // let index = buscarIndexSelecao(req.params.id)

    // if (index === -1) {
    //     return res.status(404).send("Seleção não encontrada!")
    // }

    // selecoes[index] = {
    //     id: selecoes[index].id,
    //     ...req.body
    // }
    const selecao = req.body
    const id = req.params.id
    const sql = "UPDATE dbselecao.dbcopa SET ? WHERE id = ?;"
    conexao.query(sql, [selecao, id], (erro, resultado) =>{
        if (erro) {
            console.log(erro)
        } else {
            res.status(201).json(resultado)
        }
    })

    
    res.send("Seleção atualizada com sucesso!")
})




export default app