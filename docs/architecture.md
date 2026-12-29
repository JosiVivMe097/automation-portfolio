# Arquitectura de las demostraciones

Las demostraciones son implementaciones públicas independientes, inspiradas en patrones comprobados en los proyectos originales. No son copias, forks ni versiones de distribución de los sistemas institucionales. Utilizan datos ficticios y no conectan con servicios externos.

## Separación de responsabilidades

```mermaid
flowchart LR
    A[Interfaz local] --> B[Contrato de datos]
    B --> C[Validación]
    C --> D[Lógica de dominio]
    D --> E[Adaptador simulado]
    E --> F[Resultado y trazabilidad]
    C --> G[Error explícito]
    D --> G
```

- [src/app.mjs](../src/app.mjs): interfaz y control de estado.
- [src/logic.mjs](../src/logic.mjs): validación, transformación, motor y colas.
- [src/webhook.mjs](../src/webhook.mjs): ejemplo de validación HMAC del lado servidor.
- [src/data.mjs](../src/data.mjs): datos sintéticos.
- [tests/logic.test.mjs](../tests/logic.test.mjs): ensayos deterministas con el runner de Node.

## Revisor Editorial IA

```mermaid
flowchart LR
  A[Documento con metadatos] --> B[Extracción y prevalidación]
  B --> C[Contrato HTTP JSON]
  C --> D[Adaptador de IA]
  D --> E[Sugerencias estructuradas]
  E --> F{Coincidencia exacta y revisión vigente}
  F -->|Sí + decisión humana| G[Aplicar]
  F -->|No| H[Bloquear y revisar]
```

El sistema original utiliza Adobe CEP/ExtendScript, un backend Apps Script, OpenAI y registros en Sheets. El ejemplo público reemplaza la IA por reglas deterministas y el documento Adobe por componentes JavaScript. La aplicación bloquea referencias inexistentes, texto ambiguo y revisiones obsoletas. Después de aplicar una sugerencia, la demo vuelve a calcular las observaciones para mantener los anclajes actualizados.

## Asignaciones / biblioteca modular

```mermaid
flowchart TB
  A[Plano de página y reservas] --> C[Compatibilidad]
  B[Catálogo de maquetas] --> C
  C --> D[Lista ordenada de candidatos]
  D --> E[Selección humana]
  E --> F[Cola con clave idempotente]
  F --> G[Estado listo simulado]
```

El original integra información de publicidad, geometría y selección de diseños. Aquí se prueban las dimensiones, variante de impresión, intersecciones de rectángulos y reservas. Una segunda solicitud con un destino o espacio ocupado se rechaza. No se crean documentos reales.

## Chat Delegador

```mermaid
flowchart LR
  A[Proveedor de mensajes] --> B[Webhook / HMAC]
  B --> C[Parseo y validación]
  C --> D[Idempotencia]
  D --> E[Persistencia]
  E --> F{Autorización}
  F --> G[Administrador]
  F --> H[Agente asignado]
```

El original emplea WhatsApp Cloud API, Next.js y Supabase Auth/PostgreSQL. En el ejemplo se comprueba la firma del cuerpo crudo con HMAC-SHA256 y una clave recibida por parámetro en el servidor. La prueba genera una clave aleatoria; no se requiere token externo. La persistencia es en memoria y el contrato del evento es simplificado. Un sistema real debe adaptar el payload oficial, almacenar identificadores únicos en base de datos, comprobar permisos en servidor y validar concurrencia.

## Operaciones y datos

```mermaid
flowchart LR
  A[Entrada de usuario o CSV] --> B[Validar formato]
  B --> C[Normalizar]
  C --> D[Modelo estructurado]
  D --> E[Vista previa]
  E -. Adaptador real fuera de esta demo .-> F[Editor o sistema externo]
```

La planificación de lotes no escribe archivos, comprueba fechas reales y rechaza destinos repetidos. La transformación tabular acepta campos CSV entre comillas y valida que todas las filas tengan la misma dimensión. Una aplicación real añade autorización, protección de rutas, límites de archivo y transacciones cuando corresponda.

## Alcance y seguridad

- Sin tokens, claves de API, contraseñas, identificadores de cuentas, rutas de servidores ni archivos de configuración institucional.
- Sin información editorial, comercial, personal, comunitaria o financiera real.
- Sin originales privados ni historial de Git de producción.
- La interfaz estática no efectúa solicitudes a servicios externos.
- Los estados de los proyectos se presentan por separado de los resultados de estas demos.
- Los ejemplos no son sustitutos de las aplicaciones originales ni una especificación completa para producción.
