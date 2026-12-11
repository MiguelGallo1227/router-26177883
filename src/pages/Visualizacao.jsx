import { useState } from 'react'
import { Link } from 'react-router-dom'
import Banner from '../components/Banner.jsx'

// Pega a primeira letra do primeiro e do último nome para o círculo do aluno.
function iniciais(nome) {
  const partes = nome.trim().split(' ').filter(Boolean)
  if (partes.length === 1) return partes[0][0].toUpperCase()
  return (partes[0][0] + partes[partes.length - 1][0]).toUpperCase()
}

// Visualização no formato C = 0: lista <ul>, um registro por linha.
// Props (R4): title é uma constante vinda do App; registros é o estado do App;
// removerRegistro é a função do App que apaga um aluno (O3).
export default function Visualizacao({ title, registros, removerRegistro }) {
  // O5: texto digitado na busca, guardado em estado local desta página
  const [busca, setBusca] = useState('')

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

  // O5: filtra pelo nome enquanto a pessoa digita (sem diferenciar maiúsculas)
  const filtrados = registros.filter((r) =>
    r.nome.toLowerCase().includes(busca.trim().toLowerCase())
  )

  // O3: pede confirmação e chama a função recebida via props
  function remover(r) {
    if (window.confirm(`Remover ${r.nome}?`)) {
      removerRegistro(r.id)
    }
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

      <input
        className="busca"
        type="search"
        placeholder="Buscar aluno pelo nome"
        aria-label="Buscar aluno pelo nome"
        value={busca}
        onChange={(e) => setBusca(e.target.value)}
      />

      {filtrados.length === 0 && (
        <p className="sem-resultado">Nenhum aluno encontrado para “{busca}”.</p>
      )}

      <ul className="lista">
        {/* key usa o id único de cada registro */}
        {filtrados.map((r) => (
          <li key={r.id}>
            <div className="avatar">{iniciais(r.nome)}<i className="ativo-ponto" title="Matrícula ativa"></i></div>
            <div className="info">
              {/* O2: clicar no nome abre a página de detalhes */}
              <Link className="nome" to={`/alunos/${r.id}`}>{r.nome}</Link>
              <span className="tel">{r.telefone}</span>
            </div>
            <span className="peso">{r.peso} kg</span>
            <span className={`plano plano-${r.plano.toLowerCase()}`}>{r.plano}</span>
            <div className="acoes">
              <Link className="mini" to={`/alunos/${r.id}/editar`}>Editar</Link>
              <button type="button" className="mini perigo" onClick={() => remover(r)}>Remover</button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
