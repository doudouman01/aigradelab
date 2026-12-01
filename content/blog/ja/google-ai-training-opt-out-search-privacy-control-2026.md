---
title: "GoogleがAI学習なしで検索履歴を保持可能に——ただし注意点あり"
description: "Googleの新しいプライバシー設定により、検索履歴を保持しながらAI学習をオプトアウトできるようになりました。ただしデフォルトはオプトイン、匿名化データは4年間保持、設定は分散しています。知っておくべきことを解説。"
category: "Lab Notes"
categorySlug: "lab-notes"
date: "2026-12-01"
readTime: "8 min read"
---

<h2>Googleがついに検索履歴とAI学習を分離</h2>
<p><strong>Google</strong>は、ユーザーが検索履歴を保持しながら<strong>そのデータがAIモデルの学習に使用されないようにする</strong>新しいプライバシーコントロールを展開しています。<strong>Search Services History</strong>と呼ばれるこの設定は、以前は単一のトグルだったものを別々のコントロールに分割します——検索アクティビティの保存用と、Googleが生成AI学習に使用することを許可する用です。</p>
<p>この変更は今後数ヶ月で世界中に展開され、Googleがユーザーに「私のために履歴を保存してください、でもAIの学習には使わないでください」とクリーンに言える方法を提供する初めてのケースです。</p>

<h2>何が変わったのか、なぜ変わったのか</h2>
<p>以前は、GoogleのWeb & App Activity設定がすべてを管理していました——検索履歴、パーソナライズされたレコメンデーション、AI学習がすべて一つのトグルに。新しいセットアップはこれを個別のコントロールに分割します：</p>
<table>
  <thead>
    <tr><th>設定</th><th>管理内容</th><th>デフォルト</th></tr>
  </thead>
  <tbody>
    <tr><td>Search Services History</td><td>Googleが検索アクティビティを保存するかどうか</td><td>オン</td></tr>
    <tr><td>メディアの保存</td><td>Googleがアップロードされた画像・音声・動画を保存するかどうか</td><td>オン</td></tr>
    <tr><td>AI学習</td><td>保存データが生成AIモデルの学習に使われるかどうか</td><td>オン（オプトアウトが必要）</td></tr>
    <tr><td>パーソナライズされたレコメンデーション</td><td>データが提案をパーソナライズするかどうか</td><td>オン</td></tr>
  </tbody>
</table>

<h2>知っておくべき注意点</h2>
<p>新しいコントロールは歓迎すべきものですが、重要な注意点があります：</p>

<h3>1. AI学習のデフォルトはオプトイン</h3>
<p>Googleはユーザーをプライバシー保護的なデフォルトに切り替えませんでした。積極的に設定を変更しない限り、あなたの検索データ——Google Lens経由でアップロードされた画像、音声クエリ、ファイルを含む——は<strong>AIモデルの学習に使用されています</strong>。これはSearch、Lens、Maps、Translate、Shopping、Flights、Hotels、Gemini Liveに適用されます。</p>

<h3>2. 匿名化データは最大4年間保持</h3>
<p>履歴を削除した後でも、<strong>匿名化されたバージョンが最大4年間GoogleのAI学習システムに残る可能性があります</strong>。削除するとデータはアカウントから即座に切り離されますが、匿名のコピーはすでに使用されています。これはGoogleのドキュメントを掘り下げないと発見できない重要な詳細です。</p>

<h3>3. 設定が分散している</h3>
<p>Googleのプライバシーコントロールは複数の場所に分かれています。以前、すべてをカバーすると期待してWeb & App Activityをオフにしていた場合、<strong>新しいSearch Services History設定はもはやカバーされないことを意味します</strong>。両方の設定を別々にチェックして調整する必要があります——プライバシー擁護者が不必要に混乱させると批判している設計です。</p>

<h3>4. 範囲はテキスト検索より広い</h3>
<p>Search Services Historyはテキスト検索以上をカバーします：</p>
<ul>
  <li><strong>Google Lensの写真</strong> — ビジュアル検索で撮影したすべての画像が保存される可能性があります</li>
  <li><strong>音声検索</strong> — Google Assistantを通じた音声記録</li>
  <li><strong>Google Translateの入力</strong> — 翻訳のために送信したテキストと音声</li>
  <li><strong>Mapsのクエリ</strong> — 場所の検索とルートのリクエスト</li>
  <li><strong>Gemini Liveのインタラクション</strong> — GoogleのAIアシスタントとの会話</li>
</ul>
<p>Googleの公式ドキュメントが述べているように：「保存されたメディアは、AIモデルや安全対策を含むGoogleサービスおよび技術の開発と改善にも使用されます。」</p>

<h2>今すぐオプトアウトする方法</h2>
<ol>
  <li>ログインした状態で<strong>Googleマイアクティビティ</strong>（myactivity.google.com）にアクセス</li>
  <li><strong>Search Services History</strong>を探す（まだ表示されない場合、展開がアカウントに届いていません——代わりにWeb & App Activityを確認してください）</li>
  <li><strong>メディアの保存</strong>のチェックを外して、画像・音声・動画がAI学習用に保存されるのを止める</li>
  <li>オプションで、<strong>Search Services History</strong>を完全にオフにして、すべての検索アクティビティのAI学習を防ぐ</li>
  <li>既存の履歴を確認し、保持したくないものを削除</li>
</ol>
<p>注意：メディアの保存をオフにすると、テキスト検索履歴はそのままに、今後のメディアのAI学習がブロックされます。最大限のプライバシーのためには、Search Services Historyを完全に無効にしてください。</p>

<h2>Googleと競合の比較</h2>
<ul>
  <li><strong>Google：</strong>AI学習はオプトアウト（デフォルトでオン）。新しいコントロールで履歴と学習を分離</li>
  <li><strong>OpenAI（ChatGPT）：</strong>コンシューマーアカウントではデフォルトでデータ共有が有効、オプトアウト可能</li>
  <li><strong>Anthropic（Claude）：</strong>オプトインモデルを使用——ユーザーが明示的に許可しない限り、ClaudeはチャットデータをaI学習に使用しません</li>
  <li><strong>Apple：</strong>多くのAI機能でオンデバイス処理；Siri AIのパブリッシャー契約はスクレイピングではなく従量課金ライセンスを使用</li>
</ul>
<p>Googleのアプローチはコントロールが全くないよりは良いですが、オプトアウトのデフォルトと4年間の匿名化保持は、AnthropicのオプトインモデルやAppleのオンデバイスアプローチの後塵を拝しています。</p>

<h2>より大きなプライバシーの全体像</h2>
<p>Googleの新設定は、AI学習データの実践に対する世界的な注目が高まる中で登場します：</p>
<ul>
  <li><strong>オーストラリア</strong>は、政府システムへの無許可AI接続をきっかけの一つとして、義務的AI基準を発表しました</li>
  <li><strong>EU AI法</strong>は段階的な実施を続けており、データガバナンス要件が拡大しています</li>
  <li><strong>Apple</strong>は補償なしにコンテンツで学習するのではなく、パブリッシャーと従量課金契約を結んでいます</li>
</ul>
<p>ユーザーにとって傾向は明確です：使用するすべてのプラットフォームでAI学習設定を確認してください。デフォルトがあなたのプライバシーを優先することはめったにありません。</p>

<h2>AI時代のデータ保護</h2>
<p><a href="https://aigradelab.com">AIGradeLab</a>では、パフォーマンスとともにプライバシーの実践でAIツールを評価しています。<a href="/ja/blog/best-ai-productivity-tools-2026">AIツールランキング</a>では、どのプラットフォームがユーザーデータを最も責任ある形で扱っているかを強調しています。</p>
<p>プライバシーの懸念なく強力なツールを求めるユーザーには、<a href="https://toolcraftkit.com">ToolCraftKit</a>がすべてをクライアントサイドで処理するブラウザベースのユーティリティを提供しています——データがデバイスから外に出ることはなく、AI学習サーバーに送信されることもありません。</p>
<p>AIと自分の作品の関わり方をコントロールしたいコンテンツクリエイターには、<a href="https://indiepress.gumroad.com">IndiePress Toolkit</a>にデジタル著作権管理とコンテンツ保護戦略に関するガイドが含まれています。</p>
