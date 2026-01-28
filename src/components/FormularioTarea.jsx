import { useState } from "react";

function FormularioTarea({alAgregar}) {
    const [texto, setTexto] = useState(""); // Estado para el input

    const manejarEnvio = (e) => {
        e.preventDefault(); // Evita que la página se recargue
        if (!texto.trim()) return; // No agregar tareas vacías

        // Creamos el objeto de la nueva tarea
        const nuevaTarea = {
            id: Date.now(), // ID único basado en la fecha actual
            texto: texto,
            completada: false // Nueva tarea no está completada por defecto
        };

        alAgregar(nuevaTarea); // Enviamos la tarea al componente "Padre" (Home)
        setTexto(""); // Limpiamos el input
    }


    return (
        <form onSubmit={manejarEnvio} style={{ marginBottom: '20px' }}>
            <input 
                type="text" 
                placeholder="Escribe una tarea..." 
                value={texto} 
                onChange={(e) => setTexto(e.target.value)} // Actualiza el estado al escribir 
            />
        </form>
    );
}

export default FormularioTarea;
