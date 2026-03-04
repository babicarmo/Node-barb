class SelecaoController {
    //Listar tudo 
    index(){
        const sql = "SELECT * FROM dbselecao.dbcopa;"
        conexao.query(sql, (erro, resultado) =>{
            if (erro) {
                console.log(erro)
            } else {
                res.status(200).json(resultado)
            }
        })
    } 


    //listar por id 
    show(req, res){
        const id= req.params.id
        const sql = "SELECT * FROM dbselecao.dbcopa WHERE id=?;"
        conexao.query(sql, id, (erro, resultado) =>{
            if (erro) {
                console.log(erro)
            } else {
                res.status(200).json(resultado)
        }
    })

        
    }

    //criar dados
    store(){}

    //atualizar 
    update(){}

    //deletar
    delete(){}

}
// exportando a classe para ser usada em outros arquivos (padrao singleton)
export default new SelecaoController()