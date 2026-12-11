import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Banner from '../components/Banner.jsx'

const PLANOS = ['Mensal', 'Trimestral', 'Anual']
const LIMITE_NOME = 30 // Regra B = 8: nome com no máximo 30 caracteres

// Props: adicionarRegistro é a função criada no App (não o setState direto).
// No modo edição (O4) a página Editar também manda "registro" e "editarRegistro".
export default function Cadastro({ adicionarRegistro, editarRegistro, registro }) {
  const navigate = useNavigate()
  const editando = Boolean(registro)

  // Formulário controlado: no modo edição já começa preenchido com o aluno.
  const [form, setForm] = useState(
    editando
      ? { nome: registro.nome, peso: String(registro.peso), plano: registro.plano, telefone: registro.telefone }
      : { nome: '', peso: '', plano: 'Mensal', telefone: '' }
  )
  const [erros, setErros] = useState({})

  // Atualiza apenas o campo que mudou, mantendo os outros (spread).
  function alterar(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  // Valida tudo e devolve um objeto com as mensagens de erro.
  function validar() {
    const e = {}
    const nome = form.nome.trim()
    if (!nome) e.nome = 'Informe o nome.'
    else if (nome.length > LIMITE_NOME) e.nome = `O nome pode ter no máximo ${LIMITE_NOME} caracteres.`
    if (form.peso === '' || Number(form.peso) <= 0) e.peso = 'Informe o peso em kg.'
    if (!form.plano) e.plano = 'Escolha um plano.'
    if (!form.telefone.trim()) e.telefone = 'Informe o telefone.'
    return e
  }

  function salvar(e) {
    e.preventDefault()
    const e2 = validar()
    setErros(e2)
    if (Object.keys(e2).length > 0) return // há erro: não salva

    const dados = {
      nome: form.nome.trim(),
      peso: Number(form.peso),
      plano: form.plano,
      telefone: form.telefone.trim(),
    }

    if (editando) {
      editarRegistro(registro.id, dados) // O4: atualiza o aluno existente
    } else {
      adicionarRegistro({ id: Date.now(), ...dados }) // id gerado por Date.now()
    }
    navigate('/alunos') // vai para a visualização após salvar
  }

  const tamanho = form.nome.length
  const passou = tamanho > LIMITE_NOME
  const erroNome = erros.nome || (passou ? `O nome pode ter no máximo ${LIMITE_NOME} caracteres.` : '')

  return (
    <section className="pagina-form">
      <Banner
        titulo={editando ? 'Editar aluno' : 'Cadastrar aluno'}
        texto={editando ? 'Altere os dados e salve.' : 'Preencha os dados da matrícula.'}
        ilustracao="halter"
      />

      <form onSubmit={salvar} noValidate className="form">
        <div className="campo largo">
          <div className="rotulo">
            <label htmlFor="nome">Nome</label>
            {/* contador visível, fica vermelho ao passar do limite */}
            <small className={passou ? 'contador estourou' : 'contador'}>{tamanho}/{LIMITE_NOME}</small>
          </div>
          <input id="nome" name="nome" value={form.nome} onChange={alterar}
            className={erroNome ? 'invalido' : ''} placeholder="Ex.: Ana Souza" />
          {erroNome && <small className="erro">{erroNome}</small>}
        </div>

        <div className="campo">
          <label htmlFor="peso">Peso (kg)</label>
          <input id="peso" name="peso" type="number" step="0.1" value={form.peso}
            onChange={alterar} className={erros.peso ? 'invalido' : ''} placeholder="Ex.: 70" />
          {erros.peso && <small className="erro">{erros.peso}</small>}
        </div>

        <div className="campo">
          <label htmlFor="plano">Plano</label>
          <select id="plano" name="plano" value={form.plano} onChange={alterar}>
            {PLANOS.map((p) => <option key={p} value={p}>{p}</option>)}
          </select>
          {erros.plano && <small className="erro">{erros.plano}</small>}
        </div>

        <div className="campo largo">
          <label htmlFor="telefone">Telefone</label>
          <input id="telefone" name="telefone" value={form.telefone} onChange={alterar}
            className={erros.telefone ? 'invalido' : ''} placeholder="(16) 90000-0000" />
          {erros.telefone && <small className="erro">{erros.telefone}</small>}
        </div>

        <div className="campo largo">
          <button type="submit" className="botao botao-grande">
            {editando ? 'Salvar alterações' : 'Salvar aluno'}
          </button>
        </div>
      </form>
    </section>
  )
}
