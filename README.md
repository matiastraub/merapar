# Dynamic HTML Page using AWS CDK

This project demonstrates a **serverless HTML page** with a dynamic string that can be updated **without redeploying**. Built with **AWS CDK**, **Lambda**, **API Gateway**, and **SSM Parameter Store**.

---

## Project Structure

```
dynamic-html-aws/
├─ bin/
│  └─ merapar.ts           # CDK entry point
├─ lambda/
│  ├─ handler.ts           # Lambda handler
│  └─ html-template.ts     # Optional HTML template helper
├─ lib/
│  └─ merapar-stack.ts     # CDK stack definition
├─ test/
│  └─ merapar.test.ts      # CDK unit tests
├─ .gitignore
├─ cdk.json                # CDK project config
├─ jest.config.js
├─ package.json
├─ package-lock.json
├─ README.md               # Documentation & deployment guide
└─ tsconfig.json

```

# Steps

1. Clone repository:

```
git clone https://github.com/matiastraub/merapar.git
cd dynamic-html-aws
```

2. Install dependencies:

```
npm install
```

3. Bootstrap your AWS environment (if not done yet):

```
cdk bootstrap aws://ACCOUNT_ID/REGION

```

4. Deploy the stack:

```
npm run deploy

```

# Update the Dynamic String

\*Only users with permission can run this command.

```
aws ssm put-parameter \
  --name "/dynamic-html/content-string" \
  --value "New Dynamic String" \
  --overwrite
```

# CDK Test Example

Located in test/merapar.test.ts. Verifies:

Lambda function exists

API Gateway REST API exists

SSM parameter exists

GET method exists

# Future Enhancements

TTL-based cache for automatic refresh

CloudFront for global caching

IAM policies / API authentication

Multi-environment support (dev/staging/prod)

Styled HTML page / React frontend

# Scripts

```
# Deploy stack
npm run deploy

# Destroy stack
npm run destroy

# Run tests
npm run test

# Generate PDF documentation
npm run pdf

```
