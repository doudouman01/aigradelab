---
title: "Los modelos de decisión ya están aquí: Google y Nvidia lanzan una nueva categoría de IA"
description: "Gemini Decision 2 y Nemotron 3.5 Decision inauguran modelos de IA diseñados para decisiones rápidas en flujos de agentes."
category: "Lab Notes"
categorySlug: "lab-notes"
date: "2026-12-16"
lastTested: "2026-12-16"
readTime: "5 min de lectura"
---

<h2>Un nuevo tipo de modelo de IA acaba de llegar — por partida doble</h2>

<p>El 16 de diciembre de 2026, tanto Google como Nvidia lanzaron lo que podría ser la nueva categoría de modelo de IA más importante del año: los modelos de decisión. A diferencia de los grandes modelos de lenguaje que conocemos — ChatGPT, Claude, Gemini — estos modelos no están diseñados para redactar textos, generar imágenes o mantener conversaciones. Están diseñados para tomar decisiones estructuradas de forma rápida.</p>

<p>Google lanzó Gemini Decision 2. Nvidia lanzó Nemotron 3.5 Decision. Juntos, señalan que la industria de la IA está construyendo una nueva capa de infraestructura específicamente para agentes autónomos.</p>

<h2>Google Gemini Decision 2: velocidad y escala</h2>

<p>Gemini Decision 2 es un modelo multimodal que acepta texto, imágenes, audio, vídeo y PDF. Pero en lugar de generar una respuesta convencional, produce probabilidades para preguntas estructuradas — sí/no, opción múltiple o evaluaciones basadas en rúbricas.</p>

<p>Los números clave son impresionantes. Puede responder hasta 1.000 preguntas sobre una entrada compartida en un solo paso. La latencia se sitúa entre 120 y 170 milisegundos. Soporta una ventana de contexto de 256.000 tokens. Y cuesta solo $0,10 por millón de tokens de entrada, sin cargo por tokens de salida.</p>

<p>Ese precio es transformador. A una décima de centavo por millón de tokens, los modelos de decisión se vuelven lo suficientemente baratos para ejecutarse en cada paso de un flujo de trabajo de agentes. ¿Necesitas verificar si una solicitud de usuario es segura? ¿Enrutarla al modelo especialista correcto? ¿Clasificar una imagen antes de procesarla? Un modelo de decisión maneja todo eso por prácticamente nada.</p>

<p>Gemini Decision 2 está disponible a través de Google AI Studio y en vista previa pública a través de la API Decisions.</p>

<h2>Nvidia Nemotron 3.5 Decision: la alternativa open-weight</h2>

<p>Nvidia adoptó un enfoque diferente con Nemotron 3.5 Decision. Se trata de un modelo open-weight con 8.000 millones de parámetros, diseñado para ser descargado, personalizado y desplegado on-premises o en cualquier nube principal.</p>

<p>El modelo está orientado a los mismos casos de uso — verificar si una acción es segura, seleccionar la herramienta correcta o escalar casos inciertos a un modelo más grande o a un humano. Pero al ser open-weight, las organizaciones pueden ajustarlo con sus propios datos y ejecutarlo localmente sin enviar información sensible a una API externa.</p>

<p>Los primeros adoptantes incluyen CrowdStrike, DocuSign, SAP, ServiceNow y Writer — una combinación de ciberseguridad, software empresarial y empresas de contenido. El modelo está optimizado para hardware Nvidia pero funciona también en otras plataformas.</p>

<h2>Por qué importan los modelos de decisión</h2>

<p>El auge de los modelos de decisión refleja un cambio fundamental en cómo se diseñan los sistemas de IA. La generación actual de agentes de IA suele depender de grandes modelos de lenguaje para cada paso — el enrutamiento, la clasificación, las verificaciones de seguridad y la generación de contenido pasan por el mismo modelo costoso.</p>

<p>Los modelos de decisión separan el "pensar" del "juzgar". Un modelo de decisión rápido y barato se encarga del enrutamiento, la clasificación y los controles de seguridad. El modelo generativo costoso solo se invoca cuando realmente se necesita — para escribir, analizar o crear.</p>

<p>Esta arquitectura hace que los agentes sean drásticamente más rápidos y baratos de operar. Cuando una decisión cuesta $0,10 por millón de tokens y tarda 150 milisegundos, es posible añadir puntos de control en cada etapa de un flujo de trabajo complejo sin desbordar el presupuesto ni ralentizar las operaciones.</p>

<h2>Qué vigilar</h2>

<p>El lanzamiento simultáneo por dos actores principales sugiere que los modelos de decisión no son un experimento — se están convirtiendo en infraestructura estándar. Esto es lo que hay que tener en cuenta:</p>

<p><strong>Los costes de los agentes bajarán.</strong> Los modelos de decisión eliminan el principal factor de coste en los sistemas de agentes: las llamadas innecesarias a modelos frontera. Hay que esperar que los precios de agentes-como-servicio disminuyan significativamente en los próximos meses.</p>

<p><strong>La competencia open-weight se intensifica.</strong> La decisión de Nvidia de publicar Nemotron 3.5 como open-weight presiona a Google y otros proveedores para ofrecer alternativas comparables. Esto beneficia a desarrolladores y empresas que quieren más control sobre su stack de IA.</p>

<p><strong>La seguridad se abarata.</strong> Uno de los mayores obstáculos para desplegar agentes de IA en entornos empresariales ha sido el coste y la latencia de las verificaciones de seguridad. Los modelos de decisión hacen económicamente viable ejecutar múltiples evaluaciones de seguridad en cada acción de agente.</p>

<h2>¿Qué pasa en España?</h2>

<p>El Gobierno español ha invertido 40 millones de euros para facilitar el acceso de startups y pymes a la inteligencia artificial, una medida que podría acelerarse con la llegada de modelos de decisión de bajo coste. Las pequeñas empresas podrán ahora integrar verificaciones inteligentes en sus flujos de trabajo sin los costes prohibitivos de los modelos generativos completos.</p>

<p>Además, la Agencia Española de Protección de Datos (AEPD) ha publicado orientaciones sobre IA agéntica y protección de datos, que serán especialmente relevantes para los modelos de decisión. Estos modelos, al procesar datos para clasificar y enrutar solicitudes, deberán cumplir con las normativas europeas de privacidad. La AESIA también ha publicado guías de implementación del Reglamento de IA, proporcionando un marco claro para las empresas españolas que adopten estas tecnologías.</p>

<p>El 33,6% de las empresas españolas de 10 o más trabajadores ya declara utilizar alguna tecnología de IA, frente al 21,1% del año anterior, lo que sitúa a España en una posición favorable para aprovechar esta nueva generación de modelos especializados.</p>

<p>Si estás construyendo o evaluando plataformas de agentes de IA, comprender los modelos de decisión es ahora esencial. Para más información sobre cómo se comparan las herramientas de IA líderes, consulta nuestra <a href="/es/blog/chatgpt-vs-claude-vs-gemini-2026">comparativa ChatGPT vs Claude vs Gemini</a> y nuestra guía de <a href="/es/blog/best-ai-tools-for-developers-2026">mejores herramientas de IA para desarrolladores</a>.</p>
