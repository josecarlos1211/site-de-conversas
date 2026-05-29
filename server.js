var express = require('express');
var app = express();
var http = require('http').Server(app);
var path = require('path');

// Array na memória do servidor para guardar o histórico do chat
var historicoMensagens = [];

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Rota para o tablet puxar as mensagens novas
app.get('/get-messages', function(req, res) {
  res.json(historicoMensagens);
});

// Rota para enviar mensagens usando HTTP normal
app.post('/send-message', function(req, res) {
  var msg = req.body.text;
  if (msg) {
    historicoMensagens.push(msg);
    // Limita o histórico em 100 mensagens para não pesar o servidor
    if (historicoMensagens.length > 100) {
      historicoMensagens.shift();
    }
  }
  res.json({ success: true });
});

var porta = process.env.PORT || 3000;
http.listen(porta, '0.0.0.0', function() {
  console.log('Servidor de Polling rodando com sucesso!');
});
