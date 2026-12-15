
# Serverless Cloud Portfolio

A hands-on cloud portfolio project to practice AWS, Linux, Git, GitHub Actions, and DevOps fundamentals.

## Project Overview

This project contains a personal portfolio website and a visitor counter backend. It is being developed step by step while learning cloud technologies.

## Completed Features

- Personal portfolio website using HTML and CSS.
- Website published using GitHub Pages.
- Local visitor counter backend using Node.js and Express.
- Git and GitHub version control.
- GitHub Actions workflow for automated file validation.
- Automated GitHub Pages build and deployment.

## Technologies

- HTML
- CSS
- JavaScript
- Node.js
- Express.js
- Linux
- Git and GitHub
- GitHub Actions
- AWS (learning and initial setup)
- Terraform (planned)

## Project Architecture — Planned

- Amazon S3 for static website hosting.
- Amazon CloudFront for HTTPS delivery.
- AWS Lambda for the visitor counter API.
- Amazon DynamoDB for visitor data storage.
- Terraform for infrastructure provisioning.
- Amazon CloudWatch for monitoring.

## Current Status

**In Progress**

The portfolio website and local visitor counter are working. GitHub Actions validation and GitHub Pages deployment are successful.

AWS serverless integration and Terraform infrastructure are still pending.

## Repository

https://github.com/hsvispute11-crypto/cloud-portfolio


## Infrastructure as Code (Terraform)

This project uses Terraform to define AWS infrastructure.

### Resources defined
- Amazon S3 bucket for portfolio hosting
- S3 public access blocking
- S3 server-side encryption
- Amazon DynamoDB table for visitor counting

### Validation
- Terraform formatting check
- Terraform initialization
- Terraform configuration validation
- GitHub Actions CI workflow

Note: Infrastructure is defined as code but has not yet been deployed.
