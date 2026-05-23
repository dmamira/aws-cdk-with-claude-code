# aws-cdk-with-claude-code

Claude Codeさんに教えてもらいながら、AWS CDKを初めて触ってみたレポです。

## やりたいこと

- S3 + Lambda + API Gateway で Hello World サーバーを建てる
- CDKとTypeScriptに慣れる
- 最終的に自分のポートフォリオサイトをここで動かしたい

## Setup

```bash
npm install
npx cdk bootstrap
npx cdk deploy
```

## 踏んだコマンドメモ

- `npx cdk init app --language typescript`
- `npm install dotenv`
- `npx cdk synth`
- `npx cdk deploy`

## 次にやること

- [ ] CloudFront を前に置く
- [ ] DynamoDB を追加
- [ ] CI/CD を GitHub Actions で
- [ ] テストを書く

## メモ

- API のレスポンスちょっと遅い気がする、後で調べる
- API が時々エラーになる、なんで？
