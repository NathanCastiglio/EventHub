# EventHub

Aplicação web Full Stack para **criação e gerenciamento de eventos e inscrições**. Organizadores (atléticas, centros acadêmicos, comunidades) publicam eventos com controle de vagas, e participantes se inscrevem pela plataforma, em vez de depender de planilhas e grupos de WhatsApp.

- **Frontend publicado:** _(link da Vercel)_
- **API publicada:** _(link do Render)_

## Integrantes

- Nome 1
- Nome 2

## Funcionalidades

- Cadastro e login de usuários (JWT + senha com hash bcrypt)
- CRUD de eventos (apenas o organizador edita e exclui o próprio evento)
- Listagem pública com busca por título/cidade e filtro por categoria
- Inscrição e cancelamento, com bloqueio automático quando o evento lota
- Página "Meus eventos" (criados por mim e minhas inscrições)
- Lista de inscritos visível para o organizador
- **Integração com APIs externas:**
  - **ViaCEP:** preenche endereço, cidade e UF ao digitar o CEP no formulário
  - **Open-Meteo:** exibe a previsão do tempo para a data e cidade do evento

## Tecnologias

| Camada | Tecnologia |
|---|---|
| Frontend | React 18, Vite, React Router, Axios |
| Backend | Node.js, Express, `pg`, jsonwebtoken, bcryptjs |
| Banco de dados | PostgreSQL (Neon) |
| Deploy | Vercel (front), Render (back), Neon (banco) |

## Estrutura

```
eventhub/
├── backend/    API REST (Express)
└── frontend/   Interface (React + Vite)
```

## Endpoints da API

| Método | Rota | Acesso |
|---|---|---|
| POST | `/auth/register` | público |
| POST | `/auth/login` | público |
| GET | `/events?q=&categoria=` | público |
| GET | `/events/:id` | público |
| POST | `/events` | autenticado |
| PUT | `/events/:id` | dono |
| DELETE | `/events/:id` | dono |
| GET | `/events/:id/registrations` | dono |
| POST | `/events/:id/register` | autenticado |
| DELETE | `/events/:id/register` | autenticado |
| GET | `/me/events` | autenticado |

Rotas autenticadas exigem o header `Authorization: Bearer <token>`.

## Como executar localmente

Pré-requisitos: Node.js 18+ e um banco PostgreSQL (local ou um projeto gratuito no [Neon](https://neon.tech)).

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env     # preencha DATABASE_URL e JWT_SECRET
npm run migrate          # cria as tabelas
npm run dev              # http://localhost:3000
```

### 2. Frontend

```bash
cd frontend
npm install
cp .env.example .env     # VITE_API_URL=http://localhost:3000
npm run dev              # http://localhost:5173
```

## Deploy

1. **Banco (Neon):** crie um projeto e copie a connection string. Rode `npm run migrate` localmente apontando `DATABASE_URL` para ela.
2. **Backend (Render):** novo *Web Service* apontando para o repositório, *Root Directory* `backend`, build `npm install`, start `npm start`. Variáveis de ambiente: `DATABASE_URL`, `JWT_SECRET`, `NODE_ENV=production` e `CORS_ORIGIN` (URL do frontend na Vercel).
3. **Frontend (Vercel):** importe o repositório, *Root Directory* `frontend`, e defina `VITE_API_URL` com a URL do backend no Render.

> O plano gratuito do Render hiberna após alguns minutos sem uso; a primeira requisição pode levar até 1 minuto.
