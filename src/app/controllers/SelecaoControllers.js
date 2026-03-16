import SelecaoRepository from '../repositories/SelecaoRepository.js'

class SelecaoController {

    // lista todos os registros
    index(req, res) {
        SelecaoRepository.findAll((erro, resultado) => {
            if (erro) {
                console.log(erro)
                return res.status(500).json({ mensagem: "Erro ao buscar registros", erro })
            }
            res.status(200).json(resultado)
        })
    }

    // busca por id
    show(req, res) {
        const id = req.params.id

        SelecaoRepository.findById(id, (erro, resultado) => {
            if (erro) {
                console.log(erro)
                return res.status(500).json({ mensagem: "Erro ao buscar registro", erro })
            }
            if (resultado.length === 0) {
                return res.status(404).json({ mensagem: "Registro não encontrado" })
            }
            res.status(200).json(resultado[0])
        })
    }

    // cria novo registro
    store(req, res) {
        const dados = req.body

        SelecaoRepository.create(dados, (erro, resultado) => {
            if (erro) {
                console.log(erro)
                return res.status(500).json({ mensagem: "Erro ao criar registro", erro })
            }
            res.status(201).json({ mensagem: "Registro criado com sucesso!", id: resultado.insertId })
        })
    }

    // atualiza por id
    update(req, res) {
        const id = req.params.id
        const dados = req.body

        SelecaoRepository.update(id, dados, (erro, resultado) => {
            if (erro) {
                console.log(erro)
                return res.status(500).json({ mensagem: "Erro ao atualizar registro", erro })
            }
            if (resultado.affectedRows === 0) {
                return res.status(404).json({ mensagem: "Registro não encontrado para atualizar" })
            }
            res.status(200).json({ mensagem: "Registro atualizado com sucesso!" })
        })
    }

    // deleta por id
    delete(req, res) {
        const id = req.params.id

        SelecaoRepository.delete(id, (erro, resultado) => {
            if (erro) {
                console.log(erro)
                return res.status(500).json({ mensagem: "Erro ao deletar registro", erro })
            }
            if (resultado.affectedRows === 0) {
                return res.status(404).json({ mensagem: "Registro não encontrado para deletar" })
            }
            res.status(200).json({ mensagem: "Registro deletado com sucesso!" })
        })
    }

    // busca por nome
    search(req, res) {
        const nome = req.query.nome

        SelecaoRepository.findByNome(nome, (erro, resultado) => {
            if (erro) {
                console.log(erro)
                return res.status(500).json({ mensagem: "Erro ao buscar seleção", erro })
            }
            if (resultado.length === 0) {
                return res.status(404).json({ mensagem: "Nenhuma seleção encontrada" })
            }
            res.status(200).json(resultado)
        })
    }
}

export default new SelecaoController()