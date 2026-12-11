import { useLocation, Link } from 'react-router-dom'
import { Kettlebell } from '../components/Ilustracoes.jsx'

// Rota coringa "*": useLocation devolve o caminho que a pessoa digitou.
export default function NaoEncontrada() {
  const { pathname } = useLocation()

  return (
    <section className="nao-encontrada">
      <div className="nao-arte"><Kettlebell /></div>
      <span className="codigo-404">404</span>
      <h1>Página não encontrada</h1>
      <p>O caminho <code>{pathname}</code> não existe neste sistema.</p>
      <Link className="botao" to="/">Voltar para a Home</Link>
    </section>
  )
}
