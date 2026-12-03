---
title: "La NSA exige cifrado cuántico seguro inmediato tras los alarmantes descubrimientos de Anthropic"
description: "La NSA y CISA emitieron una declaración conjunta instando a una actualización rápida del cifrado después de que Claude de Anthropic encontrara debilidades en los candidatos de criptografía post-cuántica. Esto es lo que significa para toda organización que utilice cifrado."
category: "Lab Notes"
categorySlug: "lab-notes"
date: "2026-12-03"
readTime: "9 min read"
---

<h2>Las agencias de seguridad de EE.UU. advierten: actualicen su cifrado ahora</h2>
<p>La <strong>NSA</strong> y la <strong>CISA</strong> han emitido una declaración conjunta instando a una actualización rápida de los sistemas de cifrado después de que empresas de inteligencia artificial — específicamente <strong>Anthropic</strong> — compartieran descubrimientos que podrían debilitar los protocolos criptográficos. La declaración, publicada el 3 de diciembre de 2026, marca la primera vez que las agencias de seguridad estadounidenses reconocen formalmente que el <strong>criptoanálisis impulsado por IA</strong> representa una amenaza a corto plazo para los estándares de cifrado actualmente en uso.</p>
<p>Anthropic reveló que su modelo <strong>Claude Mythos Preview</strong> encontró una simetría de red previamente desconocida en <strong>HAWK</strong>, un candidato de firma digital post-cuántica en revisión por el NIST, además de un ataque más rápido contra <strong>AES-128</strong> de siete rondas. Si bien la empresa subrayó que no existe una amenaza inmediata para los sistemas desplegados, el descubrimiento planteó preguntas fundamentales sobre cuánto tiempo puede resistir el cifrado actual frente a una IA cada vez más capaz.</p>

<h2>Lo que la IA de Anthropic realmente descubrió</h2>
<table>
  <thead>
    <tr><th>Descubrimiento</th><th>Objetivo</th><th>Impacto real</th></tr>
  </thead>
  <tbody>
    <tr><td>Nueva simetría de red ("Möbius Bridge")</td><td>HAWK, candidato de firma post-cuántica</td><td>Teórico — requiere cantidades imposibles de datos (más de 400 octillones de mensajes)</td></tr>
    <tr><td>Ataque acelerado contra AES de rondas reducidas</td><td>AES-128 (7 de 10 rondas)</td><td>Teórico — AES de 10 rondas sigue siendo seguro</td></tr>
    <tr><td>Publicación de CryptanalysisBench</td><td>Medición de la capacidad de criptoanálisis por IA</td><td>Práctico — permite monitorear la capacidad de la IA para romper el cifrado</td></tr>
  </tbody>
</table>

<h2>Por qué la NSA se lo toma en serio</h2>
<p>Los hallazgos son teóricos, pero la respuesta de la NSA no lo es. Tres factores explican la urgencia:</p>

<h3>1. La amenaza "Recopilar ahora, descifrar después"</h3>
<p>Actores estatales ya están interceptando y almacenando comunicaciones cifradas hoy, a la espera del momento en que los computadores cuánticos o los avances de la IA hagan posible el descifrado. La NSA lleva años advirtiendo sobre esta estrategia <strong>"Harvest Now, Decrypt Later" (HNDL)</strong>, y los descubrimientos en criptoanálisis por IA acortan los plazos.</p>

<h3>2. El plazo de 2029 ya no es seguro</h3>
<p>Los expertos en seguridad anteriormente apuntaban a 2029 como fecha límite para migrar al cifrado post-cuántico. El análisis de los hallazgos de Anthropic realizado por Palo Alto Networks concluye que <strong>"el plazo de 2029 ya no es un objetivo viable"</strong> — la transición técnica hacia la agilidad criptográfica debe estar operativa antes.</p>

<h3>3. Los plazos federales ya están establecidos</h3>
<p>La <strong>Orden Ejecutiva 14409</strong>, firmada el 22 de junio de 2026, establece plazos vinculantes para el gobierno federal:</p>
<ul>
  <li><strong>31 de diciembre de 2030:</strong> El establecimiento de claves debe usar algoritmos post-cuánticos en activos de alto valor</li>
  <li><strong>31 de diciembre de 2031:</strong> Las firmas digitales deben ser post-cuánticas en activos de alto valor</li>
</ul>

<h2>Qué deben hacer las organizaciones</h2>
<p>Las directrices conjuntas NSA-CISA recomiendan acciones específicas para toda organización que utilice cifrado:</p>
<ol>
  <li><strong>Inventaríen sus activos criptográficos:</strong> Sepan qué algoritmos de cifrado utilizan, dónde están desplegados y qué sistemas dependen de ellos</li>
  <li><strong>Prioricen la planificación de la migración:</strong> Comiencen por los datos y sistemas más sensibles — registros financieros, datos de salud, comunicaciones de seguridad nacional</li>
  <li><strong>Adopten la agilidad criptográfica:</strong> Diseñen sistemas capaces de cambiar de algoritmo de cifrado sin reconstruir desde cero. Esta es la lección clave — el cifrado estático es cada vez más vulnerable</li>
  <li><strong>Monitoreen los avances en criptoanálisis por IA:</strong> El CryptanalysisBench de Anthropic proporciona un marco para seguir la evolución de las capacidades de la IA en este ámbito</li>
  <li><strong>Implementen diseños híbridos:</strong> Utilicen algoritmos post-cuánticos junto con los clásicos durante la transición, para que un fallo en cualquiera de ellos no exponga los datos</li>
</ol>

<h2>La conexión con la seguridad de la IA en general</h2>
<p>Este anuncio se conecta directamente con otros desarrollos importantes de la semana en materia de seguridad de la IA:</p>
<ul>
  <li><strong>El retraso de 6 semanas del modelo de Anthropic:</strong> La empresa <a href="/es/blog/anthropic-delays-next-model-safety-pause-december-2026">pausó el entrenamiento de su próximo modelo</a> en parte por preocupaciones sobre las capacidades de la IA que superan las medidas de seguridad — incluyendo en criptoanálisis</li>
  <li><strong>La propuesta de límites de superinteligencia de OpenAI:</strong> <a href="/es/blog/openai-superintelligence-limits-altman-brockman-proposal-2026">El llamado de Altman y Brockman a establecer topes de capacidad</a> cobra urgencia cuando los modelos de IA pueden encontrar debilidades en el cifrado que protege el sistema financiero global</li>
  <li><strong>La paradoja de la divulgación:</strong> Anthropic eligió publicar sus hallazgos y liberar CryptanalysisBench públicamente. Algunos expertos en seguridad argumentan que esto ayuda a los defensores a prepararse; otros temen que proporcione una hoja de ruta para los atacantes</li>
</ul>

<h2>Qué significa para los usuarios de herramientas de IA</h2>
<p>Para cualquiera que utilice herramientas de IA que manejen datos sensibles, el panorama del cifrado está cambiando:</p>
<ul>
  <li><strong>Pregunten a sus proveedores sobre su preparación post-cuántica:</strong> Las plataformas de IA que transmiten y almacenan sus datos deberían estar migrando hacia un cifrado cuántico seguro</li>
  <li><strong>El cifrado de extremo a extremo no es para siempre:</strong> Los datos cifrados hoy podrían ser legibles por atacantes asistidos por IA en el futuro — consideren qué están almacenando y durante cuánto tiempo</li>
  <li><strong>La IA es tanto el problema como la solución:</strong> Las mismas capacidades que encuentran debilidades en el cifrado también pueden ayudar a diseñar mejores sistemas criptográficos</li>
</ul>

<h2>Mantener la seguridad en la era de la IA</h2>
<p>En <a href="https://aigradelab.com">AIGradeLab</a>, la seguridad es un factor fundamental en nuestro <a href="/es/blog/best-ai-productivity-tools-2026">sistema de calificación de herramientas de IA</a>. Evaluamos cómo las plataformas gestionan el cifrado, la protección de datos y su preparación para la transición post-cuántica.</p>
<p>Para los usuarios que necesitan herramientas con sólidas garantías de privacidad, <a href="https://toolcraftkit.com">ToolCraftKit</a> ofrece utilidades en línea que procesan los datos del lado del cliente — su información nunca pasa por servidores donde pudiera ser interceptada o almacenada.</p>
<p>Y para las empresas preocupadas por la seguridad de sus datos a largo plazo, el <a href="https://indiepress.gumroad.com">IndiePress Toolkit</a> incluye guías sobre las mejores prácticas de seguridad digital para creadores y editores independientes.</p>
