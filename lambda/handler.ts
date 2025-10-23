import { SSMClient, GetParameterCommand } from '@aws-sdk/client-ssm'
import { generateHtml } from './html-template'

const client = new SSMClient({})
const PARAM_NAME = process.env.PARAM_NAME!

if (!PARAM_NAME) {
  throw new Error('Environment variable PARAM_NAME is not set')
}

export const handler = async () => {
  try {
    const command = new GetParameterCommand({ Name: PARAM_NAME })
    const response = await client.send(command)

    if (!response.Parameter?.Value) {
      throw new Error(`SSM parameter ${PARAM_NAME} has no value`)
    }

    const value = response.Parameter.Value
    console.log('Fetched value:', value)

    return {
      statusCode: 200,
      headers: { 'Content-Type': 'text/html' },
      body: generateHtml(value),
    }
  } catch (err: any) {
    console.error('Error fetching SSM parameter:', err)
    return { statusCode: 500, body: `<h1>Error</h1><p>${err.message}</p>` }
  }
}
