
const fs = require("fs");
const path = require("path");
const os = require("os");
const { EventEmitter } = require("events");
const { URL } = require("url");
const readline = require("readline");


const emissor = new EventEmitter();


function organizarArquivos(pasta) {
  fs.readdir(pasta, (err, arquivos) => {
    if (err) {
      console.error("Erro ao ler a pasta:", err);
      return;
    }

    arquivos.forEach((arquivo) => {
      const caminhoArquivo = path.join(pasta, arquivo);

  
      if (fs.lstatSync(caminhoArquivo).isFile()) {
        const extensao = path.extname(arquivo).slice(1) || "sem_extensao";
        const pastaDestino = path.join(pasta, extensao);

        if (!fs.existsSync(pastaDestino)) {
          fs.mkdirSync(pastaDestino);
        }

        
        const novoCaminho = path.join(pastaDestino, arquivo);

        
        fs.rename(caminhoArquivo, novoCaminho, (err) => {
          if (err) {
            console.error("Erro ao mover arquivo:", err);
            return;
          }

         
          emissor.emit("arquivoMovido", {
            nome: path.basename(arquivo),
            local: path.resolve(novoCaminho),
            usuario: os.userInfo().username,
            url: new URL("file://" + path.resolve(novoCaminho)),
          });
        });
      }
    });
  });
}

emissor.on("arquivoMovido", (dados) => {
  console.log(`Arquivo "${dados.nome}" movido para ${dados.local}`);
  console.log(`Usuário: ${dados.usuario}`);
  console.log(`URL do arquivo: ${dados.url.href}`);
  console.log("------------------------------------");
});

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Digite a pasta a ser organizada: ", (entrada) => {
  const pasta = entrada.trim();
  organizarArquivos(pasta);
  rl.close();
});
