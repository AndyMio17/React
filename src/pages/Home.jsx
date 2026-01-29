import { useState, useEffect } from "react"; // 1. Importar el Hook


function Home() {
    const [user, setUser] = useState(null); // 2. Definir el estado
    const [isloading, setIsLoading] = useState(true); // Estado de carga
    const [error, setError] = useState(null) // Estado de error

    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/users/1") // 3. Usar useEffect para cargar datos
            .then((res) => { // Manejo de errores
                if(!res.ok) throw new Error('Error al conectar con el servidor');
                return res.json(); // 4. Parsear la respuesta como JSON
            })
            .then((data) => { // 5. Actualizar el estado con los datos recibidos
                setUser(data); // 6. Actualizar el estado de usuario
                setIsLoading(false); // Actualizar el estado de carga
            })
            .catch((err) => { // Manejo de errores
                setError(err.message); //   Actualizar el estado de error
                setIsLoading(false); // Actualizar el estado de carga
            });
    },[]);

    if (isloading) return <h1>Cargando Perfil...</h1>;
    if (error) return <p style={{ color: 'red' }}>Error: {error}</p>;

    return (
        <div>
            <h1>{user.name}</h1> // el user lo usamos cuando ya esta cargado el estado que esta en useState
            <p>Email: {user.email}</p>
        </div>
    );
}

export default Home;