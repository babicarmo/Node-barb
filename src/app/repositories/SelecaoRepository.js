import conexao from "../database"



class SelecaoRepository {

    findAll(callback) {
        const sql = "SELECT * FROM dbselecao.dbcopa;"
        conexao.query(sql, callback)
    }

    findById(id, callback) {
        const sql = "SELECT * FROM dbselecao.dbcopa WHERE id = ?;"
        conexao.query(sql, [id], callback)
    }

    create(dados, callback) {
        const sql = "INSERT INTO dbselecao.dbcopa SET ?;"
        conexao.query(sql, [dados], callback)
    }

    update(id, dados, callback) {
        const sql = "UPDATE dbselecao.dbcopa SET ? WHERE id = ?;"
        conexao.query(sql, [dados, id], callback)
    }

    delete(id, callback) {
        const sql = "DELETE FROM dbselecao.dbcopa WHERE id = ?;"
        conexao.query(sql, [id], callback)
    }

    findByNome(nome, callback) {
        const sql = "SELECT * FROM dbselecao.dbcopa WHERE nome LIKE ?;"
        conexao.query(sql, [`%${nome}%`], callback)
    }
}

export default new SelecaoRepository()