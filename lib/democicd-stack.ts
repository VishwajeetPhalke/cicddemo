import * as cdk from 'aws-cdk-lib/core';
import { Construct } from 'constructs';
// import * as sqs from 'aws-cdk-lib/aws-sqs';
import { CodePipeline,CodePipelineSource,ShellStep } from 'aws-cdk-lib/pipelines';

export class DemocicdStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    // The code that defines your stack goes here

    // example resource
    // const queue = new sqs.Queue(this, 'DemocicdQueue', {
    //   visibilityTimeout: cdk.Duration.seconds(300)
    // });



        //creating the pipeline
    const cicidpipeline = new CodePipeline(this,'demopipeline',{
      synth: new ShellStep('Synth', {
      input: CodePipelineSource.gitHub('VishwajeetPhalke/cicddemo', 'main'),
    commands: ['npm ci', 'npm run build', 'npx cdk synth'],
  }),
    })
  }
}
