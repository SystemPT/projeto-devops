const express = require("express");
const app = express();

// Porta vem da variável de ambiente ou usa 3000
const port = process.env.PORT || 3000;
const message = process.env.APP_MESSAGE || "Backend OK - versao 1";
const password = process.env.PASSWORD || "no-secret";

app.get("/", (req, res) => {
  res.send(`Mensagem: ${message} | Password: ${password}`);
});

app.listen(port, () => {
  console.log(`Servidor a correr na porta ${port}`);
});
