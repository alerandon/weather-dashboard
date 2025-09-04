# Weather Dashboard

Este es un proyecto de un dashboard meteorológico construido con Next.js. Permite a los usuarios visualizar datos meteorológicos históricos y actuales de una manera intuitiva y gráfica.

## Índice

1.  [Descripción del Proyecto](#descripción-del-proyecto)
2.  [Tecnologías Utilizadas](#tecnologías-utilizadas)
3.  [Estructura del Proyecto](#estructura-del-proyecto)
4.  [Fuente de Datos (API)](#fuente-de-datos-api)
5.  [Instrucciones de Montaje](#instrucciones-de-montaje)
6.  [Variables de Entorno](#variables-de-entorno)
7.  [Transformaciones de Datos](#transformaciones-de-datos)
8.  [Decisiones de Diseño y Trade-offs](#decisiones-de-diseño-y-trade-offs)
9.  [Uso de IA en el Proyecto](#uso-de-ia-en-el-proyecto)

## Descripción del Proyecto

El Weather Dashboard es una aplicación web que ofrece una interfaz interactiva para consultar y analizar datos meteorológicos. Los usuarios pueden filtrar la información por diferentes criterios y ver los resultados en tarjetas de datos, gráficos de barras y tendencias.

## Tecnologías Utilizadas

-   **Lenguaje:** TypeScript
-   **Framework:** Next.js (con App Router)
-   **Estilos:** Tailwind CSS
-   **Gráficos:** Chart.js
-   **Linting y Formateo:** Biome

## Estructura del Proyecto

El proyecto sigue la estructura recomendada para aplicaciones Next.js con el App Router:

```
/
├── public/           # Archivos estáticos
├── src/
│   ├── app/          # Páginas y layouts de la aplicación
│   │   ├── api/      # Endpoints de la API (Route Handlers)
│   │   └── ...
│   ├── components/   # Componentes reutilizables de React
│   │   ├── charts/   # Componentes de gráficos
│   │   ├── dashboard/# Componentes específicos del dashboard
│   │   └── ui/       # Componentes genéricos de UI
│   ├── hooks/        # Hooks personalizados de React
│   ├── services/     # Lógica de negocio y servicios
│   ├── types/        # Definiciones de tipos de TypeScript
│   └── utils/        # Funciones de utilidad
├── .env.local        # Archivo para variables de entorno (no versionado)
├── next.config.ts    # Configuración de Next.js
└── tsconfig.json     # Configuración de TypeScript
```

## Fuente de Datos (API)

-   **API Elegida:** [Visual Crossing - Timeline Weather API](https://www.visualcrossing.com/resources/documentation/weather-api/timeline-weather-api/)
-   **Endpoint Interno:** `/api/weather`

La aplicación utiliza un Route Handler de Next.js en `/api/weather` que actúa como un proxy para la API de Visual Crossing. Esto permite ocultar la clave de la API del lado del cliente y manejar la lógica de obtención de datos en el servidor.

## Instrucciones de Montaje

Sigue estos pasos para levantar el proyecto en un entorno de desarrollo.

### Requisitos Técnicos

-   Node.js (versión 20.x o superior recomendada)
-   npm, yarn, pnpm o bun

### Pasos

1.  **Clonar el repositorio:**
    ```bash
    git clone https://github.com/alerandon/weather-dashboard.git
    cd weather-dashboard
    ```

2.  **Instalar dependencias:**
    ```bash
    npm install
    ```

3.  **Configurar variables de entorno:**
    Crea un archivo `.env.local` en la raíz del proyecto. Consulta la sección [Variables de Entorno](#variables-de-entorno) para más detalles.

4.  **Ejecutar el servidor de desarrollo:**
    ```bash
    npm run dev
    ```

5.  Abre [http://localhost:3000](http://localhost:3000) en tu navegador para ver el resultado.

## Variables de Entorno

Para que la aplicación funcione correctamente, necesitas crear un archivo `.env.local` en la raíz del proyecto y añadir las siguientes variables:

```
NEXT_PUBLIC_VISUAL_CROSSING_API_KEY="TU_API_KEY_DE_VISUAL_CROSSING"
```

-   `NEXT_PUBLIC_VISUAL_CROSSING_API_KEY`: Tu clave de API obtenida de Visual Crossing.

## Transformaciones de Datos

En el backend, se realizan varias transformaciones sobre los datos brutos obtenidos de la API para prepararlos para la visualización:

-   **Agregación temporal:** Los datos se pueden agrupar por día, semana o mes para mostrar tendencias a lo largo del tiempo.
-   **Cálculos de tasa:** Se calculan métricas derivadas, como ratios (ej. `a/b`) o porcentajes de cambio, para ofrecer insights más profundos.
-   **Top-N por una métrica:** Se identifican y clasifican los N registros más altos según una métrica específica (por ejemplo, los 5 días con la temperatura más alta).

## Decisiones de Diseño y Trade-offs

1. Se ha decidido manejar Visual Crossing para el consumo de API, dado a que su limite gratuito es bastante generoso en comparación a otras alternativas.
2. Se usa biome.js para el formateo, siendo más efectivo y simple de manejar que el combo de **ESLint + Prettier**, hasta ahora a nivel personal no he conseguido configurar el formateo automático a la hora de guardar como lo hacía con Prettier, pero es una nueva opción bastante prometedora.
3. Se decidio manejar el uso de las rutas API dentro de Next.js debido a la simpleza de esta implementación, más para lo que se necesitaba realizar. En un caso de uso real tendría sus limitaciones, frente a un backend propio como Express por ejemplo.

## Uso de IA en el Proyecto

1. Manejo de errores del endpoint `/api/weather`
2. Vista del dashboard con su UI/UX y manejo de data
3. Generación del archivo `README.md`
