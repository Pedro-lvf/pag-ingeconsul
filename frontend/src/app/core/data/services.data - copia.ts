import { ServiceDetail } from '../models/service.model';

export const SERVICES_DATA: ServiceDetail[] = [
    {
        id: 'analisis-estadistico',
        title: 'Análisis Estadístico Avanzado',
        shortTitle: 'Análisis Estadístico',
        thumbnailImage: 'assets/srv_stats.jpg',
        cardSummary: 'Transformación de datos operacionales e históricos en conocimiento accionable para investigación e industria.',
        bcPaths: 'Inicio / Servicios / Análisis de Datos e IA / Análisis Estadístico Avanzado',
        kicker: 'Servicio INGECONSULT',
        badgeCat: 'Análisis de Datos e IA',
        badgeNorms: 'ISO · ASTM · SAE · ICAO',
        mainTitleHtml: 'Análisis <span class="ac">Estadístico</span><br/>Básico y Avanzado para<br/><span class="ac2">Ingeniería e Investigación</span>',
        heroSubtitleHtml: 'Sin datos bien analizados, tomar decisiones es adivinar con información cara. <strong>INGECONSULT transforma datos operacionales e históricos en conocimiento accionable</strong> &mdash; para investigación, mantenimiento, calidad industrial y gestión.',
        pills: ['IBM SPSS', 'Statgraphics XVII', 'R / Python', 'Weibull / RAMS', 'DOE / Taguchi', 'SPC / Control'],
        floatWords: [
            { t: '7%', l: '2%', w: 'μ · σ · CV · p-value · α' },
            { t: '19%', l: '60%', w: 'ANOVA · t-test · chi-square · F' },
            { t: '33%', l: '16%', w: 'Weibull · MTBF · MTTR · OEE' },
            { t: '48%', l: '70%', w: 'regression · correlation · PCA · cluster' },
            { t: '63%', l: '5%', w: 'DOE · Taguchi · RSM · factorial' },
            { t: '77%', l: '44%', w: 'SPC · Xbar-R · CUSUM · EWMA' },
            { t: '89%', l: '20%', w: 'descriptive · inferential · multivariate' }
        ],
        quickAnswer: 'INGECONSULT realiza análisis estadístico básico y avanzado para ingeniería, investigación académica, gestión de proyectos y análisis de confiabilidad industrial. Nuestros servicios abarcan estadística descriptiva e inferencial, análisis multivariante, modelado de confiabilidad de sistemas (RAM/RAMS), análisis de regresión múltiple, diseño de experimentos (DOE) y análisis de series temporales para mantenimiento predictivo. Trabajamos con SPSS, Statgraphics, R y Python, entregando resultados interpretados con criterio de ingeniería y listos para presentación.',
        objectiveText: 'Transformar datos operacionales e históricos en <strong>conocimiento accionable</strong> mediante metodologías estadísticas robustas que fundamenten la <strong>toma decisiones técnicas</strong>, validen hipótesis de investigación y optimicen el desempeño de sistemas industriales.',
        applications: [
            { icon: '📊', title: 'Estadística descriptiva completa', desc: 'Medidas de tendencia central, dispersión, percentiles, distribuciones de frecuencia, histogramas y análisis de normalidad. Con tablas y figuras normalizadas APA.' },
            { icon: '🔬', title: 'Pruebas de hipótesis y estadística inferencial', desc: 'Pruebas t (una y dos muestras), ANOVA de uno y dos factores, chi-cuadrado, análisis de varianza no paramétrico (Mann-Whitney, Kruskal-Wallis) y correlaci�n (Pearson/Spearman).' },
            { icon: '📈', title: 'Análisis de regresión', desc: 'Regresión lineal simple y m�ltiple, regresión  Modelado lineal y no lineal para entender la relación entre variables y realizar predicciones basadas en datos históricos.' },
            { icon: '🧩', title: 'Análisis multivariante', desc: 'Análisis de componentes principales (PCA), análisis factorial y clustering para simplificar datos complejos e identificar patrones ocultos.' },
            { icon: '🧪', title: 'Diseño de Experimentos (DOE)', desc: 'Metodología Taguchi y Diseño Factorial para optimizar procesos industriales, reduciendo la variabilidad y mejorando la calidad del producto.' },
            { icon: '⚙️', title: 'Análisis de Confiabilidad (RAMS)', desc: 'Determinación de MTBF, MTTR y disponibilidad de sistemas mediante modelado Weibull y análisis de árboles de falla para mantenimiento preventivo.' },
            { icon: '📉', title: 'Control Estadístico (SPC)', desc: 'Implementación de cartas de control (X-barra, R) e índices de capacidad (Cp, Cpk) para el monitoreo y mejora continua de procesos industriales.' },
            { icon: '⏱️', title: 'Análisis de Series Temporales', desc: 'Estudio de tendencias, estacionalidad y ciclos para el pronóstico y proyecciones de indicadores técnicos y económicos.' }
        ],
        techTools: ['IBM SPSS Statistics', 'Statgraphics Centurion XVII', 'R / RStudio', 'Python (scipy, statsmodels)', 'Microsoft Excel Pro', 'Minitab'],
        normTags: ['ISO 9001:2015', 'ISO 31000', 'MIL-HDBK-217F', 'SAE JA1011', 'APA 7ma edición'],
        sectors: [
            { icon: '✈️', sector: 'Aeronáutica y MRO', items: ['Confiabilidad de flota', 'MTBF de componentes', 'Análisis de fallas'] },
            { icon: '🏭', sector: 'Industria y Manufactura', items: ['Optimización de procesos', 'Control de calidad', 'DOE industrial'] },
            { icon: '🎓', sector: 'Academia y Tesis', items: ['Análisis de datos de posgrado', 'Validación de hipótesis', 'Bioestadística'] },
            { icon: '⚡', sector: 'Energía y Petróleo', items: ['Pronóstico de demanda', 'Riesgos en activos', 'Confiabilidad de sistemas'] },
            { icon: '⚕️', sector: 'Salud y Bioestadística', items: ['Estudios clínicos', 'Análisis de supervivencia', 'Epidemiología'] },
            { icon: '📊', sector: 'Gerencia y Finanzas', items: ['KPIs de desempeño', 'Modelado de riesgos', 'Análisis de tendencias'] }
        ],
        modalities: [
            { icon: '📊', color: '#E65100', badge: 'Más rápido', title: 'Análisis Estadístico Puntual', desc: 'Procesamiento de datos con el método requerido e informe técnico interpretado. Entrega en 3-7 días.' },
            { icon: '📋', color: '#C8922A', badge: 'Para academia', title: 'Análisis para Trabajo de Grado', desc: 'Selección de método, procesamiento SPSS/R e interpretación normalizada APA para tesis.' },
            { icon: '⚙️', color: '#0A3366', badge: 'Para industria', title: 'Análisis de Confiabilidad RAMS', desc: 'Modelado completo de fallas, curvas Weibull y recomendaciones de mantenimiento preventivo.' },
            { icon: '🧪', color: '#1B5E20', badge: 'DOE completo', title: 'Diseño de Experimentos + Análisis', desc: 'Diseño factorial o Taguchi, análisis ANOVA y recomendaciones de optimización de procesos.' }
        ],
        whyUsText: 'El Ing. José Segovia tiene MSc en Bioestadística — formación de alto nivel aplicada a proyectos industriales. No aplicamos fórmulas mecánicamente: interpretamos resultados con criterio de ingeniería.',
        faqs: [
            { question: '¿Qué diferencia el análisis básico del avanzado?', answer: 'El básico cubre descriptiva e inferencial simple. El avanzado abarca técnicas multivariantes, confiabilidad Weibull y diseño de experimentos DOE.' },
            { question: '¿Trabajan directamente con datos de tesis?', answer: 'Sí, procesamos los datos recolectados y entregamos el capítulo de resultados con tablas y figuras bajo normas APA 7ma.' },
            { question: '¿Qué es un análisis RAMS?', answer: 'Es la metodología para medir la Confiabilidad, Disponibilidad y Mantenibilidad de sistemas industriales críticos.' },
            { question: '¿Qué software utilizan?', answer: 'Trabajamos con IBM SPSS, Statgraphics, R y Python según la complejidad del requerimiento.' }
        ]
    },
    {
        id: 'cad-cam-cae',
        title: 'CAD / CAM / CAE e Ingeniería Inversa',
        shortTitle: 'CAD / CAM / CAE',
        thumbnailImage: 'assets/srv_reverse.jpg',
        cardSummary: 'Modelado 3D, planos técnicos, ensambles y renders fotorrealistas para manufactura y aeronavegabilidad.',
        bcPaths: 'Inicio / Servicios / Diseño e Ingeniería Digital / CAD CAM CAE e Ingeniería Inversa',
        kicker: 'Servicio INGECONSULT',
        badgeCat: 'Diseño e Ingeniería Digital',
        badgeNorms: 'ISO · ASTM · SAE · ICAO',
        mainTitleHtml: 'CAD / CAM / CAE<br/>e Ingeniería <span class="ac">Inversa</span>',
        heroSubtitleHtml: 'De la pieza física sin documentación al modelo 3D listo para fabricar. <strong>INGECONSULT diseña, modela y documenta</strong> componentes industriales y aeronáuticos con el rigor técnico que exigen los procesos de manufactura y certificación.',
        pills: ['CATIA V5/V6', 'SolidWorks', 'AutoCAD', 'Ingeniería Inversa', 'GD&T ISO/ASME', 'Renders 4K'],
        floatWords: [
            { t: '7%', l: '2%', w: 'CAD · CAM · CAE · FEA' },
            { t: '19%', l: '60%', w: 'CATIA · SolidWorks · AutoCAD' },
            { t: '33%', l: '16%', w: 'GD&T · tolerancia · ajuste' },
            { t: '48%', l: '70%', w: 'STEP · IGES · STL · DXF' },
            { t: '63%', l: '5%', w: 'reverse engineering · scan · digitize' },
            { t: '77%', l: '44%', w: 'assembly · BOM · exploded view' },
            { t: '89%', l: '20%', w: 'CNC · toolpath · G-code · machining' }
        ],
        quickAnswer: 'INGECONSULT ofrece servicios completos de CAD (diseño asistido por computadora), CAM (manufactura asistida) y CAE (ingeniería asistida), incluyendo Ingeniería Inversa de componentes sin documentación técnica. Realizamos modelado 3D paramétrico, planos técnicos normalizados con tolerancias GD&T, ensambles complejos, animaciones técnicas, renders fotorrealistas para licitaciones y generación de trayectorias de mecanizado CNC. Trabajamos en los estándares aeronáutico e industrial: CATIA, SolidWorks, AutoCAD.',
        objectiveText: 'Generar la <strong>documentación técnica digital</strong> completa y precisa —modelos 3D, planos de fabricación y renders— necesaria para garantizar la <strong>manufacturabilidad y aeronavegabilidad</strong> de componentes mecánicos.',
        applications: [
            { icon: '📐', title: 'Modelado 3D paramétrico', desc: 'Diseño de piezas y ensambles con geometría paramétrica y asociativa en CATIA V5/V6 o SolidWorks: ejes, bridas, carcasas, estructuras, componentes aeronáuticos y de turbomaquinaria.' },
            { icon: '🔍', title: 'Ingeniería Inversa', desc: 'Digitalización de componentes físicos sin documentación técnica: medición dimensional, reconstrucción del modelo 3D, planos de fabricación y especificación de material para reproducción o mejora.' },
            { icon: '📄', title: 'Planos técnicos normalizados', desc: 'Planos 2D y 3D con acotación GD&T según ISO 1101 / ASME Y14.5, tolerancias dimensionales, acabados superficiales y notas técnicas de fabricación para manufactura o certificación.' },
            { icon: '⚙️', title: 'Ensambles complejos', desc: 'Modelado de ensambles con análisis de interferencias, cadenas de tolerancias, cinemática de mecanismos y estudio de la secuencia de montaje/desmontaje.' },
            { icon: '🛠️', title: 'Diseño de utillaje y herramental', desc: 'Desarrollo de moldes de inyección, troqueles, fixtures de ensamble y herramientas especiales para líneas de producción e inspección industrial.' },
            { icon: '📏', title: 'GD&T y Tolerancias Geométricas', desc: 'Aplicación del lenguaje de Dimensionamiento y Tolerancias Geométricas para garantizar la intercambiabilidad y funcionalidad de las piezas según requerimientos de diseño.' },
            { icon: '📸', title: 'Renders y animaciones técnicas', desc: 'Visualización avanzada de productos con materiales fotorrealistas y animaciones de procesos de funcionamiento para manuales técnicos y presentaciones de proyectos.' },
            { icon: '🖥️', title: 'Preparación para manufactura (CAD/CAM)', desc: 'Optimización de modelos para procesos de mecanizado CNC, impresión 3D industrial o fundición, asegurando que el diseño sea fabricable de manera eficiente.' }
        ],
        techTools: ['CATIA V5/V6', 'SolidWorks 2024', 'AutoCAD Mechanical', 'Mastercam', 'KeyShot'],
        normTags: ['ISO 1101 — GD&T', 'ASME Y14.5', 'ATA iSpec 2200', 'ISO 128 Drawing'],
        sectors: [
            { icon: '✈️', sector: 'Aeronáutico y Defensa', items: ['Componentes estructurales', 'Herramental de aeronavegabilidad', 'Planos de reparación'] },
            { icon: '🏎️', sector: 'Automotriz', items: ['Piezas de motor', 'Elementos de suspensión', 'Optimización de chasis'] },
            { icon: '🏭', sector: 'Manufactura Industrial', items: ['Moldes y matrices', 'Fixtures de ensamble', 'Componentes de maquinaria'] },
            { icon: '🛢️', sector: 'Energía y Petróleo', items: ['Repuestos de turbinas', 'Piezas de válvulas', 'Equipos de presión'] },
            { icon: '⚕️', sector: 'Médico y Prótesis', items: ['Instrumental quirúrgico', 'Diseño de implantes', 'Equipos de laboratorio'] },
            { icon: '🚀', sector: 'Investigación y Desarrollo', items: ['Prototipos funcionales', 'Modelos de prueba', 'Diseño de productos nuevos'] }
        ],
        modalities: [
            { icon: '📐', color: '#1565C0', badge: 'Completo', title: 'Diseño + Documentación', desc: 'Del concepto al plano de taller listo para fabricación. Incluye modelos 3D y planos técnicos.' },
            { icon: '🔍', color: '#C8922A', badge: 'Especializado', title: 'Ingeniería Inversa', desc: 'Medición física y digitalización para obtener el duplicado exacto de una pieza sin planos originales.' },
            { icon: '📸', color: '#6A1B9A', badge: 'Visual', title: 'Renderizado y Animación', desc: 'Videos de ensamble explotado y visualización 4K para manuales y presentaciones comerciales.' },
            { icon: '🖥️', color: '#1B5E20', badge: 'Manufactura', title: 'Preparación CAM/CNC', desc: 'Archivo de trayectorias listo para el centro de mecanizado, optimizando materiales y tiempos.' }
        ],
        whyUsText: 'INGECONSULT trabaja con los estándares CAD de la industria aeronáutica (CATIA). No hacemos modelos decorativos — hacemos documentación técnica funcional con rigor metrológico.',
        faqs: [
            { question: '¿Qué es la Ingeniería Inversa?', answer: 'Es el proceso de obtener un modelo digital 3D a partir de una pieza física para replicarla, documentarla o mejorarla.' },
            { question: '¿Con qué software trabajan?', answer: 'Dominamos CATIA y SolidWorks para modelado industrial avanzado y AutoCAD para dibujo técnico 2D.' },
            { question: '¿Qué es el GD&T?', answer: 'Es el lenguaje de Dimensionamiento y Tolerancias Geométricas que garantiza que las piezas encajen correctamente tras la fabricación.' },
            { question: '¿Pueden digitalizar piezas rotas?', answer: 'Sí, mediante ingeniería inversa recuperamos la intención de diseño original eliminando el desgaste o rotura presente.' }
        ]
    },
    {
        id: 'consultoria-academica',
        title: 'Consultoría Académica, Tesis y Proyectos',
        shortTitle: 'Consultoría Académica',
        thumbnailImage: 'assets/srv_data.jpg',
        cardSummary: 'Soporte metodológico, estadístico y técnico de alto nivel para tesis de posgrado y proyectos de investigación científica.',
        bcPaths: 'Inicio / Servicios / Academia e Investigación / Consultoría Académica y Tesis',
        kicker: 'Servicio INGECONSULT',
        badgeCat: 'Academia e Investigación',
        badgeNorms: 'Normas APA · IEEE · ISO',
        mainTitleHtml: 'Consultoría <span class="ac">Académica</span><br/>y Soporte Investigativo de<br/><span class="ac2">Alto Nivel</span>',
        heroSubtitleHtml: 'El rigor científico es la diferencia entre una opinión y un aporte al conocimiento. <strong>INGECONSULT brinda soporte metodológico y estadístico</strong> para tesis de especialización, maestría y doctorado asegurando la excelencia técnica.',
        pills: ['Metodología Científica', 'Normas APA 7ma', 'Análisis Estadístico', 'SPSS / R', 'Diseño Experimental', 'Rigor Académico'],
        floatWords: [
            { t: '7%', l: '2%', w: 'planteamiento · objetivos · hipótesis' },
            { t: '19%', l: '60%', w: 'Marco Teórico · Marco Metodológico' },
            { t: '33%', l: '16%', w: 'SPSS · R · Statgraphics · Python' },
            { t: '48%', l: '70%', w: 'descriptivo · inferencial · multivariante' },
            { t: '63%', l: '5%', w: 'APA 7ma · referencias · citas' },
            { t: '77%', l: '44%', w: 'Weibull · ANOVA · regresión · correlación' },
            { t: '89%', l: '20%', w: 'Cap I · Cap II · Cap III · Cap IV' }
        ],
        quickAnswer: 'INGECONSULT ofrece consultoría académica integral para estudiantes de posgrado e investigadores. Brindamos soporte en el planteamiento del problema, diseño del marco metodológico, procesamiento estadístico de datos e interpretación técnica profunda de resultados bajo estándares internacionales (Normas APA, IEEE). Nuestro objetivo es garantizar que la investigación cumpla con el máximo rigor científico exigido por las universidades y centros de investigación.',
        objectiveText: 'Elevar el <strong>rigor científico y metodológico</strong> de las investigaciones de nuestros clientes, garantizando la <strong>calidad técnica y estadística</strong> necesaria para su defensa y publicación académica exitosa.',
        applications: [
            { icon: '📝', title: 'Planteamiento del problema', desc: 'Asesoría en la definición técnica del problema, objetivos generales y específicos, y justificación de la investigación para asegurar coherencia.' },
            { icon: '📊', title: 'Marco Metodológico', desc: 'Diseño de la metodología científica: tipo de investigación, diseño experimental, selección de muestra y validación de instrumentos de recolección.' },
            { icon: '🔍', title: 'Marco Teórico y Antecedentes', desc: 'Orientación en la búsqueda bibliográfica y estructuración de las bases teóricas bajo rigor académico y normas de citación internacionales.' },
            { icon: '📈', title: 'Procesamiento Estadístico', desc: 'Análisis de datos cuantitativos mediante software especializado (SPSS, R, Statgraphics) para la obtención de resultados precisos y confiables.' },
            { icon: '🧩', title: 'Interpretación de Resultados', desc: 'Traducción de los hallazgos estadísticos en conclusiones técnicas profundas, vinculándolos con las hipótesis planteadas en el estudio.' },
            { icon: '✅', title: 'Normas APA / IEEE', desc: 'Ajuste completo del manuscrito a los requerimientos de formato, citas y referencias bibliográficas según el estándar exigido por la institución.' },
            { icon: '🧪', title: 'Validación de Instrumentos', desc: 'Determinación de la confiabilidad (Alfa de Cronbach, KR20) y validez de contenido de encuestas y tests mediante juicio de expertos.' },
            { icon: '🎓', title: 'Preparación para la Defensa', desc: 'Entrenamiento técnico y metodológico para la exposición ante el jurado, asegurando el dominio del tema y la correcta respuesta a interrogantes.' }
        ],
        techTools: ['IBM SPSS Statistics', 'Statgraphics', 'R / Python', 'Microsoft Excel Pro', 'Mendeley / Zotero'],
        normTags: ['Normas APA 7ma edición', 'Estilo IEEE', 'Metodología Hernández-Sampieri', 'Normas ISO 690'],
        sectors: [
            { icon: '⚙️', sector: 'Ingeniería y Tecnología', items: ['Tesis de grado', 'Proyectos de diseño', 'Investigación aplicada'] },
            { icon: '⚕️', sector: 'Ciencias de la Salud', items: ['Estudios bioestadísticos', 'Análisis clínico', 'Epidemiología'] },
            { icon: '🧠', sector: 'Ciencias Sociales', items: ['Proyectos educativos', 'Estudios psicológicos', 'Validación de tests'] },
            { icon: '📈', sector: 'Gerencia y Negocios', items: ['Tesis de MBA', 'Optimización de procesos', 'Análisis de mercadeo'] },
            { icon: '🏫', sector: 'Centros de Investigación', items: ['Asesoría en papers', 'Diseño experimental', 'Análisis de datos'] },
            { icon: '🎓', sector: 'Estudiantes de Posgrado', items: ['Especializaciones', 'Maestrías', 'Doctorados (PhD)'] }
        ],
        modalities: [
            { icon: '🏫', color: '#1B5E20', badge: 'Posgrado', title: 'Asesoría Integral de Tesis', desc: 'Acompañamiento desde el Capítulo I hasta la discusión de resultados y defensa final.' },
            { icon: '📊', color: '#E65100', badge: 'Técnico', title: 'Análisis Estadístico para Tesis', desc: 'Procesamiento de datos recolectados, cuadros, gráficos e interpretación académica normalizada.' },
            { icon: '📝', color: '#C8922A', badge: 'Metodología', title: 'Tutoría Metodológica', desc: 'Estructuración del problema, objetivos e hipótesis para asegurar solidez científica al proyecto.' },
            { icon: '📄', color: '#0A3366', badge: 'Estilo', title: 'Revisión Formato APA/IEEE', desc: 'Ajuste final de citas, referencias y formato de tablas para cumplimiento normativo institucional.' }
        ],
        whyUsText: 'Contamos con formación de MSc en Bioestadística y experiencia real en investigación aplicada, lo que nos permite entrar en el fondo técnico de tu investigación, no solo en la forma académica.',
        faqs: [
            { question: '¿Hacen la tesis por mí?', answer: 'No. Brindamos asesoría, orientación y procesamiento técnico para que el autor desarrolle una investigación de excelencia bajo nuestra guía experta.' },
            { question: '¿Trabajan directamente con SPSS?', answer: 'Sí, es nuestra herramienta principal para procesamiento estadístico, garantizando resultados precisos y gráficos de alta calidad.' },
            { question: '¿Asesoran en defensas de tesis?', answer: 'Sí, preparamos al estudiante para que entienda a fondo su metodología y sus resultados ante el jurado calificador.' },
            { question: '¿Qué norma de citación utilizan?', answer: 'Estamos especializados en APA 7ma edición, pero también trabajamos con IEEE, Vancouver e ISO según lo requiera tu institución.' }
        ]
    },
    {
        id: 'desarrollo-software',
        title: 'Desarrollo de Software Web y Mobile Industrial',
        shortTitle: 'Software Industrial',
        thumbnailImage: 'assets/srv_apps.jpg',
        cardSummary: 'Transformación digital industrial mediante Dashboards inteligentes, Gemelos Digitales e integración de IA.',
        bcPaths: 'Inicio / Servicios / Análisis de Datos e IA / Software Industrial',
        kicker: 'Servicio INGECONSULT',
        badgeCat: 'Software e IA',
        badgeNorms: 'Cloud · MQTT · REST · Web3',
        mainTitleHtml: 'Desarrollo de <span class="ac">Software</span><br/>y Analítica <span class="ac2">Industrial</span>',
        heroSubtitleHtml: 'La digitalización no es una opción, es la clave de la eficiencia. <strong>INGECONSULT desarrolla soluciones digitales</strong> que conectan tus activos físicos con la toma de decisiones basada en datos industriales reales.',
        pills: ['Python / FastAPI', 'Angular / React', 'Dashboards IA', 'Gemelos Digitales', 'MQTT / IoT', 'Cloud Computing'],
        floatWords: [
            { t: '7%', l: '2%', w: 'Python · FastAPI · Flask · Django' },
            { t: '19%', l: '60%', w: 'React · Vue · Chart.js · Plotly' },
            { t: '33%', l: '16%', w: 'PostgreSQL · MongoDB · InfluxDB' },
            { t: '48%', l: '70%', w: 'Docker · Kubernetes · CI/CD' },
            { t: '63%', l: '5%', w: 'MLflow · XGBoost · LSTM · sklearn' },
            { t: '77%', l: '44%', w: 'REST API · GraphQL · WebSocket' },
            { t: '89%', l: '20%', w: 'dashboard · gemelo digital · CMMS' }
        ],
        quickAnswer: 'Desarrollamos aplicaciones web y móviles a medida para el sector industrial: Dashboards para monitoreo de KPIs en tiempo real, integración de asistentes de IA (GPT/Claude) entrenados con su propia normativa y sistemas cloud para digitalización de procesos de mantenimiento y producción. Nos enfocamos en interfaces intuitivas (UX) y arquitecturas escalables.',
        objectiveText: 'Digitalizar y automatizar los flujos de información industrial para crear <strong>ecosistemas de datos</strong> que permitan la <strong>optimización predictiva</strong> de los procesos operativos.',
        applications: [
            { icon: '📈', title: 'Dashboards de control inteligente', desc: 'Visualización interactiva de indicadores técnicos y operativos en tiempo real para la toma de decisiones basada en datos.' },
            { icon: '🤖', title: 'Integración de Asistentes de IA', desc: 'Implementación de modelos de lenguaje (GPT/Claude) personalizados y entrenados con la normativa técnica y manuales propios de su empresa.' },
            { icon: '💻', title: 'Aplicaciones Web Industriales', desc: 'Desarrollo de plataformas robustas para la gestión administrativa y operativa, con interfaces reactivas y alta disponibilidad.' },
            { icon: '🛠️', title: 'Sistemas para Mantenimiento (CMMS)', desc: 'Digitalización de órdenes de trabajo, control de activos y seguimiento de historiales de mantenimiento para optimizar la confiabilidad.' },
            { icon: '⚙️', title: 'Gemelos Digitales (Digital Twins)', desc: 'Representación virtual de procesos físicos para simulación y análisis predictivo del comportamiento de sistemas industriales.' },
            { icon: '🗄️', title: 'Arquitectura de Bases de Datos', desc: 'Diseño y optimización de bases de datos relacionales y no relacionales para el manejo eficiente de grandes volúmenes de información (Big Data).' },
            { icon: '📱', title: 'Soluciones Mobile para Campo', desc: 'Apps nativas o híbridas para la recolección de datos en sitio, inspecciones técnicas y reportes inmediatos desde la planta.' },
            { icon: '☁️', title: 'Consultoría en Transformación Digital', desc: 'Asesoría estratégica para migrar procesos análogos a ecosistemas digitales escalables y seguros en la nube.' }
        ],
        techTools: ['Python (FastAPI, Flask)', 'Angular / React / Vue', 'PostgreSQL / MongoDB', 'Docker / Kubernetes', 'AWS / Azure'],
        normTags: ['ISO 27001 — Seguridad', 'Clean Code Architecture', 'SDLC Agile SCRUM', 'Twelve-Factor App'],
        sectors: [
            { icon: '🏭', sector: 'Industria 4.0', items: ['Fábricas inteligentes', 'Monitoreo remoto', 'IoT industrial'] },
            { icon: '📦', sector: 'Mantenimiento Industrial', items: ['Gestión de activos', 'Digitalización de reportes', 'Control de paradas'] },
            { icon: '🤝', sector: 'Administración y Finanzas', items: ['E-commerce B2B', 'Control de inventarios', 'CRM especializado'] },
            { icon: '🎓', sector: 'Sector Académico', items: ['Plataformas de gestión', 'Repositorios de datos', 'Sistemas de aprendizaje'] },
            { icon: '⚡', sector: 'Energía y Utilities', items: ['Monitoreo de red', 'Gestión de consumo', 'Dashboards técnicos'] },
            { icon: '🚀', sector: 'Empresas de Consultoría', items: ['Herramientas internas', 'Gestión de proyectos', 'Digitalización de flujos'] }
        ],
        modalities: [
            { icon: '💻', color: '#0A3366', badge: 'Cloud Ready', title: 'Desarrollo a Medida', desc: 'Construcción desde cero de tu plataforma web o móvil industrial según requerimientos específicos.' },
            { icon: '🤖', color: '#6A1B9A', badge: 'Innovación', title: 'Sistemas de IA Corporativa', desc: 'Implementación de modelos de lenguaje para análisis documental y asistentes virtuales especializados.' },
            { icon: '📈', color: '#E65100', badge: 'Visualización', title: 'Dashboards Inteligentes', desc: 'Creación de tableros de control alimentados por tus bases de datos actuales en tiempo real.' },
            { icon: '🛠️', color: '#1B5E20', badge: 'Soporte', title: 'Mantenimiento de Software', desc: 'Actualización y soporte continuo de plataformas existentes para garantizar su operatividad y seguridad.' }
        ],
        whyUsText: 'Entendemos el lenguaje del taller y el lenguaje del código. Desarrollamos software que realmente resuelve problemas operativos industriales con un enfoque UX técnico.',
        faqs: [
            { question: '¿Pueden integrar su software con equipos actuales?', answer: 'Sí, mediante protocolos industriales (MQTT, OPC-UA) nos conectamos con tus fuentes de datos existentes.' },
            { question: '¿El software es de mi propiedad?', answer: 'Sí, entregamos el código fuente y todos los derechos de propiedad intelectual al finalizar el proyecto.' },
            { question: '¿Dan soporte post-entrega?', answer: 'Ofrecemos planes de mantenimiento para actualizaciones de seguridad y nuevas funcionalidades según crezca tu empresa.' },
            { question: '¿Cómo garantizan la seguridad de los datos?', answer: 'Aplicamos encriptación de grado militar y seguimos los estándares internacionales de la norma ISO 27001.' }
        ]
    },
    {
        id: 'project-management',
        title: 'Consultoría en Gerencia de Proyectos PMI y Ágil',
        shortTitle: 'Gerencia de Proyectos',
        thumbnailImage: 'assets/srv_pm.jpg',
        cardSummary: 'Implementación de metodologías PMI y Ágiles para garantizar el éxito en plazos, costos y alcance de proyectos industriales.',
        bcPaths: 'Inicio / Servicios / Gestión de Proyectos / Gerencia de Proyectos',
        kicker: 'Servicio INGECONSULT',
        badgeCat: 'Gestión de Proyectos',
        badgeNorms: 'PMBOK · SCRUM · ISO 21500',
        mainTitleHtml: 'Gerencia de <span class="ac">Proyectos</span><br/>PMI · Ágil · <span class="ac2">Híbrido</span>',
        heroSubtitleHtml: 'El 37% de los proyectos fracasan por mala gestión. <strong>INGECONSULT implementa metodologías probadas</strong> que aseguran el éxito en plazos, costos y calidad bajo rigor normativo.',
        pills: ['PMBOK / PMI', 'Scrum / Kanban', 'Gestión de Riesgos', 'EVM / Valor Ganado', 'Jira · Trello', 'Project Charter'],
        floatWords: [
            { t: '7%', l: '2%', w: 'PMBOK · PMI · PMP · PRINCE2' },
            { t: '19%', l: '60%', w: 'Scrum · Kanban · SAFe · XP' },
            { t: '33%', l: '16%', w: 'EDT · WBS · cronograma · ruta crítica' },
            { t: '48%', l: '70%', w: 'CPI · SPI · EVM · valor ganado' },
            { t: '63%', l: '5%', w: 'riesgo · probabilidad · impacto · mitigación' },
            { t: '77%', l: '44%', w: 'alcance · tiempo · costo · calidad' },
            { t: '89%', l: '20%', w: 'PMO · cartera · programa · proyecto' }
        ],
        quickAnswer: 'Servicios de consultoría en Project Management bajo estándares PMBOK y metodologías Ágiles (Scrum, Kanban). Apoyamos en la estructuración de PMO (Office Management), planificación detallada, control de costos mediante Valor Ganado (EVM) y gestión de riesgos técnicos avanzados para proyectos de ingeniería y construcción.',
        objectiveText: 'Mejorar la <strong>tasa de éxito</strong> de los proyectos mediante metodologías robustas, capacitación de equipos técnicos y diseño de <strong>sistemas de control adaptados</strong> a la cultura organizacional.',
        applications: [
            { icon: '🏗️', title: 'Diseño e implantación de PMO', desc: 'Estandarización de procesos de gestión de proyectos y diseño de la Oficina de Proyectos adaptada a la cultura organizacional.' },
            { icon: '📊', title: 'Planificación Estructural (WBS/EDT)', desc: 'Desglose detallado del alcance del proyecto para garantizar que todas las tareas críticas sean identificadas y programadas.' },
            { icon: '⏱️', title: 'Gestión de Cronogramas y Ruta Crítica', desc: 'Desarrollo de cronogramas integrados con determinación de la ruta crítica para el cumplimiento estricto de los plazos de entrega.' },
            { icon: '💰', title: 'Control de Costos mediante Valor Ganado (EVM)', desc: 'Monitoreo del desempeño del proyecto integrando alcance, tiempo y costo para detectar desviaciones tempranas de presupuesto.' },
            { icon: '⚠️', title: 'Gestión de Riesgos Técnicos', desc: 'Identificación y análisis (cualitativo y cuantitativo) de riesgos que pueden afectar el éxito del proyecto, con planes de respuesta efectivos.' },
            { icon: '🚨', title: 'Auditoría y Recuperación de Proyectos', desc: 'Diagnóstico de proyectos con desviaciones críticas y desarrollo de planes de rescate para retomar el control del alcance y los recursos.' },
            { icon: '🔄', title: 'Implementación de Marcos Ágiles (Scrum/Kanban)', desc: 'Adopción de metodologías ágiles para proyectos que requieren alta adaptabilidad y entregas de valor frecuentes en ciclos cortos.' },
            { icon: '📑', title: 'Control Documental de Proyectos', desc: 'Estandarización y gestión de la documentación técnica y administrativa para asegurar la trazabilidad y el cumplimiento normativo.' }
        ],
        techTools: ['Microsoft Project Professional', 'Jira / Trello / Asana', 'Power BI (Dashboards)', 'Bizagi (Procesos)', 'RiskyProject (Monte Carlo)'],
        normTags: ['PMBOK 7ma Edición', 'ISO 21500:2021', 'Agile Manifesto', 'PRINCE2 Framework'],
        sectors: [
            { icon: '🏗️', sector: 'Construcción e Infraestructura', items: ['Proyectos civiles', 'Gestión de obras', 'Control de costos'] },
            { icon: '📐', sector: 'Ingeniería y Consultoría', items: ['Diseños complejos', 'Estudios de factibilidad', 'Gestión de contratos'] },
            { icon: '💻', sector: 'Tecnología y Software', items: ['Desarrollo ágil', 'Lanzamiento de productos', 'Implementación ERP'] },
            { icon: '🏭', sector: 'Manufactura y Planta', items: ['Nuevas líneas de producción', 'Instalación de equipos', 'Paradas de planta'] },
            { icon: '🛢️', sector: 'Energía y Petróleo', items: ['Proyectos de inversión', 'Mantenimiento mayor', 'Cumplimiento de hitos'] },
            { icon: '🏛️', sector: 'Sector Público y Gobierno', items: ['Gestión de licitaciones', 'Proyectos sociales', 'Cumplimiento de metas'] }
        ],
        modalities: [
            { icon: '📋', color: '#1B5E20', badge: 'Estratégico', title: 'Implantación de PMO', desc: 'Diseño completo de la Oficina de Gestión de Proyectos adaptada a tu organización.' },
            { icon: '🚨', color: '#B71C1C', badge: 'Urgente', title: 'Recuperación de Proyectos', desc: 'Intervención directa en proyectos con problemas críticos para retomar el control y éxito.' },
            { icon: '🎓', color: '#0A3366', badge: 'Capacitación', title: 'Formación In-Company', desc: 'Entrenamiento de tu equipo en metodologías PMI y Ágiles con casos reales.' },
            { icon: '📊', color: '#E65100', badge: 'Asesoría', title: 'Outsourcing de Project Managers', desc: 'Asignamos expertos para liderar tus proyectos bajo nuestros altos estándares de calidad.' }
        ],
        whyUsText: 'El Ing. José Segovia es Especialista en Gerencia de Proyectos con experiencia en entornos técnicos complejos. No aplicamos manuales mecánicamente: adaptamos la gestión al rigor de la ingeniería.',
        faqs: [
            { question: '¿Qué es una PMO?', answer: 'Es la unidad (Oficina de Proyectos) que estandariza los procesos de gestión y supervisa la cartera organizacional para asegurar el éxito.' },
            { question: '¿Cuándo usar metodologías ágiles?', answer: 'Cuando el alcance es cambiante o se requieren entregas de valor frecuentes, como en el desarrollo de software o innovación.' },
            { question: '¿Cómo miden el avance del proyecto?', answer: 'Utilizamos la técnica de Gestión del Valor Ganado (EVM), que integra alcance, tiempo y costo en una sola métrica.' },
            { question: '¿Pueden capacitar a mi personal?', answer: 'Sí, adaptamos el contenido de las normas internacionales a la realidad operativa de tu empresa.' }
        ]
    },
    {
        id: 'simulacion-cfd',
        title: 'Simulación CFD — Dinámica de Fluidos Computacional',
        shortTitle: 'Simulación CFD',
        thumbnailImage: 'assets/srv_cfd.jpg',
        cardSummary: 'Análisis aerodinámico, termofluidos y turbomaquinaria de alta fidelidad para validación de diseños antes de su fabricación.',
        bcPaths: 'Inicio / Servicios / Ingeniería / Simulación CFD',
        kicker: 'Servicio INGECONSULT',
        badgeCat: 'Ingeniería Computacional',
        badgeNorms: 'ISO · ASV · AIAA',
        mainTitleHtml: 'Simulación <span class="ac">CFD</span> — Dinámica<br/>de <span class="ac2">Fluidos Computacional</span>',
        heroSubtitleHtml: 'Simula el comportamiento de fluidos alrededor de cualquier geometría <strong>antes del túnel de viento físico</strong>. Precisión de ingeniería y resultados validados técnicamente para certificación.',
        pills: ['ANSYS Fluent', 'OpenFOAM', 'STAR-CCM+', 'Turbulencia k-ε', 'Flujo compresible', 'Transferencia de calor'],
        floatWords: [
            { t: '7%', l: '2%', w: 'CFD · FVM · Navier-Stokes · RANS' },
            { t: '19%', l: '60%', w: 'k-ε · k-ω SST · LES · DNS' },
            { t: '33%', l: '16%', w: 'CL · CD · CM · polar de vuelo' },
            { t: '48%', l: '70%', w: 'velocity · pressure · turbulence · Mach' },
            { t: '63%', l: '5%', w: 'mesh · boundary layer · y+ · inflation' },
            { t: '77%', l: '44%', w: 'isothermal · compressible · multiphase' },
            { t: '89%', l: '20%', w: 'ANSYS Fluent · OpenFOAM · STAR-CCM+' }
        ],
        quickAnswer: 'Predicción del comportamiento de líquidos y gases utilizando métodos numéricos: análisis de presiones, velocidades, turbulencia y calor. Especialistas en aerodinámica aeronáutica e industrial (Túnel de viento virtual) para optimización de diseños antes de su fabricación física.',
        objectiveText: 'Proporcionar <strong>análisis de flujo de alta fidelidad</strong> para optimizar el desempeño aerodinámico y térmico, reduciendo drásticamente los <strong>tiempos y costos de prototipado físico</strong>.',
        applications: [
            { icon: '✈️', title: 'Aerodinámica externa de aeronaves', desc: 'Obtención de la polar de vuelo completa, análisis de stall, distribución de presiones y cálculo de sustentación y arrastre para validación de diseño.' },
            { icon: '🌀', title: 'Flujo en Turbomaquinaria', desc: 'Simulación de flujo interno en álabes de compresores, turbinas, ventiladores y bombas para optimizar la eficiencia y prevenir la cavitación.' },
            { icon: '🌡️', title: 'Enfriamiento electrónico y Térmica', desc: 'Estudio de transferencia de calor conductiva, convectiva y radiativa en dispositivos electrónicos, tableros y sistemas de refrigeración industrial.' },
            { icon: '🔥', title: 'Análisis de Combustión e Incendios', desc: 'Modelado de procesos de combustión y dispersión de humos en espacios cerrados para el diseño de sistemas de seguridad y ventilación (HVAC).' },
            { icon: '🚢', title: 'Hidrodinámica de Embarcaciones', desc: 'Análisis de resistencia al avance, comportamiento de estela y diseño de hélices para optimizar el desempeño de cascos y sistemas propulsivos marinos.' },
            { icon: '📐', title: 'Optimización de perfiles alares', desc: 'Refinamiento de la geometría de perfiles y superficies de control para maximizar el desempeño aerodinámico según los requerimientos operativos.' },
            { icon: '🧪', title: 'Simulación de mezcla de fluidos', desc: 'Análisis de homogeneidad en tanques agitadores y reactores químicos para asegurar la calidad de la mezcla en procesos industriales complejos.' },
            { icon: '📉', title: 'Cálculo de Cargas Aerodinámicas', desc: 'Determinación de las fuerzas y momentos actuantes sobre estructuras y componentes para su uso en el análisis estructural y certificación de diseño.' }
        ],
        techTools: ['ANSYS Fluent', 'OpenFOAM (Linux)', 'XFoil / XFLR5', 'ParaView (Post-procesamiento)', 'SolidWorks Flow Simulation'],
        normTags: ['FAR/CS 23/25 — Cargas', 'ASME V&V 20', 'ISO 5167 Flow', 'AIAA CFD Standards'],
        sectors: [
            { icon: '🚀', sector: 'Aeronáutica y UAVs', items: ['Diseño de aeronaves', 'Análisis de hélices', 'Certificación de cargas'] },
            { icon: '🏎️', sector: 'Automotriz y Racing', items: ['Coeficiente de arrastre', 'Refrigeración de frenos', 'Aerodinámica de pista'] },
            { icon: '🏭', sector: 'Industria de Procesos', items: ['Mezcladores químicos', 'Transporte neumático', 'Ventrífugos'] },
            { icon: '🌬️', sector: 'Energía y Viento', items: ['Aerogeneradores', 'Turbinas hidráulicas', 'Plantas térmicas'] },
            { icon: '🏢', sector: 'Construcción y HVAC', items: ['Confort térmico', 'Ventilación de túneles', 'Dispersión de contaminantes'] },
            { icon: '🚢', sector: 'Sector Naval', items: ['Resistencia de cascos', 'Sistemas de propulsión', 'Estabilidad hidrodinámica'] }
        ],
        modalities: [
            { icon: '🌀', color: '#00695C', badge: 'Precisión', title: 'Análisis CFD Puntual', desc: 'Simulación de una geometría específica bajo condiciones de operación definidas. Informe de flujos.' },
            { icon: '📐', color: '#1565C0', badge: 'Diseño', title: 'Optimización Aerodinámica', desc: 'Iteraciones de diseño para alcanzar objetivos específicos de eficiencia o reducción de arrastre.' },
            { icon: '🌡️', color: '#E65100', badge: 'Térmico', title: 'Estudio de Transferencia de Calor', desc: 'Análisis de disipación térmica y gradientes de temperatura en componentes críticos.' },
            { icon: '📃', color: '#6A1B9A', badge: 'Normativo', title: 'Certificación de Cargas', desc: 'Obtención de datos de presión y fuerzas para expedientes de certificación aeronáutica.' }
        ],
        whyUsText: 'Aplicamos el CFD con criterio de ingeniería real, conociendo los fenómenos físicos y los requisitos normativos de autoridades como la FAA y EASA para validación de datos computacionales.',
        faqs: [
            { question: '¿Cuándo usar CFD en lugar de un túnel de viento?', answer: 'Cuando necesitas visualizar el flujo completo en 3D y optimizar el diseño de forma económica antes de la validación final.' },
            { question: '¿Qué precisión tienen los resultados?', answer: 'Siguiendo las normas ASME V&V 20 de validación y verificación, logramos una alta correlación con datos experimentales reales.' },
            { question: '¿Pueden simular flujos compresibles?', answer: 'Sí, realizamos análisis de flujos a alta velocidad donde los efectos de compresibilidad y ondas de choque son críticos.' },
            { question: '¿Entregan los campos de presión y velocidad?', answer: 'Sí, el informe incluye mapas de colores fotorrealistas y archivos de datos para su propio análisis.' }
        ]
    },
    {
        id: 'simulacion-fea',
        title: 'Simulación con Elementos Finitos — FEA',
        shortTitle: 'Simulación FEA',
        thumbnailImage: 'assets/img/srv_fea.jpg',
        cardSummary: 'Validación estructural, análisis de tensiones, deformaciones y fatiga bajo condiciones reales de operación mecánica.',
        bcPaths: 'Inicio / Servicios / Ingeniería / Simulación FEA',
        kicker: 'Servicio INGECONSULT',
        badgeCat: 'Ingeniería Computacional',
        badgeNorms: 'ASME · ASTM · SAE · MIL',
        mainTitleHtml: 'Simulación con <span class="ac">Elementos Finitos</span><br/>— <span class="ac2">FEA</span>',
        heroSubtitleHtml: 'Predice el comportamiento de tus componentes <strong>antes de fabricar un solo prototipo</strong>. Tensiones, deformaciones y fatiga analizados con precisión técnica certificable bajo normas ASME/SAE.',
        pills: ['ANSYS Mechanical', 'SolidWorks Simulation', 'CATIA FEA', 'NASTRAN', 'Fatiga S-N', 'Análisis Modal'],
        floatWords: [
            { t: '7%', l: '2%', w: 'FEA · FEM · von Mises · σ' },
            { t: '19%', l: '60%', w: 'mesh · element · node · DOF' },
            { t: '33%', l: '16%', w: 'static · dynamic · thermal · modal' },
            { t: '48%', l: '70%', w: 'deformation · stress · strain · factor' },
            { t: '63%', l: '5%', w: 'ANSYS · SolidWorks · CATIA · NASTRAN' },
            { t: '77%', l: '44%', w: 'fatigue · S-N · ε-N · crack · RUL' },
            { t: '89%', l: '20%', w: 'boundary condition · load · constraint' }
        ],
        quickAnswer: 'Análisis computacional del comportamiento mecánico: evaluación de tensiones de von Mises, factores de seguridad, vida útil por fatiga y modos de vibración. Validamos la integridad estructural de sus componentes bajo normas internacionales ASME, SAE y ASTM.',
        objectiveText: 'Validar la <strong>integridad estructural</strong> de diseños mecánicos modernos, identificar zonas críticas de falla y asegurar que los componentes cumplan con los <strong>factores de seguridad normativos</strong>.',
        applications: [
            { icon: '🧱', title: 'Análisis estático lineal y no lineal', desc: 'Evaluación de la distribución de esfuerzos y deformaciones considerando grandes desplazamientos y comportamientos elastoplásticos de materiales.' },
            { icon: '🛢️', title: 'Validación de recipientes a presión', desc: 'Simulación estructural bajo código ASME Sección VIII para garantizar la integridad operativa en tanques, tuberías e intercambiadores de calor.' },
            { icon: '〽️', title: 'Análisis modal y de vibraciones', desc: 'Determinación de frecuencias naturales y modos de vibración para evitar efectos de resonancia que comprometan la seguridad de la maquinaria.' },
            { icon: '🔩', title: 'Análisis de fatiga y vida útil', desc: 'Estimación de la vida remanente de componentes bajo ciclos de carga repetitivos, prediciendo la iniciación de grietas por fatiga mecánica.' },
            { icon: '⚖️', title: 'Optimización topográfica y de peso', desc: 'Rediseño algorítmico de piezas para minimizar el peso manteniendo la rigidez y resistencia estructural requerida por la normativa.' },
            { icon: '🌡️', title: 'Análisis térmico estructural', desc: 'Cálculo de esfuerzos inducidos por gradientes de temperatura y expansión térmica en componentes de motores y sistemas de potencia.' },
            { icon: '💥', title: 'Simulación de mecanismos y caída', desc: 'Análisis dinámico de impacto y caída libre (Drop Test) para validar la resistencia de productos de consumo y equipos industriales.' },
            { icon: '🔩', title: 'Cálculo de herrajes y uniones', desc: 'Evaluación de puntos críticos de conexión en estructuras soldadas y embridadas para asegurar la correcta transmisión de cargas.' }
        ],
        techTools: ['ANSYS Mechanical', 'SolidWorks Simulation Professional', 'Abaqus', 'NASTRAN / PATRAN', 'Autodesk Fusion 360'],
        normTags: ['ASME BPVC Section VIII', 'SAE Aerospace Standards', 'FAA AC 23-13A', 'AISC Structural Steel'],
        sectors: [
            { icon: '✈️', sector: 'Estructuras Aeronáuticas', items: ['Herrajes de unión', 'Análisis de costillas', 'Cargas de aterrizaje'] },
            { icon: '🚜', sector: 'Maquinaria Pesada', items: ['Chasis de camiones', 'Brazos de excavadoras', 'Bastidores de grúas'] },
            { icon: '🛢️', sector: 'Petróleo y Gas', items: ['Recipientes a presión', 'Tuberías de alta presión', 'Válvulas críticas'] },
            { icon: '📟', sector: 'Diseño de Producto', items: ['Resistencia de carcasas electrónicas', 'Pruebas de caída virtual', 'Mecanismos de precisión'] },
            { icon: '🏭', sector: 'Metalmecánica', items: ['Estructuras soldadas complejas', 'Optimización de piezas de fundición', 'Puntos críticos en sistemas de izado'] },
            { icon: '🏗️', sector: 'Infraestructura Civil', items: ['Torres de telecomunicación', 'Plataformas industriales escalonadas', 'Conexiones de acero'] }
        ],
        modalities: [
            { icon: '🧱', color: '#1565C0', badge: 'Seguro', title: 'Validación Estructural', desc: 'Estudio completo de esfuerzos y factores de seguridad mínimos para cumplimiento estricto de normas.' },
            { icon: '🔩', color: '#B71C1C', badge: 'Crítico', title: 'Análisis de Vida por Fatiga', desc: 'Estimación técnica de cuántos ciclos resistirá la pieza antes de fallar por cargas cíclicas operativas.' },
            { icon: '⚖️', color: '#1B5E20', badge: 'Eficiencia', title: 'Optimización de Peso', desc: 'Rediseño algorítmico de la pieza para que sea lo más ligera posible sin comprometer su seguridad estructural.' },
            { icon: '📑', color: '#0A3366', badge: 'Reporte', title: 'Informe de Ingeniería Auditables', desc: 'Documento técnico detallado con resultados validados, listo para procesos de auditoría o certificación.' }
        ],
        whyUsText: 'Combinamos formación aeronáutica con experiencia práctica en la industria metalmecánica. Entregamos informes auditables y presentables ante autoridades certificadoras con rigor matemático.',
        faqs: [
            { question: '¿Para qué sirve el análisis FEA?', answer: 'Para evaluar si una pieza se romperá o deformará excesivamente bajo las fuerzas de trabajo antes de fabricar prototipos reales.' },
            { question: '¿Qué es el análisis modal?', answer: 'Es el estudio que identifica las frecuencias naturales de vibración para evitar la resonancia que causa fallas catastróficas.' },
            { question: '¿Pueden validar recipientes a presión?', answer: 'Sí, realizamos simulaciones según el código ASME, verificando espesores mínimos y esfuerzos en cordones de soldadura.' },
            { question: '¿Qué resultados entregan?', answer: 'Mapas de tensiones de von Mises, desplazamientos, deformaciones y el factor de seguridad detallado en toda la geometría.' }
        ]
    }
];
