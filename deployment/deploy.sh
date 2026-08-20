#!/bin/bash
set -euo pipefail

export AWS_PAGER=""
AWS_PROFILE="dev"
AWS_REGION="ap-south-2"
EC2_INSTANCE_ID="i-0baf4f73e58afd63d"
S3_BUCKET="scoringbasket"
S3_PREFIX="ars-tailor-web"
WEB_ROOT="/var/www/ars-tailor-web"
REPO_ROOT="$(cd "$(dirname "$0")/.." && pwd)"

cd "$REPO_ROOT"
VITE_ANALYTICS_SCRIPT_URL="https://analytics.4by4softwares.com/script.js" \
VITE_ANALYTICS_WEBSITE_ID="a4f5a941-f981-4184-a9d9-fa52f44c78ff" \
  npm run build
aws s3 sync dist/ "s3://${S3_BUCKET}/${S3_PREFIX}/" \
  --delete --exclude ".DS_Store" \
  --profile "$AWS_PROFILE" --region "$AWS_REGION"

REMOTE_SCRIPT=$(cat <<EOF
set -e
mkdir -p ${WEB_ROOT}
aws s3 sync s3://${S3_BUCKET}/${S3_PREFIX}/ ${WEB_ROOT}/ --delete --region ${AWS_REGION}
aws s3 cp s3://${S3_BUCKET}/${S3_PREFIX}/index.html ${WEB_ROOT}/index.html --region ${AWS_REGION}
nginx -t
systemctl reload nginx
EOF
)

PARAMETERS=$(jq -n --arg script "$REMOTE_SCRIPT" '{commands: [$script]}')
COMMAND_ID=$(aws ssm send-command \
  --instance-ids "$EC2_INSTANCE_ID" \
  --document-name "AWS-RunShellScript" \
  --parameters "$PARAMETERS" \
  --comment "ARS Tailor static website deploy" \
  --profile "$AWS_PROFILE" --region "$AWS_REGION" \
  --query "Command.CommandId" --output text)

aws ssm wait command-executed \
  --command-id "$COMMAND_ID" --instance-id "$EC2_INSTANCE_ID" \
  --profile "$AWS_PROFILE" --region "$AWS_REGION"
aws ssm get-command-invocation \
  --command-id "$COMMAND_ID" --instance-id "$EC2_INSTANCE_ID" \
  --profile "$AWS_PROFILE" --region "$AWS_REGION" \
  --query '{Status:StatusDetails,Output:StandardOutputContent,Error:StandardErrorContent}'