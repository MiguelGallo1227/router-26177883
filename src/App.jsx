import { useState, useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Rodape from './components/Rodape.jsx'
import Home from './pages/Home.jsx'
import Cadastro from './pages/Cadastro.jsx'
import Visualizacao from './pages/Visualizacao.jsx'
import Detalhes from './pages/Detalhes.jsx'
import Editar from './pages/Editar.jsx'
import NaoEncontrada from './pages/NaoEncontrada.jsx'

// Constantes de identidade (Requisito R7)
const NOME_SISTEMA = 'Academia — Miguel'

// Chave usada para guardar os alunos no localStorage (O6)
const CHAVE_STORAGE = 'academia-alunos-26177883'

// Os 3 registros de exemplo (R3). Um deles tem o meu RA no telefone.
const REGISTROS_INICIAIS = [
  { id: 1, nome: 'Ana Souza', peso: 62, plano: 'Mensal', telefone: '(16) 99999-1111' },
  { id: 2, nome: 'Miguel Andrade Gallo', peso: 78, plano: 'Anual', telefone: 'RA 26177883' },
  { id: 3, nome: 'Carlos Lima', peso: 85, plano: 'Trimestral', telefone: '(16) 98888-2222' },
]

// Lê os alunos salvos no navegador; se não tiver nada, usa os 3 de exemplo.
function carregarRegistros() {
  try {
    const salvo = localStorage.getItem(CHAVE_STORAGE)
    return salvo ? JSON.parse(salvo) : REGISTROS_INICIAIS
  } catch {
    return REGISTROS_INICIAIS
  }
}

export default function App() {
  // Estado centralizado (R3): o array de alunos mora aqui.
  const [registros, setRegistros] = useState(carregarRegistros)

  // O6: toda vez que o array muda, salva no localStorage (sobrevive ao F5).
  useEffect(() => {
    try {
      localStorage.setItem(CHAVE_STORAGE, JSON.stringify(registros))
    } catch {
      // se o navegador bloquear o storage, o sistema continua funcionando
    }
  }, [registros])

  // Função passada por props ao Cadastro (R4). Cria um array novo com spread.
  function adicionarRegistro(novo) {
    setRegistros([...registros, novo])
  }

  // O3: remove com filter, devolvendo um array sem o aluno do id informado.
  function removerRegistro(id) {
    setRegistros(registros.filter((r) => r.id !== id))
  }

  // O4: troca só o aluno editado usando map, sem alterar o array original.
  function editarRegistro(id, dados) {
    setRegistros(registros.map((r) => (r.id === id ? { ...r, ...dados } : r)))
  }

  // Quantidade calculada aqui e enviada à Home e à Navbar.
  const quantidade = registros.length

  return (
    <div className="app">
      <Navbar nomeSistema={NOME_SISTEMA} quantidade={quantidade} />
      <main className="conteudo">
        <Routes>
          <Route path="/" element={<Home nomeSistema={NOME_SISTEMA} quantidade={quantidade} />} />
          <Route path="/alunos/novo" element={<Cadastro adicionarRegistro={adicionarRegistro} />} />
          <Route
            path="/alunos"
            element={
              <Visualizacao title="Alunos matriculados" registros={registros} removerRegistro={removerRegistro} />
            }
          />
          <Route path="/alunos/:id" element={<Detalhes registros={registros} />} />
          <Route
            path="/alunos/:id/editar"
            element={<Editar registros={registros} editarRegistro={editarRegistro} />}
          />
          <Route path="*" element={<NaoEncontrada />} />
        </Routes>
      </main>
      <Rodape />
    </div>
  )
}
