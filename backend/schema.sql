CREATE TABLE IF NOT EXISTS users (
  id         SERIAL PRIMARY KEY,
  nome       VARCHAR(120) NOT NULL,
  email      VARCHAR(160) NOT NULL UNIQUE,
  senha_hash TEXT NOT NULL,
  criado_em  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS events (
  id             SERIAL PRIMARY KEY,
  titulo         VARCHAR(160) NOT NULL,
  descricao      TEXT,
  data           TIMESTAMPTZ NOT NULL,
  cep            VARCHAR(9),
  endereco       VARCHAR(200),
  cidade         VARCHAR(100),
  uf             CHAR(2),
  vagas          INTEGER NOT NULL CHECK (vagas > 0),
  categoria      VARCHAR(60),
  organizador_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  criado_em      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS registrations (
  id        SERIAL PRIMARY KEY,
  user_id   INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  event_id  INTEGER NOT NULL REFERENCES events(id) ON DELETE CASCADE,
  criado_em TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (user_id, event_id)
);
