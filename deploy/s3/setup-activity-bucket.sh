#!/usr/bin/env bash
# Creates and hardens a NEW private S3 bucket for Fluent Bit's activity logs.
#
# If the bucket ALREADY EXISTS (e.g. managed by your infra team) nothing is
# changed — its policy, encryption and lifecycle stay as they are. The script
# only checks that it is fully private and that Fluent Bit can write to it.
#
#   BUCKET=my-company-nest-api-activity-logs REGION=ap-south-1 ./deploy/s3/setup-activity-bucket.sh
#
# Optional:
#   PREFIX=activity        folder Fluent Bit writes to (= S3_ACTIVITY_PREFIX)
#   RETENTION_DAYS=365     delete logs after this many days
#   OBJECT_LOCK_DAYS=0     >0 = WORM: nobody can delete/overwrite a log for N days
#                          (compliance audits). Only works when the bucket is CREATED by this script.
#
# Needs AWS CLI v2 and an admin-level identity (NOT the Fluent Bit one).
set -euo pipefail

: "${BUCKET:?Set BUCKET}"
: "${REGION:?Set REGION}"
PREFIX="${PREFIX:-activity}"
RETENTION_DAYS="${RETENTION_DAYS:-365}"
OBJECT_LOCK_DAYS="${OBJECT_LOCK_DAYS:-0}"
HERE="$(cd "$(dirname "$0")" && pwd)"

# ─── Existing bucket: read-only checks, never modify ─────────────────────────
if aws s3api head-bucket --bucket "$BUCKET" 2>/dev/null; then
  echo "• Bucket $BUCKET already exists — NOT changing it, only checking it is private"
  ok=1
  pab=$(aws s3api get-public-access-block --bucket "$BUCKET" \
    --query 'PublicAccessBlockConfiguration.[BlockPublicAcls,IgnorePublicAcls,BlockPublicPolicy,RestrictPublicBuckets]' \
    --output text 2>/dev/null || echo "missing")
  if [ "$(echo "$pab" | tr -s '\t ' '\n' | grep -c True)" = "4" ]; then
    echo "  ✓ Block Public Access: all 4 on"
  else
    echo "  ✗ Block Public Access is not fully on ($pab)"; ok=0
  fi
  own=$(aws s3api get-bucket-ownership-controls --bucket "$BUCKET" \
    --query 'OwnershipControls.Rules[0].ObjectOwnership' --output text 2>/dev/null || echo "missing")
  [ "$own" = "BucketOwnerEnforced" ] && echo "  ✓ ACLs disabled (BucketOwnerEnforced)" \
    || { echo "  ✗ ObjectOwnership is $own (expected BucketOwnerEnforced)"; ok=0; }
  sse=$(aws s3api get-bucket-encryption --bucket "$BUCKET" \
    --query 'ServerSideEncryptionConfiguration.Rules[0].ApplyServerSideEncryptionByDefault.SSEAlgorithm' \
    --output text 2>/dev/null || echo "missing")
  echo "  • Default encryption: $sse"
  [ "$sse" = "aws:kms" ] && echo "    → SSE-KMS: give Fluent Bit kms:GenerateDataKey on the key (aws-setup-policy.json)"
  lock=$(aws s3api get-object-lock-configuration --bucket "$BUCKET" \
    --query 'ObjectLockConfiguration.ObjectLockEnabled' --output text 2>/dev/null || echo "Disabled")
  echo "  • Object Lock: $lock (Fluent Bit sends Content-MD5, so both work)"
  [ "$ok" = 1 ] && echo "✓ Bucket is private. Grant Fluent Bit s3:PutObject on arn:aws:s3:::$BUCKET/$PREFIX/*" \
    || { echo "✗ Bucket is NOT fully private — ask the bucket owner to fix the items above."; exit 1; }
  exit 0
fi

# ─── New bucket: create fully private ────────────────────────────────────────
echo "• Creating bucket $BUCKET in $REGION"
args=(--bucket "$BUCKET" --region "$REGION")
[ "$REGION" != "us-east-1" ] && args+=(--create-bucket-configuration "LocationConstraint=$REGION")
[ "$OBJECT_LOCK_DAYS" -gt 0 ] && args+=(--object-lock-enabled-for-bucket)
aws s3api create-bucket "${args[@]}" >/dev/null

echo "• Blocking all public access"
aws s3api put-public-access-block --bucket "$BUCKET" --public-access-block-configuration \
  BlockPublicAcls=true,IgnorePublicAcls=true,BlockPublicPolicy=true,RestrictPublicBuckets=true

echo "• Disabling ACLs (bucket owner owns every object)"
aws s3api put-bucket-ownership-controls --bucket "$BUCKET" \
  --ownership-controls 'Rules=[{ObjectOwnership=BucketOwnerEnforced}]'

echo "• Default encryption: SSE-S3"
aws s3api put-bucket-encryption --bucket "$BUCKET" --server-side-encryption-configuration \
  '{"Rules":[{"ApplyServerSideEncryptionByDefault":{"SSEAlgorithm":"AES256"},"BucketKeyEnabled":true}]}'

echo "• Versioning on (protects against accidental overwrite/delete)"
aws s3api put-bucket-versioning --bucket "$BUCKET" --versioning-configuration Status=Enabled

echo "• Denying non-HTTPS access"
aws s3api put-bucket-policy --bucket "$BUCKET" --policy "$(cat <<JSON
{
  "Version": "2012-10-17",
  "Statement": [{
    "Sid": "DenyInsecureTransport",
    "Effect": "Deny",
    "Principal": "*",
    "Action": "s3:*",
    "Resource": ["arn:aws:s3:::$BUCKET", "arn:aws:s3:::$BUCKET/*"],
    "Condition": { "Bool": { "aws:SecureTransport": "false" } }
  }]
}
JSON
)"

echo "• Lifecycle: Standard → Standard-IA (30d) → Glacier IR (90d) → delete (${RETENTION_DAYS}d)"
# lifecycle.json is valid JSON with the defaults (activity/, 365); swap in PREFIX / RETENTION_DAYS.
sed -e "s#\"Prefix\": \"activity/\"#\"Prefix\": \"$PREFIX/\"#" \
    -e "s#\"Expiration\": { \"Days\": 365 }#\"Expiration\": { \"Days\": $RETENTION_DAYS }#" \
    "$HERE/lifecycle.json" > /tmp/activity-lifecycle.$$.json
aws s3api put-bucket-lifecycle-configuration --bucket "$BUCKET" \
  --lifecycle-configuration "file:///tmp/activity-lifecycle.$$.json"
rm -f /tmp/activity-lifecycle.$$.json

if [ "$OBJECT_LOCK_DAYS" -gt 0 ]; then
  echo "• Object Lock: GOVERNANCE, ${OBJECT_LOCK_DAYS} days"
  aws s3api put-object-lock-configuration --bucket "$BUCKET" --object-lock-configuration \
    "{\"ObjectLockEnabled\":\"Enabled\",\"Rule\":{\"DefaultRetention\":{\"Mode\":\"GOVERNANCE\",\"Days\":$OBJECT_LOCK_DAYS}}}"
fi

echo "✓ Done. Grant Fluent Bit s3:PutObject on arn:aws:s3:::$BUCKET/$PREFIX/* (fluent-bit/aws-setup-policy.json)."
