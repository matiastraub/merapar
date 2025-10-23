import * as cdk from 'aws-cdk-lib'
import { Template } from 'aws-cdk-lib/assertions'
import { MeraparStack } from '../lib/merapar-stack'

test('Lambda Function, API Gateway, and SSM Parameter Created', () => {
  const app = new cdk.App()
  const stack = new MeraparStack(app, 'MyTestStack')
  const template = Template.fromStack(stack)

  // Check Lambda exists
  template.hasResourceProperties('AWS::Lambda::Function', {
    Runtime: 'nodejs20.x',
  })

  // Check API Gateway exists
  template.hasResource('AWS::ApiGateway::RestApi', {})

  // Check SSM Parameter exists
  template.hasResourceProperties('AWS::SSM::Parameter', {
    Type: 'String',
    Name: '/dynamic-html/content-string',
    Value: 'Hello World!',
  })

  // Check API Gateway method (GET)
  template.hasResourceProperties('AWS::ApiGateway::Method', {
    HttpMethod: 'GET',
  })
})
