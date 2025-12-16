const express = require('express');   
const router = express.Router();
const db = require('./db');

//POST - Criar usuário
router.post('/cadastrar', (req,res) => {
    const {nome, email, senha} = req.body;

    db.query(
        "insert into usuarios (nome, email, senha) values (?,?,?)",
        [nome, email, senha],
        (err, result) => {
        if (err) return res.status(500).send(err);
        res.send({message: "Usuário criado!", id_usuario: result.insertId})
        }
    )
});

//GET - Listar usuários
router.get('/listar', (req,res) => {
    db.query("select * from usuarios", (err, results) => {
        if (err) return res.status(500).send(err);
        res.send(results)
    })
});

//GET - Buscar usuário por Id
router.get('/usuario/:id_usuario', (req,res) => {
    const{id_usuario} = req.query;

    db.query("select * from usuarios where id_usuario = ?",
        [id_usuario],
        (err, result) => {
            if(err) return res.status(500).send(err);
            if (result.length === 0) {return res.status(404).send({message: "Usuário não encontrado."})};
            res.send(result[0])
        }
    )
});

//PUT - Atualizar usuário
router.put('/atualizar/:id_usuario', (req,res) => {
    const {id_usuario} = req.params;
    const {nome, email, senha} = req.body;

    db.query("update usuarios set nome = ?, email = ?, senha = ? where id_usuario = ?",
    [nome, email, senha, id_usuario],
    (err, result) =>{
        if (err) {
            return res.status(500).json({redirect: `/atualizado?status=erro&msg=Erro ao atualizar`})
        };
        if (result.affectedRows === 0) {
            return res.status(404).json({redirect: `/atualizado?status=nao_encontrado&msg=Usuário não encontrado` })
        };
        return res.status(200).json({redirect: `/atualizado?status=ok&msg=Usuário atualizado com sucesso`})}
    )
});

//GET para exibir uma página quando atualizar, mas pode deixar o método PUT ajustado só para dar um alert e sem redirecionar
router.get('/atualizado', (req, res) => {
    const {status, msg} = req.query;

    res.send(`
        <h2>${status === 'ok' ? 'Sucesso' : 'Atenção'}</h2>
        <p>${msg}</p>
        <a href="/">Voltar</a>
    `);
});

//DELETE - Remover usuário
router.delete('/deletar/:id_usuario', (req,res) => {
    const {id_usuario} = req.params
   
    db.query("delete from usuarios where id_usuario = ?",
    [id_usuario],
    (err, result) => {
        if (err) {
            return res.status(500).json({redirect: `/deletado?status=erro&msg=Erro ao deletar`})
        };
        if (result.affectedRows === 0) {
            return res.status(404).json({redirect: `/deletado?status=nao_encontrado&msg=Usuário não encontrado`})
        };
        return res.status(200).json({redirect: `/deletado?status=ok&msg=Usuário deletado com sucesso`})
    })
});

//GET para exibir o DELETE em uma página/pode deixar o método DELETE acima para dar alert em json também, modificando o script do frontend.
router.get('/deletado', (req, res) => {
    const {status, msg} = req.query;

    res.send(`
        <h2>${status === 'ok' ? 'Sucesso' : 'Atenção'}</h2>
        <p>${msg}</p>
        <a href="/">Voltar</a>
    `);
});



module.exports = router;     //para exportar as rotas desta pasta para outra, transforma ela em um "módulo"


