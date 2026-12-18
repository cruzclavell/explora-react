import { useEffect, useState } from "react";
import TarjetaViaje from "./TarjetaViaje";

const URL_API = "https://6b1c10fb11ecea21e8b7dc49.mockapi.io/api/v1/viajes";
function MisViajes() {
    const [viajes, setViajes] = useState([]);
    const [mensaje, setMensaje] = useState("Cargando viajes...");
    async function cargarViajes() {
        try {
            const respuesta = await fetch(URL_API);
            const datos = await respuesta.json();
            setViajes(datos);
            if (datos.length === 0) {
                setMensaje("No tienes viajes registrados");
            } else {
                setMensaje("Tienes " + datos.length + " viaje(s) guardados.");
            }
        } catch (error) {
            setMensaje("No se puedieron obtener datos de viajes");
        }
    }
    useEffect(() => {
        cargarViajes();
    }, [])
    return (
        <main className="seccion">
            <h1>Mis viajes</h1>
            <p className="seccion-intro">{mensaje}</p>
            <div className="viajes">
                {viajes.map((viaje) => (
                    <TarjetaViaje key={viaje.id} viaje={viaje} />
                ))}
            </div>
        </main>
    );
}
export default MisViajes;