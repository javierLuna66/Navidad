const imagenes = [
  { src: '/img/arbol.jpg', nombre: 'Árbol' },
  { src: '/img/cena.webp', nombre: 'Cena' },
  { src: '/img/nb3.jpg', nombre: 'Tradicion' },
  { src: '/img/nb2.jpg', nombre: 'Desfile' },
  { src: '/img/nb1.webp', nombre: 'Arbol2' },
  { src: '/img/nv.jpg', nombre: 'Nacimiento' },
]

export default function Galeria() {
  return (
    <div>
      <h2>Galería</h2>
      <div className="grilla">
        {imagenes.map((img) => (
          <img key={img.nombre} src={img.src} alt={img.nombre} />
        ))}
      </div>
    </div>
  )
}
