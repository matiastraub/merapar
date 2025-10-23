#!/usr/bin/env node
import * as cdk from 'aws-cdk-lib'
import { MeraparStack } from '../lib/merapar-stack'

const app = new cdk.App()
new MeraparStack(app, 'MeraparStack', {
  env: { region: 'us-east-1' },
})
