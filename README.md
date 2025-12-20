## Description

[Nest](https://github.com/nestjs/nest) framework TypeScript starter repository.

# weather-nestjs-backend

Proyecto ejemplo en NestJS que expone un endpoint para consultar el clima. Implementa una arquitectura tipo "Ports & Adapters" (hexagonal) con capas separadas: `presentation`, `application` e `infraestructure`.

## Qué hace

La API ofrece un endpoint HTTP GET `/api/v1/weather?city=<ciudad>` que devuelve un DTO con los datos de clima. La llamada real al servicio externo se delega a un adaptador (`WeatherApiAdapter`) que implementa el puerto `WEATHER_API_PORT`.

## Arquitectura

- Presentation: controladores y DTOs (exposición HTTP).
- Application: lógica de dominio / servicios, puertos (interfaces) y modelos.
- Infraestructure: adaptadores (implementaciones concretas, p. ej. llamadas HTTP a APIs externas).

Esta separación permite probar la lógica de negocio sin dependencias externas y sustituir adaptadores fácilmente.

## Árbol de archivos (foco en la arquitectura)

```
src/
├─ main.ts                  # arranque de la app (carga .env)
├─ app.module.ts            # módulo raíz
├─ application/             # capa de aplicación / dominio
│  ├─ application.module.ts
│  ├─ ports/
│  │  └─ weather-api.port.ts    # token + interface (Puerto)
│  ├─ services/
│  │  └─ weather.service.ts     # Servicio que usa el puerto
  │  └─ models/
│     └─ weather-data.model.ts  # modelo de datos interno
├─ presentation/            # capa de presentación (HTTP)
│  ├─ presentation.module.ts
│  ├─ controllers/
│  │  └─ weather.controller.ts
│  └─ dtos/
│     ├─ weather-response.dto.ts
│     └─ api-error-response.dto.ts
└─ infraestructure/         # adaptadores / implementaciones concretas
   ├─ infraestructure.module.ts
   └─ adapters/
      └─ weather-api.adapter.ts   # implementa llamadas a la API externa
```

## Variables de entorno

Crear un archivo `.env` en la raíz con al menos:

```
WEATHER_API_KEY=tu_api_key
WEATHER_API_URL=https://api.openweathermap.org/data/2.5/weather
PORT=3000
```

El proyecto carga `dotenv` desde `src/main.ts` (`import 'dotenv/config'`).

## Comandos relevantes

- Crear proyecto (opcional, usado originalmente):

```bash
npx @nestjs/cli new weather-nestjs-backend
```

- Instalar dependencias:

```bash
npm install
```

- Instalar dependencias adicionales utilizadas en este proyecto:

```bash
npm install dotenv axios class-validator class-transformer
```

- Ejecutar en modo desarrollo (watch):

```bash
npm run start:dev
```

- Ejecutar en un puerto específico (ejemplo `3001`):

```bash
PORT=3001 npm run start:dev
```

- Ejecutar tests unitarios:

```bash
npm test
```

- Construir para producción:

```bash
npm run build
npm run start:prod
```

## Notas sobre pruebas

- Jest está configurado para resolver imports con alias `src/*` mediante `moduleNameMapper` en `package.json`.
- Las pruebas unitarias cubren el `WeatherService` y el `WeatherController` y se pueden ejecutar con `npm test`.
