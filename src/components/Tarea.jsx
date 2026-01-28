// Las 'props' son como los argumentos de una función
function Tarea({datos}) {
    return (
        <div style={{ border: '1px solid #ccc', padding: '10px', margin: '5px' }}>
            <p>{datos.texto}</p>
            <small>{datos.completada ? "✅ Terminada" : "⏳ Pendiente"}</small>
        </div>
    );
};

export default Tarea;