# RouterHub

Cuatro mini aplicaciones construidas con React Router, cada una centrada en
un patrón de navegación distinto:

- **/blog** — rutas dinámicas (`/blog/articulos/:id`) y una sección de
  administración protegida por una comprobación de sesión.
- **/tienda** — catálogo con detalle de producto por id y un carrito que
  vive en el layout de la sección (`useOutletContext`), así que persiste
  al moverte entre rutas.
- **/dashboard** — ruta protegida a nivel de layout (`RutaProtegida`) con
  menú lateral y rutas anidadas (`Outlet`).
- **/reserva** — asistente de cuatro pasos que guarda su progreso en
  `localStorage` y redirige (`<Navigate />`) si intentas saltarte un paso.

La barra superior incluye una URL simulada (`UrlBar.jsx`) que refleja la
ruta activa en tiempo real usando `useLocation`.

## Estructura

```
routerhub/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx          ← BrowserRouter
    ├── App.jsx           ← tabla de rutas + nav superior
    ├── App.css
    ├── index.css         ← tokens de diseño
    ├── components/
    │   ├── UrlBar.jsx / .css
    │   └── NotFound.jsx / .css
    └── pages/
        ├── Home.jsx / .css
        ├── blog/          (BlogLayout, BlogInicio, BlogArticulos, ...)
        ├── tienda/        (TiendaLayout, TiendaProductos, ...)
        ├── dashboard/     (DashboardLayout, RutaProtegida, SesionContext, ...)
        └── reserva/       (ReservaLayout, ReservaDestino, ...)
```

## Cómo correrlo

Requiere Node.js 18+.

```bash
npm install
npm run dev
```

Abre la URL que muestra la terminal (por defecto `http://localhost:5173`).
