import { useState, useEffect } from "react"; // 1. Importar el Hook

function WeatherApp() {
    const [city, setCity] = useState("")
    const [data, setData] = useState(null)
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState(null)

    const buscarClima = () => {
        setIsLoading(true);
        setError(null);
        setData(null);

        setTimeout(() => {
            if (city.toLowerCase() === "madrid"){
                setData({ temp: 20, condicion: "Soleado" }); 
                setIsLoading(false);
            }             
            else{
                setError("Ciudad no encontrada");
                setIsLoading(false);
            }
        }, 1500)
    }


    return (
        <div style={{ padding: '20px' }}>
            <input type="text" placeholder="Escribe una Ciudad..." value={city} onChange={(e) => setCity(e.target.value)} />
            <br /> <br />
            <button onClick={buscarClima}>Buscar Clima</button>
            <br /> <br />
            
            {isLoading && <p>Buscando en el Satelite...</p>}
            {error && <p style={{ color: 'red' }}>{error}</p>}
            {data && <p style={{ color: 'green', fontSize: '20px' }}>Temperatura: {data.temp}°C - Clima: {data.condicion}</p>}
            
        </div>
    )
}

export default WeatherApp;