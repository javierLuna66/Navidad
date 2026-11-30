import { Routes, Route, NavLink } from 'react-router-dom'
import Inicio from './pages/Inicio.jsx'
import Carrusel from './pages/Carrusel.jsx'
import Galeria from './pages/Galeria.jsx'
import Contador from './pages/Contador.jsx'
import Mensajes from './pages/Mensajes.jsx'

export default function App() {
  return (
    <div className="sitio">
      {/* Sección de títulos */}
      <header className="titulos">
        <h1>Navidad en Familia</h1>
        <p>Proyecto navideño INF-122 </p>
      </header>

      {/* Sección del menú */}
      <nav className="menu">
        <NavLink to="/">Inicio</NavLink>
        <NavLink to="/carrusel">Carrusel</NavLink>
        <NavLink to="/galeria">Galería</NavLink>
        <NavLink to="/contador">Regalos</NavLink>
        <NavLink to="/mensajes">Mensajes</NavLink>
      </nav>

      <div className="cuerpo">
        {/* Sección de contenido */}
        <main className="contenido">
          <Routes>
            <Route path="/" element={<Inicio />} />
            <Route path="/carrusel" element={<Carrusel />} />
            <Route path="/galeria" element={<Galeria />} />
            <Route path="/contador" element={<Contador />} />
            <Route path="/mensajes" element={<Mensajes />} />
          </Routes>
        </main>

        {/* Sección de redes sociales */}
        <aside className="redes">
          <h4>Síguenos</h4>
          <a href="https://facebook.com" target="_blank" rel="noreferrer">Facebook</a>
          <a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a>
          <a href="https://x.com" target="_blank" rel="noreferrer">X (Twitter)</a>
          <a href="https://youtube.com" target="_blank" rel="noreferrer">YouTube</a>
        </aside>
      </div>

      {/* Sección de footer */}
      <footer className="pie">
        Realizado por javier Luna rojas 2026 
      </footer>
    </div>
  )
}
