import { Link } from 'react-router-dom'
import { Halter } from '../components/Ilustracoes.jsx'

// Página inicial.
// Props: nomeSistema (constante definida no App) e quantidade
// (registros.length calculado no App).
export default function Home({ nomeSistema, quantidade }) {
  return (
    <section className="hero">
      <div className="hero-texto">
        <h1>{nomeSistema}</h1>
        <p>
          Controle de matrículas da academia, desenvolvido por{' '}
          <strong>Miguel Andrade Gallo</strong>.
        </p>
        <div className="hero-acoes">
          <Link className="botao" to="/alunos/novo">Cadastrar aluno</Link>
          <Link className="botao botao-contorno" to="/alunos">Ver alunos</Link>
        </div>
      </div>

      <div className="hero-painel">
        <span className="numero">{quantidade}</span>
        <span className="legenda">{quantidade === 1 ? 'aluno cadastrado' : 'alunos cadastrados'}</span>
        <div className="hero-halter" aria-hidden="true"><Halter /></div>
      </div>
    </section>
  )
}
