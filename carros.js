const prompt = require("prompt-sync")();
const fs = require("fs");
const path = require("path");

const marcas = [];
const modelos = [];
const anos = [];
const cores = [];
const precos = [];
const fotos = [];

function incluirCarro() {
  console.log("\nInclusão de Carros");
  console.log("-".repeat(40));

  const marca = prompt("Marca......: ");
  const modelo = prompt("Modelo.....: ");
  const ano = Number(prompt("Ano........: "));
  const cor = prompt("Cor........: ");
  const preco = Number(prompt("Preço R$...: "));
  const foto = prompt("URL/Arquivo da Foto: ");

  marcas.push(marca);
  modelos.push(modelo);
  anos.push(ano);
  cores.push(cor);
  precos.push(preco);
  fotos.push(foto);

  console.log("Ok! Carro cadastrado com sucesso!\n");
}

function listarCarros() {
  console.log("\nLista de Carros Cadastrados");
  console.log("-".repeat(70));

  console.log(
    "\n#  Marca.......... Modelo......... Ano  Cor..... Preço R$     Foto"
  );
  console.log();

  for (let i = 0; i < modelos.length; i++) {
    const num = String(i + 1).padStart(2);
    const marca = marcas[i].padEnd(12);
    const modelo = modelos[i].padEnd(13);
    const ano = String(anos[i]).padEnd(5);
    const cor = cores[i].padEnd(8);
    const preco = precos[i].toFixed(2).padStart(10);
    const foto = fotos[i].padEnd(15);
    console.log(`${num} ${marca} ${modelo} ${ano} ${cor} ${preco} ${foto}`);
  }

  console.log("-".repeat(70));
  prompt("Pressione Enter....");
}

function pesquisarPorModelo() {
  console.log("\nPesquisa de Carros por Modelo");
  console.log("-".repeat(50));

  const modeloPesq = prompt("Modelo: ").toUpperCase();
  let existe = 0;

  console.log("\nMarca.......... Modelo......... Ano  Cor..... Preço R$");
  console.log("-".repeat(60));

  for (let i = 0; i < modelos.length; i++) {
    if (modelos[i].toUpperCase().includes(modeloPesq)) {
      const marca = marcas[i].padEnd(12);
      const modelo = modelos[i].padEnd(13);
      const ano = String(anos[i]).padEnd(5);
      const cor = cores[i].padEnd(8);
      const preco = precos[i].toFixed(2).padStart(10);
      console.log(`${marca} ${modelo} ${ano} ${cor} ${preco}`);
      existe++;
    }
  }

  if (existe === 0) {
    console.log("\n* Não há carros com esse modelo.");
  }

  console.log("-".repeat(60));
  prompt("Pressione Enter....");
}

function resumoCarros() {
  console.log("\nResumo dos Carros Cadastrados");
  console.log("-".repeat(40));

  if (modelos.length === 0) {
    console.log("Nenhum carro cadastrado.");
    return;
  }

  let soma = 0;
  let maior = precos[0];
  let menor = precos[0];

  for (let i = 0; i < precos.length; i++) {
    const preco = precos[i];
    soma += preco;
    if (preco > maior) maior = preco;
    if (preco < menor) menor = preco;
  }

  const media = soma / precos.length;

  console.log(`Quantidade de carros: ${modelos.length}`);
  console.log(`Preço médio........: R$ ${media.toFixed(2)}`);
  console.log(`Mais caro..........: R$ ${maior.toFixed(2)}`);
  console.log(`Mais barato........: R$ ${menor.toFixed(2)}`);
  prompt("\nPressione Enter....");
}

function alterarCarro() {
  listarCarros();

  const num = Number(prompt("Nº do carro para alterar (0 cancela): "));

  if (num === 0 || num > modelos.length) {
    console.log("Nenhum carro alterado...");
    return;
  }

  const i = num - 1;

  console.log("\nDeixe em branco para manter o valor atual.");

  const novaMarca = prompt(`Marca (${marcas[i]}): `);
  const novoModelo = prompt(`Modelo (${modelos[i]}): `);
  const novoAno = prompt(`Ano (${anos[i]}): `);
  const novaCor = prompt(`Cor (${cores[i]}): `);
  const novoPreco = prompt(`Preço R$ (${precos[i]}): `);
  const novaFoto = prompt(`Foto (${fotos[i]}): `);

  if (novaMarca) marcas[i] = novaMarca;
  if (novoModelo) modelos[i] = novoModelo;
  if (novoAno) anos[i] = Number(novoAno);
  if (novaCor) cores[i] = novaCor;
  if (novoPreco) precos[i] = Number(novoPreco);
  if (novaFoto) fotos[i] = novaFoto;

  console.log("Ok. Carro alterado com sucesso!");
}

function excluirCarro() {
  listarCarros();

  const num = Number(prompt("Nº do carro para excluir (0 cancela): "));

  if (num === 0 || num > modelos.length) {
    console.log("Nenhum carro excluído...");
    return;
  }

  const i = num - 1;

  marcas.splice(i, 1);
  modelos.splice(i, 1);
  anos.splice(i, 1);
  cores.splice(i, 1);
  precos.splice(i, 1);
  fotos.splice(i, 1);

  console.log("Ok. Carro excluído com sucesso!");
}

function gravarDados() {
  const linhas = [];

  for (let i = 0; i < modelos.length; i++) {
    linhas.push(
      marcas[i] +
        ";" +
        modelos[i] +
        ";" +
        anos[i] +
        ";" +
        cores[i] +
        ";" +
        precos[i] +
        ";" +
        fotos[i]
    );
  }

  fs.writeFileSync("carros.txt", linhas.join("\n"));
  console.log("\nDados salvos em arquivo...");
}

function recuperarDados() {
  if (fs.existsSync("carros.txt")) {
    const linhas = fs.readFileSync("carros.txt", "utf-8").split("\n");

    for (let i = 0; i < linhas.length; i++) {
      if (!linhas[i]) continue;
      const partes = linhas[i].split(";");
      marcas.push(partes[0]);
      modelos.push(partes[1]);
      anos.push(Number(partes[2]));
      cores.push(partes[3]);
      precos.push(Number(partes[4]));
      fotos.push(partes[5]);
    }
  }
}

recuperarDados();

menu: do {
  console.log("\nCadastro de Carros");
  console.log("=".repeat(30));
  console.log("1. Incluir Carro");
  console.log("2. Listar Carros");
  console.log("3. Pesquisar por Modelo");
  console.log("4. Resumo/Estatística");
  console.log("5. Alterar Carro");
  console.log("6. Excluir Carro");
  console.log("7. Gerar Página Web");
  console.log("8. Finalizar");

  const opcao = Number(prompt("Opção: "));

  switch (opcao) {
    case 1:
      incluirCarro();
      break;
    case 2:
      listarCarros();
      break;
    case 3:
      pesquisarPorModelo();
      break;
    case 4:
      resumoCarros();
      break;
    case 5:
      alterarCarro();
      break;
    case 6:
      excluirCarro();
      break;
    case 7:
      gerarPaginaWeb();
      break;
    case 8:
      break menu;
    default:
      console.log("Opção inválida...");
  }
} while (true);

gravarDados();
console.log("Fim do programa...");

function gerarPaginaWeb() {
  let conteudo = `
<!DOCTYPE html>
<html lang="pt-br">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>GarageX - Catálogo Premium</title>
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;500;700&display=swap" rel="stylesheet" />
<style>
  body {
    margin: 0; padding: 32px 0;
    font-family: 'Poppins', sans-serif;
    background: linear-gradient(120deg, #13193f 0%, #012b39 100%);
    color: #e6eaf2;
    min-height: 100vh;
  }
  header {
    max-width: 1200px;
    margin: 0 auto 48px auto;
    text-align: center;
  }
  header h1 {
    font-size: 3.6rem;
    color: #70f3ff;
    letter-spacing: 0.19em;
    font-weight: 900;
    margin-bottom: 10px;
    text-transform: uppercase;
    text-shadow: 2px 6px 18px #081265, 0 1px 0 #69d0e1;
  }
  header p {
    font-size: 1.2rem;
    color: #d1d8ea;
    font-weight: 500;
    margin-bottom: 10px;
  }
  main {
    max-width: 1200px;
    margin: 0 auto;
    display: grid;
    grid-template-columns: repeat(auto-fill,minmax(320px,1fr));
    gap: 32px;
  }
  article.card {
    background: linear-gradient(115deg, #292d5c 40%, #19336c 120%);
    border-radius: 24px;
    box-shadow: 0 12px 36px rgba(8,15,40,0.16);
    overflow: hidden;
    display: flex;
    flex-direction: column;
    transition: transform 0.3s, box-shadow 0.3s;
    border: 2px solid #044d67;
  }
  article.card:hover {
    transform: translateY(-8px) scale(1.03);
    box-shadow: 0 20px 48px rgba(18,219,226,0.23);
  }
  .thumb {
    width: 100%;
    aspect-ratio: 16 / 9;
    overflow: hidden;
    border-bottom: 5px solid #70f3ff;
    background: #c8eefa;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .thumb img {
    width: 100%; height: 100%; object-fit: cover; display: block;
    // border-radius: 0 0 18px 18px;
    transition: transform 0.3s;
    box-shadow: 0 0 10px #104faa80;
  }
  article.card:hover .thumb img {
    transform: scale(1.07);
  }
  .card-content {
    padding: 28px 22px 22px 22px;
    flex-grow: 1;
    display: flex;
    flex-direction: column;
    gap:18px;
  }
  .car-title {
    font-size: 1.7rem;
    font-weight: 900;
    color: #fff;
    text-transform: uppercase;
    letter-spacing: 0.14em;
    margin-bottom: 1px;
    line-height: 1.1;
  }
  .car-subtitle {
    font-size: 1.08rem;
    font-weight: 300;
    color: #70f3ff;
    margin-bottom: 4px;
    letter-spacing: 0.07em;
    text-shadow: 0 1px 4px #012b39;
  }
  .car-info-list {
    list-style: none;
    padding: 0;
    margin: 0;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  .car-info-list li {
    display: flex;
    justify-content: space-between;
    align-items: center;
    background: #18809d;
    color: #ffffff;
    font-size: 1rem;
    font-weight: 600;
    padding: 10px 14px;
    border-radius: 14px;
    letter-spacing: 0.06em;
    box-shadow: 0 2px 6px #0bc6d4a8;
    
  }
  .car-info-list li span.value {
    background: linear-gradient(120deg, #13193f 0%, #063435 100%);
    color: #ffffff;
    font-weight: 500;
    padding: 4px 14px;
    border-radius: 14px;
    box-shadow: inset 0 1px 2px #0a234b;
  }
  .info-price {
    background: linear-gradient(90deg,#005d92 60%,#41fcff 160%);
    color: #fff;
    font-size: 1.1rem;
    font-weight: 700;
    padding: 12px 24px;
    border-radius: 20px;
    box-shadow: 0 2px 8px #0ff0ffd0;
    letter-spacing: 0.1em;
    margin-top: auto;
    text-align: center;
  }
  footer {
    margin-top: 60px;
    text-align: center;
    font-size: 0.98rem;
    color: #aacbdb;
    opacity:0.85;
    text-shadow: 0 2px 4px #05779770;
  }
  @media (max-width: 800px) {
    main {grid-template-columns: repeat(auto-fill,minmax(220px,1fr)); gap: 18px;}
    header h1 {font-size: 2.2rem;}
    .card-content {padding:18px 10px;}
  }
</style>
</head>
<body>
  <header>
    <h1>garagex</h1>
    <p>Catálogo Premium de Veículos Cadastrados</p>
  </header>
  <main>
`;

  for (let i = 0; i < modelos.length; i++) {
    const precoFormatado = precos[i].toLocaleString("pt-BR", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
    const foto = fotos[i] ? fotos[i].trim() : "";
    conteudo += `
    <article class="card">
      <div class="thumb">
        ${
          foto
            ? `<img src="${foto}" alt="Foto do carro" />`
            : `<div style="padding:40% 0; text-align:center; color:#70f3ff;">Sem imagem</div>`
        }
      </div>
      <div class="card-content">
        <div>
          <div class="car-title">${modelos[i]}</div>
          <div class="car-subtitle">${marcas[i]}</div>
        </div>
        <ul class="car-info-list">
          <li><span class="label">Ano</span><span class="value">${
            anos[i]
          }</span></li>
          <li><span class="label">Cor</span><span class="value">${
            cores[i]
          }</span></li>
        </ul>
        <div class="info-price">R$ ${precoFormatado}</div>
      </div>
    </article>
    `;
  }

  conteudo += `
  </main>
  <footer>
    Projeto de Lógica de Programação · Prof. Edécio · Catálogo de Carros
  </footer>
</body>
</html>
`;

  fs.writeFileSync("carros.html", conteudo);
  const caminhoAbsoluto = path.resolve("carros.html");
  const url = "file:///" + caminhoAbsoluto.replace(/\\/g, "/");
  console.log(`Página gerada com sucesso. Acesse: ${url}`);
}
