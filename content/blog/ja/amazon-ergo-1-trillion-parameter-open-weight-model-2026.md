---
title: "AmazonがErgoを公開：コーディングとエージェント向け1.1兆パラメータのオープンウェイトAIモデル"
description: "AmazonがAWS re:InventでErgoを発表。コーディングとエージェントタスク向けに構築された1.1兆パラメータのオープンウェイトモデルで、入力トークン100万あたり約1ドル。Trainium3チップと組み合わせ、AmazonはOpenAIとAnthropicに真っ向から挑戦する。"
category: "Lab Notes"
categorySlug: "lab-notes"
date: "2026-12-02"
readTime: "9分で読めます"
---

<h2>Amazonの過去最大のAI賭け</h2>
<p><strong>Amazon</strong>は、コーディングとプロフェッショナルなエージェントタスク向けに特化して構築された大規模な<strong>1.1兆パラメータのオープンウェイトモデル</strong>である<strong>Ergo</strong>をリリースした。AWS re:Inventで発表されたErgoは、Amazon史上最も野心的なファウンデーションモデルレースへの参入を示し——同社をAIインフラプロバイダーとしてだけでなく、モデルレイヤーでOpenAIやAnthropicの直接的な競合として位置づけている。</p>
<p>入力トークン100万あたり約<strong>1ドル</strong>という価格設定により、Ergoは市場のほぼすべてのフロンティアモデルよりも安価でありながら、企業がカスタマイズ、ファインチューニング、自社インフラでのデプロイを可能にするオープンウェイトを提供している。</p>

<h2>Ergoの数字</h2>
<table>
  <thead>
    <tr><th>仕様</th><th>Ergo</th></tr>
  </thead>
  <tbody>
    <tr><td>総パラメータ数</td><td>1.1兆</td></tr>
    <tr><td>アーキテクチャ</td><td>オープンウェイト（ダウンロード可能）</td></tr>
    <tr><td>主な用途</td><td>コーディング、エージェントタスク、エンタープライズワークフロー</td></tr>
    <tr><td>価格</td><td>入力トークン100万あたり約1ドル</td></tr>
    <tr><td>トレーニングハードウェア</td><td>AWS Trainiumチップ</td></tr>
    <tr><td>利用可能性</td><td>Amazon Bedrock + オープンダウンロード</td></tr>
  </tbody>
</table>

<h2>Amazonがオープンウェイト戦略を選ぶ理由</h2>
<p>Ergoに対するAmazonの戦略は根本的な賭けを反映している：エンタープライズAIの未来はプロプライエタリなAPIではなく<strong>オープンでカスタマイズ可能なモデル</strong>に属するという信念だ。これはAWS CEOのマット・ガーマン氏が述べた「すべてを支配する一つのモデルは決して生まれない」という哲学と一致している。</p>

<h3>エンタープライズ向けの提案</h3>
<p>オープンウェイトは、プロプライエタリAPIでは提供できないものを企業に与える：</p>
<ul>
  <li><strong>データ主権：</strong> 自社インフラでモデルを実行——データが環境外に出ることはない</li>
  <li><strong>カスタマイズ性：</strong> 自社固有のコードベース、ドキュメント、プロセスでファインチューニング</li>
  <li><strong>コスト管理：</strong> 100万トークンあたり1ドルで、ErgoはGPT-6 Astra（8ドル/40ドル）やClaude Fable 5.2と比べて劇的に安価</li>
  <li><strong>ベンダーロックインなし：</strong> オープンウェイトにより、クラウドプロバイダー間の移行やオンプレミスでの運用が可能</li>
</ul>

<h3>競争環境</h3>
<p>Ergoは混雑したフィールドに参入するが、スケール、オープン性、価格の組み合わせが独自のポジションを生み出している：</p>
<table>
  <thead>
    <tr><th>モデル</th><th>パラメータ</th><th>オープンウェイト</th><th>推定入力価格</th></tr>
  </thead>
  <tbody>
    <tr><td>Amazon Ergo</td><td>1.1T</td><td>あり</td><td>約1ドル/100万トークン</td></tr>
    <tr><td>OpenAI GPT-6.2 Astra</td><td>非公開</td><td>なし</td><td>8ドル/100万トークン</td></tr>
    <tr><td>Anthropic Claude Fable 5.2</td><td>非公開</td><td>なし</td><td>変動制</td></tr>
    <tr><td>Meta Llama 4</td><td>400B+</td><td>あり</td><td>セルフホスト</td></tr>
    <tr><td>China Telecom Xing4.1</td><td>285B</td><td>あり（29Bバリアント）</td><td>セルフホスト</td></tr>
  </tbody>
</table>

<h2>AWS re:Invent 2026：フルAIスタック</h2>
<p>Ergoが注目の的だが、re:InventでのAmazonのAI発表はフルスタック戦略のより広い全体像を描いている：</p>
<ul>
  <li><strong>Trainium3 UltraServers：</strong> 144チップ、サーバーあたり362ペタフロップス、4.4倍の性能向上——顧客のトレーニングコストを50%削減</li>
  <li><strong>Trainium4プレビュー：</strong> 2026年中に登場予定、6倍の性能とNvidia NVLink Fusionサポート（AmazonのチップとNvidiaのエコシステムを橋渡し）</li>
  <li><strong>Amazon Bedrock拡張：</strong> Google、Mistral、MiniMaxなどから18の新しいオープンウェイトモデルを追加</li>
  <li><strong>AWS AI Factories：</strong> Nvidia GPU、Trainiumチップ、AWSネットワーキングを組み合わせたオンプレミスAIインフラで、ソブリンAIデプロイメントに対応</li>
  <li><strong>Bedrock AgentCore：</strong> Cedar オープンソースポリシー言語を使用して、AIエージェントができることを制御するガバナンスフレームワーク</li>
  <li><strong>Nova 2モデルファミリー：</strong> Nova 2 Pro（推論）、Nova 2 Omni（マルチモーダル）、Nova 2 Sonic（リアルタイム音声）、Nova 2 Lite（コスト効率型）</li>
</ul>

<h2>戦略的メッセージ</h2>
<p>AmazonのErgoによる動きはAI業界に明確なシグナルを送っている：OpenAIやAnthropicのプロプライエタリなフロンティアモデルに依存する必要はない。以下を組み合わせることで：</p>
<ul>
  <li>高度なタスク向けの<strong>1兆パラメータのオープンモデル</strong></li>
  <li>計算コストを削減する<strong>カスタムAIチップ</strong>（Trainium）</li>
  <li>Bedrockを通じた<strong>100以上のモデルのマーケットプレイス</strong></li>
  <li>規制産業向けの<strong>オンプレミスデプロイメントオプション</strong></li>
</ul>
<p>AWSは<strong>AIのスイス</strong>として自らを位置づけている——あらゆるモデルが効率的に動作し、顧客がベンダーロックインではなくニーズに基づいて選択できる中立的なプラットフォームとして。</p>

<h2>開発者とツールビルダーにとっての意味</h2>
<p>AIを活用したツールやアプリケーションを構築するすべての人にとって、Ergoは計算を変える：</p>
<ul>
  <li><strong>参入障壁の低下：</strong> 100万トークンあたり1ドルで、高度なコーディングエージェントが小規模チームやインディー開発者にとって経済的に実現可能になる</li>
  <li><strong>オープンウェイトの利点：</strong> モデルを検査、監査、変更できる——セキュリティに敏感なアプリケーションにとって不可欠</li>
  <li><strong>マルチモデルの未来：</strong> Bedrockの拡張は、各タスクに適切なモデルを使用することが勝利の戦略であり、単一プロバイダーに賭けることではないことを確認している</li>
</ul>

<h2>適切なAIツールの選択</h2>
<p><a href="https://aigradelab.com">AIGradeLab</a>では、AIプラットフォームをコスト効率、オープン性、エンタープライズ対応度で評価しています。<a href="/ja/blog/best-ai-productivity-tools-2026">AIツールランキング</a>は、1兆パラメータの巨人から効率的な専門ツールまで、成長するモデルオプションの分野をナビゲートするのに役立ちます。</p>
<p>ファウンデーションモデル管理の複雑さなしに強力なユーティリティを求める開発者のために、<a href="https://toolcraftkit.com">ToolCraftKit</a>はコードフォーマッターからテキストプロセッサーまで——バックエンドを駆動するモデルに関係なく確実に動作する——すぐに使えるツールを提供しています。</p>
<p>収益性の高いデジタル製品を構築するインディークリエイターのために、<a href="https://indiepress.gumroad.com">IndiePress Toolkit</a>は最新の1兆パラメータモデルの有無にかかわらず、ローンチとスケールのための実績あるワークフローを提供しています。</p>
