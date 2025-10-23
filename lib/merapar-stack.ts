import * as cdk from 'aws-cdk-lib'
import { NodejsFunction } from 'aws-cdk-lib/aws-lambda-nodejs'
import { Construct } from 'constructs'
import * as ssm from 'aws-cdk-lib/aws-ssm'
import * as apigateway from 'aws-cdk-lib/aws-apigateway'

export class MeraparStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props)

    // SSM Parameter to store dynamic string
    const param = new ssm.StringParameter(this, 'DynamicString', {
      parameterName: '/dynamic-html/content-string',
      stringValue: 'Hello World!',
    })

    const lambdaFunction = new NodejsFunction(this, 'MyLambdaFunction', {
      entry: 'lambda/handler.ts',
      handler: 'handler',
      runtime: cdk.aws_lambda.Runtime.NODEJS_20_X,
      environment: { PARAM_NAME: param.parameterName },
      bundling: {
        minify: true,
        sourceMap: true,
        externalModules: ['aws-sdk'], // Use the 'aws-sdk' available in the Lambda runtime
      },
    })

    // Allow Lambda to read parameter
    param.grantRead(lambdaFunction)

    // API Gateway
    const api = new apigateway.LambdaRestApi(this, 'WebPageApi', {
      handler: lambdaFunction,
      proxy: false,
    })

    api.root.addMethod('GET')

    // Outputs
    new cdk.CfnOutput(this, 'WebPageURL', {
      value: api.url ?? 'Error',
      description: 'Open this URL to view the page',
    })
    new cdk.CfnOutput(this, 'UpdateCommand', {
      value: `aws ssm put-parameter --name "${param.parameterName}" --value "New Text" --overwrite`,
      description: 'Command to update webpage content',
    })
  }
}
