---
title: "AlibabaがQwen4をオープンソースで公開、TeraWulfがAnthropic向け50億ドルデータセンターを計画——AIインフラ競争が加速"
description: "AlibabaがApache 2.0ライセンスで100万トークンコンテキストの無料マルチモーダルAIモデルQwen4-35B-A3Bを発表。一方、TeraWulfはAnthropicに20年間リースするケンタッキー州のデータセンター向けに50億ドルの社債発行を計画、Googleが賃料を保証。"
category: "Lab Notes"
categorySlug: "lab-notes"
date: "2026-12-05"
readTime: "10 min read"
---

<h2>2つのニュース、1つのテーマ：AIインフラ軍拡競争が加速</h2>
<p>2026年12月5日、AI業界の現在のフェーズを象徴する2つの大きな動きがあった——<strong>モデル</strong>とそれを動かす<strong>物理インフラ</strong>の両方を構築する競争だ。<strong>Alibaba</strong>は初のQwen4モデルを無料でリリースし、オープンソースのマルチモーダルモデルで西側のAI支配に挑んだ。そして<strong>TeraWulf</strong>は<strong>Anthropic</strong>に20年間リースするデータセンターを建設するための<strong>50億ドルの社債発行</strong>を発表し、<strong>Google</strong>が賃料を保証する。</p>
<p>両方のニュースは、AIがインフラフェーズに入りつつあることを示している——勝者は最高のアルゴリズムを持つ企業だけでなく、最高のハードウェア、エネルギーアクセス、物理的な計算能力を持つ企業となるだろう。</p>

<h2>Alibaba Qwen4-35B-A3B：無料、マルチモーダル、100万トークンコンテキスト</h2>
<p><strong>Alibaba</strong>は第4世代Qwenファミリーの最初のモデルである<strong>Qwen4-35B-A3B</strong>をリリースした。<strong>Apache 2.0ライセンス</strong>で無料提供——誰でもダウンロード、改変、商用利用が可能だ。</p>

<h3>主な仕様</h3>
<table>
  <thead>
    <tr><th>仕様</th><th>詳細</th></tr>
  </thead>
  <tbody>
    <tr><td>アーキテクチャ</td><td>Mixture-of-Experts (MoE)</td></tr>
    <tr><td>総パラメータ数</td><td>350億</td></tr>
    <tr><td>アクティブパラメータ数</td><td>30億（トークンあたり）</td></tr>
    <tr><td>コンテキストウィンドウ</td><td>約100万トークン</td></tr>
    <tr><td>モダリティ</td><td>テキスト、画像、動画入力</td></tr>
    <tr><td>ライセンス</td><td>Apache 2.0（完全オープン）</td></tr>
    <tr><td>公称性能</td><td>密なQwen3.8-27Bモデルを上回る</td></tr>
  </tbody>
</table>

<h3>なぜ重要か</h3>
<p>MoEアーキテクチャにより、任意の時点で<strong>アクティブなのは30億パラメータのみ</strong>であり、350億の総パラメータ数から想像されるよりもはるかに高速かつ低コストで実行できる。初期のローカルテストでは、メモリ使用量がやや増加する代わりに、はるかに高速な生成速度が報告されている。</p>
<p>Qwen4-35B-A3Bは、クローズドな競合に挑戦する強力なオープンソースモデルの成長する波に加わる。<strong>100万トークンのコンテキストウィンドウ</strong>により、極めて長いドキュメント——書籍全体、コードベース、研究データセット——を単一のプロンプトで処理できる。これは<a href="/ja/tools/gemini">Google Gemini</a>と同じコンテキスト長のクラスに位置し、ほとんどのオープンソース代替手段を大幅に上回る。</p>

<h3>中国のオープンソース戦略</h3>
<p>Alibabaのリリースは今週の他の中国AI動向と並行している：</p>
<ul>
  <li><strong>DeepSeek</strong>は安全上の懸念から最も強力な将来モデルをクローズドに保つ可能性を発表——積極的なオープンソース化で知られる同社にとって驚くべき方針転換</li>
  <li><strong>MiniMax</strong>は<strong>2.74兆パラメータのM4</strong>モデルの重みを近日中に公開すると発表</li>
  <li>中国のAIスタートアップが上海の政治的変化を受けて<strong>香港IPO計画を一時停止</strong></li>
</ul>
<p>オープンソースAIオプションを評価中の開発者は、<a href="/ja/tools/deepseek">DeepSeek</a>や他のモデルの評価を<a href="/ja/tools">AIツールディレクトリ</a>でご覧ください。</p>

<h2>TeraWulfの50億ドルAnthropicデータセンター：Googleが賃料を保証</h2>
<p>2026年最大級のAIインフラ資金調達取引の1つとして、<strong>TeraWulf</strong>はケンタッキー州ハウズビルに巨大なデータセンターキャンパスを建設するため、<strong>50億ドルのジャンク債発行</strong>を計画している——<a href="/ja/tools/claude">Claude AI</a>を開発する<strong>Anthropic</strong>にリースされる施設だ。</p>

<h3>取引構造</h3>
<table>
  <thead>
    <tr><th>詳細</th><th>数値</th></tr>
  </thead>
  <tbody>
    <tr><td>社債発行規模</td><td>約50億ドル</td></tr>
    <tr><td>主幹事銀行</td><td>Morgan Stanley</td></tr>
    <tr><td>所在地</td><td>ケンタッキー州ハウズビル（旧アルミ精錬所跡地）</td></tr>
    <tr><td>キャンパス容量</td><td>401 MW</td></tr>
    <tr><td>テナント</td><td>Anthropic</td></tr>
    <tr><td>リース期間</td><td>20年</td></tr>
    <tr><td>想定リース収入</td><td>リース期間で約190億ドル</td></tr>
    <tr><td>賃料保証者</td><td>Google</td></tr>
  </tbody>
</table>

<h3>なぜGoogleがAnthropicの賃料を保証するのか</h3>
<p><strong>Google</strong>はAnthropicに数十億ドルを投資しており、Anthropicのリースに関連する債務の一部を保証することに同意した。これは注目すべき取り決めだ——世界最大の企業の1つが、主要なAIパートナーのリースに実質的に連帯保証するのだ。これはAI研究所とBig Techの財務的運命がいかに密接に絡み合っているかを示している。</p>
<p>401 MWの容量により、ハウズビルキャンパスは<strong>米国最大級のAI専用データセンター</strong>の1つとなる。参考までに、2026年の典型的なハイパースケールデータセンターは100-200 MWで運用されている。旧アルミ精錬所跡地という立地は、既存の高圧電力網接続を提供する——データセンター開発の重要なボトルネックだ。</p>

<h3>Anthropicの計算戦略</h3>
<p>この取引はAnthropicの広範なインフラ拡張と一致している。同社は最近約<strong>3,500億ドル</strong>の評価を受け、複数の角度から計算能力を構築している：</p>
<ul>
  <li><strong>AWSパートナーシップ：</strong><a href="/ja/blog/claude-on-premises-aws-ai-factories-anthropic-enterprise-2026">Claudeのオンプレミス展開</a>（AWS AIファクトリー経由）</li>
  <li><strong>TeraWulfキャンパス：</strong>Google支援によるケンタッキーでの専用計算</li>
  <li><strong>安全性優先アプローチ：</strong>計算能力が拡大する中でも、Anthropicは次のモデルの事前学習を6週間一時停止</li>
</ul>

<h2>より大きなインフラの全体像</h2>
<p>これら2つのニュース——Alibabaが強力なモデルを無料にし、TeraWulfがAnthropicのモデルを動かすための数十億ドルの施設を建設——は、AIの現段階における重要な緊張関係を示している：</p>

<h3>モデルは安くなっている</h3>
<p>Qwen4、<a href="/ja/tools/stable-diffusion">Stable Diffusion</a>、<a href="/ja/tools/flux">Flux</a>などのオープンソースモデルが、GPUを持つ誰にでも最先端のAI機能を提供している。<strong>NvidiaのRubinプラットフォーム</strong>は推論トークンコストの10倍削減を約束している。高価なプロプライエタリ専用AIの時代は終わりつつある。</p>

<h3>しかしインフラはより高価になっている</h3>
<p>フロンティアモデルを大規模に運用するには莫大な計算能力が必要だ。取引の規模は驚異的だ：TeraWulfのAnthropic向け50億ドル、<strong>OracleのOpenAIとの3,000億ドルクラウドパートナーシップ</strong>、<strong>CoreWeaveの累計220億ドル</strong>のOpenAI契約、<strong>SoftBankの600億ドル投資</strong>。Big Techは2026年だけで約<strong>6,450億ドル</strong>をAIインフラに投じた。</p>

<h2>あなたにとっての意味</h2>
<p>AIツールを使っているなら——ライティング、コーディング、デザイン、ビジネスのために——インフラ戦争は直接的な恩恵をもたらす：</p>
<ul>
  <li><strong>より多くの無料オプション：</strong>Qwen4はApache 2.0ライセンスで、DeepSeekなどとともに強力なAIを無料で利用可能にしている</li>
  <li><strong>より高速で安価なクラウドAI：</strong>より多くのデータセンター＝より多くの計算＝時間の経過とともに低いAPI価格</li>
  <li><strong>より良いツール競争：</strong><a href="/ja/tools/chatgpt">ChatGPT</a>、<a href="/ja/tools/claude">Claude</a>、<a href="/ja/tools/gemini">Gemini</a>がインフラ優位性を競う中、ユーザーはより良い製品を手に入れる</li>
</ul>
<p>すべての主要AIツールの独立評価レビューは<a href="/ja/tools">完全なAIツールディレクトリ</a>でご覧ください。無料の生産性ツールは<a href="https://toolcraftkit.com">ToolCraftKit</a>をご利用ください。</p>

<h2>主なポイント</h2>
<ul>
  <li><strong>Alibaba Qwen4-35B-A3B</strong>がApache 2.0でリリース——350億パラメータ、30億アクティブ、100万トークンコンテキスト、マルチモーダル</li>
  <li><strong>TeraWulf</strong>がケンタッキーの401 MW Anthropicデータセンター向けに50億ドルの社債を計画</li>
  <li><strong>Google</strong>がAnthropicの20年リースを保証、190億ドルの賃料収入を見込む</li>
  <li><strong>DeepSeek</strong>が安全性のため将来のモデルをクローズドに保つ可能性——オープンソース路線を転換</li>
  <li>AIインフラ支出はBig Techだけで2026年に<strong>6,450億ドル</strong>に達した</li>
</ul>
