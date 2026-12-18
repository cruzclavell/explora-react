function TarjetaViaje({viaje}){
    return(
        <article className="viaje">
            <h3>{viaje.region}</h3>
            <p><strong>{viaje.nombre}</strong>-{viaje.correo}</p>
            <p>llegada: {viaje.llegada}-{viaje.personas} persona(s)</p>
            <p>{viaje.comentarios}</p>
        </article>
    );
}
export default TarjetaViaje;