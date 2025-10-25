import {
  SSMClient,
  GetParameterCommand,
  GetParameterCommandOutput,
} from '@aws-sdk/client-ssm'
import { generateHtml } from './html-template'
import { ApiResponse } from './types'

const client = new SSMClient({})
const PARAM_NAME = process.env.PARAM_NAME as string

if (!PARAM_NAME) {
  throw new Error('Environment variable PARAM_NAME is not set')
}

function createHtmlResponse(status: number, body: string): ApiResponse {
  return {
    statusCode: status,
    headers: { 'Content-Type': 'text/html' },
    body,
  }
}

export const handler = async (): Promise<ApiResponse> => {
  try {
    const command: GetParameterCommand = new GetParameterCommand({
      Name: PARAM_NAME,
    })
    const response: GetParameterCommandOutput = await client.send(command)

    if (!response.Parameter?.Value) {
      throw new Error(`SSM parameter ${PARAM_NAME} has no value`)
    }

    const value = response.Parameter.Value
    return createHtmlResponse(200, generateHtml(value))
  } catch (err: unknown) {
    const errorMessage =
      err instanceof Error ? err.message : 'Unknown error occurred'
    console.error('Error fetching SSM parameter:', err)
    return createHtmlResponse(500, `<h1>Error</h1><p>${errorMessage}</p>`)
  }
}
