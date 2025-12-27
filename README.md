# 信条構成診断アプリ

10問の4択質問に答えることで、23カテゴリーにおけるあなたの信条構成を診断し、円グラフで表示するアプリです。

## 特徴

- 🎯 10問の4択質問で簡単診断
- 📊 23カテゴリーへの適合度を計算
- 📈 円グラフと詳細リストで結果を表示
- 🍎 Apple風の洗練されたUI/UXデザイン
- 📱 レスポンシブデザイン対応
- ⚡ 高速なパフォーマンス

## 技術スタック

- **Next.js 14** - React フレームワーク
- **TypeScript** - 型安全性
- **Tailwind CSS** - スタイリング
- **Recharts** - 円グラフ表示
- **Cloudflare Pages** - デプロイ先

## セットアップ

### 1. 依存関係のインストール

```bash
npm install
```

### 2. 開発サーバーの起動

```bash
npm run dev
```

ブラウザで [http://localhost:3000](http://localhost:3000) を開きます。

### 3. ビルド

```bash
npm run build
```

## Cloudflare Pagesへのデプロイ

このアプリは静的サイトとして生成されるため、Cloudflare Pages（静的ホスティング）にデプロイします。

### 事前確認

ビルドが成功し、`out/`フォルダが生成されていることを確認：

```bash
npm run build
ls -la out
# out/index.html が存在することを確認
```

### 方法1: Cloudflare Dashboard経由（推奨）

1. Cloudflare Dashboardにログイン
2. **Pages** セクションに移動
3. **Create a project** をクリック
4. **Upload assets** を選択（またはGitHubリポジトリを接続）
5. `out/`フォルダの中身をアップロード
6. プロジェクト名を設定（例: `category-app`）
7. **Deploy site** をクリック

**GitHub連携する場合のビルド設定:**
- **Build command**: `npm run build`
- **Build output directory**: `out`
- **Node.js version**: 18以上

### 方法2: Wrangler CLI経由

```bash
# Wrangler CLIのインストール（未インストールの場合）
npm install -g wrangler

# ログイン
wrangler login

# プロジェクト作成（初回のみ）
wrangler pages project create category-app

# ビルド
npm run build

# デプロイ
wrangler pages deploy out --project-name category-app
```

### 注意事項

- `wrangler deploy`（Workers用）ではなく、`wrangler pages deploy`（Pages用）を使用してください
- 静的サイトなので、WorkersではなくPagesを使用します

## プロジェクト構造

```
.
├── app/
│   ├── layout.tsx          # ルートレイアウト
│   ├── page.tsx             # メインページ
│   └── globals.css          # グローバルスタイル
├── components/
│   ├── QuizComponent.tsx    # クイズコンポーネント
│   └── ResultComponent.tsx # 結果表示コンポーネント
├── data/
│   ├── denominations.ts    # 23カテゴリーのマスターデータ
│   └── questions.ts         # 10問の質問データ
├── lib/
│   └── algorithm.ts         # 診断アルゴリズム
├── algorithm.py            # 元のアルゴリズム（参考）
└── next.config.js          # Next.js設定
```

## アルゴリズム

`algorithm.py`のロジックをTypeScriptで実装しています。

1. ユーザーの回答から、T（伝統志向）、B（聖書重視）、M（神秘主義）、S（社会貢献）の4つのスコアを計算
2. 各カテゴリーとのユークリッド距離を計算
3. 距離の逆数を重みとして使用
4. 正規化して100%になるように調整
5. 降順でソートして結果を表示

## ライセンス

このプロジェクトのライセンス情報は `LICENSE` ファイルを参照してください。
