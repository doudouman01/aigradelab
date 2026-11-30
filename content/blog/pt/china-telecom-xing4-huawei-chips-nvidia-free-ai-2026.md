---
title: "Xing4.1 da China Telecom: o primeiro grande modelo de IA treinado inteiramente com chips Huawei"
description: "A China Telecom lancou o Xing4.1 Preview, um modelo de 285 bilhoes de parametros treinado em 8.192 NPUs Huawei Ascend 910C — provando que a China pode construir IA de fronteira sem a Nvidia. O que isso significa para a guerra global dos chips."
category: "Lab Notes"
categorySlug: "lab-notes"
date: "2026-11-30"
readTime: "9 min read"
---

<h2>A China acabou de provar que pode construir IA de fronteira sem a Nvidia</h2>
<p>A unidade Xing da China Telecom lancou o <strong>Xing4.1 Preview</strong>, um modelo com <strong>285 bilhoes de parametros totais</strong> (17 bilhoes ativos por token) e uma janela de contexto nativa de <strong>um milhao de tokens</strong>. O que torna este lancamento historico nao e a arquitetura — e o hardware: o modelo inteiro foi treinado em <strong>8.192 NPUs Huawei Ascend 910C</strong> usando o framework MindSpore, sem nenhuma GPU da Nvidia envolvida.</p>
<p>Este e o primeiro modelo nesta escala a ser treinado de ponta a ponta em uma pilha de chips totalmente chinesa, e representa um marco importante na busca de Pequim pela <strong>autossuficiencia em IA</strong> em meio ao endurecimento dos controles de exportacao dos EUA.</p>

<h2>Detalhamento tecnico</h2>
<table>
  <thead>
    <tr><th>Especificacao</th><th>Xing4.1 Preview (Flagship)</th><th>Xing4.0-29B-A4B (Open)</th></tr>
  </thead>
  <tbody>
    <tr><td>Parametros totais</td><td>285 bilhoes</td><td>29 bilhoes</td></tr>
    <tr><td>Parametros ativos por token</td><td>17 bilhoes</td><td>4 bilhoes</td></tr>
    <tr><td>Janela de contexto</td><td>1 milhao de tokens</td><td>256K–1M tokens</td></tr>
    <tr><td>Arquitetura</td><td>Mixture-of-Experts (MoE)</td><td>MoE</td></tr>
    <tr><td>Hardware de treinamento</td><td>NPUs Huawei Ascend 910C</td><td>NPUs Huawei Ascend 910C</td></tr>
    <tr><td>Framework</td><td>MindSpore/MindFormers</td><td>MindSpore/MindFormers</td></tr>
    <tr><td>Licenca</td><td>Nao divulgada</td><td>Apache 2.0</td></tr>
  </tbody>
</table>

<h2>Por que isso importa: quebrando a dependencia da Nvidia</h2>
<p>Entre 2024 e 2025, a suposicao predominante na industria de IA era que os chips Ascend da Huawei eram adequados para <strong>inferencia</strong> (execucao de modelos treinados), mas nao comprovados para <strong>treinamento em escala de fronteira</strong>. O Xing4.1 demoliu essa suposicao.</p>

<h3>O contexto estrategico</h3>
<p>Os EUA impuseram restricoes cada vez mais rigidas sobre exportacoes de chips de IA para a China, visando especificamente as GPUs mais poderosas da Nvidia, como a H100 e a A100. O objetivo era desacelerar o progresso da China em IA limitando o acesso ao hardware necessario para treinar grandes modelos.</p>
<p>A conquista da China Telecom sugere que essa estrategia tem prazo de validade. Implicacoes principais:</p>
<ul>
  <li><strong>Prova de conceito em escala:</strong> treinar um modelo de 285 bilhoes de parametros em 8.192 chips nao e um experimento de laboratorio — e infraestrutura de nivel produtivo</li>
  <li><strong>Lancamento de pesos abertos:</strong> a variante 29B-A4B esta disponivel no GitHub e no Hugging Face sob licenca Apache 2.0, o que significa que qualquer pessoa pode usa-la comercialmente</li>
  <li><strong>Estrutura de custos:</strong> as NPUs Ascend da Huawei sao supostamente mais baratas que as GPUs da Nvidia, potencialmente dando as empresas chinesas de IA uma vantagem de custo a medida que o ecossistema amadurece</li>
  <li><strong>Caminho de replicacao:</strong> outras empresas chinesas — incluindo a Zhipu AI e a Universidade Tsinghua — ja comecaram a treinar modelos em chips domesticos</li>
</ul>

<h2>Desempenho: design orientado a agentes</h2>
<p>O modelo de pesos abertos Xing4.0-29B-A4B foi especificamente projetado para <strong>cargas de trabalho agentivas</strong> — tarefas autonomas de IA como programacao, gerenciamento de arquivos e workflows multi-etapas. Ele suporta:</p>
<ul>
  <li><strong>Contexto nativo de 256K</strong> (extensivel a 512K) usando Multi-head Latent Attention</li>
  <li><strong>DeepSeek Sparse Attention</strong> para processamento eficiente de entradas muito longas</li>
  <li><strong>Decodificacao especulativa DSpark</strong> para inferencia mais rapida</li>
  <li><strong>Operacao em GPU unica</strong> com apenas 4 bilhoes de parametros ativos por token</li>
</ul>
<p>A China Telecom ja o implantou em producao para atendimento ao cliente em toda a sua rede nacional de telecomunicacoes — validando-o alem dos benchmarks com uso real em escala massiva.</p>

<h2>A guerra global dos chips se intensifica</h2>
<p>Este lancamento chega na mesma semana em que <strong>Jensen Huang</strong> se prepara para testemunhar perante o Congresso sobre supostas ligacoes com uma espia chinesa — um depoimento que deve impulsionar controles de exportacao dos EUA ainda mais rigorosos. A ironia e marcante: controles mais rigidos podem ter acelerado em vez de impedir o desenvolvimento pela China de uma pilha de chips de IA independente.</p>
<p>O lancamento do Xing4.1 tambem vem semanas apos o <strong>Banco da Inglaterra</strong> alertar que os gastos de capital financiados por divida relacionados a IA podem chegar a US$ 4,1 trilhoes ate 2030, com as avaliacoes dos hyperscalers parecendo "esticadas". Se as alternativas chinesas reduzirem a dependencia global do hardware da Nvidia, os efeitos economicos em cascata podem ser significativos.</p>

<h2>O que isso significa para usuarios de ferramentas de IA</h2>
<p>Para qualquer pessoa que use ou construa ferramentas de IA, o surgimento de infraestrutura de IA competitiva independente da Nvidia e relevante:</p>
<ul>
  <li><strong>Mais concorrencia = custos mais baixos:</strong> a medida que ecossistemas alternativos de chips amadurecem, o custo de inferencia e treinamento de IA deve diminuir, beneficiando provedores de ferramentas e usuarios finais</li>
  <li><strong>Diversificacao de hardware:</strong> plataformas de IA que suportam multiplas arquiteturas de chips tornam-se mais atraentes — procure ferramentas que funcionem tanto em Nvidia quanto em hardware alternativo</li>
  <li><strong>Modelos de pesos abertos se expandem:</strong> a estrategia de codigo aberto da China (Apache 2.0) significa mais modelos gratuitos e comercialmente utilizaveis para desenvolvedores em todo o mundo</li>
</ul>
<p>No <a href="https://aigradelab.com">AIGradeLab</a>, acompanhamos como essas mudancas de hardware afetam as ferramentas de IA que voce realmente usa. Confira nosso <a href="/pt/blog/best-ai-productivity-tools-2026">guia de ferramentas de produtividade com IA</a> para plataformas otimizadas em eficiencia de custos independentemente do hardware subjacente.</p>
<p>Para desenvolvedores explorando modelos de pesos abertos para seus projetos, o <a href="https://toolcraftkit.com">ToolCraftKit</a> oferece ferramentas utilitarias — de processadores de texto a formatadores de codigo — que funcionam com qualquer backend de modelo. E se voce esta construindo um negocio baseado em IA, o <a href="https://indiepress.gumroad.com">IndiePress Toolkit</a> oferece workflows para lancar produtos digitais com orcamento enxuto.</p>
