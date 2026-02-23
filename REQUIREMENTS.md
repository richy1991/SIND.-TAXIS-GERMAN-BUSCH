# Requerimientos del Proyecto

## Requisitos Previos

- **Node.js**: Versión 20.x o superior
- **npm**: Versión 10.x o superior

## Instalación

1. Clonar o descargar el proyecto
2. Instalar dependencias:
   ```bash
   npm install
   ```

3. (Opcional) Configurar variables de entorno:
   ```bash
   cp .env.example .env
   ```

## Scripts Disponibles

| Comando | Descripción |
|---------|-------------|
| `npm run dev` | Inicia el servidor de desarrollo en modo hot-reload |
| `npm run build` | Compila el proyecto para producción |
| `npm run preview` | Vista previa de la build de producción |
| `npm run lint` | Ejecuta ESLint para análisis de código |

## Dependencias Principales

### Runtime
- **React** 19.2.0 - Framework de UI
- **React DOM** 19.2.0 - Renderizado en el navegador
- **TypeScript** 5.9.3 - Tipado estático
- **Vite** 7.2.4 - Build tool y dev server
- **Tailwind CSS** 3.4.19 - Framework de estilos
- **Framer Motion** 11.15.0 - Animaciones
- **Radix UI** - Componentes de UI accesibles
- **Lucide React** 0.56.0 - Íconos
- **React Hook Form** 7.70.0 - Manejo de formularios
- **Zod** 4.3.5 - Validación de esquemas
- **Class Variance Authority** 0.7.1 - Variants de clases
- **clsx** 2.1.1 - Utilidad para clases CSS
- **tailwind-merge** 3.4.0 - Fusión de clases Tailwind

### Desarrollo
- **ESLint** 9.39.1 - Linter de código
- **@types/react** 19.2.5 - Tipos de React
- **@types/node** 24.10.1 - Tipos de Node.js
- **Autoprefixer** 10.4.23 - PostCSS plugin
- **PostCSS** 8.5.6 - Procesamiento de CSS

## Estructura del Proyecto

```
app/
├── src/
│   ├── components/
│   │   └── ui/          # Componentes shadcn/ui
│   ├── hooks/           # Custom hooks
│   ├── lib/             # Utilidades
│   ├── App.tsx          # Componente principal
│   ├── main.tsx         # Punto de entrada
│   └── index.css        # Estilos globales
├── public/              # Assets estáticos
├── index.html           # HTML principal
├── package.json         # Dependencias y scripts
├── tsconfig.json        # Configuración de TypeScript
├── vite.config.ts       # Configuración de Vite
├── tailwind.config.js   # Configuración de Tailwind
└── postcss.config.js    # Configuración de PostCSS
```

## Notas Adicionales

- El proyecto usa **ES Modules** (`"type": "module"` en package.json)
- Configurado con **alias** `@/*` apuntando a `./src/*`
- **shadcn/ui** configurado con tema personalizado (colores azul marino y dorado)
- **Scroll suave** habilitado en HTML
- **Animaciones de fondo** personalizadas en CSS
