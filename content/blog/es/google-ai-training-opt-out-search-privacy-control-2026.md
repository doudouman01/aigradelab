---
title: "Google ahora permite conservar el historial de búsqueda sin entrenar su IA — pero hay trampa"
description: "El nuevo control de privacidad de Google permite a los usuarios excluirse del entrenamiento de IA manteniendo el historial de búsqueda. Pero la opción predeterminada es la aceptación, los datos anonimizados persisten durante 4 años y los ajustes están dispersos. Esto es lo que necesita saber."
category: "Lab Notes"
categorySlug: "lab-notes"
date: "2026-12-01"
readTime: "8 min read"
---

<h2>Google por fin separa el historial de búsqueda del entrenamiento de la IA</h2>
<p><strong>Google</strong> está desplegando un nuevo control de privacidad que permite a los usuarios conservar su historial de búsqueda <strong>sin que esos datos se usen para entrenar modelos de IA</strong>. El ajuste, llamado <strong>Search Services History</strong>, divide lo que antes era un único interruptor en controles separados — uno para guardar tu actividad de búsqueda y otro para permitir que Google la use para el entrenamiento de IA generativa.</p>
<p>El cambio se está desplegando globalmente durante los próximos meses, y representa la primera vez que Google ofrece a los usuarios una forma clara de decir "guarda mi historial para mi beneficio, pero no entrenes tu IA con él".</p>

<h2>Qué cambió y por qué</h2>
<p>Anteriormente, el ajuste de Actividad en la Web y Aplicaciones de Google controlaba todo — tu historial de búsqueda, las recomendaciones personalizadas y el entrenamiento de IA en un solo interruptor. La nueva configuración lo divide en controles distintos:</p>
<table>
  <thead>
    <tr><th>Ajuste</th><th>Qué controla</th><th>Predeterminado</th></tr>
  </thead>
  <tbody>
    <tr><td>Search Services History</td><td>Si Google guarda tu actividad de búsqueda</td><td>ACTIVADO</td></tr>
    <tr><td>Guardar medios</td><td>Si Google guarda las imágenes, audio y vídeo subidos</td><td>ACTIVADO</td></tr>
    <tr><td>Entrenamiento de IA</td><td>Si los datos guardados entrenan modelos de IA generativa</td><td>ACTIVADO (requiere desactivación)</td></tr>
    <tr><td>Recomendaciones personalizadas</td><td>Si tus datos personalizan las sugerencias</td><td>ACTIVADO</td></tr>
  </tbody>
</table>

<h2>Las trampas que necesitas conocer</h2>
<p>Aunque los nuevos controles son bienvenidos, vienen con advertencias importantes:</p>

<h3>1. El entrenamiento de IA está activado por defecto</h3>
<p>Google no ha cambiado a los usuarios a un valor predeterminado protector de la privacidad. A menos que cambies activamente los ajustes, tus datos de búsqueda — incluyendo imágenes subidas a través de Google Lens, consultas de voz y archivos — <strong>se están usando para entrenar modelos de IA</strong>. Esto aplica a Search, Lens, Maps, Translate, Shopping, Flights, Hotels y Gemini Live.</p>

<h3>2. Los datos anonimizados persisten hasta 4 años</h3>
<p>Incluso después de borrar tu historial, una <strong>versión anonimizada puede permanecer en los sistemas de entrenamiento de IA de Google hasta cuatro años</strong>. El borrado desconecta los datos de tu cuenta inmediatamente, pero la copia anónima ya ha sido utilizada. Este es un detalle crucial que la mayoría de los usuarios no descubrirá sin indagar en la documentación de Google.</p>

<h3>3. Los ajustes están dispersos</h3>
<p>Los controles de privacidad de Google están repartidos en múltiples ubicaciones. Si anteriormente desactivaste la Actividad en la Web y Aplicaciones esperando que cubriera todo, <strong>el nuevo ajuste de Search Services History significa que ya no es así</strong>. Necesitas verificar y ajustar ambos ajustes por separado — un diseño que los defensores de la privacidad han criticado como innecesariamente confuso.</p>

<h3>4. El alcance va más allá de la búsqueda</h3>
<p>Search Services History cubre mucho más que las búsquedas de texto:</p>
<ul>
  <li><strong>Fotos de Google Lens</strong> — Cada imagen que capturas para búsqueda visual puede guardarse</li>
  <li><strong>Búsquedas por voz</strong> — Grabaciones de audio a través de Google Assistant</li>
  <li><strong>Texto de Google Translate</strong> — Texto y voz que envías para traducción</li>
  <li><strong>Consultas en Maps</strong> — Búsquedas de ubicaciones y solicitudes de indicaciones</li>
  <li><strong>Interacciones con Gemini Live</strong> — Conversaciones con el asistente de IA de Google</li>
</ul>
<p>Como indica la propia documentación de Google: "tus medios guardados también se usan para desarrollar y mejorar los servicios y tecnologías de Google, incluyendo modelos de IA y medidas de seguridad".</p>

<h2>Cómo excluirte ahora mismo</h2>
<ol>
  <li>Ve a <strong>Mi Actividad de Google</strong> (myactivity.google.com) con tu sesión iniciada</li>
  <li>Busca <strong>Search Services History</strong> (si aún no lo ves, el despliegue no ha llegado a tu cuenta — revisa la Actividad en la Web y Aplicaciones en su lugar)</li>
  <li>Desmarca <strong>Guardar medios</strong> para evitar que imágenes, audio y vídeo se guarden para entrenamiento de IA</li>
  <li>Opcionalmente, desactiva por completo <strong>Search Services History</strong> para evitar que toda la actividad de búsqueda entrene la IA</li>
  <li>Revisa tu historial existente y borra lo que no quieras que se conserve</li>
</ol>
<p>Nota: Desactivar Guardar medios bloquea futuros medios del entrenamiento de IA mientras conserva tu historial de búsqueda de texto intacto. Para máxima privacidad, desactiva Search Services History por completo.</p>

<h2>Cómo se compara Google con la competencia</h2>
<ul>
  <li><strong>Google:</strong> El entrenamiento de IA es opt-out (activado por defecto). Nuevos controles separan historial y entrenamiento</li>
  <li><strong>OpenAI (ChatGPT):</strong> El intercambio de datos está activado por defecto para cuentas de consumidores, con opción de desactivación</li>
  <li><strong>Anthropic (Claude):</strong> Usa un modelo opt-in — Claude no usa datos de chat para entrenamiento de IA a menos que los usuarios lo permitan explícitamente</li>
  <li><strong>Apple:</strong> Procesamiento en el dispositivo para muchas funciones de IA; los acuerdos con editores para Siri AI usan licencias de pago por uso en lugar de scraping</li>
</ul>
<p>El enfoque de Google es mejor que no tener controles en absoluto, pero su configuración predeterminada opt-out y la retención anonimizada de 4 años lo sitúan por detrás del modelo opt-in de Anthropic y el enfoque en el dispositivo de Apple.</p>

<h2>El panorama más amplio de la privacidad</h2>
<p>Los nuevos ajustes de Google llegan en medio de una creciente atención global a las prácticas de datos de entrenamiento de IA:</p>
<ul>
  <li><strong>Australia</strong> acaba de anunciar estándares obligatorios de IA en parte desencadenados por accesos no autorizados de IA a sistemas gubernamentales</li>
  <li><strong>La Ley de IA de la UE</strong> continúa su implementación por fases, con requisitos de gobernanza de datos en expansión</li>
  <li><strong>Apple</strong> está firmando acuerdos de pago por uso con editores en lugar de entrenar con su contenido sin compensación</li>
</ul>
<p>Para los usuarios, la tendencia es clara: revise los ajustes de entrenamiento de IA en cada plataforma que use, porque los valores predeterminados rara vez favorecen su privacidad.</p>

<h2>Proteger tus datos en la era de la IA</h2>
<p>En <a href="https://aigradelab.com">AIGradeLab</a>, evaluamos las herramientas de IA en prácticas de privacidad junto con el rendimiento. Nuestro <a href="/es/blog/best-ai-productivity-tools-2026">ranking de herramientas de IA</a> destaca qué plataformas manejan los datos de los usuarios de forma más responsable.</p>
<p>Para usuarios que quieren herramientas potentes sin preocupaciones de privacidad, <a href="https://toolcraftkit.com">ToolCraftKit</a> ofrece utilidades basadas en navegador que procesan todo del lado del cliente — tus datos nunca salen de tu dispositivo y nada se envía a servidores de entrenamiento de IA.</p>
<p>Y para creadores de contenido que quieren controlar cómo su trabajo se cruza con la IA, el <a href="https://indiepress.gumroad.com">IndiePress Toolkit</a> incluye guías sobre gestión de derechos digitales y estrategias de protección de contenido.</p>
