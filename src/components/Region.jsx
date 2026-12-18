function Region({nombre, descripcion,onEligir}){
    return (
        <li>
            <a className="region" href="#destinos" onClick={()=>onEligir(nombre)}>
                <span className="region-nombre">{nombre}</span>
                <span className="region-desc">{descripcion}</span>
            </a>
        </li>
    );
}
export default Region;