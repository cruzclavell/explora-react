import Region from "./Region";
import destinos from "../datos/destinos.json";

const regiones = [];

for (const destino of destinos) {
    const existente = regiones.find((region) => region.nombre === destino.region);
    if (existente) {
        existente.nombres.push(destino.nombre);
    } else {
        regiones.push({
            id: regiones.length + 1,
            nombre: destino.region,
            nombres: [destino.nombre]
        });
    }
}

for (const region of regiones) {
    const visibles = region.nombres.slice(0, 1).join(", ");
    region.descripcion = region.nombres.length > 1
        ? `${visibles} ...clic para ver más`
        : visibles;
}
function Regiones({ onElegirRegion }) {
    return (
        <section className="seccion">
            <h2>Descubre por region</h2>
            <p className="seccion-intro">El pais tiene 7 regiones turisticas, escoge una y encuentra la aventura que buscas</p>
            <ul className="regiones">
                {regiones.map((region) => (
                    <Region 
                    key={region.id} 
                    nombre={region.nombre} 
                    descripcion={region.descripcion} 
                    onEligir={onElegirRegion} />
                ))}
            </ul>
        </section>
    );
}
export default Regiones;