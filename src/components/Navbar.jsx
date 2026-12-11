import { NavLink } from 'react-router-dom'

// Navbar layout D = 3: nome do sistema à esquerda, links à direita
// e a quantidade de registros ao lado do link da visualização.
// Props: nomeSistema e quantidade vêm do App.jsx.
export default function Navbar({ nomeSistema, quantidade }) {
  // NavLink aceita uma função em className: o React Router informa se o link está ativo.
  const classe = ({ isActive }) => (isActive ? 'link ativo' : 'link')

  return (
    <header className="navbar">
      <div className="navbar-interno">
        <span className="marca">
          <span className="marca-icone" aria-hidden="true"></span>
          {nomeSistema}
        </span>
        <nav className="navbar-links">
          <NavLink to="/" end className={classe}>Home</NavLink>
          <NavLink to="/alunos/novo" className={classe}>Cadastrar</NavLink>
          <NavLink to="/alunos" end className={classe}>
            Alunos <span className="badge">{quantidade}</span>
          </NavLink>
        </nav>
      </div>
    </header>
  )
}
