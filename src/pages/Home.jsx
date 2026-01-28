import { useState } from "react";
import { obtenerTareasFicticias } from "../services/api.js";
import Tarea from "../components/Tarea.jsx";
import FormularioTarea from "../components/FormularioTarea.jsx";

function Home() {
    // Estado para guardar la lista de tareas
    const [lista, setLista] = useState(obtenerTareasFicticias());

    // Función para agregar la tarea que viene del formulario


    const agregarTareaALista = (nuevaTarea) => {
        // IMPORTANTE: En React nunca usamos .push(). 
        // Creamos una COPIA de la lista anterior y le sumamos la nueva.
        setLista([...lista, nuevaTarea]); // los tres puntos "..." hacen la copia
    };

    return (
        <div style={{ padding: '20px' }}>
            <h1>Mis Pendientes del Stack MERN</h1>
            {/* Pasamos la función como una Prop */}
            <FormularioTarea alAgregar={agregarTareaALista}></FormularioTarea>

            {lista.map((item) => (
                <Tarea key={item.id} datos={item}></Tarea>
            ))}


            {/* Usamos .map para repetir el componente por cada tarea 
            {lista.map((item) => (
                <Tarea key={item.id} datos={item}></Tarea>
            ))}*/}
        </div>
        
    );
}

export default Home;