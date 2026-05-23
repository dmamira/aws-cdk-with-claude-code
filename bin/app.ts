#!/usr/bin/env node
import 'source-map-support/register';
import * as cdk from 'aws-cdk-lib';
import * as dotenv from 'dotenv';
import { AwsCdkWithClaudeCodeStack } from '../lib/aws-cdk-with-claude-code-stack';

// .envを読み込む（Claude Codeさんに教えてもらった）
dotenv.config();

const app = new cdk.App();
new AwsCdkWithClaudeCodeStack(app, 'AwsCdkWithClaudeCodeStack', {
  env: {
    account: process.env.AWS_ACCOUNT_ID,
    region: process.env.AWS_REGION || 'ap-northeast-1',
  },
});
