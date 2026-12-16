---
title: "Decision Models Are Here: Google and Nvidia Launch a New AI Category"
description: "Google Gemini Decision 2 and Nvidia Nemotron 3.5 Decision launch a new AI model type for fast, cheap agent decisions."
category: "Lab Notes"
categorySlug: "lab-notes"
date: "2026-12-16"
lastTested: "2026-12-16"
readTime: "5 min read"
---

<h2>A New Kind of AI Model Just Dropped — Twice</h2>

<p>On December 16, 2026, both Google and Nvidia released what may be the most important new category of AI model this year: decision models. Unlike the large language models we are used to — ChatGPT, Claude, Gemini — these models are not designed to write essays, generate images, or hold conversations. They are designed to make fast, structured decisions.</p>

<p>Google released Gemini Decision 2. Nvidia released Nemotron 3.5 Decision. Together, they signal that the AI industry is building a new layer of infrastructure specifically for autonomous agents.</p>

<h2>Google Gemini Decision 2: Speed and Scale</h2>

<p>Gemini Decision 2 is a multimodal model that accepts text, images, audio, video, and PDFs. But instead of generating a conventional response, it outputs probabilities for structured questions — yes/no, multiple-choice, or rubric-based assessments.</p>

<p>The key numbers are impressive. It can answer up to 1,000 questions against shared input in a single pass. Latency runs between 120 and 170 milliseconds. It supports a 256,000-token context window. And it costs just $0.10 per million input tokens with no output-token charge.</p>

<p>That pricing is transformative. At a tenth of a cent per million tokens, decision models become cheap enough to run at every step of an agent workflow. Need to check whether a user request is safe? Route it to the right specialist model? Classify an image before processing it? A decision model handles all of that for practically nothing.</p>

<p>Gemini Decision 2 is available through Google AI Studio and in public preview via the Decisions API.</p>

<h2>Nvidia Nemotron 3.5 Decision: Open-Weight Alternative</h2>

<p>Nvidia took a different approach with Nemotron 3.5 Decision. This is an open-weight model with 8 billion parameters, designed to be downloaded, customized, and deployed on-premises or on any major cloud.</p>

<p>The model is built for the same use cases — checking whether an action is safe, selecting the right tool, or escalating uncertain cases to a larger model or a human. But because it is open-weight, organizations can fine-tune it on their own data and run it locally without sending sensitive information to an external API.</p>

<p>Early adopters reportedly include CrowdStrike, DocuSign, SAP, ServiceNow, and Writer — a mix of cybersecurity, enterprise software, and content companies. The model is optimized for Nvidia hardware but runs on other platforms as well.</p>

<h2>Why Decision Models Matter</h2>

<p>The rise of decision models reflects a fundamental shift in how AI systems are architected. The current generation of AI agents typically relies on large language models for every step — routing, classification, safety checks, and content generation all go through the same expensive model.</p>

<p>Decision models separate the "thinking" from the "judging." A cheap, fast decision model handles the routing, classification, and safety checks. The expensive generative model only gets called when it is actually needed — to write, analyze, or create.</p>

<p>This architecture makes agents dramatically faster and cheaper to run. When a decision costs $0.10 per million tokens and takes 150 milliseconds, you can afford to add decision checkpoints at every stage of a complex workflow without blowing your budget or slowing things down.</p>

<h2>What to Watch For</h2>

<p>The simultaneous launch by two major players suggests that decision models are not an experiment — they are becoming standard infrastructure. Here is what to keep an eye on:</p>

<p><strong>Agent costs will drop.</strong> Decision models remove the biggest cost driver in agent systems: unnecessary calls to frontier models. Expect agent-as-a-service pricing to decrease significantly in the coming months.</p>

<p><strong>Open-weight competition intensifies.</strong> Nvidia's decision to release Nemotron 3.5 as open-weight puts pressure on Google and other providers to offer comparable alternatives. This benefits developers and enterprises who want more control over their AI stack.</p>

<p><strong>Safety gets cheaper.</strong> One of the biggest barriers to deploying AI agents in enterprise settings has been the cost and latency of safety checks. Decision models make it economically feasible to run multiple safety assessments on every agent action.</p>

<p>If you are building or evaluating AI agent platforms, understanding decision models is now essential. For more on how leading AI tools compare, see our <a href="/en/blog/chatgpt-vs-claude-vs-gemini-2026">ChatGPT vs Claude vs Gemini comparison</a> and our <a href="/en/blog/best-ai-tools-for-developers-2026">best AI tools for developers</a> guide.</p>
