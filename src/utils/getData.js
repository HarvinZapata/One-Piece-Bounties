const API = 'https://api.jikan.moe/v4/anime/21/characters'; // Esta es la URL de la API de Jikan que devuelve los personajes del anime con ID 21 (One Piece). Puedes cambiar el número 21 por el ID de otro anime para obtener sus personajes.

const getData = async () => { // Esta función es asíncrona porque vamos a hacer una solicitud a una API, lo que puede tomar un tiempo. Usamos async/await para manejar la promesa de la solicitud de manera más legible, esto le dice a JavaScript "Oye, esta función va a tardar un poco porque tiene que ir hasta un servidor en internet. No te bloquees, sigue trabajando en otras cosas mientras tanto"
    try { //Es tu red de seguridad. Si el internet se cae o la API falla, el código no "explota"; en su lugar, el error cae en el catch donde podemos manejarlo (como un reporte de incidencia).
        const response = await fetch(API); //fetch es la herramienta nativa para hacer peticiones | await: Significa "espera aquí hasta que el servidor responda".
        const data = await response.json(); //La respuesta que llega del servidor es puro texto plano (como un telegrama). .json() lo convierte en un Objeto de JavaScript que podemos manipular fácilmente.
        return data.data; // La API de Jikan envuelve todo en un objeto llamado 'data', y los personajes reales están dentro de 'data.data', así que devolvemos eso para que el resto del proyecto pueda usarlo.
    } catch (error) {
        console.error('Error en la travesía de datos:', error); // Si algo sale mal, este mensaje se mostrará en la consola para que puedas entender qué pasó. Es como un mensaje de "¡Cuidado, algo salió mal!" pero con detalles técnicos para que puedas solucionarlo.
    };
};

export default getData; //Hace que esta función sea pública para que el resto del proyecto pueda usarla. 