# キッチンAI ククル (Kitchen AI Kukuru)

日々の献立決めに伴うストレスを解消し、料理前のレシピ検索にかかる時間を短縮する料理特化型AIアシスタントアプリケーション。

## プロジェクト概要

**キッチンAI ククル**は、ChatGPTをベース技術として活用した料理特化型のAIアシスタントです。ユーザーの「入力の手間」を最小限に抑えつつ、各家庭の状況に最適化された「しっくりくる」献立を提案します。

## 主な機能

### F-01: オンボーディング（初回設定）
- 常備している調味料の選択
- 調理時間の設定（15分/30分/40分/60分）
- 人数・品数の設定
- NG食材の登録

### F-02: 食材管理
- 食材の登録（カメラ撮影/音声入力/手動入力）
- カテゴリ別の食材管理（野菜、肉・魚、乳製品、穀物、調味料、その他）
- 「使い切り」フラグによる優先消費管理

### F-03: AI献立提案
- AIキャラクター「ククル」との対話形式
- 複数の献立パターン提案
- 主菜・副菜の組み合わせ
- レシピの詳細表示
- 献立の変更リクエスト

### F-04: 買い物アシスト
- 日数指定による買い物リスト生成（3日/5日/7日）
- カテゴリ別の食材目安表示
- 定番品リスト
- チェックリスト機能

## 技術スタック

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **Icons**: Lucide React
- **Utilities**: clsx

## セットアップ

### 必要要件

- Node.js 18.0.0 以上
- npm または yarn

### インストール

```bash
# 依存関係のインストール
npm install

# 開発サーバーの起動
npm run dev
```

ブラウザで [http://localhost:3000](http://localhost:3000) を開いて確認してください。

### ビルド

```bash
# プロダクションビルド
npm run build

# プロダクションサーバーの起動
npm start
```

## プロジェクト構成

```
ccweb/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── onboarding/        # オンボーディング画面
│   │   ├── app/               # メインアプリケーション
│   │   │   ├── chat/          # AI献立提案チャット
│   │   │   ├── ingredients/   # 食材管理
│   │   │   ├── shopping/      # 買い物アシスト
│   │   │   └── settings/      # 献立条件設定
│   │   ├── globals.css        # グローバルスタイル
│   │   ├── layout.tsx         # ルートレイアウト
│   │   └── page.tsx           # ホームページ
│   ├── components/            # Reactコンポーネント
│   │   ├── ui/               # UIコンポーネント
│   │   │   ├── Button.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── Input.tsx
│   │   │   └── KukuruCharacter.tsx
│   │   └── layout/           # レイアウトコンポーネント
│   │       └── BottomNav.tsx
│   ├── store/                # Zustand Store
│   │   └── useStore.ts
│   └── types/                # TypeScript型定義
│       └── index.ts
├── public/                   # 静的ファイル
├── package.json
├── tsconfig.json
├── tailwind.config.js
└── next.config.js
```

## デザインシステム

### カラーパレット

- **Primary**: ピンク系 (#FFB6C1, #FFE4E1)
- **Accent**: ティールグリーン (#20B2AA, #7FFFD4)
- **Neutral**: グレー系 (#F5F5F5, #666666)

### UIコンポーネント

- **ボタン**: Pill Shape（角丸）デザイン
- **カード**: 角丸のカードレイアウト
- **ナビゲーション**: ボトムタブバー
- **キャラクター**: ククル（白い丸いキャラクターにコック帽）

## ライセンス

このプロジェクトはプライベートプロジェクトです。
