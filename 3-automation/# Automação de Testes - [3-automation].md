# Automação de Testes - [3-automation]

Este projeto contém a automação do cenário de busca do blog da Idwall utilizando o framework **Cypress**.

## 🚀 Cenário Automatizado
**Cenário:** Pesquisar um post no blog da Idwall
- **Dado** que acesso o blog da Idwall
- **Quando** pesquiso um post informando um título existente
- **Então** deve exibir o post pesquisado em uma página de resultados

## 📋 Pré-requisitos
Antes de começar, você precisará ter instalado em sua máquina:
*   [Node.js](https://nodejs.org) (Versão 18 ou superior recomendada)
*   Um gerenciador de pacotes (NPM ou Yarn)

## 🔧 Instalação
1. Entre na pasta da automação:
   ```bash
   cd 3-automation
   ```
2. Instale as dependências necessárias:
   ```bash
   npm install
   ```

## 🏃 Como Executar os Testes

### Modo Interface (Interativo)
Para abrir o painel visual do Cypress e escolher qual teste rodar:
```bash
npx cypress open
```

### Modo Headless (Linha de Comando)
Para rodar todos os testes silenciosamente no terminal e gerar vídeos/screenshots:
```bash
npx cypress run
```

## 📂 Estrutura do Projeto
*   `cypress/e2e/`: Contém os arquivos de especificação de testes (`.cy.js`).
*   `cypress/screenshots/`: Capturas de tela geradas em caso de falha.
*   `cypress/videos/`: Gravações da execução dos testes.
