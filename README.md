# Cards & Cards Backend API

Sistema de backend para un juego de cartas al estilo Magic o Yu-Gi-Oh, construido con Node.js, Express, TypeScript y Supabase.

## 🚀 Características

- **API REST completa** con TypeScript
- **Base de datos PostgreSQL** gestionada por Supabase
- **Validación de datos** con express-validator
- **Seguridad** con Helmet y CORS
- **Tablas relacionales**: Cartas, Ciudades, Tipos de Cartas

## 📋 Requisitos Previos

- Node.js (v18 o superior)
- npm o yarn
- Cuenta en [Supabase](https://supabase.com)

## 🛠️ Configuración

### 1. Clonar el repositorio e instalar dependencias

```bash
npm install
```

### 2. Configurar Supabase

1. Crea un proyecto en [Supabase](https://supabase.com)
2. Ve a **Settings > API** y copia:
   - Project URL
   - Anon/Public Key
   - Service Role Key (opcional, para operaciones administrativas)

### 3. Configurar variables de entorno

Crea un archivo `.env` en la raíz del proyecto:

```bash
cp .env.example .env
```

Edita el archivo `.env` con tus credenciales de Supabase:

```env
PORT=3000
NODE_ENV=development

SUPABASE_URL=https://tu-proyecto.supabase.co
SUPABASE_ANON_KEY=tu-anon-key-aqui
SUPABASE_SERVICE_ROLE_KEY=tu-service-role-key-aqui
```

### 4. Crear las tablas en Supabase

1. Ve a tu proyecto de Supabase
2. Abre el **SQL Editor**
3. Copia y ejecuta el contenido del archivo `database/schema.sql`

Esto creará:
- Tabla `cities` (ciudades de origen)
- Tabla `card_types` (tipos de cartas: fuego, agua, tierra, etc.)
- Tabla `cards` (cartas del juego)
- Datos de ejemplo

## 🏃 Ejecutar el proyecto

### Modo desarrollo (con hot reload)

```bash
npm run dev
```

### Compilar y ejecutar en producción

```bash
npm run build
npm start
```

El servidor estará disponible en: `http://localhost:3000`

## 📚 API Endpoints

### Cartas

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/api/cards` | Obtener todas las cartas |
| GET | `/api/cards/:id` | Obtener una carta por ID |
| POST | `/api/cards` | Crear una nueva carta |
| PUT | `/api/cards/:id` | Actualizar una carta |
| DELETE | `/api/cards/:id` | Eliminar una carta |
| GET | `/api/cards/filter/type/:typeId` | Filtrar por tipo |
| GET | `/api/cards/filter/city/:cityId` | Filtrar por ciudad |
| GET | `/api/cards/filter/power/:min/:max` | Filtrar por rango de poder |

### Ciudades

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/api/cities` | Obtener todas las ciudades |
| GET | `/api/cities/:id` | Obtener una ciudad por ID |
| POST | `/api/cities` | Crear una nueva ciudad |
| PUT | `/api/cities/:id` | Actualizar una ciudad |
| DELETE | `/api/cities/:id` | Eliminar una ciudad |

### Tipos de Cartas

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/api/card-types` | Obtener todos los tipos |
| GET | `/api/card-types/:id` | Obtener un tipo por ID |
| POST | `/api/card-types` | Crear un nuevo tipo |
| PUT | `/api/card-types/:id` | Actualizar un tipo |
| DELETE | `/api/card-types/:id` | Eliminar un tipo |

## 📝 Ejemplos de uso

### Crear una nueva carta

```bash
POST /api/cards
Content-Type: application/json

{
  "name": "Dragón de Hielo",
  "card_type_id": 2,
  "power_level": 8500,
  "city_id": 1,
  "image_url": "https://example.com/ice-dragon.jpg",
  "description": "Un dragón legendario que domina el hielo"
}
```

### Obtener todas las cartas

```bash
GET /api/cards
```

Respuesta:
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "Dragón de Fuego",
      "power_level": 8500,
      "image_url": "https://example.com/dragon-fire.jpg",
      "card_type": {
        "id": 1,
        "name": "Fuego",
        "element": "fire"
      },
      "city": {
        "id": 1,
        "name": "Nueva York"
      }
    }
  ]
}
```

## 🗂️ Estructura del proyecto

```
cards-and-cards-backend/
├── database/
│   └── schema.sql          # Schema de la base de datos
├── src/
│   ├── config/
│   │   └── database.ts     # Configuración de Supabase
│   ├── controllers/
│   │   ├── cardController.ts
│   │   ├── cityController.ts
│   │   └── cardTypeController.ts
│   ├── models/
│   │   └── types.ts        # Tipos TypeScript
│   ├── routes/
│   │   ├── cardRoutes.ts
│   │   ├── cityRoutes.ts
│   │   └── cardTypeRoutes.ts
│   └── server.ts           # Punto de entrada
├── .env.example
├── .gitignore
├── package.json
├── tsconfig.json
└── README.md
```

## 🔒 Seguridad

- **Helmet**: Protección de headers HTTP
- **CORS**: Control de acceso desde otros dominios
- **Validación**: Validación de datos de entrada
- **Variables de entorno**: Credenciales protegidas

## 🛠️ Tecnologías

- **Node.js** - Runtime
- **Express** - Framework web
- **TypeScript** - Tipado estático
- **Supabase** - Base de datos PostgreSQL
- **express-validator** - Validación
- **Helmet** - Seguridad
- **Morgan** - Logging

## 📦 Scripts disponibles

```bash
npm run dev      # Modo desarrollo con hot reload
npm run build    # Compilar TypeScript a JavaScript
npm start        # Ejecutar versión compilada
npm run lint     # Ejecutar ESLint
npm run format   # Formatear código con Prettier
```

## 🤝 Contribuir

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

ISC

## 📧 Contacto

Cards & Cards - Backend API v1.0.0

---

Desarrollado por Jeancmn para el proyecto Cards & Cards
