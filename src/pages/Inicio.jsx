import Tarjeta from '../components/Tarjeta.jsx'



export default function Inicio() {
  return (
    <div>
      <h2>¡Bienvenido!</h2>
      <p>Gracias por visitar mi sitio web navideño.</p>
      <div className="fila-tarjetas">
        
          <Tarjeta
          imagen="/img/arbol.jpg"
          titulo="El árbol"
          texto="Cada diciembre armamos el árbol juntos."
          enlace="/galeria"
          boton="Ver galería"
        />
        <Tarjeta
          imagen="/img/cena.webp"
          titulo="Los regalos"
          texto="Cuenta cuántos regalos hay bajo el árbol."
          enlace="/contador"
          boton="Contar regalos"
        />

      </div>
    </div>
  )
}
