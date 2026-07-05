# GRIS & CO. - Trabajo Final Front-End JS

Este proyecto es una tienda online demostrativa de moda masculina moderna creada para una entrega final de Front-End JS. Incluye estructura semantica HTML, estilos responsivos, productos cargados desde una API REST, carrito dinamico con persistencia en localStorage y formulario de contacto con validacion mediante JavaScript.

## Funcionalidades

- Navegacion interna entre Inicio, Productos, Resenas, Contacto y Carrito.
- Productos obtenidos con fetch desde DummyJSON.
- Tarjetas de producto con imagen, titulo, descripcion y precio.
- Boton para cargar mas productos desde distintas categorias masculinas de la API.
- Carrito en pagina aparte con agregado, edicion de cantidades, eliminacion de productos y total dinamico.
- Compra por WhatsApp con mensaje generado automaticamente desde los productos del carrito.
- Persistencia del carrito en localStorage.
- Formulario de contacto preparado para Formspree.
- Diseno responsivo con Flexbox, Grid y Media Queries.
- SEO basico y buenas practicas de accesibilidad.

## Formspree

El formulario usa Formspree desde el atributo `action` de `index.html`. Para usar otro formulario, reemplazar esa URL por el endpoint correspondiente de Formspree.

## WhatsApp

El boton de compra abre WhatsApp con el resumen del carrito. Si queres que el mensaje vaya directo a un numero especifico, completar la constante `WHATSAPP_NUMBER` en `js/carrito.js` con el numero en formato internacional, sin espacios ni signos.

## Estructura

- `css/asdf.css`: archivo auxiliar vacio, conservado por estructura de cursada.
- `css/base.css`: variables, reset, tipografias y estilos generales.
- `css/style.css`: header, navegacion, secciones, botones, productos, resenas, video, carrito y formulario.
- `css/footer.css`: estilos del footer.
- `js/app.js`: archivo auxiliar vacio, conservado por estructura de cursada.
- `js/carrito.js`: productos, fetch, carrito, localStorage, WhatsApp y validacion del formulario.
- `js/main.js`: archivo auxiliar vacio, conservado por estructura de cursada.
- `js/persona.js`: archivo auxiliar vacio, conservado por estructura de cursada.

## Publicacion

Para entregar el proyecto, subir la carpeta a un hosting gratuito como Netlify o GitHub Pages y compartir la URL publica del sitio.
