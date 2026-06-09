# dokusho-report

@react-pdf/renderer を試すプロジェクト。年間読書レポートをWeb UIとPDFの両方で表示する。

![PDF出力例](docs/screenshot.avif)

## 構成

- 共通hooks (`useReadingReport`) でフィルター・集計ロジックを管理
- Web UI (HTML/CSS) でインタラクティブに操作
- PDF出力 (@react-pdf/renderer) でレポートを生成・ダウンロード

## 開発

```sh
pnpm install
pnpm dev
```
