import { useState, useEffect } from "react"; // 1. Importar el Hook

function ValidarCupon() {

    const [coupon, setCoupon] = useState("");
    const [message, setMessage] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);




    const ValidarCupon = () => {
        // 1. Limpiar estados previos
        setError(null);
        setMessage(null);

        // 2. Validación instantánea
        if (coupon === ""){
            setError("Debes escribir algo");
            return; // El 'return' hace que la función se detenga aquí y no siga al timeout
        }

        // 3. Simular validación asíncrona
        setIsLoading(true);;
        setTimeout(() => {
            if (coupon === "DESCUENTO2026"){
                setMessage("¡Cupón aplicado! Tienes 20% de descuento");
            }else {
                setMessage("Cupón inválido");
            }
            setIsLoading(false);
        }, 2000);
        
    }


    
    return (
        <div>
            <input type="text" value={coupon} onChange={(e) => setCoupon(e.target.value)} />
            <br /> <br />
            <button onClick={ValidarCupon}>Aplicar Cupón</button>
            {isLoading && <p>Validando cupón...</p>}
            {error && <p style={{ color: 'red' }}>{error}</p>}
            {message && <p style={{ color: message === "¡Cupón aplicado! Tienes 20% de descuento" ? 'green' : 'red' }}>{message}</p>}
        </div>       
    );
};

export default ValidarCupon;