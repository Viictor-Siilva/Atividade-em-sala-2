const fs = require("fs");
const path = require("path");

const pasta = path.join(__dirname, "meus_arquivos");

if (!fs.existsSync(pasta)) {
  fs.mkdirSync(pasta);
}

const arquivos = {
  "documento.txt": "Este é um arquivo de texto de exemplo.",
  "foto.jpg": "conteudo-fake-jpg",
  "codigo.js": "console.log('Exemplo de código JS');",
  "anotacoes.md": "# Minhas anotações\nEsse é um arquivo Markdown.",
  "planilha.csv": "nome,idade\nVictor,22\nMaria,30"
};


for (const [nome, conteudo] of Object.entries(arquivos)) {
  const caminho = path.join(pasta, nome);
  fs.writeFileSync(caminho, conteudo);
}

console.log(" Pasta 'meus_arquivos' criada com arquivos de teste!");
