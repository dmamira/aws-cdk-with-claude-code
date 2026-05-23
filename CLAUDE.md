# Notes for Claude Code

This is my first AWS CDK project. Please be patient with me.

## Project context

- Stack: S3 + Lambda + API Gateway
- Language: TypeScript (CDK v2)
- Region: ap-northeast-1 (Tokyo)
- Account: see `.env`

## When making changes

- Always run `npx cdk synth` first to check there's no error
- Use `npx cdk diff` before `cdk deploy`
- Commit each feature separately so I can review

## TODO

- [ ] テストを書く（jestの設定がまだ）
- [ ] CloudFront を追加
- [ ] DynamoDB を追加
