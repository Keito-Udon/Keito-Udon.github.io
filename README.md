# Keito Udon Portfolio

新卒SE職の選考に向けたポートフォリオサイトです．
公開先：https://keito-udon.github.io

## 構成

| パス | 内容 |
|---|---|
| `src/pages/` | 各ページ（Top，About，Skills，Works，Log）．`_`で始まるファイルは公開されない |
| `src/content/works/` | 制作物．Markdownを1つ足すとWorksに載る |
| `src/content/log/` | 学習・開発記録．日付付きのMarkdownを足す |
| `src/content.config.ts` | 制作物と記録の項目（frontmatter）の定義 |
| `.github/workflows/deploy.yml` | mainへのpushでGitHub Pagesへ公開する |
| `TODO.md` | 本人が記入する項目 |

## 制作物の追加方法

`src/content/works/<id>.md`を作り，次のfrontmatterを書く．本文には，背景と課題，使用技術と選定理由，詰まった点と解決，今後の改善を書く．

```yaml
---
title: 制作物の名前
summary: 1〜2文の説明
status: 公開中   # 公開中／運用中／開発中／企画中
category: Webアプリ
tech: [TypeScript, Next.js]   # Skillsページと同じ表記にすると自動でひも付く
repo: https://github.com/Keito-Udon/<repo>
order: 5   # 一覧での並び順
draft: true   # 任意．載せずに残しておく場合
---
```

## 開発

Node.js 22.23.4以上が必要（`.nvmrc`では24を指定）．

```bash
nvm use
npm install
npm run dev     # http://localhost:4321
npm run build   # dist/ に出力
```

## 技術

- [Astro](https://docs.astro.build/)（静的サイト生成，Content Collections）
- [GitHub Pages](https://docs.github.com/ja/pages)（公開）
