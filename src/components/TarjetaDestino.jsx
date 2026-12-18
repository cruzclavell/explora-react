import { useState } from "react";

function TarjetaDestino({destino}){
   const[clima,setClima]=useState("");
     let precio= "Desde $"+destino.precioDesde;
     if(destino.precioDesde===0){
        precio="Gratis";
     }
     async function verClima(){
      setClima("Consultando el clima...");
      try{
         const URL=`https://api.open-meteo.com/v1/forecast?latitude=${destino.lat}&longitude=${destino.lon}&current=temperature_2m,wind_speed_10m`;
         const respuesta=await fetch(URL);
         const datos=await respuesta.json();
         const temperatura=datos.current.temperature_2m.toFixed(2);
         const viento=datos.current.wind_speed_10m.toFixed(2);
         setClima(`Temperatura:${temperatura} C - Viento:${viento} km/h`);
      }catch(error){
         setClima("No se pueden obtener datos del clima en este momento");
      }
     }
    return (
     <article className="tarjeta-destino">
        <img src="/img/ejemplo.jpg" alt={destino.nombre} />
        <div className="tarjeta-cuerpo">
            <span className="etiqueta">{destino.region}</span>
            <h3>{destino.nombre}</h3>
            <p className="tarjeta-datos">{destino.municipio} - {precio}</p>
            <button className="boton" onClick={verClima}>Ver clima</button>
            <p className="clima">{clima}</p>
        </div>
     </article>  
    );
}
export default TarjetaDestino;