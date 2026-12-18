function Encabezado({pagina, onCambiarPagina}){
    return (
        <header className="encabezado">
            <a className="logo" href="#" onClick={()=>onCambiarPagina("inicio")}>Explora <span>SV</span></a>
            <nav className="menu" aria-label="Menu principal">
                <ul>
                    <li><a href="#" className={pagina==="inicio"? "activo": ""} onClick={()=>onCambiarPagina("inicio")}>Inicio</a></li>
                    <li><a href="#" className={pagina==="viajes"? "activo": ""} onClick={()=>onCambiarPagina("viajes")}>Mis viajes</a></li>
                </ul>
            </nav>
        </header>
    );
}
export default Encabezado;