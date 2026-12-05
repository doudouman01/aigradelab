---
title: "Alibaba Qwen4 오픈소스 출시, TeraWulf가 Anthropic을 위한 50억 달러 데이터센터 계획 — AI 인프라 경쟁 가속화"
description: "Alibaba가 Apache 2.0 라이선스로 100만 토큰 컨텍스트의 무료 멀티모달 AI 모델 Qwen4-35B-A3B를 발표. TeraWulf는 Anthropic에 20년 임대되는 켄터키 데이터센터를 위해 50억 달러 채권 발행을 계획, Google이 임대료 보증."
category: "Lab Notes"
categorySlug: "lab-notes"
date: "2026-12-05"
readTime: "10 min read"
---

<h2>두 가지 이야기, 하나의 테마: AI 인프라 군비 경쟁이 가속화되고 있다</h2>
<p>2026년 12월 5일, AI 산업의 현재 단계를 함께 보여주는 두 가지 주요 발전이 있었다 — <strong>모델</strong>과 그것을 운영할 <strong>물리적 인프라</strong>를 모두 구축하는 경쟁이다. <strong>Alibaba</strong>는 첫 Qwen4 모델을 무료로 출시하여 오픈소스 멀티모달 모델로 서방의 AI 지배에 도전했다. 그리고 <strong>TeraWulf</strong>는 <strong>Anthropic</strong>에 20년 임대되는 데이터센터를 건설하기 위한 <strong>50억 달러 채권 발행</strong>을 발표했으며, <strong>Google</strong>이 임대료를 보증한다.</p>
<p>두 이야기 모두 AI가 인프라 단계에 진입하고 있음을 시사한다 — 최고의 알고리즘을 가진 기업뿐 아니라 최고의 하드웨어, 에너지 접근성, 물리적 컴퓨팅 용량을 가진 기업이 승자가 될 것이다.</p>

<h2>Alibaba Qwen4-35B-A3B: 무료, 멀티모달, 100만 토큰 컨텍스트</h2>
<p><strong>Alibaba</strong>는 4세대 Qwen 패밀리의 첫 모델인 <strong>Qwen4-35B-A3B</strong>를 출시했다. <strong>Apache 2.0 라이선스</strong>로 무료 제공 — 누구나 다운로드, 수정, 상업적 사용이 가능하다.</p>

<h3>주요 사양</h3>
<table>
  <thead>
    <tr><th>사양</th><th>세부 사항</th></tr>
  </thead>
  <tbody>
    <tr><td>아키텍처</td><td>Mixture-of-Experts (MoE)</td></tr>
    <tr><td>총 파라미터</td><td>350억</td></tr>
    <tr><td>활성 파라미터</td><td>30억 (토큰당)</td></tr>
    <tr><td>컨텍스트 윈도우</td><td>약 100만 토큰</td></tr>
    <tr><td>모달리티</td><td>텍스트, 이미지, 비디오 입력</td></tr>
    <tr><td>라이선스</td><td>Apache 2.0 (완전 오픈)</td></tr>
    <tr><td>공칭 성능</td><td>밀집 Qwen3.8-27B 모델을 능가</td></tr>
  </tbody>
</table>

<h3>왜 중요한가</h3>
<p>MoE 아키텍처는 임의의 시점에서 <strong>활성 파라미터가 30억 개에 불과</strong>하여, 350억 총 파라미터가 시사하는 것보다 훨씬 빠르고 저렴하게 실행할 수 있다. 초기 로컬 테스트에서는 메모리 사용량이 약간 증가하는 대신 훨씬 빠른 생성 속도가 보고되었다.</p>
<p>Qwen4-35B-A3B는 클로즈드 경쟁자에 도전하는 강력한 오픈소스 모델의 성장하는 흐름에 합류한다. <strong>100만 토큰 컨텍스트 윈도우</strong>로 매우 긴 문서 — 전체 도서, 코드베이스, 연구 데이터셋 — 을 단일 프롬프트로 처리할 수 있다. 이는 <a href="/ko/tools/gemini">Google Gemini</a>와 동일한 컨텍스트 길이 등급에 위치하며 대부분의 오픈소스 대안을 크게 앞선다.</p>

<h3>중국의 오픈소스 전략</h3>
<p>Alibaba의 출시는 이번 주 다른 중국 AI 움직임과 함께 이루어졌다:</p>
<ul>
  <li><strong>DeepSeek</strong>은 안전 우려로 가장 강력한 미래 모델을 비공개로 유지할 수 있다고 발표 — 공격적인 오픈소스로 유명한 회사의 놀라운 방향 전환</li>
  <li><strong>MiniMax</strong>는 <strong>2.74조 파라미터의 M4</strong> 모델의 가중치를 곧 공개할 것이라고 발표</li>
  <li>중국 AI 스타트업들이 상하이의 정치적 변화 이후 <strong>홍콩 IPO 계획을 중단</strong></li>
</ul>
<p>오픈소스 AI 옵션을 평가하는 개발자는 <a href="/ko/tools/deepseek">DeepSeek</a> 및 기타 모델의 등급을 <a href="/ko/tools">AI 도구 디렉토리</a>에서 확인하세요.</p>

<h2>TeraWulf의 50억 달러 Anthropic 데이터센터: Google이 임대료 보증</h2>
<p>2026년 최대 AI 인프라 금융 거래 중 하나로, <strong>TeraWulf</strong>는 켄터키주 호즈빌에 거대한 데이터센터 캠퍼스를 건설하기 위한 <strong>50억 달러 정크본드 발행</strong>을 계획하고 있다 — <a href="/ko/tools/claude">Claude AI</a>를 개발하는 <strong>Anthropic</strong>에 임대되는 시설이다.</p>

<h3>거래 구조</h3>
<table>
  <thead>
    <tr><th>세부 사항</th><th>수치</th></tr>
  </thead>
  <tbody>
    <tr><td>채권 발행 규모</td><td>약 50억 달러</td></tr>
    <tr><td>주간사</td><td>Morgan Stanley</td></tr>
    <tr><td>위치</td><td>켄터키주 호즈빌 (구 알루미늄 제련소 부지)</td></tr>
    <tr><td>캠퍼스 용량</td><td>401 MW</td></tr>
    <tr><td>임차인</td><td>Anthropic</td></tr>
    <tr><td>임대 기간</td><td>20년</td></tr>
    <tr><td>예상 임대 수입</td><td>임대 기간 동안 약 190억 달러</td></tr>
    <tr><td>임대료 보증인</td><td>Google</td></tr>
  </tbody>
</table>

<h3>Google이 Anthropic의 임대료를 보증하는 이유</h3>
<p><strong>Google</strong>은 Anthropic에 수십억 달러를 투자했으며 Anthropic의 임대와 관련된 채무의 일부를 보증하기로 합의했다. 이것은 주목할 만한 약정이다 — 세계 최대 기업 중 하나가 주요 AI 파트너의 임대에 사실상 연대 보증을 서는 것이다. 이는 AI 연구소와 빅테크의 재무적 운명이 얼마나 얽혀 있는지를 보여준다.</p>
<p>401 MW 용량으로 호즈빌 캠퍼스는 <strong>미국 최대의 AI 전용 데이터센터</strong> 중 하나가 될 것이다. 참고로 2026년 일반적인 하이퍼스케일 데이터센터는 100-200 MW에서 운영된다. 구 알루미늄 제련소 부지라는 위치는 기존 고압 전력망 연결을 제공한다 — 데이터센터 개발의 핵심 병목이다.</p>

<h3>Anthropic의 컴퓨팅 전략</h3>
<p>이 거래는 Anthropic의 광범위한 인프라 확장과 일치한다. 이 회사는 최근 약 <strong>3,500억 달러</strong>의 가치 평가를 받았으며 여러 각도에서 컴퓨팅 용량을 구축하고 있다:</p>
<ul>
  <li><strong>AWS 파트너십:</strong> <a href="/ko/blog/claude-on-premises-aws-ai-factories-anthropic-enterprise-2026">Claude 온프레미스 배포</a>(AWS AI 팩토리 경유)</li>
  <li><strong>TeraWulf 캠퍼스:</strong> Google 지원으로 켄터키에서 전용 컴퓨팅</li>
  <li><strong>안전 우선 접근:</strong> 컴퓨팅 용량이 확대되는 중에도 Anthropic은 다음 모델의 사전 학습을 6주간 일시 중단</li>
</ul>

<h2>더 큰 인프라 그림</h2>
<p>이 두 이야기 — Alibaba가 강력한 모델을 무료로 만들고, TeraWulf가 Anthropic의 모델을 운영하기 위한 수십억 달러 시설을 건설하는 것 — 는 AI 현재 단계의 중요한 긴장을 보여준다:</p>

<h3>모델은 저렴해지고 있다</h3>
<p>Qwen4, <a href="/ko/tools/stable-diffusion">Stable Diffusion</a>, <a href="/ko/tools/flux">Flux</a> 같은 오픈소스 모델이 GPU를 가진 누구에게나 최첨단 AI 기능을 제공하고 있다. <strong>Nvidia의 Rubin 플랫폼</strong>은 추론 토큰 비용의 10배 절감을 약속한다. 비싸고 독점적인 AI만의 시대는 끝나가고 있다.</p>

<h3>하지만 인프라는 더 비싸지고 있다</h3>
<p>프론티어 모델을 대규모로 운영하려면 막대한 컴퓨팅이 필요하다. 거래 규모는 놀랍다: TeraWulf의 Anthropic 향 50억 달러, <strong>Oracle의 OpenAI와의 3,000억 달러 클라우드 파트너십</strong>, <strong>CoreWeave의 누적 220억 달러</strong> OpenAI 계약, <strong>SoftBank의 600억 달러 투자</strong>. 빅테크는 2026년에만 약 <strong>6,450억 달러</strong>를 AI 인프라에 투입했다.</p>

<h2>당신에게 미치는 영향</h2>
<p>AI 도구를 사용한다면 — 글쓰기, 코딩, 디자인, 비즈니스를 위해 — 인프라 전쟁은 직접적인 혜택을 준다:</p>
<ul>
  <li><strong>더 많은 무료 옵션:</strong> Qwen4는 Apache 2.0 라이선스로, DeepSeek 등과 함께 강력한 AI를 무료로 사용 가능하게 하고 있다</li>
  <li><strong>더 빠르고 저렴한 클라우드 AI:</strong> 더 많은 데이터센터 = 더 많은 컴퓨팅 = 시간이 지남에 따라 낮아지는 API 가격</li>
  <li><strong>더 나은 도구 경쟁:</strong> <a href="/ko/tools/chatgpt">ChatGPT</a>, <a href="/ko/tools/claude">Claude</a>, <a href="/ko/tools/gemini">Gemini</a>가 인프라 우위를 경쟁하면서 사용자는 더 나은 제품을 얻는다</li>
</ul>
<p>모든 주요 AI 도구의 독립 평가 리뷰는 <a href="/ko/tools">전체 AI 도구 디렉토리</a>에서 확인하세요. 무료 생산성 도구는 <a href="https://toolcraftkit.com">ToolCraftKit</a>을 방문하세요.</p>

<h2>핵심 요약</h2>
<ul>
  <li><strong>Alibaba Qwen4-35B-A3B</strong>가 Apache 2.0으로 출시 — 350억 파라미터, 30억 활성, 100만 토큰 컨텍스트, 멀티모달</li>
  <li><strong>TeraWulf</strong>가 켄터키 401 MW Anthropic 데이터센터를 위한 50억 달러 채권 계획</li>
  <li><strong>Google</strong>이 Anthropic의 20년 임대를 보증, 190억 달러 임대 수입 예상</li>
  <li><strong>DeepSeek</strong>이 안전을 위해 미래 모델을 비공개로 유지할 수 있음 — 오픈소스 노선 전환</li>
  <li>AI 인프라 지출이 빅테크만으로 2026년에 <strong>6,450억 달러</strong>에 달함</li>
</ul>
