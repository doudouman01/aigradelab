---
title: "Alibaba Releases Qwen4 Open-Source and TeraWulf Plans $5 Billion Anthropic Data Center — AI Infrastructure Race Heats Up"
description: "Alibaba launched Qwen4-35B-A3B, a free multimodal AI model with 1M-token context under Apache 2.0. Meanwhile, TeraWulf plans a $5 billion bond sale for a Kentucky data center leased to Anthropic for 20 years, with Google guaranteeing the rent."
category: "Lab Notes"
categorySlug: "lab-notes"
date: "2026-12-05"
readTime: "10 min read"
---

<h2>Two Stories, One Theme: The AI Infrastructure Arms Race Is Accelerating</h2>
<p>December 5, 2026 brought two major developments that together illustrate the AI industry's current phase — a race to build both the <strong>models</strong> and the <strong>physical infrastructure</strong> to run them. <strong>Alibaba</strong> released its first Qwen4 model for free, challenging Western AI dominance with an open-source multimodal model. And <strong>TeraWulf</strong> announced a <strong>$5 billion bond sale</strong> to build a data center leased to <strong>Anthropic</strong> for 20 years, with <strong>Google</strong> guaranteeing the rent.</p>
<p>Both stories signal that AI is entering its infrastructure phase — where the winners won't just be the companies with the best algorithms, but those with the best hardware, energy access, and physical compute capacity.</p>

<h2>Alibaba Qwen4-35B-A3B: Free, Multimodal, Million-Token Context</h2>
<p><strong>Alibaba</strong> released <strong>Qwen4-35B-A3B</strong>, the first model in its fourth-generation Qwen family, available for free under the <strong>Apache 2.0 license</strong> — meaning anyone can download, modify, and use it commercially.</p>

<h3>Key Specifications</h3>
<table>
  <thead>
    <tr><th>Specification</th><th>Detail</th></tr>
  </thead>
  <tbody>
    <tr><td>Architecture</td><td>Mixture-of-Experts (MoE)</td></tr>
    <tr><td>Total parameters</td><td>35 billion</td></tr>
    <tr><td>Active parameters</td><td>3 billion (per token)</td></tr>
    <tr><td>Context window</td><td>~1 million tokens</td></tr>
    <tr><td>Modalities</td><td>Text, image, and video input</td></tr>
    <tr><td>License</td><td>Apache 2.0 (fully open)</td></tr>
    <tr><td>Claimed performance</td><td>Beats dense Qwen3.8-27B model</td></tr>
  </tbody>
</table>

<h3>Why It Matters</h3>
<p>The MoE architecture means only <strong>3 billion parameters are active</strong> at any given time, making the model significantly faster and cheaper to run than its 35B total parameter count suggests. Early local tests report much faster generation speeds at the cost of slightly more memory usage.</p>
<p>Qwen4-35B-A3B joins a growing wave of powerful open-source models challenging closed competitors. With a <strong>1-million-token context window</strong>, it can process extremely long documents — entire books, codebases, or research datasets — in a single prompt. This puts it in the same context-length league as <a href="/en/tools/gemini">Google Gemini</a> and significantly ahead of most open-source alternatives.</p>

<h3>The Chinese Open-Source Strategy</h3>
<p>Alibaba's release comes alongside other Chinese AI moves this week:</p>
<ul>
  <li><strong>DeepSeek</strong> announced it may keep its most powerful future models closed due to safety concerns — a surprising pivot from the company known for aggressive open-sourcing</li>
  <li><strong>MiniMax</strong> said it will release weights for its <strong>2.74-trillion-parameter M4</strong> model soon</li>
  <li>Chinese AI startups have <strong>paused Hong Kong IPO plans</strong> following political changes in Shanghai</li>
</ul>
<p>For developers evaluating open-source AI options, see our grades for <a href="/en/tools/deepseek">DeepSeek</a> and other models in our <a href="/en/tools">AI tool directory</a>.</p>

<h2>TeraWulf's $5 Billion Anthropic Data Center: Google Guarantees the Rent</h2>
<p>In one of the largest AI infrastructure financing deals of 2026, <strong>TeraWulf</strong> is planning a <strong>$5 billion junk bond sale</strong> to finance a massive data center campus in <strong>Hawesville, Kentucky</strong> — a facility that will be leased to <strong>Anthropic</strong>, the maker of <a href="/en/tools/claude">Claude AI</a>.</p>

<h3>Deal Structure</h3>
<table>
  <thead>
    <tr><th>Detail</th><th>Figure</th></tr>
  </thead>
  <tbody>
    <tr><td>Bond sale size</td><td>~$5 billion</td></tr>
    <tr><td>Lead banker</td><td>Morgan Stanley</td></tr>
    <tr><td>Location</td><td>Hawesville, Kentucky (former aluminum smelter site)</td></tr>
    <tr><td>Campus capacity</td><td>401 MW</td></tr>
    <tr><td>Tenant</td><td>Anthropic</td></tr>
    <tr><td>Lease term</td><td>20 years</td></tr>
    <tr><td>Expected lease revenue</td><td>~$19 billion over the lease term</td></tr>
    <tr><td>Rent guarantor</td><td>Google</td></tr>
  </tbody>
</table>

<h3>Why Google Is Guaranteeing Anthropic's Rent</h3>
<p><strong>Google</strong> has invested billions in Anthropic and has agreed to guarantee portions of the debt tied to Anthropic's lease. This is a remarkable arrangement — one of the world's largest companies effectively co-signing the lease for one of its key AI partners. It underscores how intertwined the financial fortunes of AI labs and Big Tech have become.</p>
<p>The 401 MW capacity would make the Hawesville campus one of the <strong>largest AI-dedicated data centers in the United States</strong>. For context, a typical hyperscale data center in 2026 operates at 100-200 MW. The site's location at a former aluminum smelter provides existing high-voltage grid connections — a key bottleneck for data center development.</p>

<h3>The Anthropic Compute Strategy</h3>
<p>This deal aligns with Anthropic's broader infrastructure push. The company was recently <strong>valued at approximately $350 billion</strong> and is building compute capacity from multiple angles:</p>
<ul>
  <li><strong>AWS partnership:</strong> <a href="/en/blog/claude-on-premises-aws-ai-factories-anthropic-enterprise-2026">Claude on-premises deployments</a> through AWS AI factories</li>
  <li><strong>TeraWulf campus:</strong> Dedicated compute in Kentucky with Google backing</li>
  <li><strong>Safety-first approach:</strong> Anthropic paused pre-training of its next model for 6 weeks, even as compute capacity expands</li>
</ul>

<h2>The Bigger Infrastructure Picture</h2>
<p>These two stories — Alibaba making powerful models free, and TeraWulf building billion-dollar facilities to run Anthropic's models — illustrate a critical tension in AI's current phase:</p>

<h3>Models Are Getting Cheaper</h3>
<p>Open-source models like Qwen4, <a href="/en/tools/stable-diffusion">Stable Diffusion</a>, and <a href="/en/tools/flux">Flux</a> are making cutting-edge AI capabilities available to anyone with a GPU. <strong>Nvidia's Rubin platform</strong> promises a 10x cut in inference token costs. The era of expensive, proprietary-only AI is ending.</p>

<h3>But Infrastructure Is Getting More Expensive</h3>
<p>Running frontier models at scale requires enormous compute. The deals are staggering: TeraWulf's $5B for Anthropic, <strong>Oracle's $300B cloud partnership</strong> with OpenAI, <strong>CoreWeave's $22B</strong> in cumulative OpenAI contracts, <strong>SoftBank's $60B investment</strong>. Big Tech committed roughly <strong>$645 billion</strong> to AI infrastructure in 2026 alone.</p>

<h2>What This Means for You</h2>
<p>If you use AI tools — for writing, coding, design, or business — the infrastructure war benefits you directly:</p>
<ul>
  <li><strong>More free options:</strong> Qwen4 is Apache 2.0 licensed, joining DeepSeek and others in making powerful AI free to use</li>
  <li><strong>Faster, cheaper cloud AI:</strong> More data centers = more compute = lower API prices over time</li>
  <li><strong>Better tool competition:</strong> As <a href="/en/tools/chatgpt">ChatGPT</a>, <a href="/en/tools/claude">Claude</a>, and <a href="/en/tools/gemini">Gemini</a> compete for infrastructure advantages, users get better products</li>
</ul>
<p>Explore our <a href="/en/tools">complete AI tool directory</a> for independently graded reviews of every major AI tool. For free productivity utilities, visit <a href="https://toolcraftkit.com">ToolCraftKit</a>.</p>

<h2>Key Takeaways</h2>
<ul>
  <li><strong>Alibaba Qwen4-35B-A3B</strong> released under Apache 2.0 — 35B params, 3B active, 1M-token context, multimodal</li>
  <li><strong>TeraWulf</strong> planning $5B junk bond for 401 MW Anthropic data center in Kentucky</li>
  <li><strong>Google</strong> guarantees Anthropic's 20-year lease, expected to generate $19B in rent</li>
  <li><strong>DeepSeek</strong> may keep future models closed for safety — reversing its open-source stance</li>
  <li>AI infrastructure spending hit <strong>$645 billion</strong> in 2026 from Big Tech alone</li>
</ul>
