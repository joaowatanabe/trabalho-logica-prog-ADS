
**Trabalho de Lógica de Programação — Catálogo de Carros**

- **Descrição:** Projeto de um cadastro simples de carros (CLI) que persiste dados em arquivo e gera uma página HTML apresentando o inventário.

**Arquivos**
- **`carros.js`:** Programa Node.js (CLI) que permite incluir, listar, pesquisar, alterar, excluir carros, gerar página web e salvar/recuperar dados em `carros.txt`.
- **`carros.txt`:** Arquivo de dados gerado/consumido pelo `carros.js`. Cada linha representa um carro no formato `Marca;Modelo;Ano;Cor;Preço;Foto`.
- **`carros.html`:** Página HTML gerada pelo programa (`carros.js` — opção 7) que mostra o catálogo com layout estilizado.
- **`package.json`:** Declara a dependência `prompt-sync` usada pelo CLI.

**Como executar**
- **Pré-requisitos:** `Node.js` (v12+ recomendado) e `npm` instalados.
- **Instalar dependências:**
```
npm install
```
- **Executar o programa (CLI):**
```
node carros.js
```
	- Use as opções exibidas no menu para incluir, listar, pesquisar, alterar, excluir e gerar a página web.
	- Ao finalizar o programa (opção 8) os dados são gravados em `carros.txt`.

**Gerar / Abrir a página web**
- No menu do `carros.js` escolha a opção `7. Gerar Página Web` — isso reescreve `carros.html` com os dados atuais.
- Depois, abra `carros.html` no navegador (ex.: duplo-clique ou `open carros.html` no macOS).

**Formato dos dados em `carros.txt`**
- Cada linha: `Marca;Modelo;Ano;Cor;Preço;Foto`
- Exemplo:
```
Troller;T4;2018;Azul;150000;https://.../foto.jpg
```

**Notas**
- Professor/Disciplina: Prof. Edécio — Projeto de Lógica de Programação.
- Arquivo `carros.html` já presente e estilizado; o `carros.js` também contém o gerador HTML automático.

Se desejar, posso:
- Rodar os comandos de instalação e testar o `node carros.js` aqui.
- Adicionar um script `start` em `package.json` para facilitar a execução.

