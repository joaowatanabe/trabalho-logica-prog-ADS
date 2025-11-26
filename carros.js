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
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>GarageX - Carros Cadastrados</title>

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">

  <style>
    :root {
      --bg-main: #050816;
      --bg-card: rgba(15, 23, 42, 0.95);
      --accent: #3b82f6;
      --accent-soft: rgba(59, 130, 246, 0.12);
      --text-main: #e5e7eb;
      --text-muted: #9ca3af;
      --border-soft: rgba(148, 163, 184, 0.35);
      --radius-lg: 18px;
      --shadow-soft: 0 18px 45px rgba(15, 23, 42, 0.85);
      --blur: 22px;
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    body {
      min-height: 100vh;
      margin: 0;
      font-family: "Inter", system-ui, -apple-system, BlinkMacSystemFont, sans-serif;
      color: var(--text-main);
      background:
        radial-gradient(circle at top left, #1d4ed8 0, transparent 55%),
        radial-gradient(circle at bottom right, #06b6d4 0, transparent 55%),
        radial-gradient(circle at top right, #4b5563 0, transparent 45%),
        #020617;
      display: flex;
      flex-direction: column;
      align-items: stretch;
    }

    .page {
      max-width: 1120px;
      margin: 32px auto 40px;
      padding: 0 20px 40px;
    }

    header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 26px;
      gap: 16px;
    }

    .brand {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .brand-title {
  font-size: 40px;
  line-height: 1.05;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  font-weight: 700;
  display: flex;
  align-items: center;
  gap: 10px;
  background: linear-gradient(120deg, #e5e7eb, #60a5fa, #22d3ee);
  -webkit-background-clip: text;
  color: transparent;
  text-shadow: 0 0 26px rgba(15, 23, 42, 0.8);
}

.brand-title span.logo-dot {
  width: 14px;
  height: 14px;
  border-radius: 999px;
  background: radial-gradient(circle at 30% 30%, #e5e7eb 0, #3b82f6 45%, #0ea5e9 100%);
  box-shadow: 0 0 22px rgba(56, 189, 248, 0.95);
}


.brand-sub {
  margin-top: 4px;
  font-size: 14px;
  color: var(--text-muted);
  letter-spacing: 0.18em;
  text-transform: uppercase;
}

    .pill {
      padding: 6px 14px;
      border-radius: 999px;
      border: 1px solid rgba(148, 163, 184, 0.4);
      background: linear-gradient(120deg, rgba(15, 23, 42, 0.95), rgba(15, 23, 42, 0.85));
      font-size: 12px;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      color: var(--text-muted);
      backdrop-filter: blur(10px);
    }

    .pill-dot {
      width: 7px;
      height: 7px;
      border-radius: 999px;
      background: #22c55e;
      box-shadow: 0 0 12px rgba(34, 197, 94, 0.9);
    }

    .card {
      position: relative;
      border-radius: var(--radius-lg);
      padding: 20px 22px 18px;
      background: radial-gradient(circle at top left, rgba(59, 130, 246, 0.20), transparent 55%),
                  radial-gradient(circle at bottom right, rgba(6, 182, 212, 0.18), transparent 55%),
                  rgba(15, 23, 42, 0.94);
      box-shadow: var(--shadow-soft);
      border: 1px solid rgba(148, 163, 184, 0.55);
      backdrop-filter: blur(var(--blur));
    }

    .card-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 14px;
      gap: 10px;
    }

    .card-title {
      font-size: 18px;
      font-weight: 500;
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .badge {
      font-size: 11px;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      padding: 4px 10px;
      border-radius: 999px;
      border: 1px solid rgba(59, 130, 246, 0.6);
      background: linear-gradient(120deg, rgba(37, 99, 235, 0.15), rgba(56, 189, 248, 0.18));
      color: #dbeafe;
    }

    .stats {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
      margin-bottom: 16px;
    }

    .stat {
      padding: 8px 10px;
      border-radius: 12px;
      border: 1px solid var(--border-soft);
      background: linear-gradient(135deg, rgba(15, 23, 42, 0.95), rgba(15, 23, 42, 0.85));
      font-size: 12px;
      color: var(--text-muted);
      display: flex;
      align-items: baseline;
      gap: 6px;
    }

    .stat strong {
      font-size: 13px;
      color: var(--text-main);
    }

    .table-wrapper {
      margin-top: 10px;
      border-radius: 16px;
      overflow: hidden;
      border: 1px solid var(--border-soft);
      background: radial-gradient(circle at top left, rgba(15, 23, 42, 0.9), rgba(15, 23, 42, 0.98));
    }

    table {
      width: 100%;
      border-collapse: collapse;
      border-spacing: 0;
    }

    thead {
      background: linear-gradient(90deg, rgba(15, 23, 42, 0.98), rgba(30, 64, 175, 0.9));
    }

    th, td {
      padding: 11px 14px;
      text-align: left;
      font-size: 13px;
      border-bottom: 1px solid rgba(31, 41, 55, 0.9);
    }

    th {
      font-weight: 500;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      font-size: 11px;
      color: #9ca3af;
    }

    tbody tr:nth-child(even) {
      background: rgba(15, 23, 42, 0.9);
    }

    tbody tr:nth-child(odd) {
      background: rgba(15, 23, 42, 0.92);
    }

    tbody tr:hover {
      background: linear-gradient(90deg, rgba(37, 99, 235, 0.35), rgba(56, 189, 248, 0.18));
      transition: background 160ms ease-out;
    }

    td.price {
      font-variant-numeric: tabular-nums;
      text-align: right;
      color: #e5e7eb;
      font-weight: 500;
    }

    td.year {
      font-variant-numeric: tabular-nums;
    }

    td.badge-color {
      font-size: 12px;
      padding: 4px 9px;
      border-radius: 999px;
      border: 1px solid rgba(148, 163, 184, 0.5);
      background: rgba(15, 23, 42, 0.9);
      display: inline-block;
    }

    .car-main {
      display: flex;
      flex-direction: column;
      gap: 3px;
    }

    .car-model {
      font-size: 14px;
      font-weight: 500;
    }

    .car-make {
      font-size: 12px;
      color: var(--text-muted);
      text-transform: uppercase;
      letter-spacing: 0.08em;
    }

    .thumb {
      width: 120px;
      height: 70px;
      border-radius: 14px;
      overflow: hidden;
      border: 1px solid rgba(148, 163, 184, 0.5);
      background: radial-gradient(circle at top left, rgba(55, 65, 81, 0.9), rgba(15, 23, 42, 1));
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .thumb img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }

    .thumb.fallback {
      font-size: 11px;
      color: var(--text-muted);
    }

    footer {
      margin-top: 18px;
      font-size: 11px;
      color: var(--text-muted);
      display: flex;
      justify-content: space-between;
      gap: 10px;
      opacity: 0.85;
    }

    @media (max-width: 768px) {
      .page {
        margin-top: 20px;
      }

      header {
        flex-direction: column;
        align-items: flex-start;
      }

      .card {
        padding: 16px 14px 14px;
      }

      th, td {
        padding: 9px 10px;
      }

      .thumb {
        width: 96px;
        height: 60px;
      }
    }
  </style>
</head>
<body>
  <div class="page">
    <header>
      <div class="brand">
        <div class="brand-title">
          <span class="logo-dot"></span>
          GarageX
        </div>
        <div class="brand-sub">Catálogo de veículos cadastrados</div>
      </div>
    </header>

    <main class="card">
      <div class="card-header">
        <div class="card-title">
          Inventário de Carros
        </div>
      </div>

      <div class="stats">
        <div class="stat"><strong>Total de veículos:</strong> ${
          modelos.length
        }</div>
        <div class="stat"><strong>Atualizado em:</strong> ${new Date().toLocaleString(
          "pt-BR"
        )}</div>
      </div>

      <div class="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Veículo</th>
              <th>Ano</th>
              <th>Cor</th>
              <th>Preço (R$)</th>
              <th>Foto</th>
            </tr>
          </thead>
          <tbody>`;

  for (let i = 0; i < modelos.length; i++) {
    const precoFormatado = precos[i].toLocaleString("pt-BR", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });

    const foto = fotos[i] ? fotos[i].trim() : "";

    conteudo +=
      `
            <tr>
              <td>
                <div class="car-main">
                  <span class="car-model">${modelos[i]}</span>
                  <span class="car-make">${marcas[i]}</span>
                </div>
              </td>
              <td class="year">${anos[i]}</td>
              <td><span class="badge-color">${cores[i]}</span></td>
              <td class="price">${precoFormatado}</td>
              <td>
                <div class="thumb ${foto ? "" : "fallback"}">` +
      (foto ? `<img src="${foto}" alt="Foto do carro">` : `Sem imagem`) +
      `</div>
              </td>
            </tr>`;
  }

  conteudo += `
          </tbody>
        </table>
      </div>
    </main>

    <footer>
      <span>Projeto de Lógica de Programação - Prof. Edécio · Catálogo de Carros</span>
    </footer>
  </div>
</body>
</html>`;

  fs.writeFileSync("carros.html", conteudo);
  const caminhoAbsoluto = path.resolve("carros.html");
  const url = "file:///" + caminhoAbsoluto.replace(/\\/g, "/");
  console.log(`Página gerada com sucesso. Acesse: ${url}`);
}
