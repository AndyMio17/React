import { useState, useEffect, use } from "react"; // 1. Importar el Hook

function ProductList() {
    const [products, setProducts] = useState([]); // Estado para la lista de productos
    const [isLoading, setIsLoading] = useState(true); // Estado de carga
    const [error, setError] = useState(null); // Estado de error



    // Aquí irá la lógica...
    useEffect(() => {
        // Simulamos que la llamada tarda 2 segundos
        setTimeout(() => {
            
            const huboError = true; // Cambia esto a true para simular un error

            if (huboError) {
                setError("No se pudieron cargar los productos.");
                setIsLoading(false)
            } else {
                const datosFicticios = [ "Laptop Pro", "Mouse Gamer", "Teclado Mecánico" ];
                setProducts(datosFicticios); // Guardamos los productos
                setIsLoading(false);   // ¡Ya terminó de cargar!
                setError(null);
            }

        }, 2000);      
    }, []) // El array vacío [] significa: "haz esto solo una vez al iniciar"




    // El renderizado (Aplicamos la logica)

    // Si isLoading es true, mostramos esto y cortamos la ejecución aquí
    if (isLoading) return <h1>Cargando Productos...</h1>;
    if (error) return <h1 style={{ color: 'red' }}>No se pudieron cargar los productos.</h1>;

    // Si isLoading es false, React saltará el paso anterior y llegará aquí
    return (
        <div>
            <h1>Mis Productos</h1>
            <ul>
                {products.map((item, index) => ( // la estructura de un map es: array.map((elemento, indice) => {...})
                    <li key={index}>{item}</li>
                ))}
            </ul>

            <button onClick={() => setProducts([])}>Borrar lista</button>
        </div>
    )
}

export default ProductList;