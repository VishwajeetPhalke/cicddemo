#!/usr/bin/env node
import * as cdk from 'aws-cdk-lib/core';
import { DemocicdStack } from '../lib/democicd-stack';

const app = new cdk.App();
new DemocicdStack(app, 'DemocicdStack', {

  env: { account: '498606688600', region: 'ap-south-1' },

  /* For more information, see https://docs.aws.amazon.com/cdk/latest/guide/environments.html */
});
