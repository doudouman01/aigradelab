---
title: "Google, AI 학습 없이 검색 기록 유지 가능 — 하지만 주의할 점이 있다"
description: "Google의 새 프라이버시 설정으로 검색 기록을 유지하면서 AI 학습을 거부할 수 있게 되었습니다. 하지만 기본값은 옵트인이고, 익명화된 데이터는 4년간 유지되며, 설정은 여러 곳에 흩어져 있습니다. 알아야 할 사항을 정리합니다."
category: "Lab Notes"
categorySlug: "lab-notes"
date: "2026-12-01"
readTime: "8 min read"
---

<h2>Google, 마침내 검색 기록과 AI 학습을 분리</h2>
<p><strong>Google</strong>이 사용자가 검색 기록을 유지하면서도 <strong>해당 데이터가 AI 모델 학습에 사용되지 않도록</strong> 하는 새로운 프라이버시 제어를 출시합니다. <strong>Search Services History</strong>라는 이 설정은 이전에 단일 토글이었던 것을 별도의 제어로 분리합니다 — 검색 활동 저장용과 Google이 생성형 AI 학습에 사용하도록 허용하는 용도입니다.</p>
<p>이 변경은 향후 몇 달에 걸쳐 전 세계적으로 적용되며, Google이 사용자에게 "내 편의를 위해 기록을 저장하되, AI 학습에는 사용하지 마세요"라고 깔끔하게 말할 수 있는 방법을 제공하는 첫 사례입니다.</p>

<h2>무엇이 바뀌었고 왜 바뀌었나</h2>
<p>이전에는 Google의 웹 및 앱 활동 설정이 모든 것을 관리했습니다 — 검색 기록, 맞춤 추천, AI 학습이 하나의 토글에 담겨 있었습니다. 새 구성은 이를 별개의 제어로 분리합니다:</p>
<table>
  <thead>
    <tr><th>설정</th><th>관리 항목</th><th>기본값</th></tr>
  </thead>
  <tbody>
    <tr><td>Search Services History</td><td>Google이 검색 활동을 저장하는지 여부</td><td>켜짐</td></tr>
    <tr><td>미디어 저장</td><td>Google이 업로드된 이미지, 오디오, 동영상을 저장하는지 여부</td><td>켜짐</td></tr>
    <tr><td>AI 학습</td><td>저장된 데이터가 생성형 AI 모델을 학습시키는지 여부</td><td>켜짐 (옵트아웃 필요)</td></tr>
    <tr><td>맞춤 추천</td><td>데이터가 추천을 개인화하는지 여부</td><td>켜짐</td></tr>
  </tbody>
</table>

<h2>알아야 할 주의사항</h2>
<p>새로운 제어는 환영할 만하지만, 상당한 주의사항이 따릅니다:</p>

<h3>1. AI 학습 기본값은 옵트인</h3>
<p>Google은 사용자를 프라이버시 보호 기본값으로 전환하지 않았습니다. 적극적으로 설정을 변경하지 않는 한, 검색 데이터 — Google Lens로 업로드한 이미지, 음성 검색, 파일 포함 — 는 <strong>AI 모델 학습에 사용되고 있습니다</strong>. 이는 Search, Lens, Maps, Translate, Shopping, Flights, Hotels, Gemini Live에 적용됩니다.</p>

<h3>2. 익명화된 데이터는 최대 4년간 유지</h3>
<p>기록을 삭제한 후에도, <strong>익명화된 버전이 Google의 AI 학습 시스템에 최대 4년간 남을 수 있습니다</strong>. 삭제하면 데이터가 계정에서 즉시 분리되지만, 익명 사본은 이미 사용되었습니다. 이것은 Google 문서를 깊이 파보지 않으면 발견하기 어려운 중요한 세부 사항입니다.</p>

<h3>3. 설정이 여러 곳에 분산</h3>
<p>Google의 프라이버시 설정은 여러 위치에 분산되어 있습니다. 이전에 모든 것을 포함한다고 생각하고 웹 및 앱 활동을 끈 경우, <strong>새 Search Services History 설정은 더 이상 포함되지 않는다는 것을 의미합니다</strong>. 두 설정을 별도로 확인하고 조정해야 합니다 — 프라이버시 옹호자들이 불필요하게 혼란스럽다고 비판한 설계입니다.</p>

<h3>4. 범위가 검색보다 넓다</h3>
<p>Search Services History는 텍스트 검색 이상을 포함합니다:</p>
<ul>
  <li><strong>Google Lens 사진</strong> — 시각 검색을 위해 촬영한 모든 이미지가 저장될 수 있습니다</li>
  <li><strong>음성 검색</strong> — Google Assistant를 통한 오디오 녹음</li>
  <li><strong>Google Translate 입력</strong> — 번역을 위해 제출한 텍스트와 음성</li>
  <li><strong>Maps 검색어</strong> — 위치 검색과 경로 요청</li>
  <li><strong>Gemini Live 상호작용</strong> — Google의 AI 어시스턴트와의 대화</li>
</ul>
<p>Google 자체 문서에 명시되어 있듯이: "저장된 미디어는 AI 모델 및 안전 조치를 포함한 Google 서비스 및 기술의 개발과 개선에도 사용됩니다."</p>

<h2>지금 옵트아웃하는 방법</h2>
<ol>
  <li>로그인한 상태에서 <strong>Google 내 활동</strong>(myactivity.google.com)으로 이동</li>
  <li><strong>Search Services History</strong>를 찾으세요 (아직 보이지 않으면 출시가 계정에 도달하지 않은 것입니다 — 대신 웹 및 앱 활동을 확인하세요)</li>
  <li><strong>미디어 저장</strong>을 선택 해제하여 이미지, 오디오, 동영상이 AI 학습용으로 저장되지 않도록 합니다</li>
  <li>선택적으로, <strong>Search Services History</strong>를 완전히 끄면 모든 검색 활동의 AI 학습을 방지합니다</li>
  <li>기존 기록을 확인하고 유지하고 싶지 않은 것을 삭제합니다</li>
</ol>
<p>참고: 미디어 저장을 끄면 텍스트 검색 기록은 그대로 유지하면서 향후 미디어의 AI 학습을 차단합니다. 최대한의 프라이버시를 위해서는 Search Services History를 완전히 비활성화하세요.</p>

<h2>Google과 경쟁사 비교</h2>
<ul>
  <li><strong>Google:</strong> AI 학습은 옵트아웃(기본 켜짐). 새 설정으로 기록과 학습 분리</li>
  <li><strong>OpenAI (ChatGPT):</strong> 소비자 계정에서 데이터 공유가 기본 활성화, 옵트아웃 가능</li>
  <li><strong>Anthropic (Claude):</strong> 옵트인 모델 사용 — 사용자가 명시적으로 허용하지 않는 한 Claude는 채팅 데이터를 AI 학습에 사용하지 않음</li>
  <li><strong>Apple:</strong> 많은 AI 기능에서 온디바이스 처리; Siri AI의 퍼블리셔 계약은 스크래핑이 아닌 사용량 기반 라이선스 사용</li>
</ul>
<p>Google의 접근 방식은 아예 제어가 없는 것보다 낫지만, 옵트아웃 기본값과 4년간의 익명화 보존은 Anthropic의 옵트인 모델이나 Apple의 온디바이스 방식에 뒤처집니다.</p>

<h2>더 큰 프라이버시 그림</h2>
<p>Google의 새 설정은 AI 학습 데이터 관행에 대한 전 세계적 관심이 높아지는 가운데 등장합니다:</p>
<ul>
  <li><strong>호주</strong>는 정부 시스템에 대한 무단 AI 접근을 계기로 의무 AI 기준을 발표했습니다</li>
  <li><strong>EU AI법</strong>은 데이터 거버넌스 요건이 확대되면서 단계적 시행을 계속하고 있습니다</li>
  <li><strong>Apple</strong>은 보상 없이 콘텐츠로 학습하는 대신 퍼블리셔와 사용량 기반 계약을 체결하고 있습니다</li>
</ul>
<p>사용자에게 추세는 분명합니다: 사용하는 모든 플랫폼에서 AI 학습 설정을 확인하세요. 기본값이 프라이버시에 유리한 경우는 거의 없습니다.</p>

<h2>AI 시대의 데이터 보호</h2>
<p><a href="https://aigradelab.com">AIGradeLab</a>에서는 성능과 함께 프라이버시 관행을 기준으로 AI 도구를 평가합니다. <a href="/ko/blog/best-ai-productivity-tools-2026">AI 도구 순위</a>는 어떤 플랫폼이 사용자 데이터를 가장 책임감 있게 처리하는지 강조합니다.</p>
<p>프라이버시 우려 없이 강력한 도구를 원하는 사용자를 위해, <a href="https://toolcraftkit.com">ToolCraftKit</a>은 모든 것을 클라이언트 측에서 처리하는 브라우저 기반 유틸리티를 제공합니다 — 데이터가 기기를 떠나지 않고 AI 학습 서버로 전송되지 않습니다.</p>
<p>자신의 작품이 AI와 어떻게 교차하는지 통제하고 싶은 콘텐츠 크리에이터를 위해, <a href="https://indiepress.gumroad.com">IndiePress Toolkit</a>에는 디지털 권리 관리와 콘텐츠 보호 전략에 관한 가이드가 포함되어 있습니다.</p>
