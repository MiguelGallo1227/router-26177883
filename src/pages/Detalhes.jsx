import { useParams, Link } from 'react-router-dom'
import Banner from '../components/Banner.jsx'

// O2: rota /alunos/:id mostra todos os campos de um aluno.
// Props: registros é o estado que vem do App.
export default function Detalhes({ registros }) {
  const { id } = useParams() // useParams pega o :id da URL (sempre texto)
  const r = registros.find((item) => item.id === Number(id))

  if (!r) {
    return (
      <section>
        <Banner titulo="Aluno não encontrado" texto="Esse aluno não existe ou foi removido." ilustracao="kettlebell">
          <Link className="botao" to="/alunos">Voltar para a lista</Link>
        </Banner>
      </section>
    )
  }

  return (
    <section>
      <Banner titulo={r.nome} texto="Detalhes da matrícula" ilustracao="halter" />
      <dl className="detalhes">
        <div><dt>Nome</dt><dd>{r.nome}</dd></div>
        <div><dt>Peso</dt><dd>{r.peso} kg</dd></div>
        <div><dt>Plano</dt><dd>{r.plano}</dd></div>
        <div><dt>Telefone</dt><dd>{r.telefone}</dd></div>
      </dl>
      <div className="detalhes-acoes">
        <Link className="botao" to={`/alunos/${r.id}/editar`}>Editar</Link>
        <Link className="botao botao-contorno" to="/alunos">Voltar para a lista</Link>
      </div>
    </section>
  )
}
