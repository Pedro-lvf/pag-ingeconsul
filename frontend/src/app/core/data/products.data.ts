import { ServiceDetail } from '../models/service.model';

export const PRODUCTS_DATA: ServiceDetail[] = [
    {
        id: 'automatizaciones-workflow-ia',
        title: 'Automatizaciones y Workflow con Inteligencia Artificial',
        shortTitle: 'Automatizaciones y Workflow con IA',
        thumbnailImage: 'assets/srv_apps.jpg',
        cardSummary: 'Diseño e implementación de automatizaciones y flujos de trabajo (workflows) con IA usando Make.com, n8n, ChatGPT API y webhooks.',
        bcPaths: 'Inicio / Productos / Automatizaciones y Workflow con IA',
        kicker: 'Producto INGECONSULT',
        badgeCat: 'Producto',
        badgeNorms: 'Entregable listo para usar',
        mainTitleHtml: '<span class="ac">Automatizaciones</span> y Workflow<br/>con <span class="ac2">Inteligencia Artificial</span>',
        heroSubtitleHtml: 'Cada proceso que tu equipo repite manualmente cada semana es tiempo y dinero recuperable. <strong>INGECONSULT diseña e implementa flujos de trabajo automáticos</strong> que conectan tus herramientas, procesan datos con IA y entregan resultados sin intervención humana.',
        pills: ['Make.com', 'n8n', 'ChatGPT API', 'Webhooks', 'REST API', 'WhatsApp Bot'],
        floatWords: [
            { t: '7%', l: '2%', w: 'trigger → filter → action' },
            { t: '19%', l: '60%', w: 'HTTP · JSON · Webhook' },
            { t: '33%', l: '16%', w: 'scenario · router · aggregator' },
            { t: '48%', l: '70%', w: 'LLM · Parser · Iterator' },
            { t: '63%', l: '5%', w: 'Gmail · Sheets · WhatsApp' },
            { t: '77%', l: '44%', w: 'OAuth · API key · cron job' },
            { t: '89%', l: '20%', w: 'input → process → output' }
        ],
        quickAnswer: 'INGECONSULT diseña e implementa automatizaciones de procesos combinando herramientas de orquestación de workflows —Make.com y n8n— con modelos de Inteligencia Artificial Generativa. El resultado es un flujo de trabajo que antes requería intervención manual y ahora se ejecuta solo: genera reportes con IA, envía notificaciones inteligentes, procesa documentos PDF, extrae y transforma datos, actualiza registros en múltiples sistemas y comunica resultados —todo automático, a la hora correcta, con la calidad de un profesional.',
        objectiveText: '<strong>Recupera el Tiempo de tu Equipo Automatizando Procesos Repetitivos con IA</strong><br/>Cada proceso que tu equipo repite manualmente cada semana es tiempo y dinero recuperable. El problema no es la falta de herramientas —es que nadie las ha conectado correctamente.',
        problems: [
            { icon: '⏳', text: 'Tu equipo dedica horas semanales copiando datos entre sistemas que deberían comunicarse solos' },
            { icon: '📧', text: 'Los reportes de gestión se generan manualmente y siempre llegan tarde o incompletos' },
            { icon: '🔔', text: 'Las alertas críticas —fallas, vencimientos, umbrales— no llegan a tiempo porque alguien tiene que revisarlas' },
            { icon: '📋', text: 'Procesas PDFs, correos y formularios a mano extrayendo datos que un modelo de IA podría extraer solo' },
            { icon: '🔄', text: 'Tienes herramientas digitales que no se hablan: el CRM no actualiza el ERP, el formulario no actualiza la hoja de cálculo' },
            { icon: '🤯', text: 'Intentaste automatizar algo, no funcionó del todo bien y lo abandonaste sin saber qué falló' }
        ],
        problemRootCause: 'El problema no es la falta de herramientas —es que nadie las ha conectado correctamente. Make.com, n8n, ChatGPT API, Gmail, Google Sheets, WhatsApp Business y sistemas MRO/ERP están disponibles hoy y pueden trabajar juntos de forma orquestada. <strong>INGECONSULT hace esa ingeniería de integración</strong> y entrega el flujo funcionando, documentado y mantenible.',
        features: [
            { icon: '🔗', color: '#1565C0', title: 'Integración multi-plataforma', desc: 'Conectamos más de 1,500 apps: Gmail, Google Workspace, WhatsApp, Notion, Slack, SAP, sistemas MRO y cualquier API REST documentada.' },
            { icon: '🧠', color: '#6A1B9A', title: 'IA embebida en el flujo', desc: 'Los modelos LLM (ChatGPT, Claude) actúan como pasos del workflow para generar, clasificar, resumir y transformar información de forma inteligente.' },
            { icon: '⚙️', color: '#00838F', title: 'Ejecución programada o por evento', desc: 'El flujo corre en horario fijo, por webhook cuando llega un dato, o por trigger al cumplirse una condición definida.' },
            { icon: '🚨', color: '#C8922A', title: 'Manejo de errores y alertas', desc: 'Cada flujo incluye manejo explícito de errores, notificaciones de fallo y registro de ejecuciones para diagnóstico y auditoría.' },
            { icon: '🔒', color: '#1B5E20', title: 'Seguridad y autenticación robusta', desc: 'Implementamos OAuth2, API keys y tokens seguros. Los datos sensibles nunca se almacenan en texto plano dentro del flujo.' },
            { icon: '📘', color: '#E65100', title: 'Documentación completa del workflow', desc: 'Cada automatización se entrega con diagrama de flujo, manual de mantenimiento y guía de modificación para el equipo técnico del cliente.' }
        ],
        deliverables: [
            { icon: '⚙️', title: 'Workflow completamente implementado y funcionando', desc: 'La automatización probada y activa en la plataforma elegida (Make.com o n8n), conectada a los sistemas reales del cliente con datos reales.' },
            { icon: '📐', title: 'Diagrama de arquitectura del workflow', desc: 'Esquema visual del flujo completo: triggers, módulos, condiciones, rutas alternativas y todas las conexiones a sistemas externos.' },
            { icon: '📖', title: 'Manual de operación y mantenimiento', desc: 'Documento que explica cómo funciona el flujo, cómo modificarlo, cómo diagnosticar errores comunes y cómo añadir nuevas condiciones.' },
            { icon: '🧪', title: 'Protocolo de pruebas ejecutadas', desc: 'Registro completo de todas las pruebas con datos reales o de prueba, con evidencia de los resultados obtenidos en cada escenario.' },
            { icon: '🎓', title: 'Sesión de transferencia técnica (60 min)', desc: 'Explicación del funcionamiento del flujo, capacitación al administrador y respuesta a preguntas técnicas del equipo.' },
            { icon: '🔧', title: '30 días de soporte post-entrega', desc: 'Soporte para ajustes menores, corrección de errores en producción y consultas técnicas sobre el flujo durante el primer mes.' }
        ],
        applications: [],
        techTools: [],
        normTags: [],
        sectors: [
            { icon: '✈️', sector: 'MRO Aeronáutico', items: ['Alerta automática de vencimiento de componentes y ADs', 'Reporte diario de estado de flota por WhatsApp con IA', 'Procesamiento de órdenes de trabajo desde formulario web', 'Notificación de umbral crítico de inventario aeronáutico'] },
            { icon: '📊', sector: 'Gestión de Proyectos', items: ['Reporte semanal de estado generado con IA y enviado por email', 'Alerta de desviación de cronograma o presupuesto por WhatsApp', 'Acta de reunión generada automáticamente desde grabación', 'Actualización de dashboard de KPIs desde múltiples fuentes'] },
            { icon: '✅', sector: 'Sistemas ISO / Calidad', items: ['Recordatorio automático de auditorías internas y vencimientos CAPA', 'Registro de no conformidades desde formulario a base de datos', 'Reporte mensual de indicadores de calidad generado con IA', 'Notificación de vencimiento de documentos del SGC'] },
            { icon: '🎓', sector: 'Academia', items: ['Newsletter académico semanal generado y enviado con IA', 'Clasificación automática de documentos por categoría temática', 'Notificación de nuevas publicaciones en áreas de investigación', 'Resumen semanal de fuentes bibliográficas relevantes'] },
            { icon: '💼', sector: 'Ventas y Negocios', items: ['Seguimiento automático de leads por WhatsApp o email con IA', 'Generación de propuesta comercial desde formulario web', 'Reporte semanal de métricas de ventas generado con IA', 'Notificación de cliente inactivo para reactivación'] },
            { icon: '📈', sector: 'Análisis de Datos', items: ['ETL automático: extracción, transformación y carga de datos', 'Dashboard actualizado automáticamente desde múltiples APIs', 'Resumen ejecutivo de KPIs generado con ChatGPT cada lunes', 'Alerta de anomalía estadística en datos operacionales'] }
        ],
        modalities: [
            { icon: '🎯', color: '#1565C0', badge: 'Más rápido', title: 'Workflow Simple', desc: 'Un flujo único para una tarea específica y bien definida. Hasta 10 módulos, una integración principal. Entrega en 3-5 días hábiles.' },
            { icon: '🔗', color: '#6A1B9A', badge: 'Mayor alcance', title: 'Workflow Complejo', desc: 'Flujo con múltiples rutas, condiciones, IA embebida y más de 2 integraciones. Incluye manejo de errores y notificaciones. Entrega en 7-14 días.' },
            { icon: '🛠️', color: '#00838F', badge: 'Máximo impacto', title: 'Sistema de Workflows', desc: 'Conjunto de 3 a 8 flujos interconectados que automatizan un área completa. Incluye arquitectura completa y capacitación del equipo.' },
            { icon: '🔍', color: '#C8922A', badge: 'Flujos existentes', title: 'Auditoría y Reparación', desc: 'Tienes automatizaciones que fallan o no producen los resultados esperados. Las auditamos, diagnosticamos y reparamos con documentación.' }
        ],
        whyUsText: 'INGECONSULT automatiza procesos que conoce desde adentro: mantenimiento aeronáutico, gestión de proyectos, auditorías ISO, análisis estadístico y flujos académicos. No hacemos automatizaciones genéricas de marketing — hacemos automatizaciones técnicas e industriales que requieren entender el proceso antes de digitalizarlo. Esa comprensión del negocio es la diferencia entre un workflow que dura años y uno que se rompe a la primera excepción.',
        faqs: [
            { question: '¿Qué es Make.com y por qué INGECONSULT lo prefiere para automatizaciones?', answer: 'Make.com (antes Integromat) es la plataforma de orquestación de workflows más flexible del mercado, con más de 1,500 integraciones nativas. INGECONSULT lo usa porque permite construir flujos complejos con lógica condicional, manejo de errores, iteraciones y llamadas a APIs externas —incluyendo ChatGPT, Claude y otras IAs— sin programación avanzada pero con toda la potencia de una solución a medida. Para flujos que requieren más control de código usamos n8n (open source, self-hosted).' },
            { question: '¿Cuánto tiempo toma implementar un workflow automatizado?', answer: 'Un workflow simple —un trigger que genera y envía un reporte— tarda 3 a 5 días hábiles. Uno complejo con múltiples condiciones, IA embebida y varias integraciones puede tomar 7 a 14 días. Un sistema completo de workflows para un área organizacional tarda de 3 a 6 semanas. El proceso incluye siempre una reunión de diagnóstico inicial donde se mapea el proceso actual y se acuerda exactamente lo que debe hacer la automatización.' },
            { question: '¿Los workflows funcionan con los sistemas que ya uso?', answer: 'Sí, con la gran mayoría. Si el sistema tiene una API REST, un webhook o está en la lista de integraciones de Make.com o n8n, puede conectarse. Los sistemas más comunes: Gmail, Google Workspace, WhatsApp Business API, Notion, Airtable, Slack, Google Sheets, Odoo, SAP (vía API), plataformas MRO, bases de datos SQL y cualquier servicio web con API documentada.' },
            { question: '¿Puede INGECONSULT automatizar el envío de reportes generados con IA?', answer: 'Sí, es uno de los casos de uso más demandados. El flujo típico: (1) se recopilan los datos desde la fuente; (2) los datos se envían a la API de ChatGPT o Claude con un prompt diseñado para ese reporte específico; (3) el modelo genera el texto del reporte en el formato requerido; (4) el reporte se formatea y envía automáticamente por email o WhatsApp al destinatario. Este flujo puede ejecutarse diariamente, semanalmente o cuando se cumpla una condición.' },
            { question: '¿Qué pasa si el workflow falla en producción después de entregado?', answer: 'Cada workflow entregado incluye 30 días de soporte post-entrega. Además, el flujo se construye con manejo explícito de errores: si algo falla, el sistema envía una notificación al administrador con el detalle del error —nunca hay falla silenciosa. El manual de mantenimiento incluye los procedimientos de diagnóstico y corrección de los errores más comunes.' }
        ],
        cta: {
            title: '¿Recuperar el tiempo de tu equipo es una prioridad o un deseo?',
            description: 'Cada hora manual perdida es una oportunidad de crecimiento que se te escapa. Cuéntanos tu proceso y buscaremos la mejor forma de automatizarlo.',
            note: 'Primera consulta sin costo · Entrega según alcance · 100% personalizado'
        }
    },
    {
        id: 'base-certificacion-lcc-mac',
        title: 'Establecimiento de Base de Certificación, Listas de Control de Cumplimiento y Medios Aceptables de Cumplimiento',
        shortTitle: 'Base de Certificación, LCC y MAC',
        thumbnailImage: 'assets/srv_data.jpg',
        cardSummary: 'Establecimiento de base de certificación aeronáutica, Listas de Control de Cumplimiento (LCC) y Medios Aceptables de Cumplimiento (MAC). INAC, EASA, FAA.',
        bcPaths: 'Inicio / Productos / Base de Certificación, LCC y MAC',
        kicker: 'Producto INGECONSULT',
        badgeCat: 'Producto',
        badgeNorms: 'Entregable listo para usar',
        mainTitleHtml: 'Base de Certificación,<br/><span class="ac">LCC</span> y <span class="ac2">Medios Aceptables</span><br/>de Cumplimiento',
        heroSubtitleHtml: 'Certificar sin una base de certificación sólida es construir sobre arena. <strong>INGECONSULT establece la arquitectura normativa completa</strong>: base de certificación, Listas de Control de Cumplimiento y Medios Aceptables que la autoridad acepta desde el primer día.',
        pills: ['LAR-21 · CS-23 · FAR', 'LCC / Checklist', 'MAC / AMC', 'Compliance Matrix', 'INAC · EASA · FAA', 'Expediente técnico'],
        floatWords: [
            { t: '7%', l: '2%', w: 'LAR-21 · CS-23 · FAR-23' },
            { t: '19%', l: '60%', w: 'LCC · MAC · AMC · ELOS · SC' },
            { t: '33%', l: '16%', w: 'requisito · evidencia · cumplimiento' },
            { t: '48%', l: '70%', w: 'TC · STC · ATC · MDA · DAOA' },
            { t: '63%', l: '5%', w: 'show of compliance · test · analysis' },
            { t: '77%', l: '44%', w: 'Means of Compliance · DO-178C' },
            { t: '89%', l: '20%', w: 'aprobación · validación · certificación' }
        ],
        quickAnswer: 'INGECONSULT establece la base de certificación de productos aeronáuticos y no aeronáuticos, desarrolla las Listas de Control de Cumplimiento (LCC / Compliance Checklists) que mapean cada requisito normativo aplicable contra sus medios de demostración de cumplimiento, y elabora los Medios Aceptables de Cumplimiento (MAC/AMC) que documentan cómo se demuestra que el diseño cumple cada requisito. El producto final es un expediente técnico de certificación estructurado, trazable y presentable ante la autoridad aeronáutica competente —INAC, EASA o FAA— o ante el organismo certificador del sector.',
        objectiveText: '<strong>Diferénciate en el Mercado Aeronáutico con una Certificación Impecable</strong><br/>¿Tu proceso de certificación avanza o lleva meses estancado? INGECONSULT establece la arquitectura normativa completa: base de certificación, Listas de Control de Cumplimiento y Medios Aceptables que la autoridad acepta desde el primer día.',
        problems: [
            { icon: '📜', text: 'No tienes claro cuáles son exactamente los requisitos normativos aplicables a tu producto o modificación' },
            { icon: '🔒', text: 'El proceso de certificación lleva meses estancado porque la autoridad rechaza los medios de demostración de cumplimiento' },
            { icon: '📋', text: 'No tienes una LCC que mapee cada requisito contra su evidencia de cumplimiento de forma trazable y auditable' },
            { icon: '📉', text: 'El expediente técnico está desorganizado, incompleto o no sigue el formato que exige la autoridad' },
            { icon: '⚖️', text: 'No sabes si aplicar LAR, CS-23, FAR o CS-STAN a tu diseño específico ni cómo justificar esa selección ante la autoridad' },
            { icon: '🗺️', text: 'Tienes el diseño técnico listo pero no sabes cómo estructurar la demostración de cumplimiento de cada requisito' }
        ],
        problemRootCause: 'La mayoría de los procesos de certificación que se extienden años más de lo planificado tienen la misma causa raíz: no se estableció correctamente la base de certificación al inicio. Se descubren requisitos aplicables tarde, los medios de cumplimiento no son aceptables para la autoridad, o el expediente no está estructurado de forma auditable. <strong>INGECONSULT entra al inicio del proceso</strong> —no cuando ya hay problemas— para construir esa arquitectura correctamente desde el primer día.',
        features: [
            { icon: '🗂️', color: '#BF360C', title: 'Identificación de la base normativa aplicable', desc: 'Determinación precisa del conjunto de normas y estándares aplicables: LAR-21, CS-23/25, FAR-23/25, STANAG, normas militares o industriales.' },
            { icon: '📋', color: '#C8922A', title: 'Lista de Control de Cumplimiento (LCC)', desc: 'Matriz que relaciona cada requisito normativo con: su fuente, el medio de demostración, el responsable, el estado y la referencia a la evidencia.' },
            { icon: '📑', color: '#0A3366', title: 'Medios Aceptables de Cumplimiento (MAC/AMC)', desc: 'Documentos que describen cómo se demuestra que el diseño cumple cada requisito: análisis, ensayos, inspección, cálculo o combinación reconocida.' },
            { icon: '📉', color: '#1B5E20', title: 'Estructura del expediente técnico', desc: 'Organización completa del expediente de certificación: índice, portada, registro de revisiones, secciones y referencias cruzadas según formato de la autoridad.' },
            { icon: '⚖️', color: '#4A148C', title: 'Gestión de requisitos especiales (SC/ELOS)', desc: 'Identificación y gestión de Condiciones Especiales, Equivalencias al Nivel de Seguridad y Desviaciones cuando el diseño no se ajusta directamente.' },
            { icon: '🤝', color: '#006064', title: 'Interfaz con la autoridad aeronáutica', desc: 'Apoyo en la preparación y gestión de las reuniones de certificación con el INAC, EASA u otra autoridad: agenda, documentos de entrada y seguimiento.' }
        ],
        deliverables: [
            { icon: '📜', title: 'Documento de Base de Certificación', desc: 'Documento formal que identifica y justifica el conjunto normativo aplicable, la edición vigente de cada norma y los criterios de selección utilizados.' },
            { icon: '📋', title: 'Lista de Control de Cumplimiento (LCC) completa', desc: 'Matriz en Excel/PDF que mapea cada requisito normativo contra su medio de demostración, responsable, estado y referencia a evidencia.' },
            { icon: '📑', title: 'Medios Aceptables de Cumplimiento (MAC)', desc: 'Conjunto de documentos técnicos que describen cómo se demuestra el cumplimiento de cada requisito de la LCC.' },
            { icon: '📉', title: 'Estructura del expediente técnico', desc: 'Arquitectura completa del expediente: índice maestro, portadas normalizadas, registros de revisión y guía de organización para el equipo.' },
            { icon: '📊', title: 'Plan de certificación', desc: 'Documento que establece las fases del proceso, los hitos de revisión con la autoridad, las actividades de demostración y el cronograma estimado.' },
            { icon: '🎓', title: 'Capacitación al equipo técnico', desc: 'Sesión de formación sobre el uso de la LCC, gestión de los MAC y el proceso de interacción con la autoridad aeronáutica competente.' }
        ],
        applications: [],
        techTools: [],
        normTags: [],
        sectors: [
            { icon: '✈️', sector: 'Diseño Aeronáutico', items: ['Base de certificación para aeronave nueva bajo LAR-21/CS-23', 'LCC completa para sistema aviónico bajo DO-178C/DO-254', 'Medios de cumplimiento para estructura bajo CS-25/FAR-25', 'Expediente de Aprobación de Tipo (TC) ante el INAC'] },
            { icon: '🔧', sector: 'Modificaciones y STCs', items: ['Base de certificación para modificación mayor certificada', 'LCC para Certificado de Tipo Suplementario (STC)', 'Evaluación de impacto normativo de modificaciones de diseño', 'Expediente técnico para aprobación de reparación mayor'] },
            { icon: '🛡️', sector: 'Aviación Militar', items: ['Base de certificación bajo STANAG 4703 para UAV', 'LCC para sistemas bajo DEF STAN o MIL-SPEC', 'Compliance matrix para certificación de producto de defensa', 'Expediente para homologación ante autoridad militar'] },
            { icon: '🏭', sector: 'Productos Industriales', items: ['LCC para certificación de producto bajo SENCAMER', 'Base normativa para certificación CE o FCC', 'Compliance checklist para dispositivo médico', 'Matriz de cumplimiento bajo normas COVENIN/ISO'] },
            { icon: '⚙️', sector: 'Componentes y Equipos', items: ['LCC para aprobación de parte aeronáutica bajo PMA', 'Compliance checklist para equipo de navegación bajo TSO/ETSO', 'Base de certificación para motor o propulsor bajo CS-E', 'Expediente para aprobación de equipo de mantenimiento'] },
            { icon: '📊', sector: 'Sistemas de Gestión', items: ['Compliance checklist para auditoría SGC ISO 9001', 'LCC de cumplimiento regulatorio INAC para OMAC Part-145', 'Matriz de cumplimiento SMS aeronáutico contra ICAO Annex 19', 'Lista de verificación para inspección de aeronavegabilidad'] }
        ],
        modalities: [
            { icon: '📋', color: '#BF360C', badge: 'Alcance definido', title: 'LCC para un Requisito Normativo', desc: 'Lista de Control de Cumplimiento para una norma o sección específica: CS-23, DO-178C, ISO 9001, etc. Incluye MAC y estructura de expediente. Entrega en 1-2 semanas.' },
            { icon: '📉', color: '#C8922A', badge: 'Proceso completo', title: 'Expediente de Certificación Completo', desc: 'Base de certificación completa, LCC total, MACs y expediente estructurado para un producto o modificación. Acompañamiento durante el proceso.' },
            { icon: '🔒', color: '#0A3366', badge: 'Rescate de expediente', title: 'Auditoría de Expediente Existente', desc: 'Tienes un expediente que la autoridad ha cuestionado o rechazado. Lo auditamos, identificamos las deficiencias y lo reestructuramos.' },
            { icon: '🎓', color: '#1B5E20', badge: 'Para equipos técnicos', title: 'Capacitación en Certificación', desc: 'Formación al equipo técnico en base de certificación, uso de LCC y gestión de MACs para el tipo de producto y la autoridad específica.' }
        ],
        whyUsText: 'El Ing. José Segovia tiene formación específica en certificación aeronáutica e inspección de aeronavegabilidad del INAC. INGECONSULT conoce el lenguaje de la autoridad, los formatos que acepta y los errores más comunes que generan rechazos. No hacemos certificación de productos ordinarios —hacemos certificación técnica donde los requisitos son exigentes y el expediente debe estar impecable desde el primer día de revisión.',
        faqs: [
            { question: '¿Qué es la base de certificación de un producto aeronáutico?', answer: 'La base de certificación es el conjunto específico de normas, regulaciones y estándares —con sus ediciones vigentes— que aplican al producto que se quiere certificar. Determina exactamente QUÉ debe demostrar el fabricante o modificador para que la autoridad aeronáutica emita el certificado. Establecerla correctamente al inicio del proyecto es crítico: un error puede invalidar meses de trabajo técnico si se descubre tarde que se aplicaron los requisitos equivocados o una edición obsoleta.' },
            { question: '¿Qué es una Lista de Control de Cumplimiento (LCC)?', answer: 'Una LCC (Compliance Checklist o Compliance Matrix) lista cada requisito normativo aplicable al producto y registra para cada uno: cómo se va a demostrar su cumplimiento (análisis, ensayo, inspección, similitud), cuál es el documento que contiene esa demostración, en qué estado se encuentra, y quién es el responsable. Es el mapa de trazabilidad completo entre los requisitos normativos y las evidencias de cumplimiento. Sin ella, un proceso de certificación es un proceso de descubrimiento permanente de requisitos olvidados.' },
            { question: '¿Qué son los Medios Aceptables de Cumplimiento (MAC/AMC)?', answer: 'Un MAC o AMC es un documento técnico que describe, de forma precisa y defendible ante la autoridad, cómo el diseño cumple un requisito normativo específico. Puede demostrar el cumplimiento mediante: análisis matemático, ensayo físico, inspección, simulación computacional, similitud con diseño previamente certificado, o cualquier combinación reconocida por la norma. La calidad técnica de los MACs determina la velocidad y éxito de la aprobación por parte de la autoridad.' },
            { question: '¿Puede INGECONSULT apoyar el proceso de certificación ante el INAC venezolano?', answer: 'Sí. INGECONSULT conoce el proceso de certificación del INAC (Instituto Nacional de Aviación Civil de Venezuela) bajo los LAR. El Ing. José Segovia tiene experiencia como inspector aeronáutico de aeronavegabilidad certificado por el INAC, lo que aporta una perspectiva única sobre cómo la autoridad evalúa los expedientes técnicos. INGECONSULT apoya en la preparación de todos los documentos, la gestión de reuniones de certificación y el seguimiento hasta la emisión del certificado.' },
            { question: '¿La LCC de INGECONSULT es aceptable para la EASA o la FAA?', answer: 'Las LCC de INGECONSULT se construyen siguiendo los formatos y requisitos de trazabilidad que aceptan las principales autoridades aeronáuticas. Para la EASA se siguen los requisitos del Reg. (UE) 2018/1139, los CS aplicables y las AMC/GM de la EASA. Para la FAA se siguen los FAR aplicables y los Advisory Circulars correspondientes. Para el INAC/LAR se siguen los requisitos de los LAR aplicables y los estándares OACI de referencia.' }
        ],
        cta: {
            title: '¿Tu proceso de certificación avanza o lleva meses estancado?',
            description: 'El error más caro en certificación es descubrir tarde que la base normativa estaba mal establecida. Cuéntanos tu caso y evaluamos en qué punto está tu expediente.',
            note: 'Primera consulta sin costo · Entrega según alcance · 100% personalizado'
        }
    },
    {
        id: 'dashboard-visualizacion-datos-kpis',
        title: 'Dashboard y Visualización de Datos con KPIs Personalizados',
        shortTitle: 'Dashboard y Visualización de Datos con KPIs',
        thumbnailImage: 'assets/srv_apps.jpg',
        cardSummary: 'Diseño e implementación de dashboards interactivos y sistemas de KPIs para mantenimiento aeronáutico, gestión de proyectos y calidad industrial.',
        bcPaths: 'Inicio / Productos / Dashboard, Visualización de Datos y KPIs',
        kicker: 'Producto INGECONSULT',
        badgeCat: 'Producto',
        badgeNorms: 'Entregable listo para usar',
        mainTitleHtml: '<span class="ac">Dashboard</span> y Visualización<br/>de Datos con <span class="ac2">KPIs</span> Personalizados',
        heroSubtitleHtml: 'Tomar decisiones sin datos claros es navegar a ciegas. <strong>INGECONSULT diseña dashboards interactivos</strong> que convierten datos dispersos en una vista unificada y en tiempo real — que dice exactamente qué está pasando y qué acción tomar.',
        pills: ['Chart.js', 'Power BI', 'Python / Dash', 'Google Sheets', 'KPIs', 'Tiempo Real'],
        floatWords: [
            { t: '7%', l: '2%', w: 'KPI · OEE · MTBF · SLA' },
            { t: '19%', l: '60%', w: 'gauge · bar · line · scatter' },
            { t: '33%', l: '16%', w: 'filter · drill-down · tooltip' },
            { t: '48%', l: '70%', w: 'CPI · SPI · EVM · RAMS' },
            { t: '63%', l: '5%', w: 'threshold · alert · semaphore' },
            { t: '77%', l: '44%', w: 'real-time · API · websocket' },
            { t: '89%', l: '20%', w: 'trend · forecast · benchmark' }
        ],
        quickAnswer: 'INGECONSULT diseña e implementa dashboards interactivos y sistemas de indicadores clave (KPIs) personalizados para organizaciones industriales, aeronáuticas y de gestión. Tomamos los datos que ya tienes —hojas de cálculo, bases de datos, sistemas ERP, MRO o sensores— y los transformamos en paneles visuales que comunican el estado real de la operación en tiempo real, con alertas automáticas cuando los indicadores salen de los umbrales aceptables.',
        objectiveText: '<strong>Toma Decisiones con Certeza Visualizando tus KPIs en Tiempo Real</strong><br/>Tomar decisiones sin datos claros es navegar a ciegas y carecer de visibilidad. Los datos están en hojas de cálculo desconectadas, en sistemas que no se comunican y en reportes que llegan tarde.',
        problems: [
            { icon: '📈', text: 'Tus KPIs están en tres hojas de Excel distintas y nadie sabe cuál es la más actualizada' },
            { icon: '⏱️', text: 'El reporte mensual de indicadores tarda dos días en prepararse — cuando llega ya tiene un mes de antigüedad' },
            { icon: '🔍', text: 'No tienes visibilidad en tiempo real del estado de tu flota, tus proyectos o tu sistema de calidad' },
            { icon: '🚨', text: 'Las desviaciones críticas se descubren tarde porque nadie revisa los datos con suficiente granularidad diariamente' },
            { icon: '🗂️', text: 'Los datos de mantenimiento, calidad y proyectos están en silos — nunca se cruzan para dar una visión completa' },
            { icon: '🤷', text: 'Tienes herramientas de BI que nadie usa porque son complejas o no muestran los indicadores que importan' }
        ],
        problemRootCause: 'La mayoría de las organizaciones no carecen de datos —carecen de visibilidad. Los datos están en hojas de cálculo desconectadas, en sistemas que no se comunican y en reportes que llegan tarde. <strong>Un dashboard bien construido no es cosmético</strong>: es la diferencia entre gestionar con certeza y gestionar con suposiciones.',
        features: [
            { icon: '📡', color: '#1565C0', title: 'Datos en tiempo real', desc: 'Conexión a fuentes de datos en vivo: APIs, Google Sheets, bases de datos SQL, sensores IoT y sistemas ERP con actualización automática.' },
            { icon: '🎛️', color: '#00838F', title: 'Filtros y drill-down', desc: 'El usuario filtra por período, área, equipo o proyecto y profundiza en cualquier dato para ver el detalle completo detrás del indicador.' },
            { icon: '🚨', color: '#C8922A', title: 'Alertas automáticas', desc: 'El dashboard genera alertas visuales y notificaciones por email o WhatsApp cuando un KPI cruza el umbral de alerta o crítico definido.' },
            { icon: '📱', color: '#0A3366', title: 'Responsivo y multiplataforma', desc: 'Funciona en desktop, tablet y móvil. Accesible desde cualquier navegador sin instalar software adicional.' },
            { icon: '🔒', color: '#1B5E20', title: 'Control de acceso por rol', desc: 'Directivos, gerentes y operativos ven distintas vistas según su función. Cada usuario ve solo lo relevante para su rol.' },
            { icon: '🤖', color: '#6A1B9A', title: 'Análisis predictivo embebido', desc: 'Para clientes avanzados: modelos ML de predicción de fallas, forecasting de indicadores y análisis de tendencias integrados en el panel.' }
        ],
        deliverables: [
            { icon: '💻', title: 'Dashboard interactivo en línea', desc: 'El panel completamente funcional, conectado a los datos reales del cliente, accesible desde cualquier navegador y dispositivo.' },
            { icon: '📐', title: 'Arquitectura de datos del dashboard', desc: 'Documento técnico que describe el modelo de datos, las fuentes conectadas, la lógica de cálculo de cada KPI y las reglas de negocio aplicadas.' },
            { icon: '📊', title: 'Diccionario de KPIs', desc: 'Define cada KPI: fórmula de cálculo, fuente de datos, frecuencia de actualización, responsable y umbrales de semáforo verde/amarillo/rojo.' },
            { icon: '🎓', title: 'Capacitación al equipo usuario', desc: 'Sesión de formación sobre cómo interpretar los indicadores, usar los filtros y escalar cuando hay una alerta crítica.' },
            { icon: '🔧', title: 'Manual técnico de mantenimiento', desc: 'Guía para el administrador: cómo añadir métricas, cambiar umbrales, actualizar conexiones de datos y realizar ajustes al diseño.' },
            { icon: '🔄', title: '30 días de soporte post-entrega', desc: 'Soporte técnico para ajustes, corrección de errores de visualización, cambios en umbrales y consultas sobre el funcionamiento.' }
        ],
        applications: [],
        techTools: [],
        normTags: [],
        sectors: [
            { icon: '✈️', sector: 'MRO Aeronáutico', items: ['Dashboard de flota: disponibilidad, MTBF, MTTR por aeronave', 'Panel de inspecciones programadas vs ejecutadas', 'KPIs de confiabilidad RAMS en tiempo real', 'Mapa de vencimientos de componentes y certificaciones'] },
            { icon: '📊', sector: 'Gestión de Proyectos', items: ['Dashboard de cartera: CPI, SPI, % avance por proyecto', 'Panel de gestión del valor ganado (EVM) en tiempo real', 'KPIs de recursos: asignación, carga y productividad', 'Semáforo de riesgos activos por proyecto'] },
            { icon: '✅', sector: 'Calidad ISO', items: ['KPIs del SGC: no conformidades abiertas, eficacia de CAPA', 'Panel de satisfacción del cliente con tendencia', 'Indicadores de auditorías internas: hallazgos abiertos/cerrados', 'Tendencia de indicadores de proceso con límites SPC'] },
            { icon: '⚙️', sector: 'Mantenimiento Industrial', items: ['OEE (Overall Equipment Effectiveness) por línea', 'Panel de mantenimiento correctivo vs preventivo vs predictivo', 'KPIs de almacén técnico: rotación, stockouts, nivel de servicio', 'Dashboard de costos de mantenimiento por equipo'] },
            { icon: '💼', sector: 'Alta Dirección', items: ['Executive dashboard: indicadores estratégicos en una pantalla', 'Scorecard balanceado (BSC) con las cuatro perspectivas', 'KPIs de transformación digital: automatizaciones, adopción IA', 'Panel de alertas críticas para decisión ejecutiva inmediata'] },
            { icon: '🎓', sector: 'Academia', items: ['Métricas de investigación: publicaciones, proyectos, impacto', 'Seguimiento de tesis y trabajos de grado por cohorte', 'KPIs de desempeño académico por programa', 'Indicadores de actividad formativa y certificaciones'] }
        ],
        modalities: [
            { icon: '📊', color: '#1565C0', badge: 'Más rápido', title: 'Dashboard Básico', desc: 'Panel de hasta 8 KPIs conectado a una fuente de datos principal. Diseño limpio, filtros básicos y alertas por umbral. Entrega en 5-7 días.' },
            { icon: '🎛️', color: '#0A3366', badge: 'El más completo', title: 'Dashboard Avanzado', desc: 'Panel completo con múltiples fuentes de datos, drill-down, filtros dinámicos, alertas automáticas y control de acceso por rol. Entrega en 10-18 días.' },
            { icon: '🗺️', color: '#00838F', badge: 'Visión total', title: 'Sistema de Dashboards', desc: 'Conjunto de paneles interconectados para distintos niveles (operativo, táctico, estratégico) con arquitectura de datos unificada.' },
            { icon: '🔍', color: '#C8922A', badge: 'Paneles existentes', title: 'Auditoría de Dashboard Existente', desc: 'Tienes un dashboard que no se usa o muestra datos incorrectos. Lo auditamos y rediseñamos para que funcione de verdad.' }
        ],
        whyUsText: 'INGECONSULT diseña dashboards para los procesos que domina: mantenimiento aeronáutico (RAMS, MTBF, disponibilidad de flota), gestión de proyectos (EVM, CPI, SPI), calidad ISO y análisis estadístico avanzado. Cada KPI tiene una definición precisa, una fórmula validada y un umbral establecido con criterio de ingeniería — no con suposiciones de diseñador gráfico.',
        faqs: [
            { question: '¿Qué diferencia a un dashboard bien diseñado de un reporte en Excel?', answer: 'Un Excel actualizado manualmente una vez al mes es una foto del pasado. Un dashboard bien diseñado es una ventana al presente: datos actualizados automáticamente desde sus fuentes, indicadores calculados con la fórmula correcta, alertas que avisan cuando algo sale del umbral, y una interfaz que cualquier usuario navega sin conocimientos técnicos. La diferencia operacional es que las decisiones se toman con información actual, no con datos de semanas atrás.' },
            { question: '¿Qué herramientas usa INGECONSULT para construir dashboards?', answer: 'Dependiendo del caso de uso: Chart.js + Python/Flask para dashboards web personalizados de alta performance (ideal para mantenimiento aeronáutico y sistemas industriales), Power BI para organizaciones en el ecosistema Microsoft 365, Google Looker Studio para casos conectados a Google Sheets, y Python con Plotly/Dash o Streamlit para dashboards con modelos predictivos embebidos.' },
            { question: '¿Cómo se conecta el dashboard a los datos de mi empresa?', answer: 'Dependiendo de dónde estén los datos: Google Sheets (conexión directa vía API), base de datos SQL (conector nativo o API), sistema ERP o MRO (API REST o exportación automatizada periódica). Si los datos aún están en Excel, se diseña un proceso de carga o se migran a una fuente más apropiada.' },
            { question: '¿Puede el dashboard generar alertas cuando un KPI sale del límite?', answer: 'Sí, es función estándar. Cuando un KPI cruza el umbral definido, el sistema puede: cambiar el color del indicador (semáforo), enviar notificación por email a los responsables, enviar mensaje por WhatsApp al supervisor, y registrar el evento en el log del sistema. Las condiciones de alerta son completamente configurables.' },
            { question: '¿Qué es un Diccionario de KPIs y por qué es importante?', answer: 'El Diccionario de KPIs es el documento que define cada indicador con precisión: su nombre, fórmula exacta de cálculo, fuente de datos, frecuencia de actualización, responsable de gestión, y umbrales de semáforo. Sin este documento, los mismos números se interpretan de formas distintas según quién los lea, generando discusiones en lugar de decisiones. INGECONSULT lo entrega con cada dashboard.' }
        ],
        cta: {
            title: '¿Sigues gestionando con "ojímetro" o con datos reales?',
            description: 'No esperes al reporte del próximo mes para saber que algo salió mal. Implementa un dashboard que te diga hoy lo que necesitas saber hoy.',
            note: 'Primera consulta sin costo · Entrega según alcance · 100% personalizado'
        }
    },
    {
        id: 'diseno-levantamiento-productos-servicios-proyectos',
        title: 'Diseño y Levantamiento de Productos y Servicios para Desarrollo de Proyectos',
        shortTitle: 'Diseño y Levantamiento de Productos',
        thumbnailImage: 'assets/srv_pm.jpg',
        cardSummary: 'Diseño conceptual, levantamiento de requerimientos y estructuración de productos y servicios nuevos para organizaciones venezolanas.',
        bcPaths: 'Inicio / Productos / Diseño y Levantamiento de Productos y Servicios',
        kicker: 'Producto INGECONSULT',
        badgeCat: 'Producto',
        badgeNorms: 'Entregable listo para usar',
        mainTitleHtml: 'Diseño y <span class="ac">Levantamiento</span><br/>de Productos y Servicios<br/>para <span class="ac2">Desarrollo de Proyectos</span>',
        heroSubtitleHtml: 'Muchas organizaciones tienen ideas brillantes de nuevos productos o servicios que nunca llegan a desarrollarse porque nadie estructuró correctamente qué son, para quién son, qué problema resuelven y qué se necesita para crearlos. <strong>INGECONSULT hace ese trabajo de diseño y levantamiento</strong> — convirtiendo la idea en un brief técnico ejecutable.',
        pills: ['Product Brief', 'Levantamiento END', 'Diseño Conceptual', 'User Stories', 'Canvas de Producto', 'Roadmap'],
        floatWords: [
            { t: '7%', l: '2%', w: 'concept · design · prototype · test' },
            { t: '19%', l: '60%', w: 'user story · persona · job-to-be-done' },
            { t: '33%', l: '16%', w: 'value proposition · canvas · BMC' },
            { t: '48%', l: '70%', w: 'feature · requirement · constraint' },
            { t: '63%', l: '5%', w: 'MVP · backlog · sprint · release' },
            { t: '77%', l: '44%', w: 'stakeholder · scope · feasibility' },
            { t: '89%', l: '20%', w: 'as-is · to-be · gap · roadmap' }
        ],
        quickAnswer: 'INGECONSULT acompaña a organizaciones e individuos en el proceso de diseño y levantamiento de nuevos productos y servicios que serán el objeto de un proyecto de desarrollo. Este proceso cubre: la definición precisa del concepto del producto o servicio, el levantamiento y documentación de los requerimientos funcionales y no funcionales, la definición del público objetivo y la propuesta de valor, el análisis de viabilidad técnica y económica preliminar, y la elaboración del Product Brief o documento de definición del producto listo para ser presentado a un equipo de desarrollo, a inversores o a la dirección de la organización.',
        objectiveText: '<strong>Convierte tu Idea en un Producto Real con un Diseño Técnico Profesional</strong><br/>Muchas organizaciones tienen ideas brillantes de nuevos productos o servicios que nunca llegan a desarrollarse porque nadie estructuró correctamente qué son, para quién son, qué problema resuelven y qué se necesita para crearlos.',
        problems: [
            { icon: '💡', text: 'Tienes una idea de producto o servicio pero no sabes cómo estructurarla en un documento técnico ejecutable' },
            { icon: '🎯', text: 'No tienes claro para quién es exactamente el producto, qué problema resuelve y qué lo diferencia de lo que ya existe' },
            { icon: '📋', text: 'Cada vez que explicas la idea de tu producto obtienes interpretaciones distintas porque no está documentada con precisión' },
            { icon: '🗺️', text: 'Tu equipo de desarrollo empezó a construir algo sin una definición clara y ahora hay confusión sobre qué debe hacer el producto' },
            { icon: '💰', text: 'No tienes un análisis de viabilidad que justifique la inversión en el desarrollo del producto ante tu dirección o inversores' },
            { icon: '🛤️', text: 'No tienes un roadmap del producto que establezca qué se construye primero, qué sigue y qué queda para versiones futuras' }
        ],
        problemRootCause: 'La mayoría de los proyectos de desarrollo de nuevos productos y servicios fracasan no en la ejecución técnica —sino antes: en la definición. El producto no estaba bien definido, el público objetivo no estaba claro, los requerimientos eran ambiguos o la viabilidad no había sido evaluada antes de invertir en el desarrollo. <strong>INGECONSULT entra en esa fase de definición</strong> —antes de escribir una sola línea de código o diseñar una sola pieza— para que el equipo de desarrollo trabaje sobre una base sólida.',
        features: [
            { icon: '🎯', color: '#4A148C', title: 'Definición del concepto de producto', desc: 'Descripción precisa de qué es el producto o servicio, qué problema resuelve, para quién es y qué lo diferencia de las alternativas existentes.' },
            { icon: '👥', color: '#1565C0', title: 'Levantamiento de requerimientos END', desc: 'Entrevistas estructuradas con stakeholders clave para identificar y documentar todos los requerimientos funcionales, no funcionales y restricciones del producto.' },
            { icon: '🗺️', color: '#C8922A', title: 'Canvas y propuesta de valor', desc: 'Aplicación de herramientas de diseño estratégico: Business Model Canvas, Value Proposition Canvas y Lean Canvas para estructurar la viabilidad del producto.' },
            { icon: '📋', color: '#1B5E20', title: 'User Stories y criterios de aceptación', desc: 'Documentación de las funcionalidades del producto en formato User Stories con criterios de aceptación claros y priorizados para el equipo de desarrollo.' },
            { icon: '📊', color: '#BF360C', title: 'Análisis de viabilidad preliminar', desc: 'Evaluación técnica y económica inicial: ¿puede construirse?, ¿cuánto costará aproximadamente?, ¿el mercado justifica la inversión?' },
            { icon: '🛣️', color: '#006064', title: 'Roadmap del producto', desc: 'Hoja de ruta del desarrollo: MVP (versión mínima viable), fases posteriores, funcionalidades por release y criterios de éxito de cada fase.' }
        ],
        deliverables: [
            { icon: '📄', title: 'Product Brief completo', desc: 'Documento que describe el producto con precisión: concepto, propuesta de valor, público objetivo, funcionalidades principales, requerimientos técnicos y criterios de éxito.' },
            { icon: '📋', title: 'Catálogo de requerimientos documentado', desc: 'Lista completa de requerimientos funcionales y no funcionales, clasificados por prioridad (MoSCoW) y con criterios de aceptación definidos.' },
            { icon: '🗺️', title: 'Canvas y propuesta de valor', desc: 'Business Model Canvas o Value Proposition Canvas del producto, con la propuesta de valor claramente articulada para el público objetivo.' },
            { icon: '📖', title: 'User Stories priorizadas', desc: 'Conjunto completo de historias de usuario con criterios de aceptación, organizadas en épicas y priorizadas para el backlog del equipo de desarrollo.' },
            { icon: '🛣️', title: 'Roadmap del producto', desc: 'Hoja de ruta visual del desarrollo: MVP, fases posteriores, funcionalidades por release, hitos y criterios de éxito de cada etapa.' },
            { icon: '📊', title: 'Análisis de viabilidad técnica y económica', desc: 'Evaluación preliminar de viabilidad técnica y estimación de esfuerzo e inversión requeridos para el desarrollo del producto.' }
        ],
        applications: [],
        techTools: [],
        normTags: [],
        sectors: [
            { icon: '🤖', sector: 'Productos de IA y Tecnología', items: ['Definición de un dashboard de mantenimiento predictivo nuevo', 'Levantamiento de requerimientos para app móvil de inspección NDT', 'Brief de producto para gemelo digital de sistema industrial', 'Requerimientos de un sistema de automatización de reportes con IA'] },
            { icon: '💼', sector: 'Servicios Empresariales', items: ['Estructuración de un nuevo servicio de consultoría o asesoría', 'Diseño de un programa formativo nuevo desde cero', 'Brief para plataforma digital de gestión de clientes', 'Definición de un producto de auditoría técnica estructurado'] },
            { icon: '✈️', sector: 'Productos Aeronáuticos', items: ['Definición conceptual de un equipo o componente aeronáutico nuevo', 'Levantamiento de requerimientos para sistema de mantenimiento MRO', 'Brief técnico para modificación mayor a aeronave certificada', 'Requerimientos de sistema de monitoreo de condición embarcado'] },
            { icon: '🎓', sector: 'Academia y Formación', items: ['Diseño de un nuevo programa de formación o curso especializado', 'Levantamiento de requerimientos de plataforma educativa digital', 'Brief para kit o herramienta didáctica de ingeniería', 'Estructuración de un producto de consultoría académica nuevo'] },
            { icon: '⚙️', sector: 'Manufactura e Industria', items: ['Diseño conceptual de un nuevo producto industrial o equipo', 'Brief técnico para proceso o servicio de mantenimiento industrial', 'Levantamiento de requerimientos de sistema de control de producción', 'Definición de servicio de inspección técnica especializado'] },
            { icon: '🚀', sector: 'Emprendimiento', items: ['Estructuración de un emprendimiento tecnológico desde la idea', 'Canvas y validación de propuesta de valor antes de invertir', 'Brief para MVP de aplicación o plataforma digital', 'Roadmap de desarrollo para startup de ingeniería o tecnología'] }
        ],
        modalities: [
            { icon: '💡', color: '#4A148C', badge: 'El documento base', title: 'Product Brief', desc: 'Definición completa de un producto o servicio en un documento ejecutivo: concepto, propuesta de valor, público objetivo, funcionalidades y requerimientos principales. Entrega en 5-8 días.' },
            { icon: '📋', color: '#1565C0', badge: 'Para equipos de desarrollo', title: 'Levantamiento de Requerimientos', desc: 'Proceso completo de entrevistas con stakeholders, documentación de requerimientos funcionales y no funcionales, User Stories y criterios de aceptación priorizados. Entrega en 1-2 semanas.' },
            { icon: '🗺️', color: '#C8922A', badge: 'El más completo', title: 'Diseño Estratégico + Roadmap', desc: 'Canvas del producto, análisis de viabilidad, propuesta de valor y roadmap de desarrollo completo. Incluye el Product Brief y el catálogo de requerimientos. Entrega en 2-3 semanas.' },
            { icon: '⚡', color: '#1B5E20', badge: 'Resultado inmediato', title: 'Sprint de Definición (Workshop)', desc: 'Sesión intensiva de 1-2 días con el equipo fundador o responsable del producto para definir en tiempo real el concepto, requerimientos y roadmap mediante metodología de Design Sprint.' }
        ],
        whyUsText: 'INGECONSULT combina la ingeniería de requerimientos según ISO/IEC/IEEE 29148, la gestión del alcance del PMBOK y la experiencia práctica en desarrollo de productos técnicos: dashboards industriales, gemelos digitales, sistemas de automatización y herramientas de análisis. Eso significa que el levantamiento no es solo hacer preguntas —es traducir las necesidades reales del negocio a requerimientos técnicos ejecutables que un equipo de desarrollo pueda implementar sin ambigüedades.',
        faqs: [
            { question: '¿Qué diferencia hay entre un Product Brief y un Statement of Work?', answer: 'Un Product Brief es un documento de definición interna del producto: describe qué es el producto, para quién es, qué problema resuelve y cuáles son sus funcionalidades principales. Es el documento de partida que define la visión del producto antes de que comience el desarrollo. Un Statement of Work (SoW) es un documento contractual que describe el trabajo que realizará un proveedor externo para desarrollar ese producto: entregables específicos, plazos, criterios de aceptación y responsabilidades. El Product Brief antecede al SoW y es la base sobre la cual se elabora.' },
            { question: '¿Qué es el levantamiento de requerimientos y por qué es crítico antes de desarrollar?', answer: 'El levantamiento de requerimientos es el proceso sistemático de identificar, documentar y validar todas las funcionalidades, restricciones y características que debe tener el producto o servicio. Es crítico porque los cambios de requerimientos cuestan exponencialmente más a medida que avanza el desarrollo: un cambio en la fase de definición cuesta 1x, el mismo cambio en la fase de diseño cuesta 5x, en la fase de desarrollo cuesta 10x, y en producción puede costar 100x o ser inviable. INGECONSULT invierte el tiempo necesario en el levantamiento para que el equipo de desarrollo construya lo correcto desde el primer sprint.' },
            { question: '¿Qué es un MVP y cómo lo define INGECONSULT en el roadmap?', answer: 'Un MVP (Minimum Viable Product) es la versión más simple del producto que contiene solo las funcionalidades suficientes para ser usada por los primeros usuarios, validar las hipótesis más importantes del negocio y generar aprendizaje real con el menor esfuerzo de desarrollo posible. INGECONSULT define el MVP identificando las User Stories de mayor prioridad (Must Have en el modelo MoSCoW), eliminando todo lo que sea agradable pero no esencial para la primera versión, y construyendo el roadmap con las fases posteriores que añaden funcionalidades progresivamente.' },
            { question: '¿Puede INGECONSULT ayudar a definir un producto de IA desde cero?', answer: 'Sí, y es uno de los casos de uso donde INGECONSULT aporta más valor diferencial. Definir un producto de IA requiere entender simultáneamente las capacidades y limitaciones de los modelos disponibles (ChatGPT, Claude, modelos ML), los requerimientos del negocio, los datos necesarios para entrenar o usar el modelo, la arquitectura técnica viable y los criterios de éxito del producto. INGECONSULT tiene experiencia construyendo dashboards predictivos, gemelos digitales, sistemas de automatización con LLMs y pipelines de ML, lo que permite levantar requerimientos de IA con criterio técnico real, no con expectativas irrealistas.' },
            { question: '¿Cuánto tiempo toma el proceso de diseño y levantamiento de un producto?', answer: 'Un Product Brief de un producto o servicio bien delimitado toma 5 a 8 días hábiles. Un levantamiento completo de requerimientos con User Stories priorizadas toma 1 a 2 semanas. Un diseño estratégico completo que incluye Canvas, análisis de viabilidad y roadmap toma de 2 a 3 semanas. Un Sprint de Definición en formato workshop intensivo entrega el Product Brief y el roadmap en 1-2 días de trabajo conjunto con el equipo. La duración depende de la complejidad del producto y la disponibilidad del equipo del cliente para las sesiones de trabajo.' }
        ],
        cta: {
            title: '¿Tu idea merece quedarse en papel o convertirse en un producto real?',
            description: 'El primer paso para que algo exista es definirlo correctamente. No dejes que la ambigüedad mate tu proyecto antes de empezar.',
            note: 'Primera consulta sin costo · Entrega según alcance · 100% personalizado'
        }
    },
    {
        id: 'manuales-normas-procedimientos-calidad',
        title: 'Elaboración de Manuales, Normas y Procedimientos Adecuados a la Organización',
        shortTitle: 'Manuales, Normas y Procedimientos',
        thumbnailImage: 'assets/srv_data.jpg',
        cardSummary: 'Elaboración de manuales de calidad ISO, procedimientos operativos (SOPs), instructivos técnicos, manuales aeronáuticos Part-145 y normas internas adecuadas a cada organización.',
        bcPaths: 'Inicio / Productos / Manuales, Normas y Procedimientos',
        kicker: 'Producto INGECONSULT',
        badgeCat: 'Producto',
        badgeNorms: 'Entregable listo para usar',
        mainTitleHtml: 'Elaboración de <span class="ac">Manuales, Normas</span><br/>y <span class="ac2">Procedimientos</span><br/>Adecuados a tu Organización',
        heroSubtitleHtml: 'El conocimiento que solo existe en la cabeza de una persona es el riesgo más silencioso de cualquier organización. <strong>INGECONSULT documenta ese conocimiento</strong> en manuales, normas y procedimientos técnicos profesionales — estructurados según la norma aplicable y redactados para quien los ejecuta.',
        pills: ['Manuales ISO', 'SOPs / POEs', 'Instructivos técnicos', 'BPMN / Flujogramas', 'Checklist', 'Part-145 / LAR'],
        floatWords: [
            { t: '7%', l: '2%', w: 'SOP · POE · WI · QP' },
            { t: '19%', l: '60%', w: 'ISO 9001 · Part-145 · LAR' },
            { t: '33%', l: '16%', w: 'BPMN · swimlane · flujograma' },
            { t: '48%', l: '70%', w: 'versión · revisión · aprobación' },
            { t: '63%', l: '5%', w: 'objetivo · alcance · responsable' },
            { t: '77%', l: '44%', w: 'herramientas · materiales · EPP' },
            { t: '89%', l: '20%', w: 'diagrama · tabla · referencia' }
        ],
        quickAnswer: 'INGECONSULT elabora manuales de procedimientos, instructivos técnicos, normas internas, procedimientos operativos estándar (SOPs/POEs), manuales de calidad ISO, manuales de organización de mantenimiento aeronáutico y cualquier documento normativo que la organización necesite. Cada documento se construye con rigor técnico, estructura normativa correcta, lenguaje claro orientado al usuario final, y diseño que facilita la consulta y verificación durante la ejecución real.',
        objectiveText: '<strong>Estandariza tu Operación y Protege el Conocimiento con Documentación Profesional</strong><br/>El conocimiento que solo existe en la cabeza de una persona es el riesgo más silencioso de cualquier organización. La documentación no es burocracia: es el sistema nervioso que hace que la organización funcione igual.',
        problems: [
            { icon: '🧠', text: 'El conocimiento de cómo se hacen las cosas está en la cabeza de una sola persona y no está documentado' },
            { icon: '📄', text: 'Tienes procedimientos escritos pero son informales, desactualizados y nadie los consulta porque son difíciles de usar' },
            { icon: '⌚', text: 'En una auditoría ISO o aeronáutica te exigen procedimientos documentados que no tienes o están incompletos' },
            { icon: '🔄', text: 'Cada persona hace el mismo proceso de forma diferente porque no hay un estándar documentado y aprobado' },
            { icon: '⚠️', text: 'Incorporar personal nuevo tarda meses porque no hay manuales de inducción ni instructivos de las tareas críticas' },
            { icon: '🗺️', text: 'Tu equipo prepara manuales internamente pero sin el formato normativo ni el nivel técnico requerido para certificación' }
        ],
        problemRootCause: 'Las organizaciones que dependen del conocimiento tácito —"así lo hacemos nosotros", "pregúntale a Fulano"— son frágiles: vulnerables a la rotación de personal, inconsistentes en la ejecución y débiles ante auditorías. <strong>La documentación no es burocracia</strong>: es el sistema nervioso que hace que la organización funcione igual de bien con cualquier persona ejecutando el proceso.',
        features: [
            { icon: '📄', color: '#1B5E20', title: 'Estructura normativa correcta', desc: 'Cada documento sigue la estructura exigida por la norma aplicable: ISO 9001, Part-145, LAR, ICAO o el estándar interno de la organización.' },
            { icon: '🗣️', color: '#F57F17', title: 'Lenguaje orientado al usuario', desc: 'Redactado para quien ejecuta el proceso, no para quien lo diseñó. Instrucciones claras, sin ambigüedad, con el nivel técnico correcto.' },
            { icon: '📊', color: '#0A3366', title: 'Diagramas y flujogramas BPMN', desc: 'Cada proceso complejo se acompaña de su representación visual BPMN, facilitando la comprensión y verificación durante la ejecución.' },
            { icon: '✅', color: '#C8922A', title: 'Checklists de verificación integradas', desc: 'Los pasos críticos se acompañan de listas de verificación que el ejecutor usa como ayuda visual durante la tarea.' },
            { icon: '🔄', color: '#4A148C', title: 'Control documental completo', desc: 'Portada con número de versión, fecha, autor, revisor y aprobador. Registro de cambios. Distribución controlada. Ciclo de revisión.' },
            { icon: '🔗', color: '#006064', title: 'Referencias normativas integradas', desc: 'Cada instrucción técnica referencia las normas que la sustentan: ISO, ATA, LAR, SRM, AMM u otros estándares aplicables.' }
        ],
        deliverables: [
            { icon: '📘', title: 'Manual o procedimiento en Word/PDF', desc: 'El documento final en formato Word editable y PDF publicable, con contenido técnico completo, diagramas y verificaciones integradas.' },
            { icon: '📋', title: 'Control documental normalizado', desc: 'Portada normalizada, registro de cambios, índice de revisiones, tabla de codificación y matriz de distribución controlada.' },
            { icon: '🗺️', title: 'Flujogramas y diagramas BPMN', desc: 'Representaciones visuales de los procesos en alta resolución, editables en Lucidchart o Bizagi.' },
            { icon: '☑️', title: 'Checklists de verificación independientes', desc: 'Listas de verificación listas para imprimir y usar en campo, planta o hangar durante la ejecución del proceso.' },
            { icon: '🎓', title: 'Sesión de revisión con el equipo', desc: 'Reunión de presentación del documento final con el equipo responsable del proceso, para validar contenido y practicabilidad.' },
            { icon: '🔄', title: 'Una ronda de revisiones incluida', desc: 'Una ronda completa de correcciones basadas en los comentarios del cliente antes de la entrega del documento final aprobado.' }
        ],
        applications: [],
        techTools: [],
        normTags: [],
        sectors: [
            { icon: '✈️', sector: 'MRO Aeronáutico', items: ['Manual de Organización de Mantenimiento (MOM) para OMAC', 'Procedimientos de inspección estructural referenciados al SRM', 'Instructivos de ensayos no destructivos según ASTM', 'Manual de control documental aeronáutico para auditorías INAC'] },
            { icon: '✅', sector: 'Sistemas ISO', items: ['Manual de Calidad del SGC ISO 9001:2015 completo', 'Procedimientos documentados obligatorios del SGC', 'Instructivos de trabajo para procesos críticos', 'Manual de gestión de no conformidades y acciones CAPA'] },
            { icon: '⚙️', sector: 'Mantenimiento Industrial', items: ['Manual de mantenimiento preventivo por equipo y frecuencia', 'Instructivos de lubricación, ajuste y calibración', 'Procedimiento de gestión de órdenes de trabajo', 'Manual de seguridad para intervenciones en equipos energizados'] },
            { icon: '💼', sector: 'Gestión y Procesos', items: ['Manual de procesos de la organización con mapa de procesos', 'Procedimientos de gestión: compras, contratación, comunicación', 'Manual de inducción para personal nuevo', 'Instructivos de uso de herramientas digitales y sistemas'] },
            { icon: '🔒', sector: 'Seguridad Industrial', items: ['Manual de gestión de seguridad y salud (SMS/SG-SST)', 'Instructivos de análisis de riesgo por puesto de trabajo (APR)', 'Procedimiento de investigación de incidentes y accidentes', 'Manual de respuesta a emergencias por tipo de evento'] },
            { icon: '🎓', sector: 'Academia', items: ['Manual de procedimientos académicos y de investigación', 'Instructivos de laboratorio con normas de seguridad', 'Guía de elaboración de trabajos de grado por normativa', 'Procedimiento de evaluación y acreditación de cursos'] }
        ],
        modalities: [
            { icon: '📄', color: '#1B5E20', badge: 'Más rápido', title: 'Documento Único', desc: 'Un procedimiento, instructivo o manual corto (hasta 20 páginas) para una tarea específica y bien delimitada. Entrega en 5-8 días.' },
            { icon: '📚', color: '#F57F17', badge: 'Proceso completo', title: 'Set de Documentos por Proceso', desc: '3 a 8 documentos relacionados que cubren un proceso completo: procedimiento + instructivos + checklists. Entrega en 2-3 semanas.' },
            { icon: '🗺️', color: '#0A3366', badge: 'Para certificación', title: 'Sistema Documental Completo', desc: 'Toda la documentación de un sistema de gestión: manual de calidad, procedimientos, instructivos y registros. Para certificación.' },
            { icon: '🔍', color: '#C8922A', badge: 'Docs existentes', title: 'Revisión y Actualización', desc: 'Tienes documentos existentes desactualizados o que no cumplen la normativa vigente. Los revisamos, actualizamos y reformateamos.' }
        ],
        whyUsText: 'INGECONSULT documenta lo que conoce: manuales aeronáuticos bajo Part-145 y LAR, procedimientos ISO con la estructura de la norma, instructivos técnicos de END bajo ASTM, y procedimientos de gestión alineados con el PMBOK. Cada documento lo redacta alguien que ha ejecutado el proceso — no alguien que lo interpretó desde un manual genérico. Esa diferencia se nota en el primer párrafo.',
        faqs: [
            { question: '¿Qué diferencia hay entre un manual, un procedimiento y un instructivo de trabajo?', answer: 'Un manual es el documento de nivel superior que describe el sistema completo: su política, alcance, estructura y procesos. Un procedimiento describe cómo se ejecuta un proceso completo: entradas, pasos, responsables, salidas y registros. Un instructivo de trabajo (WI) describe cómo ejecutar una tarea específica dentro de un proceso: paso a paso, con el nivel de detalle suficiente para que una persona competente lo siga sin supervisión adicional. Los tres niveles son complementarios y forman la pirámide documental de cualquier sistema de gestión.' },
            { question: '¿Los documentos cumplen los requisitos de ISO 9001 o de la regulación aeronáutica Part-145?', answer: 'Sí. INGECONSULT conoce en detalle los requisitos documentales de ISO 9001:2015 (cláusula 7.5), los requisitos de documentación de Part-145 y las normativas LAR correspondientes. Cada documento se elabora con la estructura, el contenido y el control documental que exige la norma aplicable, directamente auditable sin ajustes adicionales.' },
            { question: '¿Puede INGECONSULT elaborar el Manual de Organización de Mantenimiento (MOM) de una OMAC?', answer: 'Sí. El MOM describe cómo está estructurada y cómo opera una OMAC aeronáutica bajo Part-145 y los LAR venezolanos. INGECONSULT elabora el MOM completo incluyendo: descripción de la organización e instalaciones, alcance de habilitaciones, política y procedimientos de calidad, procedimientos de mantenimiento, gestión de subcontratistas y todos los apartados exigidos por el INAC para aprobación o renovación de certificación.' },
            { question: '¿Cuánto tiempo toma elaborar un set de documentos para el SGC ISO 9001?', answer: 'Un conjunto básico —manual de calidad, 6 procedimientos documentados principales, contexto de la organización, política, objetivos y mapa de procesos— toma entre 4 y 8 semanas dependiendo de la complejidad de la organización. Un sistema documental completo puede tomar de 8 a 14 semanas.' },
            { question: '¿Qué información necesita INGECONSULT para elaborar un manual o procedimiento?', answer: 'El proceso comienza con una entrevista de levantamiento con quien conoce el proceso: experto técnico, supervisor y responsable. Se recopila: descripción del proceso actual, normas o regulaciones aplicables, equipos y materiales involucrados, puntos de control críticos, errores frecuentes que el instructivo debe prevenir, y cualquier documento existente aunque esté desactualizado.' }
        ],
        cta: {
            title: '¿Tu organización depende de personas o de procesos documentados?',
            description: 'La libertad operacional comienza cuando el conocimiento deja de ser tácito y se convierte en un activo documentado de la empresa.',
            note: 'Primera consulta sin costo · Entrega según alcance · 100% personalizado'
        }
    },
    {
        id: 'diseno-optimizacion-prompts-profesionales',
        title: 'Diseño y Optimización de Prompts Profesionales',
        shortTitle: 'Diseño de Prompts Profesionales',
        thumbnailImage: 'assets/srv_apps.jpg',
        cardSummary: 'Servicio de diseño y optimización de prompts profesionales según metodologías RISEN, CIDI, COSTAR, APE, Ciclo de Tarea y Chain-of-Thought.',
        bcPaths: 'Inicio / Productos / Diseño de Prompts Profesionales',
        kicker: 'Producto INGECONSULT',
        badgeCat: 'Producto',
        badgeNorms: 'No es un curso, es un entregable',
        mainTitleHtml: 'Diseño y Optimización de<br/><span class="ac">Prompts Profesionales</span><br/>según Metodologías y <span class="ac2">Frameworks</span>',
        heroSubtitleHtml: 'Un prompt mal diseñado desperdicia tiempo y genera resultados genéricos.<br/>Un prompt <strong>profesional y bien construido</strong> convierte cualquier modelo de IA<br/>en un asistente técnico de alto rendimiento — <strong>consistente, preciso y accionable.</strong>',
        pills: ['RISEN', 'CIDI', 'COSTAR', 'APE', 'Ciclo de Tarea', 'Chain-of-Thought'],
        floatWords: [
            { t: '7%', l: '2%', w: 'RISEN · CIDI · COSTAR · APE' },
            { t: '19%', l: '60%', w: 'Chain-of-Thought · CoT · Few-Shot' },
            { t: '33%', l: '16%', w: 'Role · Instructions · Steps · End Goal · Narrowing' },
            { t: '48%', l: '70%', w: 'Ciclo de Tarea · Pipeline · Encadenamiento' },
            { t: '63%', l: '5%', w: 'Context · Objective · Style · Tone · Audience · Response' },
            { t: '77%', l: '44%', w: 'Action · Purpose · Expectation · Output Format' },
            { t: '89%', l: '20%', w: 'Temperature · Top-P · System Prompt · Few-Shot Examples' }
        ],
        quickAnswer: 'INGECONSULT diseña y optimiza prompts profesionales a medida para personas, equipos y organizaciones que usan modelos de Inteligencia Artificial Generativa en su trabajo. Un prompt mal diseñado desperdicia tiempo, genera respuestas genéricas e inconsistentes y obliga a repetir el mismo trabajo manualmente. Un prompt profesional, construido con el framework correcto para la tarea correcta, convierte cualquier modelo de IA en un asistente técnico de alto rendimiento que produce resultados consistentes, precisos y directamente accionables.',
        objectiveText: '<strong>Desbloquea el Potencial Real de la IA con la Ingeniería de Prompts</strong><br/>Un prompt mal diseñado desperdicia tiempo y genera resultados genéricos. Un prompt profesional convierte cualquier modelo de IA en un asistente técnico de alto rendimiento.',
        problems: [
            { icon: '😤', text: 'Escribes el mismo prompt de diez formas distintas y el resultado sigue siendo mediocre' },
            { icon: '⏱️', text: 'Pierdes 30-60 minutos al día reformulando instrucciones que deberían funcionar a la primera' },
            { icon: '📉', text: 'Los resultados de la IA en tu equipo son inconsistentes — cada persona obtiene algo diferente del mismo modelo' },
            { icon: '🤯', text: 'El modelo alucina, divaga o produce respuestas que no sirven para tu contexto técnico o profesional' },
            { icon: '🔍', text: 'Copiaste un prompt de internet, lo adaptaste un poco y nunca funciona como esperabas' },
            { icon: '🏢', text: 'Tu empresa adoptó herramientas de IA pero no tiene un estándar de prompts — cada quien hace lo que puede' }
        ],
        problemRootCause: 'Todos estos problemas tienen la misma causa: el prompt no fue <strong>diseñado</strong>, fue <strong>improvisado</strong>. La diferencia entre un prompt que funciona consistentemente y uno que falla el 70% de las veces no está en el modelo de IA — está en la ingeniería del prompt. INGECONSULT convierte esa ingeniería en un producto entregable listo para usar.',
        features: [
            { icon: '🧠', color: '#7B1FA2', title: 'RISEN', desc: 'El framework más completo para tareas complejas. Define el rol del modelo, las instrucciones precisas, los pasos del proceso, el objetivo final y las restricciones. Ideal para redacción técnica, análisis de documentos, generación de informes y consultoría especializada.' },
            { icon: '📊', color: '#1565C0', title: 'CIDI', desc: 'Framework estructurado para tareas analíticas y de procesamiento de datos. Establece el contexto operacional, la instrucción específica, los datos de entrada y el indicador de calidad del resultado esperado. Muy eficaz para análisis estadístico, revisión de procesos y auditorías.' },
            { icon: '🗣️', color: '#00695C', title: 'COSTAR', desc: 'El framework de comunicación por excelencia. Controla simultáneamente el contenido, el estilo, el tono, la audiencia objetivo y el formato de respuesta. Ideal para generación de contenido de marketing, comunicaciones corporativas y material formativo.' },
            { icon: '⚡', color: '#E65100', title: 'APE', desc: 'El framework de máxima eficiencia para tareas directas y operacionales. Define la acción que debe ejecutar el modelo, el propósito detrás de esa acción y el resultado exacto que se espera. Velocidad y precisión en tareas repetitivas y operacionales.' },
            { icon: '🔄', color: '#C8922A', title: 'Ciclo de Tarea', desc: 'Metodología propietaria para flujos de trabajo complejos. Divide el proceso en fases secuenciales donde cada prompt toma el output del anterior como input. Permite construir pipelines de IA que automatizan procesos enteros, no solo tareas aisladas.' },
            { icon: '🤔', color: '#1B5E20', title: 'Chain-of-Thought', desc: 'Técnica avanzada que fuerza al modelo a razonar paso a paso antes de producir la respuesta final, reduciendo drásticamente las alucinaciones en tareas de lógica, matemáticas, análisis técnico y toma de decisiones complejas.' }
        ],
        deliverables: [
            { icon: '📄', title: 'Prompt documento listo para usar', desc: 'El prompt entregado en formato texto limpio, probado y documentado, listo para copiar y ejecutar en cualquier plataforma: ChatGPT, Claude, Gemini, DeepSeek o la API que uses.' },
            { icon: '📋', title: 'Ficha técnica del prompt', desc: 'Documento que explica el framework usado, por qué se tomaron las decisiones de diseño, cómo modificarlo para variaciones de la tarea, y qué modelo responde mejor a ese prompt específico.' },
            { icon: '🧪', title: 'Registro de pruebas y validaciones', desc: 'Comparativa de resultados antes/después de la optimización, probado en al menos dos modelos distintos, con evidencia del nivel de mejora obtenido.' },
            { icon: '🔧', title: 'Variantes del prompt', desc: 'Hasta 3 variaciones optimizadas del mismo prompt para distintos niveles de detalle, audiencias o contextos de uso — sin necesidad de rediseñarlo cada vez.' },
            { icon: '📚', title: 'Biblioteca de prompts corporativa', desc: 'Para clientes empresariales: entrega de todos los prompts diseñados en un documento maestro organizado por área, tarea y modelo, listo para distribuir al equipo.' },
            { icon: '🎓', title: 'Sesión de transferencia', desc: 'Sesión de 45 minutos para explicar la lógica de cada prompt, enseñar cómo adaptarlo y empoderar al cliente para mantenerlo y evolucionarlo de forma autónoma.' }
        ],
        applications: [],
        techTools: [],
        normTags: [],
        sectors: [
            { icon: '✈️', sector: 'Ingeniería Aeronáutica', items: ['Prompt para análisis de modos de falla (FMEA) con IA', 'Prompt para generación de informes de inspección END', 'Prompt para interpretación de documentación técnica AMM/SRM', 'Prompt para redacción de no conformidades CAPA'] },
            { icon: '📊', sector: 'Gerencia de Proyectos', items: ['Prompt para generación automática de Project Charter', 'Prompt para análisis de riesgos y plan de respuesta', 'Prompt para redacción de actas de reunión estructuradas', 'Prompt para informe de estado semanal ejecutivo'] },
            { icon: '🎓', sector: 'Investigación y Academia', items: ['Prompt para síntesis de literatura científica por secciones', 'Prompt para generación de marco metodológico APA', 'Prompt para análisis crítico de artículos con CoT', 'Prompt para diseño de instrumentos de recolección de datos'] },
            { icon: '💼', sector: 'Negocios y Consultoría', items: ['Prompt para análisis competitivo de mercado', 'Prompt para generación de propuestas comerciales', 'Prompt para redacción de informes ejecutivos', 'Prompt para segmentación de audiencias con datos'] },
            { icon: '✅', sector: 'Sistemas de Gestión ISO', items: ['Prompt para redacción de procedimientos operativos SOPs', 'Prompt para análisis de no conformidades con 5 Porqués', 'Prompt para generación de matrices de riesgo ISO 31000', 'Prompt para preparación de auditorías internas'] },
            { icon: '⚙️', sector: 'Automatización con IA', items: ['Prompts encadenados para flujos Make.com end-to-end', 'Prompt para clasificación automática de documentos', 'Prompt para extracción estructurada de datos de PDFs', 'Prompt para generación de reportes automáticos con datos variables'] }
        ],
        modalities: [
            { icon: '🎯', color: '#1565C0', badge: 'Más rápido', title: 'Prompt Individual', desc: 'Diseño y optimización de un único prompt para una tarea específica y crítica. Incluye ficha técnica, 3 variantes y sesión de transferencia. Entrega en 48-72 horas.' },
            { icon: '📦', color: '#1B5E20', badge: 'Mejor relación valor', title: 'Pack de Prompts por Área', desc: 'Conjunto de 5 a 10 prompts diseñados para cubrir todas las tareas de un área de trabajo completa. Incluye biblioteca organizada y sesión de capacitación al equipo. Entrega en 7-10 días.' },
            { icon: '🏢', color: '#7B1FA2', badge: 'Mayor impacto', title: 'Biblioteca Corporativa', desc: 'Diseño completo del sistema de prompts de una organización: diagnóstico de tareas por área, diseño de todos los prompts críticos, documento maestro corporativo y capacitación por equipos. Para empresas que quieren estandarizar el uso de IA.' },
            { icon: '🔍', color: '#C8922A', badge: 'Para prompts existentes', title: 'Auditoría y Optimización', desc: 'Tienes prompts que ya usas pero no funcionan bien. Los analizamos, identificamos las fallas de diseño y los reingeniería con el framework correcto. Comparativa antes/después incluida.' }
        ],
        whyUsText: 'Cualquiera puede recomendar un framework de prompts. La diferencia de INGECONSULT es que cada prompt se diseña por alguien que <strong>usa IA todos los días en contextos técnicos reales</strong>: ingeniería aeronáutica, análisis estadístico, gestión de proyectos, auditorías ISO y automatización industrial. No diseñamos prompts genéricos de manual. Diseñamos prompts que funcionan en el contexto técnico y operacional exacto de cada cliente — porque los hemos probado en los mismos contextos.',
        faqs: [
            { question: '¿Qué es un prompt profesional y en qué se diferencia de uno casual?', answer: 'Un prompt casual es lo que la mayoría escribe: una frase corta, sin contexto, sin estructura, esperando que el modelo "entienda" lo que se necesita. El resultado es genérico, inconsistente y requiere múltiples intentos. Un prompt profesional está construido con un framework metodológico que define explícitamente el rol del modelo, el contexto operacional, la instrucción precisa, el formato de salida esperado y las restricciones aplicables. La diferencia en calidad de resultado es comparable a la diferencia entre pedirle algo a alguien sin briefing y entregárselo con especificaciones técnicas completas.' },
            { question: '¿Para qué modelos de IA sirven los prompts que diseña INGECONSULT?', answer: 'Los prompts de INGECONSULT se diseñan y validan en los modelos más usados: ChatGPT (GPT-4o y GPT-5), Claude (Anthropic), Gemini (Google), DeepSeek y Perplexity. Cada prompt se entrega con notas específicas sobre qué modelo responde mejor a esa estructura y qué ajustes menores se requieren al cambiar de modelo. Para prompts de automatización con Make.com o n8n, también se optimizan para integración vía API.' },
            { question: '¿Cuánto tiempo toma recibir un prompt diseñado por INGECONSULT?', answer: 'Un prompt individual: 48 a 72 horas hábiles desde que se recibe la información de la tarea. Un pack de 5-10 prompts por área: 7 a 10 días hábiles. Una biblioteca corporativa completa: 3 a 6 semanas según el número de áreas y prompts requeridos. El proceso incluye siempre una entrevista inicial de diagnóstico para entender exactamente la tarea, el contexto operacional, el modelo a usar y el resultado esperado antes de comenzar el diseño.' },
            { question: '¿Qué información necesita INGECONSULT para diseñar un prompt?', answer: 'Para diseñar un prompt profesional se necesita: (1) Descripción detallada de la tarea que debe ejecutar el modelo. (2) Contexto operacional: en qué empresa, área o proceso se usa. (3) Formato exacto del resultado esperado: ¿es un informe? ¿una tabla? ¿un texto corto? ¿código? (4) Modelo de IA en el que se ejecutará principalmente. (5) Ejemplos del resultado ideal si el cliente los tiene. (6) Restricciones: qué NO debe incluir la respuesta. Con esa información, INGECONSULT diseña el prompt en el framework más adecuado para la tarea.' },
            { question: '¿Qué es el Ciclo de Tarea y por qué es diferente a un prompt simple?', answer: 'El Ciclo de Tarea es una metodología de encadenamiento de prompts donde el output de un prompt se convierte en el input del siguiente, creando un pipeline de procesamiento completo. Por ejemplo: Prompt 1 extrae los datos clave de un documento → Prompt 2 analiza esos datos con criterio técnico → Prompt 3 genera el informe final en el formato requerido. Esto permite automatizar procesos completos que antes requerían intervención humana en cada etapa. INGECONSULT diseña ciclos de tarea para integrarse directamente en flujos de automatización de Make.com o n8n.' },
            { question: '¿Cuánto cuesta el servicio de diseño de prompts de INGECONSULT?', answer: 'El precio varía según la modalidad: el Prompt Individual es la opción de entrada para una tarea crítica específica, el Pack por Área cubre el flujo completo de trabajo de un departamento o rol, y la Biblioteca Corporativa se cotiza según el tamaño y complejidad de la organización. Para conocer precios actualizados y disponibilidad, contactar por WhatsApp al +58 412 142 3225 o por Instagram @ingeconsult1975. La primera conversación de diagnóstico es sin costo.' }
        ],
        cta: {
            title: '¿La IA está trabajando para ti o tú estás trabajando para la IA?',
            description: 'La diferencia está en el diseño del prompt. Mejora tus resultados, reduce tus tiempos y estandariza la calidad de lo que produces con IA.',
            note: 'Primera consulta sin costo · Entrega según alcance · 100% personalizado'
        }
    },
    {
        id: 'statements-word-calculos-economicos-factibilidad',
        title: 'Elaboración de Statements en Word y Cálculos Económicos de Factibilidad',
        shortTitle: 'Statements Word y Cálculos Económicos',
        thumbnailImage: 'assets/srv_stats.jpg',
        cardSummary: 'Elaboración de statements técnicos en Word, estudios de factibilidad económica, flujo de caja, VPN, TIR y análisis costo-beneficio para proyectos de ingeniería y negocios.',
        bcPaths: 'Inicio / Productos / Statements Word y Cálculos Económicos',
        kicker: 'Producto INGECONSULT',
        badgeCat: 'Producto',
        badgeNorms: 'Entregable listo para usar',
        mainTitleHtml: 'Elaboración de <span class="ac">Statements</span> en Word<br/>y <span class="ac2">Cálculos Económicos</span><br/>de Factibilidad',
        heroSubtitleHtml: 'Un proyecto sin un statement técnico sólido y sin respaldo económico cuantificado es un proyecto que nadie aprueba, financia ni ejecuta. <strong>INGECONSULT elabora ambos documentos</strong> con el rigor técnico y financiero que exigen inversores, directivos, organismos de financiamiento y organismos académicos.',
        pills: ['Statements Word', 'VPN / TIR', 'Flujo de Caja', 'Análisis Costo-Beneficio', 'ROI / PAYBACK', 'Sensibilidad'],
        floatWords: [
            { t: '7%', l: '2%', w: 'VPN · TIR · PAYBACK · ROI' },
            { t: '19%', l: '60%', w: 'flujo caja · CAPEX · OPEX' },
            { t: '33%', l: '16%', w: 'statement of work · SoW · ToR' },
            { t: '48%', l: '70%', w: 'escenario optimista · base · pesimista' },
            { t: '63%', l: '5%', w: 'tasa descuento · WACC · CAPM' },
            { t: '77%', l: '44%', w: 'costo beneficio · CBA · análisis' },
            { t: '89%', l: '20%', w: 'inversión · retorno · horizonte' }
        ],
        quickAnswer: 'INGECONSULT elabora statements técnicos profesionales en formato Word —Statement of Work (SoW), Statement of Requirements (SoR), Terms of Reference (ToR), statements académicos y ejecutivos— y realiza los cálculos económicos de factibilidad que los sustentan: flujo de caja del proyecto, Valor Presente Neto (VPN), Tasa Interna de Retorno (TIR), Período de Recuperación de la Inversión (PAYBACK), análisis de sensibilidad y análisis costo-beneficio. Cada entregable está documentado, referenciado y listo para presentación ante directivos, inversores, organismos de financiamiento o tribunales académicos.',
        objectiveText: '<strong>Garantiza el Financiamiento y la Aprobación de tu Proyecto con Sustento Técnico y Económico</strong><br/>Un proyecto sin un statement técnico sólido y sin respaldo económico cuantificado es un proyecto que nadie aprueba, financia ni ejecuta.',
        problems: [
            { icon: '📝', text: 'Tienes la idea del proyecto clara pero no sabes cómo estructurar el statement técnico que lo describe formalmente' },
            { icon: '💰', text: 'Te piden un estudio de factibilidad económica y no sabes cómo construir el flujo de caja ni calcular el VPN/TIR' },
            { icon: '📊', text: 'Tienes números en Excel pero no están organizados en un documento presentable para inversores o directivos' },
            { icon: '🎓', text: 'Tu trabajo de grado requiere un estudio económico y no tienes la metodología ni las herramientas para hacerlo' },
            { icon: '⚖️', text: 'Participas en una licitación o propuesta comercial y no tienes el Statement of Work en el formato que exigen' },
            { icon: '🗣️', text: 'Tienes datos de costos e ingresos pero no sabes cómo traducirlos a indicadores financieros que la dirección entienda' }
        ],
        problemRootCause: 'Un proyecto técnicamente brillante que no puede demostrar su viabilidad económica no consigue aprobación ni financiamiento. Y un análisis económico sin un statement técnico sólido que lo respalde carece de base. <strong>INGECONSULT elabora ambos documentos como una unidad coherente</strong>: el statement define qué se va a hacer y por qué, el análisis económico demuestra cuánto cuesta, qué retorno genera y bajo qué condiciones es viable.',
        features: [
            { icon: '📄', color: '#1A237E', title: 'Statements técnicos profesionales', desc: 'SoW, SoR, ToR, Términos de Referencia y statements académicos con la estructura, el lenguaje técnico y el formato adecuados para cada audiencia.' },
            { icon: '💹', color: '#1565C0', title: 'Análisis de rentabilidad completo', desc: 'VPN, TIR, PAYBACK, ROI, índice de rentabilidad y análisis de costo-beneficio calculados con metodología rigurosa y documentados trazablemente.' },
            { icon: '📈', color: '#C8922A', title: 'Flujo de caja proyectado', desc: 'Construcción del flujo de caja libre del proyecto: CAPEX, OPEX, ingresos proyectados, depreciación, impuestos y valor de rescate, por horizonte de análisis.' },
            { icon: '🔄', color: '#1B5E20', title: 'Análisis de sensibilidad y escenarios', desc: 'Evaluación del impacto de variables críticas sobre el VPN/TIR: análisis optimista/base/pesimista y tablas de sensibilidad para las variables más inciertas.' },
            { icon: '📉', color: '#4A148C', title: 'Sustento metodológico APA/PMI', desc: 'Cada cálculo económico referenciado con la metodología de evaluación de proyectos del PMI, análisis financiero estándar o normativa académica (APA).' },
            { icon: '🎯', color: '#E65100', title: 'Formato listo para presentación', desc: 'El documento final en Word editable y PDF, con tablas, gráficos y narrativa integrados, listo para presentar ante cualquier audiencia sin ajustes adicionales.' }
        ],
        deliverables: [
            { icon: '📄', title: 'Statement técnico en Word (editable + PDF)', desc: 'Documento formal completo: Statement of Work, SoR, ToR o el tipo de statement requerido, con toda la estructura y el contenido técnico finalizado.' },
            { icon: '💹', title: 'Análisis de factibilidad económica completo', desc: 'VPN, TIR, PAYBACK, ROI y análisis costo-beneficio con metodología documentada y resultado interpretado en el contexto del proyecto.' },
            { icon: '📊', title: 'Flujo de caja del proyecto en Excel', desc: 'Hoja de cálculo del flujo de caja libre estructurada por período (mensual, trimestral o anual) según el horizonte del proyecto, con fórmulas auditables.' },
            { icon: '📈', title: 'Tabla de análisis de sensibilidad', desc: 'Análisis de sensibilidad de las variables críticas sobre el VPN/TIR, con escenarios optimista, base y pesimista documentados.' },
            { icon: '📉', title: 'Gráficos y visualizaciones financieras', desc: 'Gráficos de flujo de caja acumulado, curva S del proyecto, diagrama de sensibilidad y demás visualizaciones requeridas para la presentación.' },
            { icon: '🎓', title: 'Sesión de explicación y defensa', desc: 'Sesión de 45 minutos para explicar la metodología utilizada, los supuestos del análisis y preparar al cliente para defender el estudio ante su audiencia.' }
        ],
        applications: [],
        techTools: [],
        normTags: [],
        sectors: [
            { icon: '✈️', sector: 'Proyectos Aeronáuticos', items: ['Factibilidad de creación o expansión de una OMAC aeronáutica', 'Statement of Work para proyecto de mantenimiento mayor de flota', 'Análisis costo-beneficio de implementación de sistema predictivo', 'Estudio de factibilidad para adquisición de aeronave o equipo'] },
            { icon: '📊', sector: 'Gestión de Proyectos', items: ['Statement of Work para proyectos de ingeniería y tecnología', 'Terms of Reference para licitaciones y propuestas técnicas', 'Factibilidad económica para proyectos de inversión en infraestructura', 'Análisis de rentabilidad de iniciativas de transformación digital'] },
            { icon: '🤖', sector: 'Proyectos de IA y Tecnología', items: ['Factibilidad económica de implementación de IA en la organización', 'SoW para desarrollo de software o sistema de automatización', 'ROI de implementación de gemelo digital o dashboard industrial', 'Análisis costo-beneficio de automatización de procesos con Make.com'] },
            { icon: '🎓', sector: 'Trabajos Académicos', items: ['Estudio de factibilidad económica para tesis de posgrado', 'Flujo de caja y VPN/TIR para proyecto factible de especialización', 'Statement técnico para proyecto de investigación universitario', 'Análisis financiero para propuesta de proyecto de maestría'] },
            { icon: '💼', sector: 'Negocios y Emprendimiento', items: ['Plan de negocios con proyecciones financieras y análisis de viabilidad', 'Factibilidad para nueva línea de producto o servicio', 'Statement para propuesta de inversión a fondos o ángeles inversores', 'Análisis de rentabilidad de expansión de operaciones'] },
            { icon: '✅', sector: 'Licitaciones y Propuestas', items: ['Statement of Work para licitaciones ante organismos públicos', 'Terms of Reference para proyectos de cooperación internacional', 'Propuesta técnico-económica para concursos de servicios de ingeniería', 'Factibilidad técnica y económica para proyectos financiados'] }
        ],
        modalities: [
            { icon: '📄', color: '#1A237E', badge: 'Solo el documento', title: 'Statement Técnico Único', desc: 'Elaboración de un solo documento tipo statement (SoW, SoR, ToR) sin análisis económico. Para presentaciones técnicas, licitaciones o propuestas comerciales. Entrega en 3-5 días.' },
            { icon: '💹', color: '#1565C0', badge: 'Solo el análisis', title: 'Análisis Económico Completo', desc: 'Flujo de caja, VPN, TIR, PAYBACK, sensibilidad y análisis costo-beneficio completo para un proyecto. Con documento de resultados en Word/PDF. Entrega en 5-8 días.' },
            { icon: '📋', color: '#C8922A', badge: 'El más completo', title: 'Statement + Análisis Integrado', desc: 'El paquete completo: statement técnico profesional + análisis económico de factibilidad en un único documento coherente, listo para presentar ante cualquier audiencia. Entrega en 7-12 días.' },
            { icon: '🎓', color: '#1B5E20', badge: 'Para posgrado', title: 'Para Trabajos Académicos', desc: 'Versión adaptada para tesis de grado, maestría o doctorado: metodología APA, referencias académicas, formato de la institución y preparación para defensa ante tribunal.' }
        ],
        whyUsText: 'INGECONSULT combina dos competencias que raramente están juntas: ingeniería técnica de alto nivel (aeronáutica, gestión de proyectos, sistemas de calidad) y análisis estadístico y económico cuantitativo (MSc en Bioestadística). Eso significa que el statement técnico refleja rigor de ingeniería real y el análisis económico refleja matemática financiera correcta — no plantillas genéricas copiadas de internet.',
        faqs: [
            { question: '¿Qué es un Statement of Work (SoW) y cuándo se necesita uno?', answer: 'Un Statement of Work es un documento técnico que define formalmente qué trabajo se va a realizar, cuáles son los entregables, los criterios de aceptación, los plazos y las responsabilidades de cada parte. Se necesita en cualquier contrato de servicios de ingeniería o tecnología, en licitaciones ante organismos públicos o privados, en proyectos de cooperación internacional, y como documento de partida para el Project Charter en metodología PMI. Sin un SoW bien elaborado, los proyectos terminan con scope creep, disputas y retrabajos costosos.' },
            { question: '¿Qué indicadores económicos incluye un estudio de factibilidad de INGECONSULT?', answer: 'El análisis económico estándar de INGECONSULT incluye: (1) Construcción del flujo de caja libre del proyecto por período (CAPEX inicial, OPEX recurrente, ingresos proyectados, impuestos y valor de rescate). (2) VPN: Valor Presente Neto al costo de capital del inversionista. (3) TIR: Tasa Interna de Retorno del proyecto. (4) PAYBACK: período de recuperación de la inversión simple y descontado. (5) ROI: retorno sobre la inversión. (6) Análisis de sensibilidad de las variables más inciertas. (7) Escenarios optimista, base y pesimista. (8) Interpretación ejecutiva de los resultados y recomendación.' },
            { question: '¿Puede INGECONSULT elaborar el estudio económico para una tesis de maestría?', answer: 'Sí, y es uno de los servicios académicos más demandados. El estudio económico para una tesis de maestría o especialización incluye la metodología correcta según el tipo de investigación (proyecto factible, investigación aplicada, etc.), la justificación teórica de los indicadores utilizados con referencias académicas APA, la construcción del flujo de caja con los supuestos documentados y justificados, el cálculo de VPN, TIR y los demás indicadores requeridos por la normativa de la institución, y la redacción de los resultados en el formato y lenguaje académico apropiado para el capítulo de factibilidad del trabajo de grado.' },
            { question: '¿Qué información necesita INGECONSULT para elaborar un análisis de factibilidad?', answer: 'Para el análisis económico se necesita: (1) Descripción del proyecto: qué se va a hacer, por cuánto tiempo y con qué escala. (2) Inversión inicial estimada (CAPEX): equipos, instalaciones, software, licencias. (3) Costos operativos anuales (OPEX): personal, mantenimiento, servicios, insumos. (4) Proyección de ingresos o ahorros generados por el proyecto. (5) Tasa de descuento o costo de capital aplicable. (6) Horizonte de análisis (vida útil del proyecto). Con esa información, INGECONSULT construye el modelo financiero completo.' },
            { question: '¿En qué formato se entrega el Statement y el análisis económico?', answer: 'El Statement técnico se entrega en formato Word completamente editable (para que el cliente pueda ajustar detalles menores) y en PDF finalizado para presentación. El análisis económico se entrega en Excel con todas las fórmulas auditables y en un documento Word/PDF de resultados con tablas, gráficos y narrativa interpretativa integrada. Todos los documentos tienen portada profesional con logo de la organización del cliente, control de versiones y referencias bibliográficas cuando aplica.' }
        ],
        cta: {
            title: '¿Tu proyecto es un gasto o una inversión rentable demostrable?',
            description: 'La diferencia entre un "no" y un "sí" de un inversor o directivo suele ser el análisis de factibilidad económica que respalda la propuesta técnica.',
            note: 'Primera consulta sin costo · Entrega según alcance · 100% personalizado'
        }
    }
];
