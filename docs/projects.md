# Catálogo técnico completo

25 repositorios originales y cinco iniciativas complementarias. No se incluyen datos confidenciales ni enlaces a proyectos privados. Las denominaciones de proyectos con información personal se generalizan. Los estados representan el alcance conocido al preparar el portafolio, no una nueva certificación.

## Editorial

### Revisor Editorial IA

**Estado:** En producción  
**Alcance:** Revisión lingüística, coherencia y contexto dentro del flujo de Adobe, con control humano y registro de actividad.  
**Tecnologías:** JavaScript · ExtendScript · HTTP/JSON · Apps Script · OpenAI · Sheets  
**Conexiones:** Documento con metadatos → Extracción y prevalidación → Proveedor IA → Observaciones y aprobación.

[Demostración de un patrón relacionado](https://josivivme097.github.io/automation-portfolio/#review)

### OasisPressTools

**Estado:** En producción  
**Alcance:** Automatiza operaciones de creación de ediciones, preparación de imágenes, asignaciones y exportación sin abandonar el entorno de diagramación.  
**Tecnologías:** Adobe InDesign · ExtendScript · CEP · PowerShell  
**Conexiones:** Fecha y edición → Validación y preparación → Adaptadores Adobe → Resultado y recuperación.

[Demostración de un patrón relacionado](https://josivivme097.github.io/automation-portfolio/#operations)

### Oasis Asignaciones

**Estado:** Piloto avanzado  
**Alcance:** Permite a redacción elegir diseños compatibles con el espacio disponible y solicitar asignaciones sin esperar al diseñador.  
**Tecnologías:** Python · catálogo modular · cola · Adobe  
**Conexiones:** Plano editorial y publicidad → Motor de compatibilidad → Cola de solicitudes → Asignación Adobe.

[Demostración de un patrón relacionado](https://josivivme097.github.io/automation-portfolio/#assignment)

### OasisPeriodistas

**Estado:** Piloto funcional  
**Alcance:** Flujo guiado de selección de maquetas, resolución de destino y preparación para InDesign o InCopy.  
**Tecnologías:** Adobe · ExtendScript · automatización  
**Conexiones:** Fecha y modo → Selección de maqueta → Resolución de destino → Entrega editable.

[Demostración de un patrón relacionado](https://josivivme097.github.io/automation-portfolio/#assignment)

### Oasis Biblioteca Editorial

**Estado:** Piloto / validación  
**Alcance:** Catálogo visual de páginas y módulos: inventario, clasificación, metadatos y revisión de diseños.  
**Tecnologías:** Python · metadatos · catálogo  
**Conexiones:** Inventario de documentos → Extracción de rasgos → Aprobación visual → Biblioteca consultable.

[Demostración de un patrón relacionado](https://josivivme097.github.io/automation-portfolio/#assignment)

### Oasis Combinador

**Estado:** Experimental  
**Alcance:** Propone ensamblar regiones o módulos gráficos respetando compatibilidad de dimensiones y restricciones.  
**Tecnologías:** Python · geometría · reglas  
**Conexiones:** Módulos aprobados → Compatibilidad geométrica → Composición candidata → Validación.

[Demostración de un patrón relacionado](https://josivivme097.github.io/automation-portfolio/#assignment)

### Motor Editorial Modular

**Estado:** I+D  
**Alcance:** Investigación sobre estructura de páginas, agrupación de unidades, propiedad y relaciones entre objetos editoriales.  
**Tecnologías:** JavaScript / Python · geometría · pruebas  
**Conexiones:** Objetos y etiquetas → Detección de unidades → Clasificación → Validación de ambigüedades.

[Demostración de un patrón relacionado](https://josivivme097.github.io/automation-portfolio/#assignment)

### Editorial Knowledge

**Estado:** Base de conocimiento  
**Alcance:** Repositorio de reglas y patrones editoriales reutilizables, con distinción entre observación, evidencia e hipótesis.  
**Tecnologías:** JSON · fixtures · documentación  
**Conexiones:** Rasgos estructurales → Clasificación de evidencia → Reglas versionadas → Consumo por motores.

### Oasis Deportes

**Estado:** En uso  
**Alcance:** Consulta de posiciones deportivas y transformación a tablas insertables, con selección de ligas, fases y grupos.  
**Tecnologías:** ExtendScript · API de datos · PowerShell · InCopy  
**Conexiones:** Datos deportivos → Filtrado y normalización → Tabla estructurada → Inserción editorial.

[Demostración de un patrón relacionado](https://josivivme097.github.io/automation-portfolio/#data)

### Oasis Illustrator Tools

**Estado:** Beta en uso  
**Alcance:** Herramientas de importación de datos y generación de cuadros editables, adaptadas a Illustrator.  
**Tecnologías:** CEP · JavaScript · ExtendScript · Excel/CSV  
**Conexiones:** Archivo de datos → Parser y validación → Modelo de tabla → Objetos editables.

[Demostración de un patrón relacionado](https://josivivme097.github.io/automation-portfolio/#data)

### ExtractosJV

**Estado:** En uso / evolución  
**Alcance:** Asistente de formato de textos largos por rangos, transferencia fragmentada y validación de integridad.  
**Tecnologías:** ExtendScript ES3 · CEP · PowerShell  
**Conexiones:** Texto marcado → Validación de formato → Rangos y transferencia → Aplicación de estilos.

### Procesamiento inteligente de imágenes

**Estado:** I+D  
**Alcance:** Línea de experimentación en recorte, conversión, eliminación de fondos y preparación por lotes.  
**Tecnologías:** Procesamiento multimedia · colas  
**Conexiones:** Entrada de imagen → Operación configurada → Control de resultado → Exportación.

### Publicidad Tools Lab

**Estado:** Concepto  
**Alcance:** Exploración de herramientas para automatizar tareas de publicidad reutilizando componentes existentes.  
**Tecnologías:** Diseño de procesos · integración prevista  
**Conexiones:** Necesidad de publicidad → Reglas de negocio → Prototipo → Evaluación.

### Historical Search

**Estado:** I+D  
**Alcance:** Exploración de búsqueda en notas y estructuras históricas para reutilizar conocimiento sin exponer contenidos originales.  
**Tecnologías:** Índice · búsqueda · metadatos  
**Conexiones:** Rasgos de documentos → Índice → Consulta → Resultados.


## Ingeniería

### Oasis Deploy

**Estado:** Desarrollo / operación  
**Alcance:** Distribución, validación y recuperación de versiones de herramientas, con separación entre líneas estables y experimentales.  
**Tecnologías:** Windows · versionamiento · instaladores  
**Conexiones:** Manifiesto → Verificación de paquete → Instalación controlada → Restauración.

### DevBridge MCP

**Estado:** Prototipo técnico  
**Alcance:** Servidor de consulta de proyectos y metadatos Git en modo lectura, con alcance limitado por espacios autorizados.  
**Tecnologías:** Python · MCP · Dulwich  
**Conexiones:** Consulta autorizada → Validación de ruta → Lectura acotada → Respuesta estructurada.

### DevCenter

**Estado:** Experimental  
**Alcance:** Aplicación de escritorio para inventariar repositorios, ramas, espacios y fichas de proyectos sin mezclar entornos.  
**Tecnologías:** Tauri · React · Rust · SQLite · Git  
**Conexiones:** Repositorio local → Inspector Git → Catálogo SQLite → Vista y fichas.

### ProjectCleaner

**Estado:** Desarrollo  
**Alcance:** Utilidad de escritorio para organizar proyectos, revisar carpetas y planificar mantenimiento de espacios de trabajo.  
**Tecnologías:** C# · Windows  
**Conexiones:** Inventario → Reglas de selección → Plan revisable → Ejecución supervisada.

### Engineering Atlas

**Estado:** Desarrollo  
**Alcance:** Mapa navegable que conecta productos, decisiones, evolución Git, arquitectura y líneas de investigación.  
**Tecnologías:** HTML · JavaScript · catálogo JSON  
**Conexiones:** Inventario de proyectos → Relaciones y estados → Visualización → Rutas de consulta.

### Buscar CDR

**Estado:** Utilidad pública  
**Alcance:** Búsqueda de texto dentro de XML almacenado en documentos CorelDRAW compatibles, sin abrir el editor.  
**Tecnologías:** Python · ZIP · XML  
**Conexiones:** Archivo CDR → Lectura de XML → Búsqueda de texto → Resultados.

[Repositorio público original](https://github.com/JosiVivMe097/buscar-cdr)


## Integraciones

### Chat Delegador

**Estado:** MVP de pruebas  
**Alcance:** Gestión de conversaciones WhatsApp Business con asignación, roles, firma de webhooks e idempotencia.  
**Tecnologías:** Next.js · Supabase · PostgreSQL · WhatsApp Cloud API  
**Conexiones:** Webhook → Validación de firma → Persistencia idempotente → Asignación y autorización.

[Demostración de un patrón relacionado](https://josivivme097.github.io/automation-portfolio/#messaging)

### AppMarketing

**Estado:** Prototipo  
**Alcance:** Normaliza hojas de planificación y prepara una conexión con publicaciones y métricas de redes sociales.  
**Tecnologías:** Excel · normalización · Meta Graph API (prevista)  
**Conexiones:** Planificación Excel → Normalización → Correlación prevista → Evidencias.

[Demostración de un patrón relacionado](https://josivivme097.github.io/automation-portfolio/#data)


## Web y productos

### Oasis Tools Web

**Estado:** Sitio público  
**Alcance:** Sitio informativo de herramientas editoriales y documentación de acceso público.  
**Tecnologías:** HTML · CSS · web estática  
**Conexiones:** Información de producto → Contenido estático → Navegación → Publicación.

[Repositorio público original](https://github.com/JosiVivMe097/oasis-tools-web)

### VillTech Store

**Estado:** Desarrollo  
**Alcance:** Proyecto web de servicios y comercio tecnológico basado en Next.js; no se afirma lanzamiento o transacciones reales.  
**Tecnologías:** Next.js · React  
**Conexiones:** Catálogo → Interfaz web → Flujo de servicio → Gestión prevista.

### Cancebi Platform

**Estado:** Fundación técnica  
**Alcance:** Plataforma de fotografía para organizar entrega, venta y solicitudes de edición; arquitectura modular en preparación.  
**Tecnologías:** Next.js · PostgreSQL · arquitectura modular  
**Conexiones:** Evento y fotografías → Autorización → Entrega o solicitud → Registro comercial.

### Explorador y gestor de fotografía

**Estado:** Desarrollo  
**Alcance:** Explorador independiente y descargador auditado de fotografías públicas; diseño orientado a consulta y organización. Sin imágenes ni datos identificables en el portafolio.  
**Tecnologías:** Python · PySide6 · HTTP · Pillow  
**Conexiones:** Origen permitido → Validación de descarga → Registro de archivo → Organización.


## Gestión

### Gestión de informes comunitarios

**Estado:** Reconstrucción / piloto  
**Alcance:** Sistema de informes periódicos e historial con reglas de negocio, separación de grupos y permisos. Se omiten identidades y registros reales.  
**Tecnologías:** Aplicación web · modelo de datos · roles  
**Conexiones:** Registro mensual → Validación de reglas → Agregación por periodo → Exportación autorizada.

### Nuestro Hogar

**Estado:** Especificación  
**Alcance:** Concepto PWA para organizar listas, inventario y presupuestos con persistencia y datos monetarios estructurados; sin datos personales.  
**Tecnologías:** React · TypeScript · Firebase (propuesto)  
**Conexiones:** Lista e inventario → Validación de importación → Presupuesto → Vista móvil.

### Gotham Life

**Estado:** Prototipo  
**Alcance:** Agenda personal orientada a consultar calendario, proyectos y avances desde una interfaz adaptable.  
**Tecnologías:** PWA · calendario · React  
**Conexiones:** Calendario autorizado → Normalización de eventos → Vistas de agenda → Registro de avances.

### Automatización contable

**Estado:** Descubrimiento  
**Alcance:** Línea de análisis de tareas repetitivas en administración y contabilidad; aún no es una solución desplegada.  
**Tecnologías:** Análisis de proceso · datos estructurados  
**Conexiones:** Levantamiento → Reglas y datos → Prototipo futuro → Verificación.

