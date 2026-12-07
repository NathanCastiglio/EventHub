import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../AuthContext';
import { errorMessage } from '../api';

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setErro('');

    try {
      await register(nome, email, senha);
      navigate('/');
    } catch (err) {
      setErro(errorMessage(err));
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-presentation">
        <div className="auth-brand">
          <span className="auth-brand-icon">✦</span>
          <span>Event<span>Hub</span></span>
        </div>

        <div className="auth-presentation-content">
          <span className="section-eyebrow">FAÇA PARTE DA COMUNIDADE</span>

          <h1>
            Novas experiências
            <span> começam com você.</span>
          </h1>

          <p>
            Crie sua conta gratuitamente e descubra um mundo de eventos,
            conexões e experiências incríveis.
          </p>

          <div className="auth-benefits">
            <div><span>✓</span> Encontre eventos do seu interesse</div>
            <div><span>✓</span> Participe de novas experiências</div>
            <div><span>✓</span> Crie e organize seus próprios eventos</div>
          </div>
        </div>

        <div className="auth-decoration">
          <div className="auth-decoration-circle"></div>
          <div className="auth-decoration-circle second"></div>
          <span>✦</span>
        </div>

        <small className="auth-footer">
          EventHub · Conectando pessoas e experiências
        </small>
      </section>

      <section className="auth-form-area">
        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="auth-form-heading">
            <span className="section-eyebrow">É RÁPIDO E GRATUITO</span>
            <h2>Criar sua conta</h2>
            <p>Preencha seus dados para começar.</p>
          </div>

          {erro && <p className="error">{erro}</p>}

          <label>
            Nome completo
            <input
              type="text"
              placeholder="Como podemos te chamar?"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              required
            />
          </label>

          <label>
            E-mail
            <input
              type="email"
              placeholder="seuemail@exemplo.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </label>

          <label>
            Senha
            <input
              type="password"
              placeholder="Mínimo de 6 caracteres"
              minLength={6}
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              required
            />
          </label>

          <button className="auth-submit" type="submit">
            Criar conta gratuita
            <span>→</span>
          </button>

          <div className="auth-register">
            <span>Já possui uma conta?</span>
            <Link to="/login">Entrar na plataforma</Link>
          </div>
        </form>
      </section>
    </main>
  );
}