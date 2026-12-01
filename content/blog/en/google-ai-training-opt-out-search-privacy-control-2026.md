---
title: "Google Now Lets You Keep Search History Without Training Its AI — But There's a Catch"
description: "Google's new privacy control lets users opt out of AI training while keeping search history. But the default is opt-in, anonymized data persists for 4 years, and the settings are scattered. Here's what you need to know."
category: "Lab Notes"
categorySlug: "lab-notes"
date: "2026-12-01"
readTime: "8 min read"
---

<h2>Google Finally Separates Search History from AI Training</h2>
<p><strong>Google</strong> is rolling out a new privacy control that lets users keep their search history <strong>without that data being used to train AI models</strong>. The setting, called <strong>Search Services History</strong>, splits what was previously a single toggle into separate controls — one for saving your search activity and one for allowing Google to use it for generative AI training.</p>
<p>The change is rolling out globally over the coming months, and it represents the first time Google has given users a clean way to say "save my history for my benefit, but don't train your AI on it."</p>

<h2>What Changed and Why</h2>
<p>Previously, Google's Web & App Activity setting controlled everything — your search history, personalized recommendations, and AI training all in one toggle. The new setup splits this into distinct controls:</p>
<table>
  <thead>
    <tr><th>Setting</th><th>What It Controls</th><th>Default</th></tr>
  </thead>
  <tbody>
    <tr><td>Search Services History</td><td>Whether Google saves your search activity</td><td>ON</td></tr>
    <tr><td>Save Media</td><td>Whether Google saves uploaded images, audio, video</td><td>ON</td></tr>
    <tr><td>AI Training</td><td>Whether saved data trains generative AI models</td><td>ON (opt-out required)</td></tr>
    <tr><td>Personalized Recommendations</td><td>Whether your data personalizes suggestions</td><td>ON</td></tr>
  </tbody>
</table>

<h2>The Catches You Need to Know</h2>
<p>While the new controls are welcome, they come with significant caveats:</p>

<h3>1. The Default Is Opt-In for AI Training</h3>
<p>Google didn't switch users to a privacy-protective default. Unless you actively change the settings, your search data — including images uploaded via Google Lens, voice queries, and files — <strong>is being used to train AI models</strong>. This applies to Search, Lens, Maps, Translate, Shopping, Flights, Hotels, and Gemini Live.</p>

<h3>2. Anonymized Data Persists for Up to 4 Years</h3>
<p>Even after you delete your history, an <strong>anonymized version can remain in Google's AI training systems for up to four years</strong>. Deleting disconnects the data from your account immediately, but the anonymous copy has already been used. This is a critical detail that most users won't discover without digging into Google's documentation.</p>

<h3>3. Settings Are Scattered</h3>
<p>Google's privacy controls are split across multiple locations. If you turned off Web & App Activity previously expecting it to cover everything, <strong>the new Search Services History setting means it no longer does</strong>. You need to check and adjust both settings separately — a design that privacy advocates have criticized as unnecessarily confusing.</p>

<h3>4. The Scope Is Broader Than Search</h3>
<p>Search Services History covers far more than text searches:</p>
<ul>
  <li><strong>Google Lens photos</strong> — Every image you snap for visual search can be saved</li>
  <li><strong>Voice searches</strong> — Audio recordings through Google Assistant</li>
  <li><strong>Google Translate input</strong> — Text and voice you submit for translation</li>
  <li><strong>Maps queries</strong> — Location searches and directions requests</li>
  <li><strong>Gemini Live interactions</strong> — Conversations with Google's AI assistant</li>
</ul>
<p>As Google's own documentation states: "your saved media is also used to develop and improve Google services and technologies, including AI models and safety measures."</p>

<h2>How to Opt Out Right Now</h2>
<ol>
  <li>Go to <strong>My Google Activity</strong> (myactivity.google.com) while signed in</li>
  <li>Look for <strong>Search Services History</strong> (if you don't see it yet, the rollout hasn't reached your account — check Web & App Activity instead)</li>
  <li>Uncheck <strong>Save Media</strong> to stop images, audio, and video from being saved for AI training</li>
  <li>Optionally, turn off <strong>Search Services History</strong> entirely to prevent all search activity from training AI</li>
  <li>Check your existing history and delete anything you don't want retained</li>
</ol>
<p>Note: Turning off Save Media blocks future media from AI training while keeping your text search history intact. For maximum privacy, disable Search Services History entirely.</p>

<h2>How Google Compares to Competitors</h2>
<ul>
  <li><strong>Google:</strong> AI training is opt-out (on by default). New controls separate history from training</li>
  <li><strong>OpenAI (ChatGPT):</strong> Data sharing is enabled by default for consumer accounts, with opt-out available</li>
  <li><strong>Anthropic (Claude):</strong> Uses an opt-in model — Claude doesn't use chat data for AI training unless users explicitly permit it</li>
  <li><strong>Apple:</strong> On-device processing for many AI features; publisher deals for Siri AI use pay-per-use licensing rather than scraping</li>
</ul>
<p>Google's approach is better than having no controls at all, but its opt-out default and 4-year anonymized retention put it behind Anthropic's opt-in model and Apple's on-device approach.</p>

<h2>The Bigger Privacy Picture</h2>
<p>Google's new settings arrive amid growing global attention to AI training data practices:</p>
<ul>
  <li><strong>Australia</strong> just announced mandatory AI standards partly triggered by unauthorized AI access to government systems</li>
  <li><strong>The EU AI Act</strong> continues its phased implementation, with data governance requirements expanding</li>
  <li><strong>Apple</strong> is signing pay-per-use deals with publishers rather than training on their content without compensation</li>
</ul>
<p>For users, the trend is clear: check your AI training settings across every platform you use, because the defaults rarely favor your privacy.</p>

<h2>Protecting Your Data in the AI Era</h2>
<p>At <a href="https://aigradelab.com">AIGradeLab</a>, we evaluate AI tools on privacy practices alongside performance. Our <a href="/en/blog/best-ai-productivity-tools-2026">AI tool rankings</a> highlight which platforms handle user data most responsibly.</p>
<p>For users who want powerful tools without privacy concerns, <a href="https://toolcraftkit.com">ToolCraftKit</a> offers browser-based utilities that process everything client-side — your data never leaves your device, and nothing is sent to AI training servers.</p>
<p>And for content creators who want to control how their work intersects with AI, the <a href="https://indiepress.gumroad.com">IndiePress Toolkit</a> includes guides on digital rights management and content protection strategies.</p>
