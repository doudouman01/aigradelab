---
title: "Modelos de decisão chegaram: Google e Nvidia lançam uma nova categoria de IA"
description: "Gemini Decision 2 e Nemotron 3.5 Decision inauguram modelos de IA para decisões rápidas em fluxos de agentes."
category: "Lab Notes"
categorySlug: "lab-notes"
date: "2026-12-16"
lastTested: "2026-12-16"
readTime: "5 min de leitura"
---

<h2>Um novo tipo de modelo de IA acaba de ser lançado — duas vezes</h2>

<p>Em 16 de dezembro de 2026, tanto o Google quanto a Nvidia lançaram o que pode ser a nova categoria de modelo de IA mais importante do ano: os modelos de decisão. Diferente dos grandes modelos de linguagem que conhecemos — ChatGPT, Claude, Gemini — esses modelos não são projetados para escrever textos, gerar imagens ou manter conversas. Eles são projetados para tomar decisões estruturadas de forma rápida.</p>

<p>O Google lançou o Gemini Decision 2. A Nvidia lançou o Nemotron 3.5 Decision. Juntos, eles sinalizam que a indústria de IA está construindo uma nova camada de infraestrutura especificamente para agentes autônomos.</p>

<h2>Google Gemini Decision 2: velocidade e escala</h2>

<p>O Gemini Decision 2 é um modelo multimodal que aceita texto, imagens, áudio, vídeo e PDFs. Mas em vez de gerar uma resposta convencional, ele produz probabilidades para perguntas estruturadas — sim/não, múltipla escolha ou avaliações baseadas em rubricas.</p>

<p>Os números-chave são impressionantes. Ele pode responder até 1.000 perguntas sobre uma entrada compartilhada em um único passo. A latência fica entre 120 e 170 milissegundos. Suporta uma janela de contexto de 256.000 tokens. E custa apenas US$ 0,10 por milhão de tokens de entrada, sem cobrança por tokens de saída.</p>

<p>Esse preço é transformador. A um décimo de centavo por milhão de tokens, os modelos de decisão se tornam baratos o suficiente para serem executados em cada etapa de um fluxo de trabalho de agentes. Precisa verificar se uma solicitação do usuário é segura? Encaminhá-la para o modelo especialista certo? Classificar uma imagem antes de processá-la? Um modelo de decisão cuida de tudo isso por praticamente nada.</p>

<p>O Gemini Decision 2 está disponível através do Google AI Studio e em visualização pública via a Decisions API.</p>

<h2>Nvidia Nemotron 3.5 Decision: a alternativa open-weight</h2>

<p>A Nvidia adotou uma abordagem diferente com o Nemotron 3.5 Decision. Trata-se de um modelo open-weight com 8 bilhões de parâmetros, projetado para ser baixado, personalizado e implantado on-premises ou em qualquer nuvem principal.</p>

<p>O modelo é construído para os mesmos casos de uso — verificar se uma ação é segura, selecionar a ferramenta certa ou escalar casos incertos para um modelo maior ou um humano. Mas como é open-weight, as organizações podem ajustá-lo com seus próprios dados e executá-lo localmente sem enviar informações sensíveis para uma API externa.</p>

<p>Os primeiros adotantes incluem CrowdStrike, DocuSign, SAP, ServiceNow e Writer — uma mistura de cibersegurança, software empresarial e empresas de conteúdo. O modelo é otimizado para hardware Nvidia, mas funciona também em outras plataformas.</p>

<h2>Por que os modelos de decisão importam</h2>

<p>A ascensão dos modelos de decisão reflete uma mudança fundamental na arquitetura dos sistemas de IA. A geração atual de agentes de IA tipicamente depende de grandes modelos de linguagem para cada etapa — roteamento, classificação, verificações de segurança e geração de conteúdo passam todos pelo mesmo modelo caro.</p>

<p>Os modelos de decisão separam o "pensar" do "julgar". Um modelo de decisão rápido e barato cuida do roteamento, classificação e controles de segurança. O modelo generativo caro só é chamado quando realmente necessário — para escrever, analisar ou criar.</p>

<p>Essa arquitetura torna os agentes dramaticamente mais rápidos e baratos de operar. Quando uma decisão custa US$ 0,10 por milhão de tokens e leva 150 milissegundos, é possível adicionar checkpoints de decisão em cada etapa de um fluxo de trabalho complexo sem estourar o orçamento nem desacelerar as operações.</p>

<h2>O que observar</h2>

<p>O lançamento simultâneo por dois grandes players sugere que os modelos de decisão não são um experimento — estão se tornando infraestrutura padrão. Eis o que ficar de olho:</p>

<p><strong>Os custos dos agentes vão cair.</strong> Os modelos de decisão eliminam o maior fator de custo nos sistemas de agentes: chamadas desnecessárias a modelos de fronteira. Espere que os preços de agentes-como-serviço diminuam significativamente nos próximos meses.</p>

<p><strong>A competição open-weight se intensifica.</strong> A decisão da Nvidia de lançar o Nemotron 3.5 como open-weight pressiona o Google e outros provedores a oferecerem alternativas comparáveis. Isso beneficia desenvolvedores e empresas que querem mais controle sobre sua stack de IA.</p>

<p><strong>A segurança fica mais barata.</strong> Um dos maiores obstáculos para implantar agentes de IA em ambientes empresariais tem sido o custo e a latência das verificações de segurança. Os modelos de decisão tornam economicamente viável executar múltiplas avaliações de segurança em cada ação de agente.</p>

<h2>E no Brasil?</h2>

<p>No Brasil, os investimentos em tecnologia podem chegar a R$ 2 trilhões entre 2026 e 2029, segundo a Brasscom. Os modelos de decisão de baixo custo podem acelerar essa onda, permitindo que empresas brasileiras de todos os portes integrem verificações inteligentes em seus fluxos de trabalho por uma fração do custo atual.</p>

<p>O BB Tecnologia já demonstra como a IA pode transformar operações no Brasil: usando IA no WhatsApp para negociações de dívidas, a empresa aumentou as conversões em 306%. Modelos de decisão poderiam potencializar ainda mais esse tipo de aplicação, adicionando camadas de classificação e roteamento em tempo real às interações automatizadas.</p>

<p>A Associação Brasileira de Inteligência Artificial (ABRIA) defende que o Brasil desenvolva sua própria inteligência artificial e definiu três prioridades para 2027. Com modelos open-weight como o Nemotron 3.5 disponíveis para download e personalização, as empresas brasileiras têm agora uma via concreta para construir soluções soberanas sem depender exclusivamente de APIs estrangeiras.</p>

<p>Se você está construindo ou avaliando plataformas de agentes de IA, entender os modelos de decisão é agora essencial. Para mais informações sobre como as principais ferramentas de IA se comparam, consulte nosso <a href="/pt/blog/chatgpt-vs-claude-vs-gemini-2026">comparativo ChatGPT vs Claude vs Gemini</a> e nosso guia dos <a href="/pt/blog/best-ai-tools-for-developers-2026">melhores ferramentas de IA para desenvolvedores</a>.</p>
