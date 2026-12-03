---
title: "NSA exige criptografia quântica segura imediata após descobertas alarmantes da Anthropic"
description: "A NSA e a CISA emitiram uma declaração conjunta exigindo atualizações rápidas de criptografia após o Claude da Anthropic encontrar fraquezas em candidatos de criptografia pós-quântica. Veja o que isso significa para toda organização que utiliza criptografia."
category: "Lab Notes"
categorySlug: "lab-notes"
date: "2026-12-03"
readTime: "9 min read"
---

<h2>Agências de segurança dos EUA alertam: atualizem sua criptografia agora</h2>
<p>A <strong>NSA</strong> e a <strong>CISA</strong> emitiram uma declaração conjunta exigindo atualizações rápidas nos sistemas de criptografia após empresas de inteligência artificial — especificamente a <strong>Anthropic</strong> — compartilharem descobertas que podem enfraquecer protocolos criptográficos. A declaração, publicada em 3 de dezembro de 2026, marca a primeira vez que agências de segurança dos EUA reconhecem formalmente que a <strong>criptoanálise impulsionada por IA</strong> representa uma ameaça de curto prazo aos padrões de criptografia atualmente em uso.</p>
<p>A Anthropic revelou que seu modelo <strong>Claude Mythos Preview</strong> encontrou uma simetria de rede previamente desconhecida no <strong>HAWK</strong>, um candidato de assinatura digital pós-quântica em avaliação pelo NIST, e um ataque mais rápido contra <strong>AES-128</strong> de sete rodadas. Embora a empresa tenha enfatizado que não há ameaça imediata aos sistemas implantados, a descoberta levantou questões fundamentais sobre por quanto tempo a criptografia atual pode resistir a uma IA cada vez mais capaz.</p>

<h2>O que a IA da Anthropic realmente descobriu</h2>
<table>
  <thead>
    <tr><th>Descoberta</th><th>Alvo</th><th>Impacto real</th></tr>
  </thead>
  <tbody>
    <tr><td>Nova simetria de rede ("Möbius Bridge")</td><td>HAWK, candidato de assinatura pós-quântica</td><td>Teórico — requer quantidades impossíveis de dados (mais de 400 octilhões de mensagens)</td></tr>
    <tr><td>Ataque acelerado contra AES de rodadas reduzidas</td><td>AES-128 (7 de 10 rodadas)</td><td>Teórico — AES de 10 rodadas continua seguro</td></tr>
    <tr><td>Lançamento do CryptanalysisBench</td><td>Medição da capacidade de criptoanálise por IA</td><td>Prático — permite monitoramento contínuo da capacidade da IA de quebrar criptografia</td></tr>
  </tbody>
</table>

<h2>Por que a NSA leva isso a sério</h2>
<p>As descobertas são teóricas, mas a resposta da NSA não é. Três fatores explicam a urgência:</p>

<h3>1. A ameaça "Colete agora, decifre depois"</h3>
<p>Atores estatais já estão interceptando e armazenando comunicações criptografadas hoje, aguardando o momento em que computadores quânticos ou avanços da IA tornem a descriptografia possível. A NSA alerta sobre essa estratégia <strong>"Harvest Now, Decrypt Later" (HNDL)</strong> há anos, e as descobertas em criptoanálise por IA encurtam o cronograma.</p>

<h3>2. O prazo de 2029 não é mais seguro</h3>
<p>Especialistas em segurança anteriormente apontavam 2029 como prazo para migrar à criptografia pós-quântica. A análise das descobertas da Anthropic pela Palo Alto Networks conclui que <strong>"o prazo de 2029 não é mais um objetivo viável"</strong> — a transição técnica para a agilidade criptográfica precisa estar operacional antes.</p>

<h3>3. Os prazos federais já estão definidos</h3>
<p>A <strong>Ordem Executiva 14409</strong>, assinada em 22 de junho de 2026, estabelece prazos vinculantes para o governo federal:</p>
<ul>
  <li><strong>31 de dezembro de 2030:</strong> O estabelecimento de chaves deve usar algoritmos pós-quânticos em ativos de alto valor</li>
  <li><strong>31 de dezembro de 2031:</strong> Assinaturas digitais devem ser pós-quânticas em ativos de alto valor</li>
</ul>

<h2>O que as organizações devem fazer</h2>
<p>As diretrizes conjuntas NSA-CISA recomendam ações específicas para toda organização que utiliza criptografia:</p>
<ol>
  <li><strong>Inventariem seus ativos criptográficos:</strong> Saibam quais algoritmos de criptografia utilizam, onde estão implantados e quais sistemas dependem deles</li>
  <li><strong>Priorizem o planejamento da migração:</strong> Comecem pelos dados e sistemas mais sensíveis — registros financeiros, dados de saúde, comunicações de segurança nacional</li>
  <li><strong>Adotem agilidade criptográfica:</strong> Projetem sistemas capazes de trocar algoritmos de criptografia sem reconstrução total. Esta é a lição fundamental — criptografia estática é cada vez mais vulnerável</li>
  <li><strong>Monitorem os avanços em criptoanálise por IA:</strong> O CryptanalysisBench da Anthropic fornece um framework para acompanhar o avanço das capacidades da IA neste domínio</li>
  <li><strong>Implementem designs híbridos:</strong> Usem algoritmos pós-quânticos junto com os clássicos durante a transição, para que uma falha em qualquer um deles não exponha os dados</li>
</ol>

<h2>A conexão com a segurança da IA em geral</h2>
<p>Este anúncio se conecta diretamente com outros desenvolvimentos importantes da semana em segurança de IA:</p>
<ul>
  <li><strong>O atraso de 6 semanas do modelo da Anthropic:</strong> A empresa <a href="/pt/blog/anthropic-delays-next-model-safety-pause-december-2026">pausou o treinamento de seu próximo modelo</a> em parte devido a preocupações de que as capacidades da IA superem as medidas de segurança — incluindo em criptoanálise</li>
  <li><strong>A proposta de limites de superinteligência da OpenAI:</strong> <a href="/pt/blog/openai-superintelligence-limits-altman-brockman-proposal-2026">O apelo de Altman e Brockman por tetos de capacidade</a> ganha urgência quando modelos de IA podem encontrar fraquezas na criptografia que protege o sistema financeiro global</li>
  <li><strong>O paradoxo da divulgação:</strong> A Anthropic escolheu publicar suas descobertas e disponibilizar o CryptanalysisBench publicamente. Alguns especialistas em segurança argumentam que isso ajuda os defensores a se prepararem; outros temem que forneça um roteiro para atacantes</li>
</ul>

<h2>O que isso significa para usuários de ferramentas de IA</h2>
<p>Para qualquer pessoa que use ferramentas de IA que lidam com dados sensíveis, o cenário da criptografia está mudando:</p>
<ul>
  <li><strong>Perguntem aos seus provedores sobre a preparação pós-quântica:</strong> Plataformas de IA que transmitem e armazenam seus dados deveriam estar migrando para criptografia quântica segura</li>
  <li><strong>A criptografia de ponta a ponta não é para sempre:</strong> Dados criptografados hoje podem ser legíveis por atacantes assistidos por IA no futuro — considerem o que estão armazenando e por quanto tempo</li>
  <li><strong>A IA é tanto o problema quanto a solução:</strong> As mesmas capacidades que encontram fraquezas na criptografia também podem ajudar a projetar sistemas criptográficos melhores</li>
</ul>

<h2>Manter-se seguro na era da IA</h2>
<p>Na <a href="https://aigradelab.com">AIGradeLab</a>, segurança é um fator central em nosso <a href="/pt/blog/best-ai-productivity-tools-2026">sistema de classificação de ferramentas de IA</a>. Avaliamos como as plataformas lidam com criptografia, proteção de dados e sua preparação para a transição pós-quântica.</p>
<p>Para usuários que precisam de ferramentas com sólidas garantias de privacidade, o <a href="https://toolcraftkit.com">ToolCraftKit</a> oferece utilitários baseados em navegador que processam dados no lado do cliente — suas informações nunca transitam por servidores onde possam ser interceptadas ou armazenadas.</p>
<p>E para empresas preocupadas com a segurança de dados a longo prazo, o <a href="https://indiepress.gumroad.com">IndiePress Toolkit</a> inclui guias sobre melhores práticas de segurança digital para criadores e editores independentes.</p>
