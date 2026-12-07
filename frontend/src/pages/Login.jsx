
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../AuthContext';
import { errorMessage } from '../api';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setErro('');
    setLoading(true);

    try {
      await login(email, senha);
      navigate('/');
    } catch (err) {
      setErro(errorMessage(err));
    } finally {
      setLoading(false);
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
          <span className="section-eyebrow">SUA PRÓXIMA EXPERIÊNCIA</span>

          <h1>
            Grandes momentos
            <span> começam aqui.</span>
          </h1>

          <p>
            Descubra eventos, conheça pessoas e participe de experiências
            que fazem a diferença.
          </p>

          <div className="auth-benefits">
            <div><span>✓</span> Explore eventos disponíveis</div>
            <div><span>✓</span> Organize seus próprios eventos</div>
            <div><span>✓</span> Gerencie suas inscrições</div>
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
            <span className="section-eyebrow">BEM-VINDO DE VOLTA</span>
            <h2>Entrar na conta</h2>
            <p>Acesse sua conta para continuar.</p>
          </div>

          {erro && <p className="error">{erro}</p>}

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
              placeholder="Digite sua senha"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              required
            />
          </label>

          <button className="auth-submit" type="submit" disabled={loading}>
            {loading ? 'Entrando...' : 'Entrar na plataforma'}
            <span>→</span>
          </button>

          <div className="auth-register">
            <span> Ainda não tem uma conta?</span>
            <Link to="/register">Criar conta gratuita</Link>
          </div>
        </form>
      </section>
    </main>
  );
}
