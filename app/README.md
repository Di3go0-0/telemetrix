# Telemetrix

Plataforma de monitoreo inteligente de infraestructura IoT. Soluciones a medida para telecomunicaciones, piscifactorias y cualquier sector que requiera monitoreo en tiempo real.

## Stack

- React 19 + TypeScript 6
- Vite 8
- React Router 7
- Recharts
- CSS Modules

## Requisitos

- [Bun](https://bun.sh/) >= 1.0

## Instalacion

```bash
cd app
bun install
```

## Desarrollo

```bash
bun run dev
```

La app se abre en `http://localhost:5173`

## Build

```bash
bun run build
bun run preview
```

## Despliegue con Docker

Requiere [Docker](https://docs.docker.com/get-docker/) y Docker Compose.

**Levantar:**

```bash
docker compose up -d --build
```

La app queda en `http://localhost:3000`

**Ver logs:**

```bash
docker compose logs -f
```

**Detener:**

```bash
docker compose down
```

**Detener y eliminar imagen:**

```bash
docker compose down --rmi all
```

## Estructura del Proyecto

```
app/src/
  Components/     Componentes reutilizables (Button, Card, StatCard, DataTable, etc.)
  Contexts/       Auth y Theme con Context API
  Data/           Datos mock (usuarios, clientes, telecom, piscifactoria, AI reports)
  Hooks/          Custom hooks (useLocalStorage, useMediaQuery, useLiveValue)
  Layouts/        DashboardLayout y AuthLayout
  Pages/          Paginas organizadas por modulo
    Landing/      Landing page publica
    Login/        Autenticacion
    Admin/        Dashboard admin, clientes, detalle
    Telecom/      Monitoreo de torres con 5 frentes de sensores
    FishFarm/     Monitoreo de piscifactoria + AI Reports
    Subscription/ Gestion de suscripcion del usuario
    Profile/      Perfil de usuario
  Router/         Configuracion de rutas
  Types/          Interfaces TypeScript
  Utils/          Formatters y utilidades
```

## Usuarios de Demo

| Usuario    | Password     | Rol                      |
|------------|-------------|--------------------------|
| admin      | admin123    | Administrador            |
| telecom    | telecom123  | Telecomunicaciones       |
| fishfarm   | fish123     | Piscifactoria (Normal)   |
| premium    | premium123  | Piscifactoria (AI)       |

## Rutas

| Ruta                      | Descripcion                              |
|---------------------------|------------------------------------------|
| `/`                       | Landing page publica                     |
| `/login`                  | Inicio de sesion                         |
| `/app/admin`              | Dashboard admin con KPIs ejecutivos      |
| `/app/admin/clients`      | Lista de clientes                        |
| `/app/admin/clients/:id`  | Detalle del cliente + monitoreo          |
| `/app/telecom`            | Monitoreo de infraestructura telecom     |
| `/app/telecom/tower/:id`  | Detalle de torre con sensores en vivo    |
| `/app/telecom/maintenance`| Tabla de mantenimiento                   |
| `/app/fishfarm`           | Monitoreo de piscifactoria               |
| `/app/fishfarm/pond/:id`  | Detalle de estanque                      |
| `/app/fishfarm/ai-reports`| Reportes AI (solo plan AI)               |
| `/app/subscription`       | Gestion de suscripcion                   |
| `/app/profile`            | Perfil de usuario                        |

## Planes

| Plan   | Precio Mensual (desde) | Incluye                                          |
|--------|------------------------|--------------------------------------------------|
| Normal | $3.800.000 COP         | Monitoreo 24/7, alertas, dashboard, historial     |
| AI     | $4.500.000 COP         | Todo Normal + reportes AI, predicciones, soporte 24/7 |

## Monitoreo Telecom - 5 Frentes

1. **Ambiente** - Temperatura, humedad, deteccion de humo e inundacion
2. **Energia** - Voltaje, corriente, consumo, bateria, combustible, fallas electricas
3. **Estructura** - Vibracion, inclinacion, tension
4. **Seguridad** - Apertura de puertas, movimiento, intrusion, registro de accesos
5. **Estado de Equipos** - Antenas, router (CPU, memoria, temperatura), latencia, packet loss

## Monitoreo Piscifactoria

- Calidad del agua: temperatura, oxigeno, pH, turbidez, amoniaco, salinidad
- Stock por estanque con indicadores de ocupacion
- Alertas por parametros fuera de rango
- Plan AI: reportes mensuales con recomendaciones, analisis de recursos y predicciones
