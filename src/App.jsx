import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Rodape from './components/Rodape.jsx'
import Home from './pages/Home.jsx'
import Cadastro from './pages/Cadastro.jsx'
import Visualizacao from './pages/Visualizacao.jsx'
import NaoEncontrada from './pages/NaoEncontrada.jsx'

// Constantes de identidade (Requisito R7)
const NOME_SISTEMA = 'Academia — Miguel'

export default function App() {
  // Estado centralizado (R3): o array de alunos mora aqui, com 3 exemplos.
  // Um deles tem o meu RA no campo complementar (telefone).
  const [registros, setRegistros] = useState([
    { id: 1, nome: 'Ana Souza', peso: 62, plano: 'Mensal', telefone: '(16) 99999-1111' },
    { id: 2, nome: 'Miguel Andrade Gallo', peso: 78, plano: 'Anual', telefone: 'RA 26177883' },
    { id: 3, nome: 'Carlos Lima', peso: 85, plano: 'Trimestral', telefone: '(16) 98888-2222' },
  ])

  // Função passada por props ao Cadastro (R4). Ela recebe o aluno novo
  // e cria um array novo com spread, sem mexer no array antigo.
  function adicionarRegistro(novo) {
    setRegistros([...registros, novo])
  }

  // Quantidade calculada aqui e enviada à Home e à Navbar.
  const quantidade = registros.length

  return (
    <div className="app">
      <Navbar nomeSistema={NOME_SISTEMA} quantidade={quantidade} />
      <main className="conteudo">
        <Routes>
          <Route path="/" element={<Home nomeSistema={NOME_SISTEMA} quantidade={quantidade} />} />
          <Route
            path="/alunos/novo"
            element={<Cadastro adicionarRegistro={adicionarRegistro} quantidade={quantidade} />}
          />
          <Route
            path="/alunos"
            element={<Visualizacao title="Alunos matriculados" registros={registros} />}
          />
          <Route path="*" element={<NaoEncontrada />} />
        </Routes>
      </main>
      <Rodape />
    </div>
  )
}
