const path = require('path'); //Esta primera linea prepatara la herramienta para que pueda usarla en la configuración de Webpack especificamente en el output
//El qué: path es un módulo de Node.js experto en direcciones de archivos y rutas. Sabe como llegar a cualquier carpera del proyecto sin importar el sistema operativo, lo que lo hace muy útil para configurar Webpack.
//El cómo: require('path') es la forma de llamar al módulo path en Node.js.
//El ¿Proque?: La importancia de la compatibilidad, las direcciones absolutas en diferentes sistemas operativos pueden variar.


//Plugin de Webpack que se encargará de generar un archivo HTML automáticamente con el script de nuestro proyecto incluido. Esto es útil para no tener que crear manualmente un archivo HTML cada vez que hacemos cambios en nuestro proyecto.
const HtmlWebpackPlugin = require('html-webpack-plugin'); //Esta linea importa el plugin de Webpack que se encargará de generar un archivo HTML automáticamente con el script de nuestro proyecto incluido.

const MiniCssExtractPlugin = require('mini-css-extract-plugin'); //Descripción de lo que hace en README.md. Require trae el plugin para que pueda ser usado en la configuración de webpack, específicamente en la sección de module.rules para manejar los archivos CSS y SASS, y también en la sección de plugins para extraer el CSS en archivos separados y lo guarda en la variable MiniCssExtractPlugin.

//Manual de instrucciones que webpack leerá para saber cómo trasnformar nuestro código fuente en un proyecto final listo para producción.

//En Node.js esta es la forma de decir "Hey Webpack, aquí tienes las instrucciones para empaquetar mi proyecto", "Todo lo que esté dentro de estas llaves es lo que le voy a entregar a webpack para que lo ejecute"
module.exports = {
    entry: './src/index.js', // Punto de entrada, el archivo principal de nuestro proyecto. Webpack comenzará a analizar las dependencias a partir de este archivo.
    target: 'web', // Esto le dice a Webpack que el proyecto está destinado a ejecutarse en un navegador web. Esto es importante porque Webpack puede generar código optimizado para diferentes entornos (navegadores, Node.js, etc.), y esta configuración le indica que debe generar código compatible con navegadores. (configuración opcional si el navegador no actualiza luego de realizar modificaciones, es una forma de indicarle a webpack que el proyecto es para navegador y no para node, lo que puede ayudar a resolver problemas de compatibilidad)
    output: { // Aquí le decimos a Webpack dónde guardar el proyecto final y cómo se llamará el archivo empaquetado.
        path: path.resolve(__dirname, 'dist'), //path.resolve: Es la herramienta que importamos al inicio, Une el lugar en donde estamos (__dirname) con la carpeta dist.
        filename: 'main.js', // Nombre que tendrá el bundle final, el archivo que Webpack generará con todo nuestro código transformado. Todos los archivos de src terminaran fusuionados en este main.js
    },
    resolve: {
    extensions: ['.js'], // Esto le dice a Webpack que al importar archivos, si no se especifica la extensión, asuma que es un archivo JavaScript. Por ejemplo, si importamos './app', Webpack buscará './app.js'.
    alias: {
        '@styles': path.resolve(__dirname, 'src/styles/'),
        '@assets': path.resolve(__dirname, 'src/assets/'),
    }
    },
    module: {
        rules: [
        // Aquí irán los loaders (Babel, CSS, SASS), webpack por defecto solo entiende JavaScript, es la forma de decirle "Oye si ves un archivo con extensión.scss, usa esta herramienta para entenderlo" o "Si ves código moderno usa babel para transformarlo a código compatible con navegadores antiguos"
        {
            test: /\.js$/, // Esto le dice a Webpack que esta regla se aplicará a todos los archivos que terminen con .js
            exclude: /node_modules/, // Esto le dice a Webpack que no aplique esta regla a los archivos dentro de la carpeta node_modules. Esto es importante porque no queremos transformar el código de las dependencias externas, solo nuestro código fuente.
            use: {
                loader: 'babel-loader', // Aquí le decimos a Webpack que use Babel para transformar nuestro código JavaScript moderno a una versión compatible con navegadores más antiguos.
                options: { //configuraciones especificas para babel, en este caso le decimos que use el preset-env, que es un conjunto de reglas que le indican a Babel cómo transformar el código moderno de JavaScript para que sea compatible con diferentes entornos (navegadores, Node.js, etc.). El preset-env se encarga de analizar el código y determinar qué transformaciones son necesarias según el entorno de destino.
                    plugins: ['@babel/plugin-transform-runtime'], // Aquí le decimos a Babel que use el plugin transform-runtime, que es un complemento que optimiza el código generado por Babel al evitar la duplicación de funciones auxiliares en cada archivo transformado. Esto ayuda a reducir el tamaño del bundle final y mejora el rendimiento al reutilizar estas funciones en lugar de incluirlas en cada archivo. Aquí a parte de traducir hace una tarea extra de optimización.

                }
            }
        },
        {
            test: /\.(s[cs]ss|css)$/i, // Esto le dice a Webpack que esta regla se aplicará a todos los archivos que terminen con .scss o .css
            use: [
                MiniCssExtractPlugin.loader,
                'css-loader',
                'sass-loader'
            ]
        },
        { //regla para imagenes
            test: /\.(png|jpe?g|gif|svg)$/i,
            type: 'asset/resource', // Esto le dice a Webpack que trate estos archivos como recursos y los copie a la carpeta de salida (dist) y actualice las referencias en el código para apuntar a la ubicación correcta de las imágenes en el bundle final.
            generator: { // Aquí le decimos a Webpack cómo nombrar y dónde guardar las imágenes en el bundle final.
                filename: 'assets/images/[name][ext]', // Esto le dice a Webpack que guarde las imágenes en la carpeta assets/images dentro de la carpeta de salida (dist) y mantenga el mismo nombre y extensión de los archivos originales. Por ejemplo, si tienes una imagen llamada logo.png, se guardará como dist/assets/images/logo.png en el bundle final.
            }
        },
        {//regla para fuentes
            test: /\.(woff(2)?|eot|ttf|otf)$/,
            type: 'asset/resource',
            generator: {
                filename: 'assets/fonts/[name][ext]',
            }
        }

    ]
    },
    plugins: [
        new HtmlWebpackPlugin({ // Aquí le decimos a Webpack que use el plugin de HtmlWebpackPlugin (definición en README.md)
            inject: true, //Le ordena a  webpack que inserte automáticamente el script <script src="main.js"></script> en el archivo HTML final generado.
            template: './public/index.html', // usa este archivo como plantilla para generar el HTML final. Necesitas crear este archivo con una estructura básica de HTML, y el plugin se encargará de agregar el script de tu proyecto.
            filename: './index.html', //El nombre que tendra el archivo HTML final dentro de la carpeta dist.
            }),
        new MiniCssExtractPlugin({
            filename: '[name].css' //Esto le dice a Webpack que el archivo CSS generado tendrá el mismo nombre que el archivo JavaScript correspondiente, pero con la extensión .css. Por ejemplo, si tienes un archivo JavaScript llamado main.js, el archivo CSS generado se llamará main.css.
        })
        ],
    devServer: {
        static: path.join(__dirname, 'dist'), //Le dice a Webpack Dev Server que sirva los archivos desde la carpeta dist, que es donde se encuentra el proyecto final generado por Webpack.
        compress: true, //Habilita la compresión gzip para los archivos servidos, lo que puede mejorar el rendimiento al reducir el tamaño de los archivos enviados al navegador.
        port: 3000, //Especifica el puerto en el que se ejecutará el servidor de desarrollo. En este caso, el servidor estará disponible en http://localhost:3000.
        open: true, //Le dice a Webpack Dev Server que abra automáticamente el navegador predeterminado cuando el servidor se inicie.
        hot: true, //Habilita el Hot Module Replacement (HMR), que permite actualizar los módulos en el navegador sin recargar toda la página. Esto es especialmente útil para el desarrollo, ya que permite ver los cambios en tiempo real sin perder el estado de la aplicación.
        watchFiles: ['public/**/*.html'], //Le dice a Webpack Dev Server que observe los archivos HTML dentro de las carpetas src y public, y que recargue el navegador automáticamente cuando se detecten cambios en esos archivos. Esto es útil para ver los cambios en tiempo real sin tener que recargar manualmente la página cada vez que se modifica un archivo HTML.
    }
}
