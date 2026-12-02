---
title: "Amazon, Ergo 출시: 코딩과 에이전트를 위한 1.1조 파라미터 오픈 웨이트 AI 모델"
description: "Amazon이 AWS re:Invent에서 Ergo를 발표했다. 코딩 및 에이전트 작업을 위해 구축된 1.1조 파라미터 오픈 웨이트 모델로, 입력 토큰 100만 개당 약 1달러. Trainium3 칩과 결합하여 Amazon이 OpenAI와 Anthropic에 정면 도전한다."
category: "Lab Notes"
categorySlug: "lab-notes"
date: "2026-12-02"
readTime: "9분 소요"
---

<h2>Amazon의 역대 최대 AI 베팅</h2>
<p><strong>Amazon</strong>이 코딩과 전문 에이전트 작업을 위해 특별히 구축된 대규모 <strong>1.1조 파라미터 오픈 웨이트 모델</strong>인 <strong>Ergo</strong>를 출시했다. AWS re:Invent에서 발표된 Ergo는 Amazon의 가장 야심찬 파운데이션 모델 경쟁 진입을 의미하며 — 단순한 AI 인프라 제공업체가 아닌, 모델 레이어에서 OpenAI와 Anthropic의 직접적인 경쟁자로 자리매김하고 있다.</p>
<p>입력 토큰 100만 개당 약 <strong>1달러</strong>의 가격으로 Ergo는 시장의 거의 모든 프론티어 모델보다 저렴하면서도, 기업이 커스터마이징, 파인튜닝, 자체 인프라에 배포할 수 있는 오픈 웨이트를 제공한다.</p>

<h2>Ergo 주요 사양</h2>
<table>
  <thead>
    <tr><th>사양</th><th>Ergo</th></tr>
  </thead>
  <tbody>
    <tr><td>총 파라미터</td><td>1.1조</td></tr>
    <tr><td>아키텍처</td><td>오픈 웨이트 (다운로드 가능)</td></tr>
    <tr><td>주요 용도</td><td>코딩, 에이전트 작업, 엔터프라이즈 워크플로</td></tr>
    <tr><td>가격</td><td>입력 토큰 100만 개당 약 1달러</td></tr>
    <tr><td>학습 하드웨어</td><td>AWS Trainium 칩</td></tr>
    <tr><td>이용 가능성</td><td>Amazon Bedrock + 오픈 다운로드</td></tr>
  </tbody>
</table>

<h2>Amazon이 오픈 웨이트 카드를 꺼낸 이유</h2>
<p>Ergo에 대한 Amazon의 전략은 근본적인 베팅을 반영한다: 엔터프라이즈 AI의 미래는 독점 API가 아닌 <strong>오픈하고 커스터마이징 가능한 모델</strong>에 있다는 것이다. 이는 AWS CEO Matt Garman이 밝힌 "모든 것을 지배하는 하나의 모델은 결코 없을 것"이라는 철학과 일치한다.</p>

<h3>엔터프라이즈 제안</h3>
<p>오픈 웨이트는 독점 API가 제공할 수 없는 것을 기업에 제공한다:</p>
<ul>
  <li><strong>데이터 주권:</strong> 자체 인프라에서 모델을 실행 — 데이터가 환경을 벗어나지 않는다</li>
  <li><strong>커스터마이징:</strong> 자체 코드베이스, 문서, 프로세스로 파인튜닝</li>
  <li><strong>비용 관리:</strong> 100만 토큰당 1달러로 Ergo는 GPT-6 Astra (8달러/40달러)나 Claude Fable 5.2보다 획기적으로 저렴</li>
  <li><strong>벤더 종속 없음:</strong> 오픈 웨이트로 클라우드 제공업체 간 이동이나 온프레미스 운영 가능</li>
</ul>

<h3>경쟁 환경</h3>
<p>Ergo는 혼잡한 시장에 진입하지만, 규모, 개방성, 가격의 조합이 차별화된 포지션을 만든다:</p>
<table>
  <thead>
    <tr><th>모델</th><th>파라미터</th><th>오픈 웨이트</th><th>예상 입력 가격</th></tr>
  </thead>
  <tbody>
    <tr><td>Amazon Ergo</td><td>1.1T</td><td>예</td><td>약 1달러/100만 토큰</td></tr>
    <tr><td>OpenAI GPT-6.2 Astra</td><td>비공개</td><td>아니오</td><td>8달러/100만 토큰</td></tr>
    <tr><td>Anthropic Claude Fable 5.2</td><td>비공개</td><td>아니오</td><td>변동</td></tr>
    <tr><td>Meta Llama 4</td><td>400B+</td><td>예</td><td>셀프호스팅</td></tr>
    <tr><td>China Telecom Xing4.1</td><td>285B</td><td>예 (29B 변형)</td><td>셀프호스팅</td></tr>
  </tbody>
</table>

<h2>AWS re:Invent 2026: 풀 AI 스택</h2>
<p>Ergo가 헤드라인이지만, re:Invent에서의 Amazon AI 발표는 풀스택 전략의 더 넓은 그림을 그린다:</p>
<ul>
  <li><strong>Trainium3 UltraServers:</strong> 144개 칩, 서버당 362 페타플롭스, 4.4배 성능 향상 — 고객의 학습 비용을 50% 절감</li>
  <li><strong>Trainium4 프리뷰:</strong> 2026년 중 출시 예정으로 6배 성능과 Nvidia NVLink Fusion 지원 (Amazon 칩과 Nvidia 생태계 연결)</li>
  <li><strong>Amazon Bedrock 확장:</strong> Google, Mistral, MiniMax 등에서 18개 새로운 오픈 웨이트 모델 추가</li>
  <li><strong>AWS AI Factories:</strong> Nvidia GPU, Trainium 칩, AWS 네트워킹을 결합한 온프레미스 AI 인프라로 소버린 AI 배포 지원</li>
  <li><strong>Bedrock AgentCore:</strong> Cedar 오픈소스 정책 언어를 사용하여 AI 에이전트가 할 수 있는 일을 제어하는 거버넌스 프레임워크</li>
  <li><strong>Nova 2 모델 패밀리:</strong> Nova 2 Pro (추론), Nova 2 Omni (멀티모달), Nova 2 Sonic (실시간 음성), Nova 2 Lite (비용 효율)</li>
</ul>

<h2>전략적 메시지</h2>
<p>Amazon의 Ergo 행보는 AI 산업에 명확한 신호를 보낸다: OpenAI나 Anthropic의 독점 프론티어 모델에 의존할 필요가 없다. 다음을 결합함으로써:</p>
<ul>
  <li>정교한 작업을 위한 <strong>1조 파라미터 오픈 모델</strong></li>
  <li>연산 비용을 절감하는 <strong>맞춤형 AI 칩</strong> (Trainium)</li>
  <li>Bedrock를 통한 <strong>100개 이상 모델의 마켓플레이스</strong></li>
  <li>규제 산업을 위한 <strong>온프레미스 배포 옵션</strong></li>
</ul>
<p>AWS는 <strong>AI의 스위스</strong>로 자리매김하고 있다 — 모든 모델이 효율적으로 실행되고, 고객이 벤더 종속이 아닌 필요에 따라 선택하는 중립적 플랫폼으로서.</p>

<h2>개발자와 도구 빌더에게 미치는 영향</h2>
<p>AI 기반 도구와 애플리케이션을 구축하는 모든 사람에게 Ergo는 계산법을 바꾼다:</p>
<ul>
  <li><strong>진입 장벽 하락:</strong> 100만 토큰당 1달러로 정교한 코딩 에이전트가 소규모 팀과 인디 개발자에게도 경제적으로 실현 가능해진다</li>
  <li><strong>오픈 웨이트 이점:</strong> 모델을 검사, 감사, 수정할 수 있다 — 보안에 민감한 애플리케이션에 필수적</li>
  <li><strong>멀티 모델 미래:</strong> Bedrock의 확장은 각 작업에 적합한 모델을 사용하는 것이 승리 전략이며, 단일 제공업체에 올인하는 것이 아님을 확인해 준다</li>
</ul>

<h2>올바른 AI 도구 선택하기</h2>
<p><a href="https://aigradelab.com">AIGradeLab</a>에서는 AI 플랫폼을 비용 효율성, 개방성, 엔터프라이즈 준비도로 평가합니다. <a href="/ko/blog/best-ai-productivity-tools-2026">AI 도구 순위</a>는 1조 파라미터 거대 모델부터 효율적인 전문 도구까지 성장하는 모델 옵션을 탐색하는 데 도움이 됩니다.</p>
<p>파운데이션 모델 관리의 복잡성 없이 강력한 유틸리티를 원하는 개발자를 위해, <a href="https://toolcraftkit.com">ToolCraftKit</a>은 코드 포매터부터 텍스트 프로세서까지 — 백엔드를 구동하는 모델에 관계없이 안정적으로 작동하는 — 즉시 사용 가능한 도구를 제공합니다.</p>
<p>수익성 있는 디지털 제품을 만드는 인디 크리에이터를 위해, <a href="https://indiepress.gumroad.com">IndiePress Toolkit</a>은 최신 1조 파라미터 모델 유무에 관계없이 출시와 확장을 위한 검증된 워크플로를 제공합니다.</p>
