import Region from "./Region";

const regiones = [
    { id: 1, nombre: "Ruta de las Flores", descripcion: "Pueblos montanas y mas" },
    { id: 2, nombre: "Santa Ana y Lago de Coatepeque", descripcion: "Pueblos montanas y mas" },
    { id: 3, nombre: "Region 3", descripcion: "Pueblos montanas y mas" },
    { id: 4, nombre: "Region 4", descripcion: "Pueblos montanas y mas" },
    { id: 5, nombre: "Region 5", descripcion: "Pueblos montanas y mas" },
    { id: 6, nombre: "Region 6", descripcion: "Pueblos montanas y mas" },
    { id: 7, nombre: "Region 7", descripcion: "Pueblos montanas y mas" }
];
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