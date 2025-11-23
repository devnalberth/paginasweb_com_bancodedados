const banco = require('./conexao');

// Define a estrutura do documento (schema)
const LivroSchema = new banco.Schema({
  codEditora: Number,
  titulo: String,
  resumo: String,
  autores: [String]
}, { collection: 'livros' });

// Cria o modelo associando o esquema à coleção 'livros'
const Livro = banco.model('Livro', LivroSchema);

module.exports = Livro;
