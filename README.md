# API de Gerenciamento de Tarefas (To-Do List)

  API RESTful em Node.js desenvolvida para o gerenciamento de tarefas (CRUD). O backend utiliza uma arquitetura organizada em Routes, Controllers, Models e Middlewares de validação, conectando-se a um banco de dados MySQL containerizado via Docker.

## Tecnologias Utilizadas

  - Node.js
  - Express.js (Roteamento e Middlewares)
  - MySQL (Banco de dados relacional)
  - mysql2 (Driver de conexão com o banco)
  - dotenv (Gerenciamento de variáveis de ambiente)
  - cors (Controle de acesso HTTP)
  - nodemon (Hot-reload para desenvolvimento)
  - Docker (Gerenciamento do ambiente de banco de dados)

## 📦 Instalação

  Clone o repositório e acesse a pasta do projeto:
  
  ```bash
  git clone https://github.com/Henrique-pedrozo/API-tarefas.git
  cd api-tarefas
  npm install
  ```

## Configuração do Ambiente

  Certifique-se de ter o Docker instalado e rodando em sua máquina. Inicie o seu container do MySQL e, em seguida, crie um arquivo .env na raiz do projeto com as credenciais do seu banco de dados:
  
### Database Configuration

```env
MYSQL_HOST=localhost
MYSQL_PORT=3306
MYSQL_USER=root
MYSQL_PASSWORD=sua_senha_aqui
MYSQL_DB=tarefas_db

# Server Configuration

PORT=3000
NODE_ENV=development
```

## Configurar o Banco de Dados

Com o container do MySQL em execução, você pode criar as tabelas e inserir os dados iniciais do projeto rodando o script automatizado:

npm run db:create

O servidor será iniciado e estará disponível em http://localhost:3000.

## Executando a aplicação

Modo desenvolvimento (com hot reload):

```bash
cd backend/
npm run dev
```

Modo produção:

```bash
npm start
```

A API estará disponível em: `http://localhost:3000`

---

# Endpoints (CRUD)
## Tarefas

### Listar todas as tarefas<br>
GET /tasks

### Buscar tarefa específica por ID<br>
GET /tasks/:id

### Criar uma nova tarefa<br>
POST /tasks

### Atualizar uma tarefa existente<br>
PUT /tasks/:id

### Excluir uma tarefa existente<br>
DELETE /tasks/:id

## Corpo da Requisição (JSON):

#### POST /tasks<br>
```json
JSON
{
  "title": "Aprender arquitetura em camadas"
}
```
### Atualizar tarefa completamente

#### PUT /tarefas/:id
Corpo da Requisição (JSON):

```json
JSON
{
  "title": "Estudar Express e middlewares",
  "status": "Em andamento"
}
```
### Atualizar status da tarefa (Parcial)

#### PATCH /tarefas/:id
```json
JSON
{
  "status": true
}
```
