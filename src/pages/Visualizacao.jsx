import { Link } from 'react-router-dom'
import Banner from '../components/Banner.jsx'

// Pega a primeira letra do primeiro e do último nome para o círculo do aluno.
function iniciais(nome) {
  const partes = nome.trim().split(' ').filter(Boolean)
  if (partes.length === 1) return partes[0][0].toUpperCase()
  return (partes[0][0] + partes[partes.length - 1][0]).toUpperCase()
}

// Visualização no formato C = 0: lista <ul>, um registro por linha.
// Props (R4): title é uma constante vinda do App; registros é o estado do App.
export default function Visualizacao({ title, registros }) {
  // Lista vazia: mostra mensagem com link para o cadastro (R6)
  if (registros.length === 0) {
    return (
      <section>
        <Banner titulo={title} texto="Nenhum aluno cadastrado ainda." ilustracao="kettlebell">
          <Link className="botao" to="/alunos/novo">Cadastrar o primeiro aluno</Link>
        </Banner>
      </section>
    )
  }

  return (
    <section>
      <Banner
        titulo={title}
        texto={`${registros.length} ${registros.length === 1 ? 'aluno' : 'alunos'} na academia`}
        ilustracao="kettlebell"
      >
        <Link className="botao" to="/alunos/novo">Novo aluno</Link>
      </Banner>

      <ul className="lista">
        {/* key usa o id único de cada registro */}
        {registros.map((r) => (
          <li key={r.id}>
            <div className="avatar">{iniciais(r.nome)}<i className="ativo-ponto" title="Matrícula ativa"></i></div>
            <div className="info">
              <strong className="nome">{r.nome}</strong>
              <span className="tel">{r.telefone}</span>
            </div>
            <span className="peso">{r.peso} kg</span>
            <span className={`plano plano-${r.plano.toLowerCase()}`}>{r.plano}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
