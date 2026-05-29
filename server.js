var express = require('express');
var app = express();
var http = require('http').Server(app);
var path = require('path');

// ATENÇÃO: Adicionamos suporte completo para leitura de dados de texto e JSON
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Histórico temporário na memória do servidor
var historicoMensagens = [];

// Envia os arquivos da pasta public
app.use(express.static(path.join(__dirname, 'public')));

// Rota onde o tablet busca as mensagens novas (GET)
app.get('/get-messages', function(req, res) {
  res.setHeader('Content-Type', 'application/json');
  res.send(JSON.stringify(historicoMensagens));
});

// Rota onde o computador e o tablet salvam as mensagens (POST)
app.post('/send-message', function(req, res) {
  var msg = req.body.text;
  
  if (msg) {
    historicoMensagens.push(msg);
    // Guarda apenas as últimas 50 mensagens para não travar o tablet
    if (historicoMensagens.length > 50) {
      historicoMensagens.shift();
    }
  }
  
  res.setHeader('Content-Type', 'application/json');
  res.send(JSON.stringify({ success: true }));
});

// Configuração da porta dinâmica exigida pelo Render
var porta = process.env.PORT || 3000;
http.listen(porta, '0.0.0.0', function() {
  console.log('Servidor corrigido rodando com sucesso!');
});
