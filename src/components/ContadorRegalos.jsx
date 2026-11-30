import { useState } from 'react'

// Componente propio que usa estados
export default function ContadorRegalos() {
  const [regalos, setRegalos] = useState(0)

  return (
    <div className="tarjeta">
      <h3>Regalos bajo el árbol</h3>
      <p className="numero">{regalos} 🎁</p>
      <button className="btn btn-success me-2" onClick={() => setRegalos(regalos + 1)}>
        Agregar regalo
      </button>
      <button
        className="btn btn-danger me-2"
        onClick={() => setRegalos(regalos > 0 ? regalos - 1 : 0)}
      >
        Quitar regalo
      </button>
      <button className="btn btn-secondary" onClick={() => setRegalos(0)}>
        Reiniciar
      </button>
    </div>
  )
}
