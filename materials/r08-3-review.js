/* Original topic-based exercises, not official examination text. */
window.R08_3_REVIEW = [
  {
    "id": 8301,
    "category": "R08_3_REVIEW",
    "type": "choice",
    "topic": "HTML",
    "question": "重要な警告を読み上げる際、文章中の一部に意味上の重要性を与えたい。適切な要素は？",
    "options": [
      "strong",
      "div",
      "br",
      "hr"
    ],
    "correct": 0,
    "explanation": "strong は重要性・重大性・緊急性を示すフレージングコンテンツです。div は汎用のまとまり、br は改行、hr は主題の区切り。見た目を太字にするだけなら CSS の font-weight を使います。"
  },
  {
    "id": 8302,
    "category": "R08_3_REVIEW",
    "type": "choice",
    "topic": "HTML",
    "question": "フォームの送信ボタンを一時的に操作できなくするHTMLとして正しいものは？",
    "options": [
      "<button readonly>送信</button>",
      "<button inactive>送信</button>",
      "<button required>送信</button>",
      "<button disabled>送信</button>"
    ],
    "correct": 3,
    "explanation": "disabled は存在すれば真になる真偽属性です。readonly は対応する入力欄を読み取り専用にする属性、required は入力必須の指定。inactive は標準の無効化属性ではありません。disabled=\"false\" でも属性が存在する限り無効です。"
  },
  {
    "id": 8303,
    "category": "R08_3_REVIEW",
    "type": "choice",
    "topic": "HTML",
    "question": "異なる種類のHTML要素にも共通して指定できる属性の組み合わせは？",
    "options": [
      "href と action",
      "disabled と checked",
      "id と title",
      "name と src"
    ],
    "correct": 2,
    "explanation": "id と title はグローバル属性です。style や class も該当します。src、href、action、disabled、checked、name は用途・要素ごとに定義されます。グローバル＝全般に使用可能、という意味です。"
  },
  {
    "id": 8304,
    "category": "R08_3_REVIEW",
    "type": "choice",
    "topic": "HTML",
    "question": "利用者に都道府県をプルダウンから選ばせる構造として適切なのは？",
    "options": [
      "dl の中に li",
      "select の中に option",
      "ul の中に input",
      "details の中に p"
    ],
    "correct": 1,
    "explanation": "select は選択コントロール、option はその選択肢です。optgroup で分類できます。ul は箇条書き、details は開閉する詳細、dl は名前と説明の組です。ラベルには label を利用します。"
  },
  {
    "id": 8305,
    "category": "R08_3_REVIEW",
    "type": "choice",
    "topic": "HTML",
    "question": "記事本文の一段落を意味的にマークアップするなら？",
    "options": [
      "<p>本文</p>",
      "<h1>本文</h1>",
      "<pre>本文</pre>",
      "<option>本文</option>"
    ],
    "correct": 0,
    "explanation": "p は paragraph（段落）。h1 は見出し、pre は空白や改行を保つ整形済みテキスト、option は選択肢です。文字の見た目ではなく文章構造に合う要素を選びます。"
  },
  {
    "id": 8306,
    "category": "R08_3_REVIEW",
    "type": "choice",
    "topic": "HTML",
    "question": "買い物リストを ul で作るとき、各品目を囲む要素は？",
    "options": [
      "tr",
      "dt",
      "span",
      "li"
    ],
    "correct": 3,
    "explanation": "li は list item で、ul・ol・menu の各項目を表します。tr は表の行、dt は説明リストの名前、span は意味を持たない汎用フレージング要素です。親のulと子のliを区別します。"
  },
  {
    "id": 8307,
    "category": "R08_3_REVIEW",
    "type": "choice",
    "topic": "アクセシビリティ",
    "question": "商品写真が読み込めなくても商品の情報を伝えるには何を指定する？",
    "options": [
      "placeholder",
      "disabled",
      "意味のある alt",
      "画像URLを title に重複"
    ],
    "correct": 2,
    "explanation": "alt は画像を利用できない場合の代替テキストで、支援技術にも情報を伝えます。装飾画像なら alt=\"\" が適切な場合があります。title は補足情報、placeholder は入力例、disabled は無効化です。"
  },
  {
    "id": 8308,
    "category": "R08_3_REVIEW",
    "type": "choice",
    "topic": "アクセシビリティ",
    "question": "光過敏性発作のリスクを下げる設計として適切なものは？",
    "options": [
      "全ページで背景を固定する",
      "閃光の頻度・強度・面積を確認して危険な点滅を避ける",
      "すべての色をグレーにする",
      "文字を必ず太字にする"
    ],
    "correct": 1,
    "explanation": "JIS X 8341-3 のガイドライン2.3は発作を引き起こすようなコンテンツを設計しないことを求めます。閃光の閾値などの達成基準に注意します。彩度の高い色をすべて禁止する趣旨ではありません。"
  },
  {
    "id": 8309,
    "category": "R08_3_REVIEW",
    "type": "choice",
    "topic": "CSS",
    "question": "背景を青、文字を白にするCSSの組み合わせは？",
    "options": [
      "background-color: blue; color: white;",
      "color: blue; background-color: white;",
      "border-color: blue; color: white;",
      "opacity: blue; color: white;"
    ],
    "correct": 0,
    "explanation": "background-color は背景、color は前景（文字など）、border-color は境界線。opacity は要素全体の不透明度を数値で指定するもので、色名を指定するものではありません。"
  },
  {
    "id": 8310,
    "category": "R08_3_REVIEW",
    "type": "choice",
    "topic": "CSS",
    "question": "CSSで完全な透明色を指定する例は？",
    "options": [
      "#000000",
      "#ffffff",
      "rgb(0, 0, 0)",
      "rgba(255, 0, 0, 0)"
    ],
    "correct": 3,
    "explanation": "rgba の末尾のアルファ値0は完全に透明です。#000000 と rgb(0,0,0) は不透明な黒、#ffffff は白です。transparent も透明色を表します。RGBとアルファを分けて理解しましょう。"
  },
  {
    "id": 8311,
    "category": "R08_3_REVIEW",
    "type": "choice",
    "topic": "CSS",
    "question": "キーボードでTab移動した際に入力欄へフォーカスが当たる状態を指定する疑似クラスは？",
    "options": [
      ":visited",
      ":active",
      ":focus",
      ":hover"
    ],
    "correct": 2,
    "explanation": ":focus はフォーカスを持つ状態、:hover はポインターが要素上にある状態、:visited は訪問済みリンク、:active は活性化中の状態です。キーボードの視認性には :focus-visible も有効です。"
  },
  {
    "id": 8312,
    "category": "R08_3_REVIEW",
    "type": "choice",
    "topic": "CSS",
    "question": "section.alert と section .alert の違いとして正しい説明は？",
    "options": [
      "前者は直後の兄弟を選ぶ",
      "前者は section 自身、後者は section の子孫を選ぶ",
      "どちらも section 自身だけ",
      "どちらもIDを選ぶ"
    ],
    "correct": 1,
    "explanation": "空白なしの section.alert は section要素かつalertクラスという複合セレクタです。空白は子孫結合子で、section .alert はsection内のalertクラスを選びます。IDの指定は #、直後の兄弟は + です。"
  },
  {
    "id": 8313,
    "category": "R08_3_REVIEW",
    "type": "choice",
    "topic": "CSS",
    "question": "カードと隣のカードの間ではなく、カードの枠と中の文章の間を広げるには？",
    "options": [
      "padding",
      "margin",
      "gap",
      "outline-offset"
    ],
    "correct": 0,
    "explanation": "内容から外側へ content → padding → border → margin の順です。padding は枠内、margin は枠外、gap は項目間隔、outline-offset はアウトラインと境界線の間隔です。例：padding: 16px;。"
  },
  {
    "id": 8314,
    "category": "R08_3_REVIEW",
    "type": "choice",
    "topic": "JavaScript",
    "question": "外部スクリプト a.js と b.js を読み込む方法として適切なものは？",
    "options": [
      "link の href に2つのJSを並べる",
      "1文書では1ファイルのみなので不可能",
      "img の src にJSを指定する",
      "script 要素を2つ作り、それぞれ src を指定する"
    ],
    "correct": 3,
    "explanation": "HTMLには複数のscript要素を置けます。外部JSの指定はsrc、外部CSSはlinkのhrefです。実行順の依存関係がある場合はdeferやasync等の挙動も考慮します。"
  },
  {
    "id": 8315,
    "category": "R08_3_REVIEW",
    "type": "choice",
    "topic": "Web基礎",
    "question": "example.com の接続先を調べる役割とHTMLを取得する役割の組み合わせは？",
    "options": [
      "CSS・HTML",
      "SMTP・FTP",
      "DNS・HTTP(S)",
      "HTTP・DNS"
    ],
    "correct": 2,
    "explanation": "DNSはドメイン名などの名前解決、HTTP(S)はWeb資源の要求・応答を担当します。SMTPはメール送信、FTPはファイル転送の方式。Webページを受信する仕組みと接続先を調べる仕組みは別です。"
  },
  {
    "id": 8316,
    "category": "R08_3_REVIEW",
    "type": "choice",
    "topic": "Web基礎",
    "question": "ブラウザを閉じず別ページに移動しても、認証済み状態を識別する仕組みの例は？",
    "options": [
      "プログレスバーを表示する",
      "Cookieにセッション識別子を保持する",
      "CSSでユーザ名の色を変更する",
      "DNSを毎回削除する"
    ],
    "correct": 1,
    "explanation": "Cookieはブラウザに保存され、条件に合うリクエストで送信されるデータです。セッションIDを保持して認証状態の識別に利用できます。個人情報の有無は内容次第であり、Cookieはウイルス検知やサーババックアップではありません。"
  },
  {
    "id": 8317,
    "category": "R08_3_REVIEW",
    "type": "choice",
    "topic": "Web基礎",
    "question": "訪問がどのページで終わったかを調べる指標と、購入などの目標達成割合を示す指標は？",
    "options": [
      "離脱率・コンバージョン率",
      "直帰率・ページビュー数",
      "セッション数・離脱率",
      "クリック率・セッション数"
    ],
    "correct": 0,
    "explanation": "離脱率はページが訪問の終了地点になった割合、コンバージョン率は目標達成割合です。従来の直帰率は単一ページ訪問などを指す指標。GA4の直帰率は非エンゲージメントセッションの割合なので、設問の定義を読みましょう。"
  },
  {
    "id": 8318,
    "category": "R08_3_REVIEW",
    "type": "choice",
    "topic": "セキュリティ",
    "question": "TLSで暗号化されたWebサイトでも必要なXSS対策は？",
    "options": [
      "HTTPSなら追加対策は不要",
      "画像を圧縮する",
      "DNSのTTLを短くする",
      "信頼できないデータを文脈に応じて適切に出力する"
    ],
    "correct": 3,
    "explanation": "HTTPSは通信を保護するだけで、アプリが不正なスクリプトを解釈する問題までは防ぎません。XSS対策には文脈に合ったエスケープや安全なDOM API、CSP等が有効です。通信路の保護とアプリの安全性は別です。"
  },
  {
    "id": 8319,
    "category": "R08_3_REVIEW",
    "type": "choice",
    "topic": "セキュリティ",
    "question": "複数人でサイトを運営する際、管理作業の実施者を追跡できる運用は？",
    "options": [
      "認証を廃止",
      "パスワードを公開",
      "各人にアカウントと必要最小限の権限を付与",
      "全員が共通管理者IDを使用"
    ],
    "correct": 2,
    "explanation": "個別アカウントとアクセス制御、操作ログにより責任追跡ができます。管理者の認証情報の共有は漏えい時の影響も大きくなります。多要素認証と最小権限を組み合わせます。"
  },
  {
    "id": 8320,
    "category": "R08_3_REVIEW",
    "type": "choice",
    "topic": "セキュリティ",
    "question": "問い合わせフォームで集めた個人データの保護に適した方法は？",
    "options": [
      "操作記録を必ず消去する",
      "必要な担当者にだけ閲覧権限を与え保存期間を定める",
      "閲覧を全員に許可する",
      "使用目的を決めず無期限に保持する"
    ],
    "correct": 1,
    "explanation": "個人情報の安全管理では必要最小限のアクセス権限、認証、操作ログ、目的に応じた保存期間が重要です。無制限の閲覧・無期限保有や一律のログ削除は適切ではありません。"
  },
  {
    "id": 8321,
    "category": "R08_3_REVIEW",
    "type": "choice",
    "topic": "セキュリティ",
    "question": "多数の発信元から大量の通信が届き、正規利用者がサービスを利用できない。主な攻撃分類は？",
    "options": [
      "DDoS",
      "フィッシング",
      "SQLインジェクション",
      "総当たり攻撃"
    ],
    "correct": 0,
    "explanation": "DDoSは分散型サービス妨害で、可用性を損ないます。フィッシングは偽サイトなどへの誘導、SQLインジェクションはデータベースへの不正命令、総当たりは認証情報の推測です。攻撃名と標的をセットで覚えます。"
  },
  {
    "id": 8322,
    "category": "R08_3_REVIEW",
    "type": "choice",
    "topic": "セキュリティ",
    "question": "銀行を装ったメールのリンク先でパスワードを入力させる手口は？",
    "options": [
      "ランサムウェア",
      "DDoS",
      "広告詐欺",
      "フィッシング"
    ],
    "correct": 3,
    "explanation": "フィッシングは信頼できる組織を装い、認証情報等をだまし取る手口です。ランサムウェアはデータ暗号化等と身代金要求、DDoSはサービス妨害、広告詐欺は広告費等の不正取得です。公式アプリやブックマークから確認します。"
  },
  {
    "id": 8323,
    "category": "R08_3_REVIEW",
    "type": "choice",
    "topic": "法規",
    "question": "日本で自作のイラストの著作権が発生する原則は？",
    "options": [
      "SNSに公開してから発生する",
      "有償で販売してから発生する",
      "著作物の創作により原則自動的に発生する",
      "必ず特許庁の審査を経る"
    ],
    "correct": 2,
    "explanation": "著作権法17条2項の無方式主義により、権利の享有に方式は不要です。特許・商標などの登録制度とは異なります。非公開でも著作物であれば保護対象になり得ます。"
  },
  {
    "id": 8324,
    "category": "R08_3_REVIEW",
    "type": "choice",
    "topic": "UI・作業環境",
    "question": "利用者がダウンロードの完了割合を把握できるようにするUIは？",
    "options": [
      "ページのスクロールバー",
      "進捗を表す progress 要素",
      "値を調整する range 入力",
      "URLを入力する欄"
    ],
    "correct": 1,
    "explanation": "progress は処理の進行状況を表します。range は利用者が数値を操作するスライダー、アドレスバーはURL入力、スクロールバーは閲覧範囲の移動です。最大値と現在値を示せる場合は適切に設定します。"
  },
  {
    "id": 8325,
    "category": "R08_3_REVIEW",
    "type": "choice",
    "topic": "UI・作業環境",
    "question": "スマートフォンで長時間の事務作業を行う際の負担軽減策は？",
    "options": [
      "必要に応じ外付け機器・作業台・休止を取り入れる",
      "携帯性が高ければ姿勢は考慮不要",
      "常に画面を最大輝度にする",
      "休止を取らず連続作業する"
    ],
    "correct": 0,
    "explanation": "小型端末は携帯性を優先するため、長時間作業には画面・入力装置・姿勢の制約があります。適切な表示環境、机や椅子、外付け入力機器、作業休止を組み合わせ、眼や身体の負担を抑えます。"
  }
];
