# Josías Villa — Automatización de procesos e integraciones

Portafolio técnico de soluciones desarrolladas para automatizar trabajo repetitivo, integrar sistemas y mantener flujos fiables. Mi experiencia combina programación, análisis de procesos, IA aplicada, validación y soporte a usuarios reales.

**[Abrir demostraciones interactivas](https://josivivme097.github.io/automation-portfolio/)** · [Catálogo completo](docs/projects.md) · [Arquitectura y conexiones](docs/architecture.md) · [Código de las demos](src/logic.mjs) · [Pruebas](tests/logic.test.mjs)

> Este repositorio es una muestra independiente con datos ficticios. Los proyectos institucionales originales permanecen privados. Las interfaces aquí son demostraciones reconstruidas y el código ilustra patrones técnicos representativos; no constituye una copia del software de producción.

```mermaid
flowchart LR
  A["Origen: documentos, archivos, eventos"] --> B["Validación y contrato"]
  B --> C["Motor de dominio"]
  C --> D["Adaptador / integración"]
  D --> E["Resultado verificable"]
```

## Qué puedes probar

| Demo | Qué demuestra | Código |
| --- | --- | --- |
| Revisor Editorial IA | Contrato JSON, validación previa, sugerencias y bloqueo de cambios obsoletos o ambiguos | [Motor](src/logic.mjs) |
| Oasis Asignaciones | Recomendación geométrica, reservas publicitarias, colisiones y cola idempotente | [Motor](src/logic.mjs) |
| Chat Delegador | Eventos, duplicados, permisos y validación de firmas de webhook en servidor | [Webhook](src/webhook.mjs) |
| OasisPressTools | Planificación de operaciones mediante reglas, fechas y destinos sin escrituras | [Motor](src/logic.mjs) |
| Datos editoriales | Transformación CSV, validación de filas y representación JSON | [Motor](src/logic.mjs) |







La interfaz incluye paneles de revisión, previsualización de maquetas por geometría, cola de trabajo, bandeja de mensajería y transformación de datos.

## Ecosistema completo

El [inventario](docs/projects.md) documenta **25 repositorios originales y cinco iniciativas adicionales**. Distingue: producción, beta, pilotos, desarrollo e investigación. Cada ficha contiene un resumen funcional, tecnologías y conexiones; en la web se puede filtrar por categoría y consultar un contrato de datos representativo.



## Ejecutar localmente

Requiere Node.js 20 o posterior. No necesita dependencias externas ni credenciales.

```sh
git clone https://github.com/JosiVivMe097/automation-portfolio.git
cd automation-portfolio
npm test
npm start
```

Abre `http://127.0.0.1:4173`. Los ensayos comprueban errores por documento incompleto, cambios de revisión, coincidencias ambiguas, colisiones, duplicados, roles, firmas, fechas y formato de datos.

## Prácticas de trabajo

- Separación entre la interfaz y la lógica de negocio.
- Integraciones HTTP/JSON, webhooks y adaptadores; secretos solo en entornos autorizados del servidor.
- Validación antes de ejecutar, errores explícitos y control humano donde corresponde.
- Pruebas reproducibles y entornos estables separados de experimentos.
- Diseño y desarrollo asistido por IA, con revisión, especificación, documentación y validación técnica.

## Contacto profesional

Josías Fernando Villa Alonzo · Ecuador  
[LinkedIn](https://www.linkedin.com/in/josias-fernando-villa-alonzo-049bb677/)
