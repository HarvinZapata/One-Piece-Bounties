//El qué: path es un módulo de Node.js experto en direcciones de archivos y rutas. Sabe como llegar a cualquier carpera del proyecto sin importar el sistema operativo, lo que lo hace muy útil para configurar Webpack.
//El cómo: require('path') es la forma de llamar al módulo path en Node.js.
//El ¿Proque?: La importancia de la compatibilidad, las direcciones absolutas en diferentes sistemas operativos pueden variar.
const path = require('path'); //Esta primera linea prepatara la herramienta para que pueda usarla en la configuración de Webpack especificamente en el output


//Plugin de Webpack que se encargará de generar un archivo HTML automáticamente con el script de nuestro proyecto incluido. Esto es útil para no tener que crear manualmente un archivo HTML cada vez que hacemos cambios en nuestro proyecto.
const HtmlWebpackPlugin = require('html-webpack-plugin'); //Esta linea importa el plugin de Webpack que se encargará de generar un archivo HTML automáticamente con el script de nuestro proyecto incluido.

//Manual de instrucciones que webpack leerá para saber cómo trasnformar nuestro código fuente en un proyecto final listo para producción.

//En Node.js esta es la forma de decir "Hey Webpack, aquí tienes las instrucciones para empaquetar mi proyecto", "Todo lo que esté dentro de estas llaves es lo que le voy a entregar a webpack para que lo ejecute"
module.exports = {
    entry: './src/index.js', // Punto de entrada, el archivo principal de nuestro proyecto. Webpack comenzará a analizar las dependencias a partir de este archivo.
    output: { // Aquí le decimos a Webpack dónde guardar el proyecto final y cómo se llamará el archivo empaquetado.
        path: path.resolve(__dirname, 'dist'), //path.resolve: Es la herramienta que importamos al inicio, Une el lugar en donde estamos (__dirname) con la carpeta dist.
        filename: 'main.js', // Nombre que tendrá el bundle final, el archivo que Webpack generará con todo nuestro código transformado. Todos los archivos de src terminaran fusuionados en este main.js
    },
    resolve: {
    extensions: ['.js'], // Esto le dice a Webpack que al importar archivos, si no se especifica la extensión, asuma que es un archivo JavaScript. Por ejemplo, si importamos './app', Webpack buscará './app.js'.
    },
    module: {
        rules: [
        // Aquí irán los loaders (Babel, CSS, SASS), webpack por defecto solo entiende JavaScript, es la forma de decirle "Oye si ves un archivo con extensión.scss, usa esta herramienta para entenderlo" o "Si ves código moderno usa babel para transformarlo a código compatible con navegadores antiguos"
    ]
    },
    plugins: [
        new HtmlWebpackPlugin({ // Aquí le decimos a Webpack que use el plugin de HtmlWebpackPlugin para generar un archivo HTML automáticamente.
            inject: true, //Le ordena a  webpack que inserte automáticamente el script <script src="main.js"></script> en el archivo HTML final generado.
            template: './public/index.html', // usa este archivo como plantilla para generar el HTML final. Necesitas crear este archivo con una estructura básica de HTML, y el plugin se encargará de agregar el script de tu proyecto.
            filename: './index.html', //El nombre que tendra el archivo HTML final dentro de la carpeta dist.
            }),
        ]
}