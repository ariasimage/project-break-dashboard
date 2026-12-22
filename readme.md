# Dashboard · Project Break 1

Dashboard personal con cuatro herramientas: un reloj digital, el tiempo de mi ciudad, un generador de contraseñas y una lista de links guardados. Cada herramienta funciona en su propia página y también todas juntas en la página principal, sobre un fondo de imágenes que cambia cada 15 segundos.

Es el primer Project Break del bootcamp Full Stack de The Bridge. Vengo de maquetar webs con HTML y CSS, y este es mi primer proyecto en el que JavaScript lleva el peso.

**Ver la web:** https://ariasimage.github.io/project-break-dashboard/

![Captura del dashboard: reloj, el tiempo en Madrid, links guardados y generador de contraseñas](./assets/img/captura.webp)

## Qué incluye

| Parte | Qué hace |
|---|---|
| **Reloj digital** | Hora en formato 24 h y fecha (DD/MM/AAAA) que se actualizan cada segundo, con una frase distinta según el tramo del día. |
| **El tiempo** | Ciudad, estado del clima, icono, temperatura, precipitaciones, humedad y viento, más la previsión hora a hora del día. Los datos vienen de la API de [WeatherAPI](https://www.weatherapi.com/). |
| **Generador de contraseñas** | Crea contraseñas de 12 a 50 caracteres con al menos una mayúscula, una minúscula, un número y un símbolo, en posiciones aleatorias. |
| **Links de interés** | Guarda links con nombre y URL, los abre en una pestaña nueva y permite borrarlos. Se mantienen al recargar gracias a `localStorage`. |
| **Fondos aleatorios** | Diez imágenes que cambian al azar cada 15 segundos en todas las páginas, sin repetir la misma dos veces seguidas. |

## Tecnologías

- **HTML** semántico.
- **CSS** con nomenclatura BEM, enfoque *mobile first* y maquetación con flexbox. Una hoja común (`base.css`) para lo compartido y una hoja propia para cada parte.
- **JavaScript** sin librerías:
  - Manipulación del DOM (`getElementById`, `createElement`, `appendChild`).
  - `setInterval` para el reloj y los fondos, y `Math.random()` para la aleatoriedad.
  - `localStorage` y `JSON` para guardar los links.
  - `fetch` con `async/await` y `try/catch` para la API del tiempo.
  - Validación de formularios (longitud de la contraseña, campos vacíos y formato de URL).
- Imágenes optimizadas en **WebP**.

## Estructura

```
project-break-dashboard/
├── index.html                 ← las cuatro partes juntas
├── digital-clock.html
├── password-generator.html
├── links.html
├── weather.html
├── css/
│   ├── base.css               ← estilos comunes, navegación y widgets
│   ├── index.css
│   ├── digital-clock.css
│   ├── password-generator.css
│   ├── links.css
│   └── weather.css
├── js/
│   ├── background.js          ← fondos aleatorios (se usa en todas las páginas)
│   ├── digital-clock.js
│   ├── password-generator.js
│   ├── links.js
│   └── weather.js
└── assets/
    └── img/                   ← fondos e iconos
```

## Verlo en local

1. Clona el repositorio:
   ```bash
   git clone https://github.com/ariasimage/project-break-dashboard.git
   ```
2. Abre la carpeta en VS Code y lanza `index.html` con la extensión **Live Server**.
3. Para que funcione el tiempo con tu propia cuenta, crea una API key gratuita en [weatherapi.com](https://www.weatherapi.com/) y ponla en `API_KEY`, al principio de `js/weather.js`.

> Al ser una web estática publicada en GitHub Pages, la API key del tiempo queda visible en el código. En un proyecto real se guardaría en un servidor.

---

Proyecto realizado por [ariasimage](https://github.com/ariasimage) en el bootcamp Full Stack de [The Bridge](https://www.thebridge.tech/).
