# Projeto-Backend-GeracaoTech

Uma API RESTful backend em Node.js construída com Express, conectada a um banco de dados PostgreSQL via Sequelize, e organizada com arquitetura modular (models, controllers, services, routes). O projeto inclui testes automatizados com Jest e Supertest, e foi desenvolvido para atender a requisitos de um desafio ou aplicação real de backend.

## Estrutura do Projeto
```
Projeto-Backend-GeracaoTech/
├── .agents/
├── src/
│   ├── config/          # Configurações de ambiente e banco de dados
│   ├── controllers/     # Lógica das rotas
│   ├── database/        # Configuração do Sequelize
│   ├── middleware/      # Middlewares Express
│   ├── models/          # Modelos de dados (Sequelize)
│   ├── routes/          # Definição das rotas da API
│   ├── services/        # Lógica de negócio
│   ├── app.js           # Configuração do app Express
│   └── server.js        # Inicialização do servidor
├── tests/
│   ├── category.test.js
│   ├── product.test.js
│   └── user.test.js
├── .gitignore
├── package.json         # Dependências e scripts
└── README.md
```
## Requisitos

Antes de configurar o projeto, assegure-se de ter instalado:

- Node.js (versão 16 ou superior)
- npm (gerenciador de pacotes do Node)
- PostgreSQL (ou outro banco compatível)
- Variáveis de ambiente configuradas (.env)

## Instalação
1. Clone o repositório:
 - git clone https://github.com/analuisa-analytics/Projeto-Backend-GeracaoTech.git
 - cd Projeto-Backend-GeracaoTech
2. Instale as dependências:
npm install
3. Configure as variáveis de ambiente

Crie um arquivo .env na raiz do projeto com as configurações do banco:

DB_HOST=seu_host
DB_PORT=sua_porta
DB_NAME=seu_banco
DB_USER=seu_usuario
DB_PASS=sua_senha
JWT_SECRET=sua_chave_jwt

Dica: Pode usar .env.example como modelo, se disponível.

4. Inicialize o banco de dados

Configure as migrations e execute:

npx sequelize db:migrate

## Uso
Iniciar o servidor em modo de desenvolvimento:
npm run dev

O servidor será iniciado no endereço padrão (por exemplo: http://localhost:3000).

Rodar a API em produção:
npm start

## Testes

O projeto já inclui testes com Jest + Supertest para principais funcionalidades. Para executar:

npm test

Você verá resultados dos testes como user.test.js, product.test.js e category.test.js.

## Funcionalidades Principais

Este backend oferece:

- Estrutura modular e escalável
- Autenticação com JWT
- CRUD para usuários, produtos e categorias
- Testes automatizados
- Boas práticas com controllers, services e models
- Integração com PostgreSQL via Sequelize
- CORS configurado
- Possibilidade fácil de deploy

## Como Contribuir

Se quiser contribuir com melhorias, siga estes passos:

Faça fork do repositório

Crie uma branch com a sua feature:

git checkout -b feature/nova-funcionalidade
Faça commits com boas mensagens
Envie um pull request

Todo tipo de melhoria em cobertura de testes, documentação ou novas features é muito bem‑vindo! 

📄 Licença

Este projeto utiliza a licença padrão ISC, conforme especificado no arquivo package.json.
