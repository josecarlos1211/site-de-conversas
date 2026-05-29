var express = require('express');
var app = express();
var http = require('http').Server(app);
var path = require('path'); // Biblioteca padrão para caminhos

// Configura o Socket.io para aceitar conexões antigas via HTTP Long Polling
var io = require('socket.io')(http, {
  transports: ['polling'] 
});

// Caminho ultra seguro para a pasta public funcionar no Linux do Render
app.use(express.static(path.join(__dirname, 'public')));

io.on('connection', function(socket) {
  console.log('Um usuário conectou');

  socket.on('chat message', function(msg) {
    io.emit('chat message', msg);
  });

  socket.on('disconnect', function() {
    console.log('Um usuário desconectou');
  });
});

// Porta dinâmica obrigatória para o Render
var porta = process.env.PORT || 3000;

http.listen(porta, '0.0.0.0', function() {
  console.log('Servidor rodando com sucesso!');
});


