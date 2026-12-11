import { Halter, Kettlebell } from './Ilustracoes.jsx'

// Faixa de título usada no topo das páginas internas.
// Props: titulo e texto (strings), ilustracao ("halter" ou "kettlebell")
// e children (botões extras), todas enviadas pela página que usa o Banner.
export default function Banner({ titulo, texto, ilustracao = 'halter', children }) {
  return (
    <div className="banner">
      <div className="banner-texto">
        <h1>{titulo}</h1>
        {texto && <p>{texto}</p>}
        {children}
      </div>
      <div className="banner-arte">
        {ilustracao === 'kettlebell' ? <Kettlebell /> : <Halter />}
      </div>
    </div>
  )
}
