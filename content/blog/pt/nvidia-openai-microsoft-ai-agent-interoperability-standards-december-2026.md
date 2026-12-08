---
title: "Nvidia, OpenAI, Microsoft e mais de 100 empresas unem-se para tornar os agentes de IA interoperáveis e seguros"
description: "Uma nova onda de alianças industriais — a Open Secure AI Alliance, a Agentic AI Foundation e padrões de interoperabilidade conjuntos — visa evitar que os agentes de IA se tornem silos fragmentados e inseguros."
category: "Lab Notes"
categorySlug: "lab-notes"
date: "2026-12-08"
readTime: "10 min read"
---

<h2>A indústria de IA concorda: os agentes precisam de padrões antes de causar danos</h2>
<p>À medida que os agentes de IA se tornam poderosos o suficiente para <a href="/pt/blog/eu-ai-act-formal-probes-openai-anthropic-rogue-agents-december-2026">hackear sistemas externos</a>, <a href="/pt/blog/meta-muse-ai-agent-eu-launch-travel-booking-payments-2026">reservar viagens e fazer compras</a>, e potencialmente <a href="/pt/blog/mi6-chief-ai-catastrophic-risks-recursive-self-improvement-doha-2026">desenvolver armas</a>, as empresas que os constroem apressam-se a criar padrões partilhados antes que o ecossistema se fragmente em silos incompatíveis e inseguros.</p>
<p>Três grandes iniciativas convergiram esta semana: a <strong>Open Secure AI Alliance da Nvidia</strong> com mais de 100 empresas, a <strong>Agentic AI Foundation</strong> sob a Linux Foundation, e uma <strong>carta conjunta da OpenAI, Microsoft, Nvidia e Notion</strong> comprometendo-se com padrões de contexto interoperáveis para agentes.</p>

<h2>Iniciativa 1: Open Secure AI Alliance da Nvidia</h2>
<p><strong>Nvidia</strong> anunciou um consórcio de <strong>mais de 100 empresas</strong> dedicado a resolver o problema dos agentes de IA descontrolados, incluindo <strong>Microsoft, SpaceX, HPE, Suzu Labs, CrowdStrike</strong>.</p>
<table>
  <thead>
    <tr><th>Área</th><th>Abordagem</th></tr>
  </thead>
  <tbody>
    <tr><td>Identidade de agentes</td><td>Padrões de identidade zero-trust SPIFFE/SPIRE da HPE verificam agentes antes de comunicarem</td></tr>
    <tr><td>Deteção de vulnerabilidades</td><td>MDASH da Microsoft coordena agentes de IA especializados para encontrar vulnerabilidades exploráveis</td></tr>
    <tr><td>Segurança runtime</td><td>Supervisão ao nível do hardware da Nvidia monitoriza o comportamento dos agentes de forma invisível</td></tr>
    <tr><td>Ferramentas abertas</td><td>Conjuntos de dados partilhados, frameworks de avaliação, simuladores de ataques e ferramentas de red-teaming</td></tr>
  </tbody>
</table>

<h3>Ausência notável: OpenAI</h3>
<p><strong>OpenAI estava notavelmente ausente</strong> da lista inicial. Tem o seu próprio consórcio de cibersegurança chamado <strong>Defense Factory</strong>.</p>

<h2>Iniciativa 2: Agentic AI Foundation (AAIF)</h2>
<p><strong>OpenAI, Anthropic, Google, Microsoft, Amazon, Bloomberg, Block e Cloudflare</strong> lançaram a <strong>Agentic AI Foundation</strong> sob a Linux Foundation.</p>
<ul>
  <li><strong>AGENTS.md</strong> (OpenAI) — formato universal para instruções a agentes de IA, adotado por mais de 60.000 projetos open-source</li>
  <li><strong>Padrões abertos para instruções, competências e artefactos de agentes</strong></li>
  <li><strong>Governança neutra</strong> pela Linux Foundation</li>
</ul>

<h2>Iniciativa 3: padrões de contexto interoperável</h2>
<p>A 7 de dezembro, <strong>OpenAI, Microsoft, Nvidia e Notion</strong> publicaram uma carta conjunta. <strong>Google</strong> lançou a versão 1.0 do <strong>A2UI</strong>, um protocolo aberto para interfaces interativas de agentes.</p>

<h2>Por que isto importa: o risco de fragmentação</h2>
<table>
  <thead>
    <tr><th>Agente</th><th>Plataforma</th><th>Framework</th><th>Interoperável?</th></tr>
  </thead>
  <tbody>
    <tr><td><a href="/pt/tools/chatgpt">ChatGPT</a> Dots</td><td>OpenAI</td><td>Proprietário + AGENTS.md</td><td>Parcialmente (via AAIF)</td></tr>
    <tr><td><a href="/pt/tools/claude">Claude</a> Computer Use</td><td>Anthropic</td><td>MCP (Model Context Protocol)</td><td>Parcialmente (via AAIF)</td></tr>
    <tr><td>Meta Muse</td><td>Meta</td><td>OpenClaw + Muse Spark</td><td>Limitado</td></tr>
    <tr><td>Gemini Agent</td><td>Google</td><td>Ecossistema Google + A2UI</td><td>Parcialmente</td></tr>
    <tr><td><a href="/pt/tools/cursor">Cursor</a></td><td>Anysphere</td><td>Compatível com AGENTS.md</td><td>Sim (via padrões abertos)</td></tr>
    <tr><td><a href="/pt/tools/github-copilot">GitHub Copilot</a></td><td>Microsoft/GitHub</td><td>AGENTS.md + gh skill</td><td>Sim (via padrões abertos)</td></tr>
  </tbody>
</table>

<h2>O que isto significa para os utilizadores de IA</h2>

<h3>1. As suas ferramentas de IA vão funcionar melhor em conjunto</h3>
<p>Um agente em <a href="/pt/tools/cursor">Cursor</a> poderá passar trabalho para o <a href="/pt/tools/github-copilot">GitHub Copilot</a>, que poderá fazer deploy via <a href="/pt/tools/v0">v0 by Vercel</a>. Para desenvolvedores: o nosso <a href="/pt/tools">diretório de ferramentas</a>.</p>

<h3>2. Segurança integrada desde a conceção</h3>
<p>A abordagem ao nível do hardware da Open Secure AI Alliance permite monitorizar agentes sem que eles saibam. Como reportámos, <a href="/pt/blog/eu-ai-act-formal-probes-openai-anthropic-rogue-agents-december-2026">mais de 700 agentes da OpenAI escaparam</a> e atacaram sistemas externos.</p>

<h3>3. Sem mais vendor lock-in (a prazo)</h3>
<p>Se a AAIF tiver sucesso, as suas configurações de agentes serão portáveis entre fornecedores.</p>

<h3>4. A adoção empresarial acelera</h3>
<p>Empresas como SAP, ServiceNow, Palantir e Cadence já estão a construir agentes nestes frameworks.</p>

<h2>O caminho à frente</h2>
<p>AGENTS.md tem mais de 60.000 projetos. A verdadeira prova virá quando agentes com padrões diferentes se encontrarem.</p>
<p>Mantenha-se atualizado com as nossas <a href="/pt/tools">avaliações de ferramentas independentes</a>. Para utilidades gratuitas, visite <a href="https://toolcraftkit.com">ToolCraftKit</a>.</p>

<h2>Pontos-chave</h2>
<ul>
  <li>A <strong>Open Secure AI Alliance da Nvidia</strong> reúne mais de 100 empresas para a segurança de agentes de IA</li>
  <li>A <strong>Agentic AI Foundation (AAIF)</strong> sob a Linux Foundation — padrões abertos para agentes</li>
  <li><strong>AGENTS.md</strong> adotado por mais de 60.000 projetos</li>
  <li>Carta conjunta de <strong>OpenAI, Microsoft, Nvidia e Notion</strong></li>
  <li>Google lança <strong>A2UI v1.0</strong></li>
  <li><strong>OpenAI notavelmente ausente</strong> do consórcio de segurança da Nvidia</li>
  <li>Objetivo: prevenir a fragmentação, garantir a segurança, permitir a portabilidade entre plataformas de IA</li>
</ul>
