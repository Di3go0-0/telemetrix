# Telemetrix

Plataforma de monitoreo inteligente de infraestructura IoT con inteligencia artificial. Enfocada en telecomunicaciones y piscifactorias, con arquitectura extensible a cualquier sector.

## Que es Telemetrix

Telemetrix instala sensores IoT en la infraestructura del cliente y provee una plataforma web para:
- Monitoreo en tiempo real 24/7
- Alertas inteligentes y notificaciones
- Mantenimiento predictivo de sensores
- Mantenimiento de instalaciones (Plan Plus)
- Reportes con inteligencia artificial (Add-on AI)
- Gestion de tecnicos y ordenes de trabajo

## Stack Tecnologico

- **Frontend:** React 19 + TypeScript + Vite
- **Charts:** Recharts
- **PDF Export:** jsPDF
- **Estilos:** CSS Modules + CSS Variables (dark/light mode)
- **Routing:** React Router 7
- **Deploy:** Docker + Nginx

## Inicio Rapido

```bash
# Desarrollo
cd app
bun install    # o npm install
bun run dev    # o npm run dev
```

```bash
# Docker
docker compose up --build
# Acceder en http://localhost:3000
```

## Usuarios de Prueba

| Usuario    | Contrasena   | Rol                  |
|------------|-------------|----------------------|
| admin      | admin123    | Administrador        |
| telecom    | telecom123  | Telecomunicaciones   |
| fishfarm   | fish123     | Piscifactoria        |
| premium    | premium123  | Piscifactoria AI     |
| tecnico    | tecnico123  | Tecnico Telemetrix   |

## Estructura del Proyecto

```
telemetrix/
  app/
    src/
      Components/     # Componentes reutilizables (Card, StatCard, AlertBadge, etc.)
      Contexts/       # Auth + Theme providers
      Data/           # Mock data + pricing.json
      Hooks/          # Custom hooks
      Layouts/        # Dashboard + Auth layouts
      Pages/
        Admin/        # Dashboard, Empresas, Tecnicos, ClientDetail
        Telecom/      # Dashboard, AntennaDetail, Maintenance
        FishFarm/     # Dashboard, PondDetail, AIReports
        Technician/   # Dashboard de ordenes de trabajo
        ROIReports/   # Retorno de inversion
        MaintenanceLog/ # Facturacion y mantenimiento
        Subscription/ # Mi Plan
        Profile/      # Perfil de usuario
        Landing/      # Pagina publica
        Login/        # Autenticacion
      Router/         # Configuracion de rutas
      Types/          # TypeScript types
      Utils/          # Formatters (currency, dates, etc.)
    public/           # Favicon, assets estaticos
  Dockerfile          # Build multi-stage (bun + nginx)
  docker-compose.yml  # Orquestacion
```

## Modelo de Negocio y Planes

Los precios se configuran en `app/src/Data/pricing.json`:

| Concepto             | Precio/sitio/mes |
|----------------------|-----------------|
| Plan Basico          | $350.000 COP    |
| Plan Plus            | $580.000 COP    |
| Add-on AI            | $200.000 COP    |
| Instalacion (year 1) | $100.000 COP/mes (12 cuotas de $1.200.000/sitio) |

### Planes

- **Basico:** Monitoreo 24/7 + mantenimiento de sensores Telemetrix
- **Plus:** Basico + mantenimiento de instalaciones del cliente (torres, estanques) con tecnicos dedicados
- **AI (Add-on):** Compatible con Basico o Plus. Reportes AI mensuales, predicciones y recomendaciones

### Contrato

- Contrato anual
- Primer year: plataforma + cuota de instalacion (12 meses)
- Segundo year en adelante: solo plataforma

## Roles y Funcionalidades

### Admin (Telemetrix)
- Dashboard con MRR/ARR, revenue por plan, rentabilidad bruto/neto
- Gestion de empresas (crear, ver detalle, filtrar por sector)
- Gestion de tecnicos (crear, asignar ordenes de trabajo)
- Facturacion global (facturas, mantenimientos, cobros)
- ROI global con filtros por sector y cliente
- Alertas, sensores, infraestructura

### Telecom / Piscifactoria (Clientes)
- Dashboard de monitoreo en tiempo real
- Detalle de torres/estanques con sensores
- Alertas y notificaciones
- ROI (retorno de inversion)
- Mi Plan (suscripcion, sitios, upgrade)
- Facturacion de mantenimiento (Plan Plus)
- AI Reports (Add-on AI, solo piscifactoria premium)

### Tecnico (Telemetrix)
- Dashboard de ordenes de trabajo
- Filtros por estado, tipo, cliente
- Detalle de cada orden con ubicacion y prioridad
- Perfil con zona y especialidad

## Configuracion de Precios

Para cambiar precios, editar `app/src/Data/pricing.json`. Los cambios se reflejan automaticamente en:
- Landing page (seccion de planes)
- Mi Plan (costos del cliente)
- Gestion de Empresas (formulario de nueva empresa)
- Admin Dashboard (revenue y rentabilidad)
- Facturacion (facturas calculadas)

## Dark Mode

La app soporta dark mode automaticamente via `prefers-color-scheme` y toggle manual en el header.

## Responsive

Breakpoints: 1024px (tablet), 768px (tablet small), 640px (mobile). Todas las paginas se adaptan.
