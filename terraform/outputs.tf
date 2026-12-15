output "s3_bucket_name" {
  description = "Name of the portfolio S3 bucket"
  value       = aws_s3_bucket.portfolio.bucket
}

output "s3_bucket_arn" {
  description = "ARN of the portfolio S3 bucket"
  value       = aws_s3_bucket.portfolio.arn
}