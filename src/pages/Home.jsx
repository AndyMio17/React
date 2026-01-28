import { useState, useEffect } from "react"; // 1. Importar el Hook
import { obtenerTareasFicticias } from "../services/api.js";
import Tarea from "../components/Tarea.jsx";
import FormularioTarea from "../components/FormularioTarea.jsx";

function Home() {
    // Estado para guardar la lista de tareas
    const [lista, setLista] = useState([]); // Empezamos con la lista vacía
    const [cargando, setCargando] = useState(true); // Para mostrar un mensaje de espera

    // 2. Usar useEffect para pedir los datos
    useEffect(() => {
        console.log("El componente se cargó. Pidiendo datos...");
        fetch('https://jsonplaceholder.typicode.com/todos?_limit=5')
        .then(respuesta => respuesta.json())
        .then(datos => {
            // Adaptamos los datos de la API a nuestro componente
            const tareasAdaptadas = datos.map(t => ({
                id: t.id,
                texto: t.title,
                completada: t.completed
            }));

            setLista(tareasAdaptadas);
            setCargando(false); // Ya tenemos los datos, quitamos el "Cargando..."
        });
    }, []); // 👈 IMPORTANTE: El [] vacío significa "ejecuta esto solo UNA vez al cargar"


    const agregarTareaALista = (nuevaTarea) => {
        // IMPORTANTE: En React nunca usamos .push(). 
        // Creamos una COPIA de la lista anterior y le sumamos la nueva.
        setLista([nuevaTarea, ...lista]); // los tres puntos "..." hacen la copia
    };

    return (
        <div style={{ padding: '20px' }}>
            <h1>MERN Stack: Datos desde el Servidor</h1>
            {/* Pasamos la función como una Prop */}
            <FormularioTarea alAgregar={agregarTareaALista}></FormularioTarea>

            {cargando ? (
                <p>Cargando tareas desde la nube...</p>
            ): (
                lista.map((item) => 
                <Tarea key={item.id} datos={item}></Tarea>)
            )}

        </div>     
    );
}

export default Home;