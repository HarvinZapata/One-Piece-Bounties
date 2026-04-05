import '@styles/main.scss'; //importamos los estilos
import getData from './utils/getData'; // Importamos la función getData que contiene la lógica para hacer la solicitud a la API.

const showCharacters = async () => {
    const characters = await getData(); // Llamamos a la función getData para obtener los personajes de la API. Usamos await porque getData es una función asíncrona que devuelve una promesa, así que necesitamos esperar a que se resuelva para obtener los datos reales | Aquí llegan los cientos de personajes.
    const container = document.getElementById('characters-container'); // Seleccionamos el contenedor en el HTML donde vamos a mostrar los personajes. Asegúrate de que tu index.html tenga un elemento con id="characters-container" para que esto funcione.
    //console.log('Tripulación avistada: ', characters); // Esto es solo para verificar que estamos recibiendo los datos correctamente desde la API. Deberías ver un array de personajes en la consola.
    const luffy = document.getElementById('luffy'); // Seleccionamos el elemento con id="luffy" en el HTML.

    //usamos .map() para limpiar la información
    const cleanedCharacters = characters.map(item => { // .map() es una función de los arrays que nos permite transformar cada elemento del array original (rawData) en algo nuevo. En este caso, estamos tomando cada "item" (que representa un personaje con toda su información) y devolviendo un nuevo objeto que solo contiene la información que realmente nos interesa (nombre, imagen, rol y URL). Es como si tuvieras una lista de personajes con montones de detalles, pero solo quisieras quedarte con lo esencial para mostrarlo en tu página.
        return {
            name: item.character.name, // El nombre del personaje está dentro de item.character.name según la estructura de la API
            image: item.character.images.jpg.image_url, // La URL de la imagen del personaje está dentro de item.character.images.jpg.image_url según la estructura de la API
            role: item.role, // El rol del personaje (Main, Supporting, etc.) está directamente en item.role según la estructura de la API
            url: item.character.url // La URL del personaje en MyAnimeList está dentro de item.character.url según la estructura de la API
        };
    });
    //2. Opcional: Filtramos para ver solo los protagonistas (role === 'Main')
    const protagonistas = cleanedCharacters.filter(p => p.role === 'Main'); // .filter() es otra función de los arrays que nos permite crear un nuevo array solo con los elementos que cumplen cierta condición. En este caso, estamos diciendo "Quiero un nuevo array que solo incluya a los personajes cuyo rol sea 'Main'". Es como si tuvieras una lista de personajes y quisieras quedarte solo con los protagonistas para mostrarlos en una sección special de tu página.
    console.log('Protagonistas: ', protagonistas); // Esto es solo para verificar que el filtrado funcionó correctamente. Deberías ver un array más pequeño que solo incluye a los personajes principales.

    // Crear un filtro solo para Luffy
    const soloLuffy = protagonistas.filter(p => p.name === 'Monkey D., Luffy');
    console.log('Solo Luffy: ', soloLuffy); // Esto es solo para verificar que el filtro para Luffy funcionó correctamente. Deberías ver un array que solo incluye a Monkey D. Luffy.

    //Creamos el HTML dinámicamente
    const view = protagonistas.map(character => `<article class="character-card">
        <img src ="${character.image}" alt="${character.name}">
        <h2>${character.name}</h2>
        <div class="wanted-label">WANTED!</div>
        </article>`).join('');
    container.innerHTML = view; // Insertamos el HTML generado dentro del contenedor en el DOM para que se muestre en la página. Cada personaje principal ahora debería aparecer como una "wanted poster" con su imagen y nombre.

    //Usar Solo Luffy
    const view2 = soloLuffy.map(character => `<article class="character-card">
        <img src ="${character.image}" alt="${character.name}">
        <h2>${character.name}</h2>
        <div class="wanted-label">WANTED!</div>
        </article>`).join('');
    luffy.innerHTML = view2


};


showCharacters(); // Llamamos a la función para que se ejecute y muestre los personajes en la consola. Esto es solo el comienzo; más adelante, usaremos estos datos para generar contenido dinámico en la página.



