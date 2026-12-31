# Sistema de diseño de referencia: Brittany Chiang v2

Referencia: https://v2.brittanychiang.com/ · Revisada el 30 de diciembre de 2026.

Este documento describe la página de referencia, no el diseño actual de este repositorio. Se contrastaron capturas en Playwright, estilos calculados y la [hoja CSS original](https://v2.brittanychiang.com/css/main.css). Los nombres de tokens son descriptivos: el CSS consultado usa principalmente valores literales.

## Identidad visual

Portfolio editorial oscuro con tipografía serif prominente, texto claro, fotografías a pantalla completa y acentos turquesa. Adaptar textos, imágenes y marca a la identidad propia; comprobar licencias de tipografías y fotografías antes de reutilizarlas.

## Colores y superficies

| Rol | Valor | Aplicación |
| --- | --- | --- |
| Fondo principal | `#1b1b1b` | Biografía, habilidades, proyectos y paneles de cronología |
| Texto principal | `#f2f2f2` | Títulos, cuerpo y controles |
| Texto secundario | `#cbcbcb` | Descripciones de proyectos y enlaces secundarios |
| Texto tenue | `#777777` | Fechas en pantallas estrechas y etiquetas |
| Acento | `#00b7c7` | Enlaces, bordes, separadores, cronología y foco |
| Acento claro | `#00dded` | Hover y foco de enlaces de empresas |
| Banda de acción | `#00909c` | Franja de enlace a ancho completo; hover `#00b7c7` |
| Superficie auxiliar | `#212121` | Marcadores circulares de cronología |
| Etiqueta | `#333333` | Fondo de tecnologías |
| Línea de formulario | `#707070` | Línea inferior; cambia a turquesa al activar |
| Superposición | `rgba(0, 0, 0, .61)` | Oscurecimiento de fotografías en secciones |
| Pie | `linear-gradient(45deg, #00b7c7 0%, #4d0ce8 100%)` | Fondo del pie |

## Tipografía

Las fuentes se alojan en el propio sitio mediante `@font-face`; se observaron cargadas en el navegador. Fallbacks y tamaños de la página con tamaño base de navegador de 16px:

| Rol | Familia | Tamaño / interlineado | Peso |
| --- | --- | --- | --- |
| Nombre en portada | `Chronicle Display Bold`, Georgia, serif | 72px / normal; 64px a ≤480px | 700 |
| Títulos de sección | `Chronicle Display Bold`, Georgia, serif | 48px / normal | 700 |
| Subtítulo de biografía | Gotham, Helvetica, Arial, sans-serif | 19,2px / 28,8px | 500 |
| Cuerpo biográfico | Whitney, Helvetica, Arial, sans-serif | 18,4px / 27,6px | 400 |
| Cuerpo de cronología | Whitney, Helvetica, Arial, sans-serif | 16px / 24px | 400 |
| Títulos de experiencia | Gotham, Helvetica, Arial, sans-serif | 18px / normal | 700, mayúsculas |
| Etiquetas de tecnología | Gotham, Helvetica, Arial, sans-serif | 10px / normal; tracking 0,5px | 500, mayúsculas |

## Layout y responsive

- Secciones a ancho completo; por defecto tienen altura mínima de `700px`, salvo excepciones como el pie. Contenedores principales: `100px` de padding; a ≤900px, `100px 50px`; a ≤400px, `100px 25px`. Proyectos reduce el padding inferior a `50px`.
- **Portada:** imagen de fondo `cover` centrada, cuerpo de `101vh`, nombre y cargo centrados, indicador inferior a `50px` del borde. Existen imágenes adaptadas a ≤1170, 900, 660 y 480px.
- **Biografía:** texto al 60% y retrato circular al 35%, con ancho máximo de 450px. A ≤900px se apilan; el retrato mide 300px, o 250px a ≤400px.
- **Servicios:** cuadrícula 2 × 2 con divisores semitransparentes de 1px; a ≤660px pasa a una columna y desaparecen los divisores.
- **Habilidades:** grupos en columnas flexibles, con círculos de desarrollo de 100px y otros grupos de iconos y listas. A ≤768px se apilan; los círculos pasan a 80px a ≤480px.
- **Experiencia:** cronología de ancho máximo `1170px`, línea central de `2px` y paneles alternados a izquierda y derecha, cada uno de `45%` de ancho. A ≤1000px la línea pasa a la izquierda y los paneles se apilan a su derecha; marcadores de 50px, o 40px a ≤480px.
- **Proyectos:** lista vertical de composiciones de imágenes, descripción, acciones y etiquetas. El contenedor de imágenes ocupa el 95%: imagen grande al 70%, mediana al 27% y pequeña al 15%, superpuestas. A ≤600px el título y las acciones se apilan.
- **Contacto:** texto centrado con ancho máximo de 440px y formulario centrado de 500px; a ≤600px el formulario ocupa el 90% y a ≤400px el 95%.
- **Navegación:** puntos fijos a la derecha en escritorio; a ≤768px se sustituyen por un menú hamburguesa fijo que abre una capa turquesa `rgba(0,183,199,.95)`.
- **Pie:** altura de 200px con iconos sociales centrados y copyright debajo.

## Componentes y estados

| Elemento | Estilo |
| --- | --- |
| Botón de proyecto | Transparente; borde `2px solid #00b7c7`; radio 3px; texto Gotham 500 en mayúsculas; padding `10px 15px`, reducido a `7px 10px` a ≤660px |
| Botón de contacto | Mismo borde y radio; Gotham 700, 14px; padding `12px 20px 10px` |
| Hover/foco de botones | Fondo `#00b7c7`, texto `#f2f2f2` |
| Banda de acción | Ancho completo, altura mínima 100px, Gotham negrita en mayúsculas con tracking de 1px |
| Panel de cronología | `#1b1b1b`, radio 3px, padding `1.5em`, opacidad .85; hover/foco a 1 |
| Etiqueta tecnológica | Fondo `#333`, texto `#777`, radio 3px, padding `7px 7px 5px` |
| Campo de contacto | Fondo transparente, texto claro, padding `20px 0 10px`; línea inferior de 2px gris y turquesa al activar |
| Separador | Turquesa, `100px × 2px`, margen vertical 30px |

Las capturas superpuestas de proyectos tienen radio 2px y sombra `0 5px 10px rgba(0,0,0,.75)`; la imagen pequeña utiliza `0 5px 5px rgba(0,0,0,.75)`. El retrato y los marcadores de cronología son circulares. No se verificó un estilo específico para controles deshabilitados.

## Reglas de aplicación

1. Mantener el fondo oscuro y el texto claro; reservar el turquesa para interacción y orientación.
2. Jerarquizar las secciones con serif grande y utilizar Gotham en títulos de bloque y controles.
3. Mantener fotos a sangre con una capa oscura para conservar legibilidad.
4. Conservar la cronología alternada en escritorio y una sola columna a ≤1000px.
5. Mantener proyectos como una lista editorial, con capturas superpuestas y sombras discretas.
6. Usar controles de contorno de 2px y radio de 3px, con cambio visible al pasar el cursor o recibir foco.
7. Conservar márgenes amplios: 100px verticales en secciones y márgenes laterales adaptables.

## Referencias y verificación

- [Sitio original](https://v2.brittanychiang.com/) y [CSS original](https://v2.brittanychiang.com/css/main.css).
- [Captura de escritorio](referencia-desktop.png): página completa a 1440 × 900.
- [Captura de móvil](referencia-mobile.png): página completa a 390 × 844. El efecto de desplazamiento de fondos puede producir anomalías de composición en capturas de página completa; contrastar con la vista móvil interactiva.
- Se comprobó en navegador que las fuentes principales cargan y que la hoja CSS responde. La página original muestra un error de contenido mixto en el favicon HTTP; no afecta a los valores descritos.
- Las mediciones representan los elementos y estados revisados, no un inventario exhaustivo de todas las páginas o combinaciones posibles.
