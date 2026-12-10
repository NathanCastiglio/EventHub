# 🎟️ EventHub
 
**Uma plataforma web Full Stack para criação, gerenciamento e participação em eventos.**

O EventHub permite que organizadores publiquem eventos, gerenciem vagas e acompanhem inscrições, enquanto participantes podem explorar eventos disponíveis e realizar suas inscrições de forma simples e intuitiva.

🌐 **Aplicação online:** [Acessar EventHub](https://event-hub-ecru-eight.vercel.app/)

---

## 📌 Sobre o projeto

O EventHub foi desenvolvido como projeto acadêmico de desenvolvimento Full Stack, com o objetivo de oferecer uma solução para facilitar a organização e a participação em eventos.

A aplicação conta com frontend em React, backend com API REST, banco de dados PostgreSQL, autenticação de usuários e integração com serviços externos.

## ✨ Funcionalidades

- Cadastro de usuários e autenticação com JWT.
- Login com senhas protegidas por hash bcrypt.
- Criação, consulta, edição e exclusão de eventos.
- Listagem de eventos com busca por título e cidade.
- Filtros por categoria.
- Inscrição e cancelamento de inscrições.
- Controle automático de vagas disponíveis.
- Página para visualizar eventos criados e inscrições realizadas.
- Lista de participantes de cada evento para o organizador.
- Consulta automática de endereço por CEP.
- Exibição de informações meteorológicas relacionadas aos eventos.

## 🛠️ Tecnologias utilizadas

| Camada | Tecnologias |
|---|---|
| Frontend | React, Vite, React Router e Axios |
| Backend | Node.js e Express |
| Banco de dados | PostgreSQL |
| Hospedagem do banco | Neon |
| Autenticação | JWT e bcryptjs |
| APIs externas | ViaCEP e Open-Meteo |
| Deploy frontend | Vercel |
| Deploy backend | Render |

## 🗂️ Estrutura do projeto

```text
EventHub/
│
├── backend/
│   ├── src/
│   │   ├── routes/
│   │   ├── auth.js
│   │   ├── db.js
│   │   ├── index.js
│   │   └── migrate.js
│   ├── package.json
│   └── .env.example
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── api.js
│   │   ├── App.jsx
│   │   └── styles.css
│   ├── package.json
│   └── .env.example
│
├── .gitignore
└── README.md
```

## 🔌 Integrações externas

**ViaCEP**

Utilizada para consultar informações de endereço a partir do CEP informado no cadastro de eventos, facilitando o preenchimento dos campos de localização.

**Open-Meteo**

Utilizada para consultar informações meteorológicas e apresentar dados relacionados ao clima dos eventos.

## 🔐 Autenticação e segurança

A aplicação utiliza autenticação baseada em JSON Web Token (JWT).

- Senhas armazenadas com hash utilizando bcryptjs.
- Rotas protegidas por autenticação.
- Controle de permissões para edição e exclusão de eventos.
- Variáveis de ambiente para armazenar configurações e credenciais.

## 📡 API REST

Principais endpoints disponíveis:

| Método | Endpoint | Descrição |
|---|---|---|
| POST | `/auth/register` | Cadastro de usuário |
| POST | `/auth/login` | Login |
| GET | `/events` | Listagem de eventos |
| GET | `/events/:id` | Detalhes de um evento |
| POST | `/events` | Criação de evento |
| PUT | `/events/:id` | Edição de evento |
| DELETE | `/events/:id` | Exclusão de evento |
| GET | `/events/:id/registrations` | Listagem de inscritos |
| POST | `/events/:id/register` | Inscrição em evento |
| DELETE | `/events/:id/register` | Cancelamento de inscrição |
| GET | `/me/events` | Eventos do usuário |

As rotas protegidas exigem autenticação por meio do cabeçalho:

```http
Authorization: Bearer TOKEN
```

## 💻 Como executar localmente

### Pré-requisitos

- Node.js 18 ou superior.
- npm.
- Banco de dados PostgreSQL.

### 1. Clonar o repositório

```bash
git clone https://github.com/NathanCastiglio/EventHub.git
cd EventHub
```

### 2. Configurar o backend

```bash
cd backend
npm install
```

Crie um arquivo `.env` baseado no `.env.example` e configure as variáveis:

```env
DATABASE_URL=sua_string_de_conexao_postgresql
JWT_SECRET=seu_segredo_jwt
CORS_ORIGIN=http://localhost:5173
PORT=3000
```

Execute as migrações:

```bash
npm run migrate
```

Inicie o servidor:

```bash
npm run dev
```

O backend estará disponível em:

`http://localhost:3000`

### 3. Configurar o frontend

Em outro terminal:

```bash
cd frontend
npm install
```

Configure o arquivo `.env`:

```env
VITE_API_URL=http://localhost:3000
```

Inicie a aplicação:

```bash
npm run dev
```

O frontend estará disponível em:

`http://localhost:5173`

## ☁️ Deploy

O projeto está publicado utilizando serviços de hospedagem:

- **Frontend:** Vercel.
- **Backend:** Render.
- **Banco de dados:** Neon PostgreSQL.

A aplicação pode ser acessada pelo endereço:

https://event-hub-ecru-eight.vercel.app/

## 🎓 Objetivo acadêmico

Este projeto foi desenvolvido com o propósito de aplicar conhecimentos de desenvolvimento Full Stack, incluindo construção de interfaces web, criação de APIs REST, operações CRUD, integração com banco de dados, autenticação, consumo de APIs externas e publicação de aplicações na internet.

---

## 👨‍💻 Desenvolvedores

Projeto desenvolvido por:

- **Nathan Castiglio**
- **Artur Raguse**

Curso: Análise e Desenvolvimento de Sistemas.

Projeto acadêmico desenvolvido com o objetivo de aplicar conhecimentos de desenvolvimento Full Stack.

---

⭐ **EventHub — Conectando pessoas e eventos!**
