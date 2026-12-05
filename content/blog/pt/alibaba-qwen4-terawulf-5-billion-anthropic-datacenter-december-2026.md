---
title: "Alibaba lança Qwen4 em código aberto e TeraWulf planeja data center de US$ 5 bilhões para Anthropic — A corrida por infraestrutura de IA se intensifica"
description: "A Alibaba lançou o Qwen4-35B-A3B, um modelo de IA multimodal gratuito com contexto de 1 milhão de tokens sob licença Apache 2.0. Enquanto isso, a TeraWulf planeja uma emissão de títulos de US$ 5 bilhões para um data center no Kentucky alugado à Anthropic por 20 anos, com o Google garantindo o aluguel."
category: "Lab Notes"
categorySlug: "lab-notes"
date: "2026-12-05"
readTime: "10 min read"
---

<h2>Duas histórias, um tema: a corrida por infraestrutura de IA acelera</h2>
<p>O dia 5 de dezembro de 2026 trouxe dois desenvolvimentos importantes que juntos ilustram a fase atual da indústria de IA — uma corrida para construir tanto os <strong>modelos</strong> quanto a <strong>infraestrutura física</strong> para executá-los. A <strong>Alibaba</strong> lançou seu primeiro modelo Qwen4 gratuitamente, desafiando o domínio ocidental em IA com um modelo multimodal de código aberto. E a <strong>TeraWulf</strong> anunciou uma <strong>emissão de títulos de US$ 5 bilhões</strong> para construir um data center alugado à <strong>Anthropic</strong> por 20 anos, com o <strong>Google</strong> garantindo o aluguel.</p>
<p>Ambas as histórias sinalizam que a IA está entrando em sua fase de infraestrutura — onde os vencedores não serão apenas as empresas com os melhores algoritmos, mas aquelas com o melhor hardware, acesso à energia e capacidade de computação física.</p>

<h2>Alibaba Qwen4-35B-A3B: gratuito, multimodal, contexto de um milhão de tokens</h2>
<p>A <strong>Alibaba</strong> lançou o <strong>Qwen4-35B-A3B</strong>, o primeiro modelo de sua quarta geração Qwen, disponível gratuitamente sob a licença <strong>Apache 2.0</strong> — o que significa que qualquer pessoa pode baixá-lo, modificá-lo e usá-lo comercialmente.</p>

<h3>Especificações principais</h3>
<table>
  <thead>
    <tr><th>Especificação</th><th>Detalhe</th></tr>
  </thead>
  <tbody>
    <tr><td>Arquitetura</td><td>Mixture-of-Experts (MoE)</td></tr>
    <tr><td>Parâmetros totais</td><td>35 bilhões</td></tr>
    <tr><td>Parâmetros ativos</td><td>3 bilhões (por token)</td></tr>
    <tr><td>Janela de contexto</td><td>~1 milhão de tokens</td></tr>
    <tr><td>Modalidades</td><td>Entrada de texto, imagem e vídeo</td></tr>
    <tr><td>Licença</td><td>Apache 2.0 (totalmente aberta)</td></tr>
    <tr><td>Desempenho declarado</td><td>Supera o modelo denso Qwen3.8-27B</td></tr>
  </tbody>
</table>

<h3>Por que é importante</h3>
<p>A arquitetura MoE significa que apenas <strong>3 bilhões de parâmetros estão ativos</strong> em qualquer momento, tornando o modelo significativamente mais rápido e barato de executar do que seu total de 35 bilhões de parâmetros sugere. Os primeiros testes locais relatam velocidades de geração muito mais rápidas ao custo de um uso de memória ligeiramente maior.</p>
<p>O Qwen4-35B-A3B se junta a uma onda crescente de poderosos modelos de código aberto que desafiam concorrentes proprietários. Com uma <strong>janela de contexto de um milhão de tokens</strong>, ele pode processar documentos extremamente longos — livros inteiros, bases de código ou conjuntos de dados de pesquisa — em um único prompt. Isso o coloca na mesma liga do <a href="/pt/tools/gemini">Google Gemini</a> e significativamente à frente da maioria das alternativas de código aberto.</p>

<h3>A estratégia de código aberto chinesa</h3>
<p>O lançamento da Alibaba vem junto com outros movimentos chineses em IA esta semana:</p>
<ul>
  <li>A <strong>DeepSeek</strong> anunciou que pode manter seus modelos mais poderosos fechados por preocupações de segurança — uma mudança surpreendente para a empresa conhecida por seu código aberto agressivo</li>
  <li>A <strong>MiniMax</strong> disse que liberará em breve os pesos de seu modelo <strong>M4 de 2,74 trilhões de parâmetros</strong></li>
  <li>Startups chinesas de IA <strong>pausaram seus planos de IPO em Hong Kong</strong> após mudanças políticas em Xangai</li>
</ul>
<p>Para desenvolvedores avaliando opções de IA de código aberto, confira nossas avaliações do <a href="/pt/tools/deepseek">DeepSeek</a> e outros modelos em nosso <a href="/pt/tools">diretório de ferramentas de IA</a>.</p>

<h2>O data center de US$ 5 bilhões da TeraWulf para Anthropic: Google garante o aluguel</h2>
<p>Em uma das maiores operações de financiamento de infraestrutura de IA de 2026, a <strong>TeraWulf</strong> planeja uma <strong>emissão de títulos de alto rendimento de US$ 5 bilhões</strong> para financiar um enorme campus de data centers em <strong>Hawesville, Kentucky</strong> — uma instalação que será alugada à <strong>Anthropic</strong>, criadora do <a href="/pt/tools/claude">Claude AI</a>.</p>

<h3>Estrutura da operação</h3>
<table>
  <thead>
    <tr><th>Detalhe</th><th>Valor</th></tr>
  </thead>
  <tbody>
    <tr><td>Tamanho da emissão de títulos</td><td>~US$ 5 bilhões</td></tr>
    <tr><td>Banco líder</td><td>Morgan Stanley</td></tr>
    <tr><td>Localização</td><td>Hawesville, Kentucky (antiga fundição de alumínio)</td></tr>
    <tr><td>Capacidade do campus</td><td>401 MW</td></tr>
    <tr><td>Locatária</td><td>Anthropic</td></tr>
    <tr><td>Prazo do contrato</td><td>20 anos</td></tr>
    <tr><td>Receita de aluguel esperada</td><td>~US$ 19 bilhões ao longo do contrato</td></tr>
    <tr><td>Garantidora do aluguel</td><td>Google</td></tr>
  </tbody>
</table>

<h3>Por que o Google garante o aluguel da Anthropic</h3>
<p>O <strong>Google</strong> investiu bilhões na Anthropic e concordou em garantir porções da dívida vinculada ao contrato de aluguel da Anthropic. É um acordo notável — uma das maiores empresas do mundo efetivamente co-assina o contrato de aluguel de um de seus principais parceiros de IA. Isso destaca o quanto os destinos financeiros dos laboratórios de IA e das Big Techs se tornaram interligados.</p>
<p>A capacidade de 401 MW faria do campus de Hawesville um dos <strong>maiores data centers dedicados à IA nos Estados Unidos</strong>. Para contextualizar, um data center hyperscale típico em 2026 opera com 100-200 MW. A localização do site em uma antiga fundição de alumínio fornece conexões existentes à rede de alta tensão — um gargalo crucial para o desenvolvimento de data centers.</p>

<h3>A estratégia de computação da Anthropic</h3>
<p>Este acordo se alinha com a estratégia mais ampla de infraestrutura da Anthropic. A empresa foi recentemente <strong>avaliada em aproximadamente US$ 350 bilhões</strong> e está construindo capacidade de computação a partir de múltiplos ângulos:</p>
<ul>
  <li><strong>Parceria AWS:</strong> <a href="/pt/blog/claude-on-premises-aws-ai-factories-anthropic-enterprise-2026">Implementações Claude on-premises</a> através das fábricas de IA da AWS</li>
  <li><strong>Campus TeraWulf:</strong> Computação dedicada no Kentucky com apoio do Google</li>
  <li><strong>Abordagem segurança em primeiro lugar:</strong> A Anthropic pausou o pré-treinamento de seu próximo modelo por 6 semanas, mesmo enquanto a capacidade de computação se expande</li>
</ul>

<h2>O panorama geral da infraestrutura</h2>
<p>Essas duas histórias — Alibaba tornando modelos poderosos gratuitos e TeraWulf construindo instalações bilionárias para executar os modelos da Anthropic — ilustram uma tensão crítica na fase atual da IA:</p>

<h3>Os modelos estão ficando mais baratos</h3>
<p>Modelos de código aberto como Qwen4, <a href="/pt/tools/stable-diffusion">Stable Diffusion</a> e <a href="/pt/tools/flux">Flux</a> estão tornando capacidades de IA de ponta acessíveis para qualquer pessoa com uma GPU. A <strong>plataforma Rubin da Nvidia</strong> promete uma redução de 10x nos custos de tokens de inferência. A era da IA cara e exclusivamente proprietária está chegando ao fim.</p>

<h3>Mas a infraestrutura está ficando mais cara</h3>
<p>Executar modelos de fronteira em larga escala requer uma computação enorme. Os números são impressionantes: US$ 5 bilhões da TeraWulf para Anthropic, a <strong>parceria cloud de US$ 300 bilhões</strong> da Oracle com OpenAI, os <strong>US$ 22 bilhões</strong> em contratos acumulados da CoreWeave, o <strong>investimento de US$ 60 bilhões</strong> do SoftBank. As Big Techs comprometeram aproximadamente <strong>US$ 645 bilhões</strong> em infraestrutura de IA apenas em 2026.</p>

<h2>O que isso significa para você</h2>
<p>Se você usa ferramentas de IA — para escrita, codificação, design ou negócios — a guerra de infraestrutura beneficia você diretamente:</p>
<ul>
  <li><strong>Mais opções gratuitas:</strong> O Qwen4 tem licença Apache 2.0, juntando-se ao DeepSeek e outros para tornar a IA poderosa gratuita</li>
  <li><strong>IA na nuvem mais rápida e barata:</strong> Mais data centers = mais computação = preços de API mais baixos ao longo do tempo</li>
  <li><strong>Melhor concorrência entre ferramentas:</strong> À medida que <a href="/pt/tools/chatgpt">ChatGPT</a>, <a href="/pt/tools/claude">Claude</a> e <a href="/pt/tools/gemini">Gemini</a> competem por vantagens de infraestrutura, os usuários obtêm produtos melhores</li>
</ul>
<p>Explore nosso <a href="/pt/tools">diretório completo de ferramentas de IA</a> para avaliações independentes e classificadas de cada ferramenta de IA importante. Para utilitários de produtividade gratuitos, visite o <a href="https://toolcraftkit.com">ToolCraftKit</a>.</p>

<h2>Pontos-chave</h2>
<ul>
  <li><strong>Alibaba Qwen4-35B-A3B</strong> lançado sob Apache 2.0 — 35 bilhões de parâmetros, 3 bilhões ativos, contexto de 1 milhão de tokens, multimodal</li>
  <li><strong>TeraWulf</strong> planeja emissão de US$ 5 bilhões para data center Anthropic de 401 MW no Kentucky</li>
  <li><strong>Google</strong> garante o contrato de 20 anos da Anthropic, que deve gerar US$ 19 bilhões em aluguel</li>
  <li><strong>DeepSeek</strong> pode manter modelos futuros fechados por segurança — revertendo sua posição de código aberto</li>
  <li>Os gastos com infraestrutura de IA atingiram <strong>US$ 645 bilhões</strong> em 2026 apenas das Big Techs</li>
</ul>
