import { Link } from 'react-router-dom'

// Componente CARD propio
export default function Tarjeta({ imagen, titulo, texto, enlace, boton }) {
  return (
    <div className="card" style={{ width: '18rem' }}>
      <img
        src={imagen}
        className="card-img-top"
        alt={titulo}
        style={{ height: '180px', objectFit: 'cover' }}
      />
      <div className="card-body">
        <h5 className="card-title">{titulo}</h5>
        <p className="card-text">{texto}</p>
        <Link to={enlace} className="btn btn-primary">
          {boton}
        </Link>
      </div>
    </div>
  )
}
