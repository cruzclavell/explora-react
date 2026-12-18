import { useState } from 'react'
import Encabezado from './components/Encabezado'
import Portada from './components/Portada'
import Regiones from './components/Regiones'
import TarjetaDestino from './components/TarjetaDestino'
import Pie from './components/Pie'
import destinos from "./datos/destinos.json"
import MisViajes from './components/MisViajes'

//import heroImg from './assets/hero.png'
//import reactLogo from './assets/react.svg'
//import viteLogo from './assets/vite.svg'
//import './App.css'

function App() {
  const destacados = destinos.filter((destino) => destino.destacado);
  const [filtro, setFiltro] = useState("destacados");
  const [pagina, setPagina] = useState("inicio");
  let lista = destinos;
  let titulo = "Todos los destinos";
  if (filtro === "destacados") {
    lista = destinos.filter((destino) => destino.destacado);
    titulo = "Destinos destacados";
  } else if (filtro !== "todos") {
    lista = destinos.filter((destino) => destino.region === filtro);
    titulo = `Destinos en ${filtro}`;
  }
  return (
    <>
      <Encabezado pagina={pagina} onCambiarPagina={setPagina} />
      {pagina === "inicio" && (
        <main>
          <Portada />
          <Regiones onElegirRegion={setFiltro} />
          <section className='seccion' id='destinos'>
            <h2>{titulo}</h2>
            <div className='botones-vista'>
              <button className='boton' onClick={() => setFiltro("destacados")}>Ver destacados</button>
              <button className='boton' onClick={() => setFiltro("todos")}>Ver todos</button>
            </div>
            <div className='destinos'>
              {lista.map((destino) => (
                <TarjetaDestino key={destino.id} destino={destino} />
              ))}
            </div>
          </section>
        </main>
      )}
      {pagina === "viajes" && <MisViajes />}
      <Pie />
    </>
  )
}

export default App
