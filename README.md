# Espacio Colinas · Barbería

Sitio de una sola página para Espacio Colinas, barbería en Colinas del Norte, Ciudad Juárez.
HTML, CSS y JavaScript estáticos, publicado en Vercel (https://www.espaciocolinas.com).

## Concepto: Cerro y sol

El día de la barbería es el día del sol sobre los cerros de Juárez. El sol del logo se acomoda
en su arco según la hora real en Ciudad Juárez y el horario de la barbería, sale de detrás de
los cerros al cargar y se mete al hacer scroll. El pie de página es de noche y dice cuándo
volvemos a abrir. Detalles del sistema en [DESIGN.md](DESIGN.md); datos del negocio en
[PRODUCT.md](PRODUCT.md).

## Estructura

```
index.html          la página
404.html            página no encontrada (de noche)
css/site.css        tokens, componentes y responsive
js/site.js          motor de movimiento: scroll suave, revelados y el sol
js/vendor/          GSAP 3.15 (ScrollTrigger, SplitText) y Lenis 1.3, sin build
fonts/              Sorts Mill Goudy (títulos), Yanone Kaffeesatz (subtítulos), Schibsted Grotesk (texto)
assets/img/         fotos comprimidas, logo, sol, favicon, og.jpg
favicon.svg, robots.txt, sitemap.xml, vercel.json
```

## Editar

- Precios, textos y enlaces de WhatsApp: `index.html` (sección `#precios`). Si cambia un
  precio, cámbialo también en el JSON-LD del `<head>` y en el mensaje del enlace.
- Horario: `index.html` y la tabla `HOURS` al inicio de `js/site.js` (minutos desde medianoche).
- Fotos: reemplaza los archivos en `assets/img/` con el mismo nombre y proporción.
  La foto del inicio (`hero.jpg`, `hero-900.jpg`, `hero-m.jpg`) es de muestra (CC0, Wikimedia Commons):
  hay que sustituirla por una foto propia de la barbería antes de publicar.
- Para ver el cielo a otra hora: `http://127.0.0.1:4400/?hora=18:30` (opcional `&dia=0` para domingo).

## Ver en local

Las rutas empiezan en `/`, así que hay que servir la carpeta (no abrir el archivo):

```bash
npx serve .            # o cualquier servidor estático
```

## Publicar

Vercel publica la rama `main` como sitio estático; no hay paso de build.

## Fotos

Todas las fotos son del local (originales en `assets/newfotosv1/`, versiones web en `assets/img/`, sin datos GPS).

- Portada: `hero.jpg`, `hero-900.jpg` (escritorio) y `hero-m.jpg` (teléfono), recortadas para que se vean las estaciones y las sillas.
- Cortes: `corte-*.jpg` (1000 px) y `corte-*-600.jpg`. La cuadrícula es de 4 columnas: agrega fotos de 4 en 4. Fotos de menores solo con permiso escrito de sus papás.
- El lugar: `lugar-pasillo.jpg`, `lugar-frasco.jpg`, `lugar-silla.jpg`.
- Cómo llegar: `fachada.jpg`.

Pendiente: un retrato por barbero y su nombre. La sección "Quién te corta" está comentada en `index.html` hasta tenerlos.
