---
title: "China TelecomのXing4.1：Huaweiチップだけで訓練された初の大規模AIモデル"
description: "China TelecomがXing4.1 Previewを公開。2850億パラメータのモデルを8,192基のHuawei Ascend 910C NPUで訓練し、中国がNvidiaなしでフロンティアAIを構築できることを実証。世界的なチップ戦争への影響を解説。"
category: "Lab Notes"
categorySlug: "lab-notes"
date: "2026-11-30"
readTime: "9 min read"
---

<h2>中国がNvidiaなしでフロンティアAIを構築できることを実証</h2>
<p>China TelecomのXing部門が<strong>Xing4.1 Preview</strong>を公開した。<strong>総パラメータ数2850億</strong>（トークンあたりアクティブパラメータ170億）、ネイティブコンテキストウィンドウ<strong>100万トークン</strong>のモデルだ。この発表が歴史的なのはアーキテクチャではなく、ハードウェアにある。モデル全体が<strong>8,192基のHuawei Ascend 910C NPU</strong>上でMindSporeフレームワークを使用して訓練され、Nvidia GPUは一切使用されていない。</p>
<p>この規模のモデルが完全に中国国産のチップスタックでエンドツーエンドで訓練されたのは初めてであり、米国の輸出規制強化の中で北京が推進する<strong>AIの自立</strong>における重要なマイルストーンとなる。</p>

<h2>技術仕様の詳細</h2>
<table>
  <thead>
    <tr><th>仕様</th><th>Xing4.1 Preview（フラッグシップ）</th><th>Xing4.0-29B-A4B（オープン）</th></tr>
  </thead>
  <tbody>
    <tr><td>総パラメータ数</td><td>2850億</td><td>290億</td></tr>
    <tr><td>トークンあたりアクティブパラメータ</td><td>170億</td><td>40億</td></tr>
    <tr><td>コンテキストウィンドウ</td><td>100万トークン</td><td>256K〜100万トークン</td></tr>
    <tr><td>アーキテクチャ</td><td>Mixture-of-Experts (MoE)</td><td>MoE</td></tr>
    <tr><td>訓練ハードウェア</td><td>Huawei Ascend 910C NPU</td><td>Huawei Ascend 910C NPU</td></tr>
    <tr><td>フレームワーク</td><td>MindSpore/MindFormers</td><td>MindSpore/MindFormers</td></tr>
    <tr><td>ライセンス</td><td>未公開</td><td>Apache 2.0</td></tr>
  </tbody>
</table>

<h2>重要な意味：Nvidia依存の打破</h2>
<p>2024年から2025年にかけて、AI業界ではHuaweiのAscendチップは<strong>推論</strong>（訓練済みモデルの実行）には十分だが、<strong>フロンティアスケールの訓練</strong>では実績がないというのが一般的な見方だった。Xing4.1はその前提を覆した。</p>

<h3>戦略的な文脈</h3>
<p>米国はAIチップの対中輸出にますます厳しい制限を課しており、特にNvidiaの最高性能GPU（H100やA100）を対象としている。その目的は、大規模モデルの訓練に必要なハードウェアへのアクセスを制限することで中国のAI進歩を遅らせることだった。</p>
<p>China Telecomの成果は、この戦略に限界があることを示唆している。主な含意：</p>
<ul>
  <li><strong>大規模での概念実証：</strong>8,192基のチップで2850億パラメータのモデルを訓練するのは実験室レベルの話ではない——本番レベルのインフラだ</li>
  <li><strong>オープンウェイト公開：</strong>29B-A4BバリアントはGitHubとHugging FaceでApache 2.0ライセンスの下で利用可能であり、誰でも商用利用できる</li>
  <li><strong>コスト構造：</strong>HuaweiのAscend NPUはNvidia GPUより安価だとされ、エコシステムが成熟するにつれて中国のAI企業にコスト面での優位性をもたらす可能性がある</li>
  <li><strong>再現可能性：</strong>Zhipu AIや清華大学など他の中国企業もすでに国産チップでのモデル訓練を開始している</li>
</ul>

<h2>性能：エージェントファースト設計</h2>
<p>オープンウェイトモデルXing4.0-29B-A4Bは、コーディング、ファイル管理、マルチステップワークフローなどの自律的AIタスク、すなわち<strong>エージェンティックワークロード</strong>向けに設計されている。対応機能：</p>
<ul>
  <li><strong>ネイティブ256Kコンテキスト</strong>（Multi-head Latent Attentionにより512Kまで拡張可能）</li>
  <li><strong>DeepSeek Sparse Attention</strong>による超長文入力の効率的処理</li>
  <li><strong>DSpark speculative decoding</strong>による高速推論</li>
  <li><strong>シングルGPU動作</strong>（トークンあたりアクティブパラメータわずか40億）</li>
</ul>
<p>China Telecomはすでに全国のテレコムネットワークにおけるカスタマーサポートで本番運用を開始しており、ベンチマークを超えた実世界での大規模利用で検証されている。</p>

<h2>世界的なチップ戦争が激化</h2>
<p>この発表は<strong>ジェンセン・フアン</strong>が中国スパイ疑惑に関して議会証言の準備を進めている同じ週に行われた。この証言はさらに厳しい米国の輸出規制への追い風となると見られている。皮肉なことに、規制の強化は中国の独立したAIチップスタックの開発を阻止するどころか、むしろ加速させた可能性がある。</p>
<p>Xing4.1の発表はまた、<strong>イングランド銀行</strong>がAI関連の債務による設備投資が2030年までに4.1兆ドルに達する可能性があると警告し、ハイパースケーラーの評価額が「過大」に見えると指摘してから数週間後のことだ。中国の代替案がNvidiaハードウェアへの世界的依存を低減すれば、その経済的波及効果は大きくなりうる。</p>

<h2>AIツールユーザーへの意味</h2>
<p>AIツールを使用または構築するすべての人にとって、競争力のある非Nvidia AI基盤の出現は重要だ：</p>
<ul>
  <li><strong>競争の増加＝コスト低下：</strong>代替チップエコシステムが成熟すれば、AI推論と訓練のコストは低下し、ツール提供者とエンドユーザーの両方にメリットがある</li>
  <li><strong>ハードウェアの多様化：</strong>複数のチップアーキテクチャをサポートするAIプラットフォームがより魅力的に——NvidiaとAlternativeハードウェアの両方で動作するツールを探そう</li>
  <li><strong>オープンウェイトモデルの拡大：</strong>中国のオープンソース戦略（Apache 2.0）により、世界中のビルダーが使える無料で商用利用可能なモデルが増加</li>
</ul>
<p><a href="https://aigradelab.com">AIGradeLab</a>では、こうしたハードウェアの変化が実際に使うAIツールにどう影響するかを追跡している。基盤ハードウェアを問わずコスト効率に優れたプラットフォームについては<a href="/ja/blog/best-ai-productivity-tools-2026">AI生産性ツールガイド</a>をチェックしてほしい。</p>
<p>プロジェクトでオープンウェイトモデルを検討している開発者には、<a href="https://toolcraftkit.com">ToolCraftKit</a>がテキストプロセッサからコードフォーマッタまで、あらゆるモデルバックエンドで動作するユーティリティツールを提供している。AI駆動のビジネスを構築しているなら、<a href="https://indiepress.gumroad.com">IndiePress Toolkit</a>が低予算でデジタル製品を立ち上げるためのワークフローを提供している。</p>
