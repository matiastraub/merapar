import {
  Stack,
  StackProps,
  aws_ssm,
  aws_lambda_nodejs,
  aws_lambda,
  aws_apigateway,
  CfnOutput,
} from 'aws-cdk-lib'
import { Construct } from 'constructs'
import { MeraparStackProps } from './types/merapar-stack-props'

export class MeraparStack extends Stack {
  constructor(scope: Construct, id: string, props?: MeraparStackProps) {
    super(scope, id, props)

    // SSM Parameter to store dynamic string
    const param = new aws_ssm.StringParameter(this, 'DynamicString', {
      parameterName: props?.parameterName ?? '/dynamic-html/content-string',
      stringValue: 'Hello World!',
    })

    const lambdaFunction = new aws_lambda_nodejs.NodejsFunction(
      this,
      'LambdaFunction',
      {
        entry: 'lambda/handler.ts',
        handler: 'handler',
        runtime: aws_lambda.Runtime.NODEJS_20_X,
        environment: { PARAM_NAME: param.parameterName },
        bundling: {
          minify: true,
          sourceMap: true,
          externalModules: ['@aws-sdk/*'], // Use the 'aws-sdk' available in the Lambda runtime
        },
      }
    )

    // Allow Lambda to read parameter
    param.grantRead(lambdaFunction)

    // API Gateway
    const api = new aws_apigateway.LambdaRestApi(this, 'WebPageApi', {
      handler: lambdaFunction,
      proxy: false,
    })

    api.root.addMethod('GET')

    // Outputs
    new CfnOutput(this, 'WebPageURL', {
      value: api.url ?? 'Error',
      description: 'Open this URL to view the page',
      exportName: 'WebPageURL', //optional for cross-stack references
    })
    new CfnOutput(this, 'UpdateCommand', {
      value: `aws ssm put-parameter --name "${param.parameterName}" --value "New Text" --overwrite`,
      description: 'Command to update webpage content',
    })
  }
}
