import { StackProps } from 'aws-cdk-lib'

/**
 * Although not strictly necessary for a simple stack, it's a good practice to keep.
 * If the project grows with multiple stacks or constructs,
 * having a dedicated /types folder keeps the stack definitions clean and easy to read.
 *
 */

export interface MeraparStackProps extends StackProps {
  readonly parameterName?: string
  readonly lambdaEnvironment?: Record<string, string>
}
