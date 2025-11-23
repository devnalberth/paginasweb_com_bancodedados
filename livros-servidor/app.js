var createError = require('http-errors');
var express = require('express');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
var cors = require('cors'); // <-- ADICIONAR: Importar CORS

var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');
var livroRouter = require('./routes/livros'); // <-- ADICIONAR: Importar rota de livros

var app = express();

app.use(cors()); // <-- ADICIONAR: Usar CORS antes das rotas
app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());

app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use('/livros', livroRouter); // <-- ADICIONAR: Definir o caminho /livros

// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// error handler (JSON response)
app.use(function(err, req, res, next) {
  const status = err.status || 500;
  res.status(status).json({
    mensagem: err.message,
    status
  });
});

module.exports = app;
