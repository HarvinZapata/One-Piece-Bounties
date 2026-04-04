// Usamos el alias ya configurado en webpack.config.js
import luffyImg from '@assets/images/luffy.png';
import zoroImg from '@assets/images/zoro.png';
import namiImg from '@assets/images/nami.png';

const charters = [
    {
        id: 1,
        name: 'Monkey D. Luffy',
        nickname: 'Sombrero de Paja',
        bounty: '3,00,000,000 Berries',
        image: luffyImg, //Usamos la variable de la imagen importada con el alias
    },
    {
        id: 2,
        name: 'Roronoa Zoro',
        nickname: 'Cazador',
        bounty: '1,11,000,000 Berries',
        image: zoroImg, //Usamos la variable de la imagen importada con el alias
    },
    {
        id: 3,
        name: 'Nami',
        nickname: 'La Meteorológica',
        bounty: '600,000,000 Berries',
        image: namiImg, //Usamos la variable de la imagen importada con el alias
    }
];

//Exportamos el array para que index.js pueda importarlo y usarlo para generar el contenido dinámico de la página.
export default charters;
