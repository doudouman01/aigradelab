---
title: "China Telecom's Xing4.1: The First Major AI Model Trained Entirely on Huawei Chips"
description: "China Telecom released Xing4.1 Preview, a 285-billion-parameter model trained on 8,192 Huawei Ascend 910C NPUs — proving China can build frontier AI without Nvidia. Here's what it means for the global chip war."
category: "Lab Notes"
categorySlug: "lab-notes"
date: "2026-11-30"
readTime: "9 min read"
---

<h2>China Just Proved It Can Build Frontier AI Without Nvidia</h2>
<p>China Telecom's Xing unit has released <strong>Xing4.1 Preview</strong>, a model with <strong>285 billion total parameters</strong> (17 billion active per token) and a native context window of <strong>one million tokens</strong>. What makes this release historic isn't the architecture — it's the hardware: the entire model was trained on <strong>8,192 Huawei Ascend 910C NPUs</strong> using the MindSpore framework, with zero Nvidia GPUs involved.</p>
<p>This is the first model at this scale to be trained end-to-end on a fully domestic Chinese chip stack, and it represents a major milestone in Beijing's push for <strong>AI self-sufficiency</strong> amid tightening US export controls.</p>

<h2>The Technical Breakdown</h2>
<table>
  <thead>
    <tr><th>Specification</th><th>Xing4.1 Preview (Flagship)</th><th>Xing4.0-29B-A4B (Open)</th></tr>
  </thead>
  <tbody>
    <tr><td>Total parameters</td><td>285 billion</td><td>29 billion</td></tr>
    <tr><td>Active parameters per token</td><td>17 billion</td><td>4 billion</td></tr>
    <tr><td>Context window</td><td>1 million tokens</td><td>256K–1M tokens</td></tr>
    <tr><td>Architecture</td><td>Mixture-of-Experts (MoE)</td><td>MoE</td></tr>
    <tr><td>Training hardware</td><td>Huawei Ascend 910C NPUs</td><td>Huawei Ascend 910C NPUs</td></tr>
    <tr><td>Framework</td><td>MindSpore/MindFormers</td><td>MindSpore/MindFormers</td></tr>
    <tr><td>License</td><td>Not disclosed</td><td>Apache 2.0</td></tr>
  </tbody>
</table>

<h2>Why This Matters: Breaking the Nvidia Dependency</h2>
<p>Through 2024–2025, the working assumption in the AI industry was that Huawei's Ascend chips were adequate for <strong>inference</strong> (running trained models) but unproven for <strong>frontier-scale training</strong>. Xing4.1 demolishes that assumption.</p>

<h3>The Strategic Context</h3>
<p>The US has imposed increasingly tight restrictions on AI chip exports to China, specifically targeting Nvidia's most powerful GPUs like the H100 and A100. The goal was to slow China's AI progress by limiting access to the hardware needed to train large models.</p>
<p>China Telecom's achievement suggests this strategy has a shelf life. Key implications:</p>
<ul>
  <li><strong>Proof of concept at scale:</strong> Training a 285B-parameter model on 8,192 chips isn't a lab experiment — it's production-grade infrastructure</li>
  <li><strong>Open-weight release:</strong> The 29B-A4B variant is available on GitHub and Hugging Face under Apache 2.0, meaning anyone can use it commercially</li>
  <li><strong>Cost structure:</strong> Huawei's Ascend NPUs are reportedly cheaper than Nvidia GPUs, potentially giving Chinese AI companies a cost advantage as the ecosystem matures</li>
  <li><strong>Replication path:</strong> Other Chinese companies — including Zhipu AI and Tsinghua University — have already begun training models on domestic chips</li>
</ul>

<h2>How It Performs: The Agent-First Design</h2>
<p>The open-weight Xing4.0-29B-A4B model is specifically designed for <strong>agentic workloads</strong> — autonomous AI tasks like coding, file management, and multi-step workflows. It supports:</p>
<ul>
  <li><strong>Native 256K context</strong> (extensible to 512K) using Multi-head Latent Attention</li>
  <li><strong>DeepSeek Sparse Attention</strong> for efficient processing of very long inputs</li>
  <li><strong>DSpark speculative decoding</strong> for faster inference</li>
  <li><strong>Single-GPU operation</strong> with just 4 billion active parameters per token</li>
</ul>
<p>China Telecom has already deployed it in production for customer support across their national telecom network — validating it beyond benchmarks with real-world usage at massive scale.</p>

<h2>The Global Chip War Heats Up</h2>
<p>This release arrives the same week that <strong>Jensen Huang</strong> prepares to testify before Congress about suspected Chinese spy ties — testimony that is expected to fuel momentum for even stricter US export controls. The irony is striking: tighter controls may have accelerated rather than prevented China's development of an independent AI chip stack.</p>
<p>The Xing4.1 release also comes weeks after the <strong>Bank of England</strong> warned that AI-related debt-financed capital expenditure could reach $4.1 trillion by 2030, with hyperscaler valuations appearing "stretched." If Chinese alternatives reduce global dependence on Nvidia hardware, the economic ripple effects could be significant.</p>

<h2>What This Means for AI Tool Users</h2>
<p>For anyone using or building AI tools, the emergence of competitive non-Nvidia AI infrastructure matters:</p>
<ul>
  <li><strong>More competition = lower costs:</strong> As alternative chip ecosystems mature, the cost of AI inference and training should decrease, benefiting tool providers and end users</li>
  <li><strong>Hardware diversification:</strong> AI platforms that support multiple chip architectures become more attractive — look for tools that run on both Nvidia and alternative hardware</li>
  <li><strong>Open-weight models expand:</strong> China's open-source strategy (Apache 2.0) means more free, commercially usable models for builders worldwide</li>
</ul>
<p>At <a href="https://aigradelab.com">AIGradeLab</a>, we track how these hardware shifts affect the AI tools you actually use. Check our <a href="/en/blog/best-ai-productivity-tools-2026">AI productivity tools guide</a> for platforms that are optimized for cost efficiency regardless of underlying hardware.</p>
<p>For developers exploring open-weight models for their projects, <a href="https://toolcraftkit.com">ToolCraftKit</a> provides utility tools — from text processors to code formatters — that work with any model backend. And if you're building an AI-powered business, the <a href="https://indiepress.gumroad.com">IndiePress Toolkit</a> offers workflows for launching digital products on a lean budget.</p>
