---
title: "Alibaba lanza Qwen4 en código abierto y TeraWulf planifica un centro de datos de 5.000 millones para Anthropic — La carrera por la infraestructura IA se intensifica"
description: "Alibaba lanzó Qwen4-35B-A3B, un modelo IA multimodal gratuito con contexto de 1 millón de tokens bajo licencia Apache 2.0. Mientras tanto, TeraWulf planifica una emisión de bonos de 5.000 millones de dólares para un centro de datos en Kentucky arrendado a Anthropic por 20 años, con Google garantizando el alquiler."
category: "Lab Notes"
categorySlug: "lab-notes"
date: "2026-12-05"
readTime: "10 min read"
---

<h2>Dos historias, un mismo tema: la carrera por la infraestructura IA se acelera</h2>
<p>El 5 de diciembre de 2026 trajo dos desarrollos importantes que juntos ilustran la fase actual de la industria IA — una carrera para construir tanto los <strong>modelos</strong> como la <strong>infraestructura física</strong> para ejecutarlos. <strong>Alibaba</strong> lanzó su primer modelo Qwen4 de forma gratuita, desafiando el dominio occidental en IA con un modelo multimodal de código abierto. Y <strong>TeraWulf</strong> anunció una <strong>emisión de bonos de 5.000 millones de dólares</strong> para construir un centro de datos arrendado a <strong>Anthropic</strong> por 20 años, con <strong>Google</strong> garantizando el alquiler.</p>
<p>Ambas historias señalan que la IA entra en su fase de infraestructura — donde los ganadores no serán solo las empresas con los mejores algoritmos, sino aquellas con el mejor hardware, acceso a energía y capacidad de computación física.</p>

<h2>Alibaba Qwen4-35B-A3B: gratuito, multimodal, contexto de un millón de tokens</h2>
<p><strong>Alibaba</strong> lanzó <strong>Qwen4-35B-A3B</strong>, el primer modelo de su cuarta generación Qwen, disponible de forma gratuita bajo licencia <strong>Apache 2.0</strong> — lo que significa que cualquiera puede descargarlo, modificarlo y usarlo comercialmente.</p>

<h3>Especificaciones clave</h3>
<table>
  <thead>
    <tr><th>Especificación</th><th>Detalle</th></tr>
  </thead>
  <tbody>
    <tr><td>Arquitectura</td><td>Mixture-of-Experts (MoE)</td></tr>
    <tr><td>Parámetros totales</td><td>35.000 millones</td></tr>
    <tr><td>Parámetros activos</td><td>3.000 millones (por token)</td></tr>
    <tr><td>Ventana de contexto</td><td>~1 millón de tokens</td></tr>
    <tr><td>Modalidades</td><td>Texto, imagen y vídeo de entrada</td></tr>
    <tr><td>Licencia</td><td>Apache 2.0 (totalmente abierta)</td></tr>
    <tr><td>Rendimiento declarado</td><td>Supera al modelo denso Qwen3.8-27B</td></tr>
  </tbody>
</table>

<h3>Por qué importa</h3>
<p>La arquitectura MoE significa que solo <strong>3.000 millones de parámetros están activos</strong> en un momento dado, haciendo que el modelo sea significativamente más rápido y económico de ejecutar de lo que sugiere su total de 35.000 millones de parámetros. Las primeras pruebas locales reportan velocidades de generación mucho más rápidas a costa de un uso de memoria ligeramente mayor.</p>
<p>Qwen4-35B-A3B se une a una ola creciente de poderosos modelos de código abierto que desafían a los competidores cerrados. Con una <strong>ventana de contexto de un millón de tokens</strong>, puede procesar documentos extremadamente largos — libros enteros, bases de código o conjuntos de datos de investigación — en un solo prompt. Esto lo sitúa en la misma liga que <a href="/es/tools/gemini">Google Gemini</a> y significativamente por delante de la mayoría de alternativas de código abierto.</p>

<h3>La estrategia de código abierto china</h3>
<p>El lanzamiento de Alibaba viene acompañado de otros movimientos IA chinos esta semana:</p>
<ul>
  <li><strong>DeepSeek</strong> anunció que podría mantener cerrados sus modelos más potentes por preocupaciones de seguridad — un giro sorprendente para la empresa conocida por su apertura agresiva</li>
  <li><strong>MiniMax</strong> dijo que publicará pronto los pesos de su modelo <strong>M4 de 2,74 billones de parámetros</strong></li>
  <li>Las startups IA chinas han <strong>pausado sus planes de OPV en Hong Kong</strong> tras cambios políticos en Shanghái</li>
</ul>
<p>Para desarrolladores evaluando opciones de IA de código abierto, consulta nuestras calificaciones de <a href="/es/tools/deepseek">DeepSeek</a> y otros modelos en nuestro <a href="/es/tools">directorio de herramientas IA</a>.</p>

<h2>El centro de datos de 5.000 millones de TeraWulf para Anthropic: Google garantiza el alquiler</h2>
<p>En una de las mayores operaciones de financiación de infraestructura IA de 2026, <strong>TeraWulf</strong> planifica una <strong>emisión de bonos de alto rendimiento de 5.000 millones de dólares</strong> para financiar un enorme campus de centros de datos en <strong>Hawesville, Kentucky</strong> — una instalación que será arrendada a <strong>Anthropic</strong>, el creador de <a href="/es/tools/claude">Claude AI</a>.</p>

<h3>Estructura de la operación</h3>
<table>
  <thead>
    <tr><th>Detalle</th><th>Cifra</th></tr>
  </thead>
  <tbody>
    <tr><td>Tamaño de la emisión de bonos</td><td>~5.000 M$</td></tr>
    <tr><td>Banco líder</td><td>Morgan Stanley</td></tr>
    <tr><td>Ubicación</td><td>Hawesville, Kentucky (antigua fundición de aluminio)</td></tr>
    <tr><td>Capacidad del campus</td><td>401 MW</td></tr>
    <tr><td>Arrendatario</td><td>Anthropic</td></tr>
    <tr><td>Duración del arrendamiento</td><td>20 años</td></tr>
    <tr><td>Ingresos por alquiler esperados</td><td>~19.000 M$ durante el arrendamiento</td></tr>
    <tr><td>Garante del alquiler</td><td>Google</td></tr>
  </tbody>
</table>

<h3>Por qué Google garantiza el alquiler de Anthropic</h3>
<p><strong>Google</strong> ha invertido miles de millones en Anthropic y ha aceptado garantizar porciones de la deuda vinculada al arrendamiento de Anthropic. Es un acuerdo notable — una de las empresas más grandes del mundo co-firma efectivamente el arrendamiento de uno de sus socios clave de IA. Esto subraya lo entrelazados que se han vuelto los destinos financieros de los laboratorios de IA y las grandes tecnológicas.</p>
<p>La capacidad de 401 MW haría del campus de Hawesville uno de los <strong>centros de datos dedicados a IA más grandes de Estados Unidos</strong>. Para poner en contexto, un centro de datos hiperescalar típico en 2026 opera a 100-200 MW. La ubicación del sitio en una antigua fundición de aluminio proporciona conexiones existentes a la red de alta tensión — un cuello de botella clave para el desarrollo de centros de datos.</p>

<h3>La estrategia de computación de Anthropic</h3>
<p>Este acuerdo se alinea con la estrategia de infraestructura más amplia de Anthropic. La empresa fue recientemente <strong>valorada en aproximadamente 350.000 millones de dólares</strong> y está construyendo capacidad de computación desde múltiples ángulos:</p>
<ul>
  <li><strong>Alianza con AWS:</strong> <a href="/es/blog/claude-on-premises-aws-ai-factories-anthropic-enterprise-2026">Despliegues de Claude en instalaciones propias</a> a través de las fábricas IA de AWS</li>
  <li><strong>Campus TeraWulf:</strong> Computación dedicada en Kentucky con respaldo de Google</li>
  <li><strong>Enfoque de seguridad primero:</strong> Anthropic pausó el preentrenamiento de su próximo modelo durante 6 semanas, incluso mientras la capacidad de computación se expande</li>
</ul>

<h2>El panorama general de la infraestructura</h2>
<p>Estas dos historias — Alibaba haciendo modelos potentes gratuitos y TeraWulf construyendo instalaciones de miles de millones para ejecutar los modelos de Anthropic — ilustran una tensión crítica en la fase actual de la IA:</p>

<h3>Los modelos se abaratan</h3>
<p>Los modelos de código abierto como Qwen4, <a href="/es/tools/stable-diffusion">Stable Diffusion</a> y <a href="/es/tools/flux">Flux</a> están haciendo que las capacidades de IA de vanguardia sean accesibles para cualquiera con una GPU. La <strong>plataforma Rubin de Nvidia</strong> promete una reducción de 10x en los costos de tokens de inferencia. La era de la IA cara y exclusivamente propietaria está llegando a su fin.</p>

<h3>Pero la infraestructura es cada vez más cara</h3>
<p>Ejecutar modelos de frontera a escala requiere una computación enorme. Las cifras son asombrosas: 5.000 M$ de TeraWulf para Anthropic, la <strong>alianza cloud de 300.000 M$</strong> de Oracle con OpenAI, los <strong>22.000 M$</strong> en contratos acumulados de CoreWeave, la <strong>inversión de 60.000 M$</strong> de SoftBank. Las grandes tecnológicas comprometieron aproximadamente <strong>645.000 millones de dólares</strong> en infraestructura IA solo en 2026.</p>

<h2>Qué significa esto para ti</h2>
<p>Si usas herramientas de IA — para escritura, codificación, diseño o negocios — la guerra de infraestructuras te beneficia directamente:</p>
<ul>
  <li><strong>Más opciones gratuitas:</strong> Qwen4 tiene licencia Apache 2.0, uniéndose a DeepSeek y otros para hacer la IA potente gratuita</li>
  <li><strong>IA en la nube más rápida y económica:</strong> Más centros de datos = más computación = precios de API más bajos con el tiempo</li>
  <li><strong>Mejor competencia entre herramientas:</strong> A medida que <a href="/es/tools/chatgpt">ChatGPT</a>, <a href="/es/tools/claude">Claude</a> y <a href="/es/tools/gemini">Gemini</a> compiten por ventajas de infraestructura, los usuarios obtienen mejores productos</li>
</ul>
<p>Explora nuestro <a href="/es/tools">directorio completo de herramientas IA</a> para reseñas independientes y calificadas de cada herramienta IA importante. Para utilidades de productividad gratuitas, visita <a href="https://toolcraftkit.com">ToolCraftKit</a>.</p>

<h2>Puntos clave</h2>
<ul>
  <li><strong>Alibaba Qwen4-35B-A3B</strong> lanzado bajo Apache 2.0 — 35.000 M de parámetros, 3.000 M activos, contexto de 1 millón de tokens, multimodal</li>
  <li><strong>TeraWulf</strong> planifica emisión de bonos de 5.000 M$ para un centro de datos Anthropic de 401 MW en Kentucky</li>
  <li><strong>Google</strong> garantiza el arrendamiento de 20 años de Anthropic, que se espera genere 19.000 M$ en alquiler</li>
  <li><strong>DeepSeek</strong> podría mantener cerrados sus futuros modelos por seguridad — revirtiendo su postura de código abierto</li>
  <li>El gasto en infraestructura IA alcanzó <strong>645.000 millones de dólares</strong> en 2026 solo de las grandes tecnológicas</li>
</ul>
