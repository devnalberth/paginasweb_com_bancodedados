const mongoose = require('mongoose');

// Configurações para evitar warnings de depreciação
const options = {
  useUnifiedTopology: true,
  useNewUrlParser: true
};

// Suporta Docker (MONGODB_URI) ou fallback para máquina local (MONGO_URL / localhost)
const mongoUrl = process.env.MONGODB_URI || process.env.MONGO_URL || 'mongodb://127.0.0.1:27017/livraria';

mongoose.connect(mongoUrl, options)
  .then(() => console.log('Conectado ao MongoDB em: ' + mongoUrl))
  .catch(err => console.log('Erro na conexão: ' + err));

module.exports = mongoose;
