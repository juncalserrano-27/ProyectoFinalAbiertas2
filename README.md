# AutoElite - Concesionaria Premium UMAD

## Descripción

Sitio web oficial de **AutoElite**, una concesionaria de autos de lujo y deportivos desarrollada como proyecto final de la Universidad Madero (UMAD). Se trata de una aplicación web interactiva construida con React que permite explorar el catálogo de vehículos disponibles, consultar el detalle de cada auto, gestionar el inventario desde un panel de administración y contactar a la concesionaria.

## Integrantes del Proyecto

- Yeymar Jassyel Sánchez Herrera
- Pablo Farid Montoro Araujo
- Juncal Serrano
- Diego Sánchez

## Características Principales

- **Página de Inicio:** Hero con estadísticas del catálogo, sección de autos destacados y tarjetas de beneficios (calidad premium, servicio técnico, financiación, garantía)
- **Catálogo de Autos:**
  - Listado completo de vehículos con tarjetas interactivas
  - Buscador por marca o modelo en tiempo real
  - Precio formateado en USD
  - Acceso al detalle de cada vehículo
- **Detalle de Auto:** Información completa del vehículo (marca, modelo, año, precio, descripción), imagen y botón para regresar al catálogo
- **Panel de Administración:**
  - Alta, edición y eliminación de vehículos
  - Formulario completo con validación
  - Modal de confirmación para eliminaciones
  - Tabla de inventario con vista de todos los vehículos
- **Contacto:** Formulario de consulta con nombre, email, teléfono y mensaje; información de la concesionaria y marcas disponibles
- **Diseño Responsivo:** Optimizado para dispositivos móviles y de escritorio
- **Persistencia de datos:** El inventario se guarda automáticamente en `localStorage`

## Estructura del Proyecto

```
react-umad-template/
├── src/
│   ├── components/
│   │   ├── Button/           # Botón reutilizable con variantes
│   │   ├── CarCard/          # Tarjeta individual de auto
│   │   ├── CarForm/          # Formulario de alta/edición de autos
│   │   ├── CarList/          # Lista de autos
│   │   ├── Footer/           # Pie de página
│   │   ├── Header/           # Encabezado de sección
│   │   ├── Input/            # Input reutilizable con label
│   │   ├── Modal/            # Modal de confirmación
│   │   ├── Navbar/           # Barra de navegación
│   │   └── SearchBar/        # Barra de búsqueda
│   ├── context/
│   │   └── CarsContext.jsx   # Context global de autos (CRUD + localStorage)
│   ├── data/
│   │   └── initialCars.js    # Datos iniciales del catálogo
│   ├── layouts/
│   │   └── MainLayout.jsx    # Layout principal con Navbar y Footer
│   ├── pages/
│   │   ├── Home.jsx          # Página de inicio
│   │   ├── Autos.jsx         # Catálogo de autos con filtros
│   │   ├── DetalleAuto.jsx   # Detalle de un auto
│   │   ├── Marcas.jsx        # Fabricantes — consume API NHTSA (fetch)
│   │   ├── Admin.jsx         # Panel de administración
│   │   └── Contacto.jsx      # Página de contacto
│   ├── router/
│   │   └── AppRouter.jsx     # Definición de rutas con React Router
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── package.json
└── README.md
```

## Cómo Usar

### Requisitos

- Node.js 18 o superior
- npm 9 o superior

### Instalación y Ejecución

**Clonar el repositorio:**

```bash
git clone <URL-del-repositorio>
cd ProyectoFinal/react-umad-template
```

**Instalar dependencias:**

```bash
npm install
```

**Iniciar el servidor de desarrollo:**

```bash
npm run dev
```

Luego acceder a `http://localhost:5173` en el navegador.

**Generar build de producción:**

```bash
npm run build
```

### Navegación del Sitio

| Ruta | Descripción |
|------|-------------|
| `/` | Página de inicio con autos destacados |
| `/autos` | Catálogo completo con filtros |
| `/autos/:id` | Detalle de un vehículo específico |
| `/marcas` | Fabricantes del mundo — consume API pública de la NHTSA |
| `/admin` | Panel de administración del inventario |
| `/contacto` | Formulario de contacto e información |

## Tecnologías Utilizadas

| Tecnología | Versión | Uso |
|------------|---------|-----|
| React | 19 | Librería principal de UI |
| Vite | 8 | Bundler y servidor de desarrollo |
| React Router DOM | 7 | Navegación entre páginas (SPA) |
| Heroicons/React | 2 | Iconografía |
| CSS3 | — | Estilos, animaciones y diseño responsivo |
| LocalStorage | — | Persistencia del inventario en el navegador |

## Funcionalidades del Código

### Context (`CarsContext.jsx`)

Maneja el estado global de los autos mediante React Context:

- `cars` — lista de vehículos del catálogo
- `addCar(carData)` — agrega un auto nuevo con ID generado por timestamp
- `updateCar(id, carData)` — actualiza los datos de un auto existente
- `deleteCar(id)` — elimina un auto del inventario
- Sincronización automática con `localStorage` a través de `useEffect`

### Datos Iniciales (`initialCars.js`)

Contiene el catálogo inicial de 8 vehículos premium:
Ferrari 488 GTB, Porsche 911 Carrera S, BMW M3 Competition, Mercedes-Benz AMG GT 63, Lamborghini Huracán EVO, Ford Mustang Shelby GT500, Audi RS6 Avant, Toyota GR Supra.

### Router (`AppRouter.jsx`)

Rutas anidadas bajo `MainLayout` usando `BrowserRouter` de React Router v7.

## Información de la Concesionaria

| Propiedad | Valor |
|-----------|-------|
| Nombre | AutoElite Concesionaria |
| Universidad | Universidad Madero (UMAD) |
| Dirección | Av. del Libertador 1234, Buenos Aires |
| Email | info@autoelite.com |
| Horario | Lun–Vie 9:00–18:00 · Sáb 9:00–14:00 |
| Eslogan | "Calidad garantizada, financiación disponible" |

## Requisitos técnicos cubiertos

| Requisito | Dónde |
|---|---|
| React + Vite | Configuración base |
| SPA con React Router DOM | `AppRouter.jsx` — 6 rutas |
| Mínimo 5 páginas funcionales | Home, Autos, DetalleAuto, Marcas, Admin, Contacto |
| Mínimo 10 componentes reutilizables | Navbar, Footer, Header, Button, Input, SearchBar, CarCard, CarList, CarForm, Modal |
| `useState` | Autos, Admin, Contacto, Marcas, CarsContext |
| `useEffect` | CarsContext (localStorage), Marcas (fetch) |
| `fetch` a API externa | `Marcas.jsx` → `vpic.nhtsa.dot.gov` |
| Datos mostrados visualmente | Grilla de fabricantes con búsqueda en tiempo real |
| `.map()` | CarList, Autos, Admin, Home, Contacto, Marcas |

## Objetivos del Proyecto

- Implementar una SPA completa con React y React Router
- Aplicar el patrón de estado global con React Context API
- Practicar persistencia de datos en el cliente con `localStorage`
- Construir una interfaz moderna y responsiva sin librerías de UI externas
- Desarrollar un CRUD funcional desde el panel de administración
- Consumir una API externa real y mostrar los datos dinámicamente

## Notas de Desarrollo

- El proyecto utiliza React 19 con el nuevo compilador de JSX y Vite 8 como bundler
- El enrutamiento es del lado del cliente (SPA); no requiere backend
- Los datos se persisten en `localStorage` bajo la clave `autoelite_cars`
- Se utilizó CSS módular por componente para evitar colisiones de estilos

## Control de Versiones

- Sistema: Git
- Rama principal: `main`

## Licencia y Derechos

© 2026 AutoElite - Universidad Madero (UMAD). Todos los derechos reservados.

Desarrollado por estudiantes de la carrera de Ingeniería en Software como proyecto final del Tercer Parcial de la materia Plataformas Abiertas 2.

## Contacto

Para más información sobre el proyecto, contactar al equipo de desarrollo a través de la Universidad Madero (UMAD).

---

**Última actualización:** abril de 2026
