import { useParams, Link } from 'react-router-dom'
import Banner from '../components/Banner.jsx'
import Cadastro from './Cadastro.jsx'

// O4: rota /alunos/:id/editar. Reaproveita o formulário do Cadastro.
// Props: registros (estado do App) e editarRegistro (função criada no App).
export default function Editar({ registros, editarRegistro }) {
  const { id } = useParams() // o id vem da URL como texto
  const registro = registros.find((r) => r.id === Number(id))

  if (!registro) {
    return (
      <section>
        <Banner titulo="Aluno não encontrado" texto="Esse aluno não existe ou foi removido." ilustracao="kettlebell">
          <Link className="botao" to="/alunos">Voltar para a lista</Link>
        </Banner>
      </section>
    )
  }

  // key faz o formulário recomeçar quando o aluno muda
  return <Cadastro key={registro.id} registro={registro} editarRegistro={editarRegistro} />
}
