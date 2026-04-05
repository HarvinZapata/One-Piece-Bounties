# One Piece Bounty

Proyecto trabajado con Webpack
Paso a paso en la construcción del proyecto

1. Creación de la carpeta donde va a vivir el proyecto
    Terminal -> mkdir "One Piece Bounty"

2. Inicialización del proyecto
    Terminal -> npm init -y (Para configuración predeterminada)

3. Apertura del editor de código Visual Studio Code
    Terminal-> Code .

4. Primeros pasos en el editor de código.
    a. Creación de directorio en donde va a vivir nuestro código
        src > index.js

5. Instalación de Webpack en entorno de desarrollo
    Terminal -> npm install webpack webpack-cli -D
    Descripción: webpack -> analiza archivos js y trasnforma el código para que el navegador, crea el pagquete final, junta todos los archivos y dependencias en una sola carpera /dist, webpack-cli -> permite ejecuticar comandos desde la terminal

6. Instalación de plugin de HTML
    Terminal -> npm install html-webpack-plugin -D
    Descripción: Plugin que crea un un HTML automaticamente tomando el archivo de diseño (template) y genera uno nuevo en la carpeta /dist -> carpeta creada por webpack, archivo de salida

7. Configuración del plugin en webpack.config.js
    Nota: Revisar comentarios del archivo webpack.config.js, donde se explica linea por linea como realizar dicha configuración, complementado con los conceptos abajo relacionados.
    Revisar esta primera configuración en /docs/webpack.v1.config.js

8. Creamos la carpeta public y dentro de ella el archivo index.html

9. Instalación del plugin babel.
    Terminal -> npm isntall babel-loader @babel/core @babel/preset-env @babel/plugin-transform-runtime -D
    Nota: El -D es porque babel solo se necesita en el entorno de desarrollo y no en producción.

10. Configuraciónd e rules en el archivo de configuración webpack.config.js
    Nota: configuración y descripción de dicha configuración en las lineas de 25 a 31 *

11. Creación de archivo .babelrc y configuración en donde se indica que use el diccionario preset-env
    Nota: Revisar comentarios dentro de dicho archivo.

12. Instalación de Webpack Dev Server (Simulador en tiempo real).
    Descripcion: Herramienta que crea un servidor local para previsualizar la aplicación en tiempo real.
    Terminal: npm install webpack-dev-server -D
    Nota: Configuración en el archivo package.js, en la sección de "scripts" y en webpack.config.js, debajo de los plugins.
    Nota 2: La carpeta dist es el resultado final. Los servidores deben apuntar a ella, no a la raíz del proyecto.

13. Configuración de Webpack para CSS y preprocesadores
    Terminal: npm install mini-css-extract-plugin css-loader sass-loader sass -D
    Nota: Leer que hace el plugin, en la sección de plugins.
    Nota 2: Configuración en el archivo webpack.config.js
    Nota 3: Se implementó sass-loader para permitir el uso de variables, mixins y anidamiento. Es fundamental mantener el orden de los loaders: SASS -> CSS -> Extract, para asegurar que la compilación ocurra en la secuencia lógica correcta.

14. Configuración de assets modules y alias en webpack.config.js

15. Implementación de maquetación de HTML y SASS para darle estilos básicos.

## Definición de conceptos

Buldle: Es el paquete final, toma todos los archivos sueltos, como js, SASS, imagenes, React, etc, y los comprime en un solo archivo o unos pocos que el navegador pueda leer rápido. Ejemplo: Es como pasar de tener 20 carpetas de documentos a tener un solo pdf listo para enviar.

__dirname: Significa, la carpeta donde estoy ahora mismo

Loader: Es como un traductor de archivos, Webpack, por naturaleza, solo entiende JavaScript. Un Loader es una regla que le dice: "Si te encuentras un archivo que no sea JS (como un .scss o una imagen), usa esta herramienta para traducirlo".

Plugin: Es como un (El Asistente de Proceso) A diferencia del Loader (que traduce archivo por archivo), un Plugin tiene "superpoderes" sobre todo el proyecto. Se encarga de tareas grandes como optimizar el paquete final, crear archivos automáticamente o limpiar carpetas, En el proyecto: El HtmlWebpackPlugin es quien toma tu código y "fabrica" el archivo index.html final.

css-loader: Traduce archivos CSS para que webpack los pueda leer y procesar

mini-css-extract-plugin: Extractor, una vez que el código está traducido, lo extrae y lo mete en un rachivo .css, en la carpeta /dist

Asset Modules: Funcionalidad nativa de Webpack 5 para gestionar archivos estáticos (imágenes, fuentes, etc.) sin loaders externos.

Alias: Atajos de ruta que mejoran la legibilidad del código y facilitan el mantenimiento cuando la estructura de carpetas crece.

## Plugins

html-webpack-plugin: Plugin que se encargará de generar un archivo HTML automáticamente en la carpeta dist tomando como modelo el index.html de la cartea scr.

babel: hace que el código JavaScript sea compatible con todos los navegadores, se instalan 3 herramientas, @bale/core que es como el cerebro que sabe traducir el código; babel-loader, es como el puente, le dice a webpack que cuando vea un archivo JavaScript se lo pase primero a babel para que lo revise y lo traduzca; @babel/preset-env, es el diccionario que contiene todas las reglas de traduccion para el JavaScript moderno. Adicional instalamos el plugin de @babel/plugin-transforme-runtime, que es un optimizador y ayuda a que el archivo final sea mas pequeño.

## Practica recomendada

watchFiles: Se utiliza para forzar al Dev Server a vigilar archivos estáticos (como el index.html en /public) que no forman parte directa del bundle de JavaScript. Esto garantiza una experiencia de "Live Reload" completa sin sacrificar rendimiento, siempre y cuando se limiten las rutas vigiladas. (Revisar en webpack.config.js en la configuración de devServer)

Finalización de configuración de Webpack

## data.js

Data Driven UI (Interfaz basada en datos): Técnica que consiste en separar la información (Data) de la estructura (HTML). Permite que la aplicación sea dinámica; si los datos cambian o se expanden, la interfaz se actualiza automáticamente sin necesidad de reescribir el HTML.

### Importación de imagenes

Importación de Imágenes: Al importar las imágenes arriba (import luffyImg from...), Webpack las procesa a través de tus Asset Modules. Si mañana decides cambiar la carpeta de imágenes, Webpack se encarga de actualizar las rutas automáticamente.

Escalabilidad: Si en el futuro quieres agregar a toda la tripulación, solo tienes que añadir más objetos al arreglo. No tienes que tocar el código que dibuja las cartas en la pantalla.

Export/Import: Gracias a Babel, puedes usar el sistema moderno de módulos (export default). Esto hace que tu código sea modular y limpio.

## Configuración para consumir API

1. Consumo de API en utils/getData.js allí está el código explicado

### Funciones nuevas aprendidas en la construcción del proyecto

.map(): Concepto: Imagina que tienes una lista de 100 carpetas de clientes, pero solo necesitas saber el nombre y el saldo de cada uno. En lugar de revisar una por una y escribirlo a mano, .map() toma la lista original, le aplica una "regla" a cada elemento y te devuelve una nueva lista con el formato exacto que pediste.
código en src/index.js de cómo funciona .map()

Inmutabilidad con .map(): Este método no modifica el arreglo original que viene de la API, sino que crea uno nuevo. Esto es una buena práctica en JavaScript porque evita errores accidentales en los datos fuente.

Encadenamiento (Chaining): Podemos usar .map() para dar formato y luego .filter() para seleccionar, manteniendo el código limpio y legible.

Gestión de Assets Locales: Se eliminó la dependencia de CDNs externos para la tipografía. Ahora las fuentes se procesan mediante Webpack Asset Modules, garantizando que los archivos de fuente se incluyan en el bundle final (dist/assets/fonts) y se carguen mediante reglas @font-face en SASS.
