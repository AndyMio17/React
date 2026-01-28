// Simulamos una respuesta de una base de datos MongoDB
export const obtenerTareasFicticias = () => {
    return [
        { id: 1, texto: "Aprender React",  completada: true },
        { id: 2, texto: "Configurar el Backend", completada: false },
        { id: 3, texto: "Dominar MERN", completada: false },
    ];
};