const express = require('express');
const router = express.Router();
const { obterLivros, incluir, excluir } = require('../modelo/livro-dao');

// Rota GET: Retorna todos os livros
router.get('/', async (req, res) => {
  try {
    const livros = await obterLivros();
    res.json(livros);
  } catch (err) {
    res.status(500).json({ mensagem: 'Erro ao obter livros' });
  }
});

// Rota POST: Recebe um livro e salva
router.post('/', async (req, res) => {
  try {
    await incluir(req.body);
    res.json({ mensagem: 'Inclusão efetuada' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensagem: 'Falha na inclusão' });
  }
});

// Rota DELETE: Recebe um código na URL e apaga o livro
router.delete('/:codigo', async (req, res) => {
  try {
    await excluir(req.params.codigo);
    res.json({ mensagem: 'Exclusão efetuada' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensagem: 'Falha na exclusão' });
  }
});

module.exports = router;
