---
title: "Nvidia y SpaceX revelan servidores de IA orbitales: Starmind lleva los centros de datos al espacio"
description: "Nvidia y SpaceX revelaron el diseno de hardware de los centros de datos de IA orbitales Starmind con chips Vera Rubin NVL72. Con hasta 1 millon de satelites previstos y los primeros lanzamientos en 2027, la infraestructura de IA abandona la Tierra."
category: "Lab Notes"
categorySlug: "lab-notes"
date: "2026-12-02"
readTime: "9 min read"
---

<h2>Los centros de datos de IA abandonan la Tierra — literalmente</h2>
<p>El auge de la infraestructura de IA ha agotado oficialmente los recursos de la Tierra. <strong>Nvidia</strong> y <strong>SpaceX</strong> han revelado el diseno de hardware de <strong>Starmind</strong>, una constelacion de centros de datos de IA orbitales que colocara los ultimos chips <strong>Vera Rubin NVL72</strong> de Nvidia en satelites orbitando entre 500 y 2.000 kilometros sobre la Tierra. Con la aprobacion de la FCC para hasta <strong>1 millon de satelites de IA</strong> y los primeros lanzamientos previstos para el <strong>T4 2027</strong>, esto no es ciencia ficcion — es la proxima frontera del computo de IA.</p>
<p>Elon Musk dijo que la empresa eligio exclusivamente las GPU de Nvidia porque "son las mejores", y describio una vision donde los centros de datos orbitales son "mas simples, mas densos, mas baratos y mas ligeros" que los racks informaticos convencionales.</p>

<h2>Por que instalar centros de datos de IA en el espacio?</h2>
<p>El argumento a favor del computo de IA orbital se basa en tres ventajas de ingenieria que los centros de datos terrestres no pueden igualar:</p>

<h3>1. Energia solar ilimitada</h3>
<p>Uno de los mayores costos y restricciones de los centros de datos de IA es la electricidad. El enfoque orbital de SpaceX aprovecha la <strong>energia solar casi ilimitada</strong> del espacio, donde no hay nubes, ni ciclos nocturnos (a ciertas altitudes), ni facturas de electricidad. Un centro de datos orbital de un gigavatio costaria aproximadamente 170.000 millones de dolares segun Wood Mackenzie — mas del triple de una instalacion terrestre — pero el costo energetico continuo se aproxima a cero.</p>

<h3>2. Refrigeracion gratuita</h3>
<p>Los centros de datos terrestres dedican entre el <strong>30% y el 40% de su energia</strong> a sistemas de refrigeracion para evitar el sobrecalentamiento de los servidores. En el vacio del espacio, las temperaturas ambientales pueden ser extremadamente frias y el calor puede irradiarse directamente — en teoria, sin necesitar <strong>electricidad alguna para la refrigeracion</strong>. Esto por si solo podria mejorar drasticamente la eficiencia de computo por vatio de las cargas de trabajo de IA.</p>

<h3>3. Proximidad a las fuentes de datos</h3>
<p>Los sistemas de IA orbitales pueden procesar datos mas cerca de donde se generan — satelites de observacion terrestre, sistemas meteorologicos, inteligencia geoespacial y redes de comunicaciones globales — sin la latencia de descargar todo a estaciones terrestres primero.</p>

<h2>El hardware: Vera Rubin NVL72 para el espacio</h2>
<p>El diseno del <strong>satelite AI1</strong> utiliza la arquitectura mas reciente de Nvidia, modificada para condiciones orbitales:</p>
<table>
  <thead>
    <tr><th>Componente</th><th>Detalle</th></tr>
  </thead>
  <tbody>
    <tr><td>Plataforma GPU</td><td>Sistema rackscale Nvidia Vera Rubin NVL72</td></tr>
    <tr><td>CPU</td><td>Nvidia Vera CPU</td></tr>
    <tr><td>Rango orbital</td><td>500-2.000 km (orbita terrestre baja)</td></tr>
    <tr><td>Constelacion maxima</td><td>Hasta 1 millon de satelites (aprobado por la FCC)</td></tr>
    <tr><td>Primer lanzamiento</td><td>T4 2027 (objetivo)</td></tr>
    <tr><td>Escala significativa</td><td>2028 (objetivo)</td></tr>
    <tr><td>Fuente de energia</td><td>Paneles solares</td></tr>
    <tr><td>Vehiculo de lanzamiento</td><td>SpaceX Starship (lanzador pesado reutilizable)</td></tr>
  </tbody>
</table>
<p>Nvidia anuncio por primera vez las plataformas de IA adaptadas al espacio en la <strong>GTC 2026</strong> en marzo. La revelacion de diciembre anade configuraciones de hardware especificas, la integracion de Vera Rubin y una estructura de asociacion concreta con SpaceXAI.</p>

<h2>Los desafios de ingenieria que nadie oculta</h2>
<p>Ambas empresas reconocen obstaculos significativos:</p>
<ul>
  <li><strong>Radiacion:</strong> La radiacion espacial puede invertir bits en la memoria de las computadoras y degradar la electronica. Existen chips endurecidos contra la radiacion, pero aumentan el costo y reducen el rendimiento</li>
  <li><strong>Gestion termica:</strong> Aunque el espacio es frio, los servidores generan enormes cantidades de calor. Sin aire para conducirlo, todo el calor debe disiparse mediante <strong>radiacion infrarroja</strong> — un problema de ingenieria fundamentalmente diferente</li>
  <li><strong>Mantenimiento:</strong> No se puede enviar un tecnico a reemplazar una GPU averiada en orbita. La redundancia y la tolerancia a fallos autonoma se vuelven criticas</li>
  <li><strong>Dependencia de Starship:</strong> El plan de despliegue rapido de miles de satelites depende del cohete reutilizable Starship de SpaceX, que completo el Vuelo 14 con exito pero aun esta en las primeras etapas de su madurez operativa</li>
  <li><strong>Costo:</strong> Con un estimado de 170.000 millones de dolares por gigavatio de computo orbital, la economia necesita mejorar significativamente para competir con las instalaciones terrestres</li>
</ul>

<h2>La competencia se intensifica</h2>
<p>SpaceX y Nvidia no estan solos en la carrera de la IA orbital:</p>
<ul>
  <li><strong>Google</strong> tambien ha explorado conceptos de centros de datos orbitales</li>
  <li><strong>StarCloud</strong> esta desarrollando su propia plataforma de centro de datos en orbita</li>
  <li><strong>Terafab de SpaceX</strong>, una fabrica de chips conjunta de 119.000 millones de dolares planeada con Tesla, podria eventualmente suministrar chips personalizados disenados especificamente para el espacio</li>
</ul>

<h2>Que significa esto para los usuarios de IA</h2>
<p>Los centros de datos de IA orbitales no reemplazaran a su proveedor en la nube manana, pero senalan hacia donde se dirige la infraestructura de IA:</p>
<ul>
  <li><strong>Las restricciones energeticas son reales:</strong> El hecho de que las empresas vayan literalmente al espacio para encontrar energia muestra lo serio que es el cuello de botella energetico para escalar la IA. Como senala la <a href="/es/blog/bank-of-england-ai-bubble-4-trillion-debt-warning-2026">advertencia del Banco de Inglaterra sobre la deuda de IA de 4,1 billones de dolares</a>, el gasto en infraestructura alcanza niveles sin precedentes</li>
  <li><strong>Los costos de computo deberian bajar eventualmente:</strong> Mas oferta — ya sea orbital o terrestre — significa mas competencia y precios mas bajos para los usuarios de herramientas de IA</li>
  <li><strong>Implicaciones geopoliticas:</strong> La infraestructura de IA espacial opera fuera de las fronteras nacionales, creando potencialmente nuevos desafios regulatorios y de soberania</li>
</ul>

<h2>Seguimiento de la evolucion de la infraestructura de IA</h2>
<p>En <a href="https://aigradelab.com">AIGradeLab</a>, seguimos como los desarrollos de infraestructura afectan las herramientas de IA que usas a diario. Consulta nuestros <a href="/es/blog/best-ai-productivity-tools-2026">rankings de herramientas de IA</a> para plataformas optimizadas en eficiencia, sin importar donde ocurra el computo.</p>
<p>Para desarrolladores que trabajan con herramientas de IA hoy, <a href="https://toolcraftkit.com">ToolCraftKit</a> ofrece utilidades basadas en navegador que aportan valor sin requerir un computo masivo — demostrando que las herramientas inteligentes no necesitan centros de datos orbitales para ser utiles.</p>
<p>Y para creadores que construyen negocios digitales, el <a href="https://indiepress.gumroad.com">IndiePress Toolkit</a> proporciona flujos de trabajo que mantienen tus costos en tierra mientras la carrera de infraestructura alcanza la orbita.</p>
