# AWS CI/CD Pipeline (CodePipeline + CodeBuild + S3)

This project demonstrates a fully automated CI/CD pipeline for deploying a static website using AWS services.

## Architecture
- GitHub → CodePipeline → CodeBuild → S3 Static Website Hosting

## Features
- Auto-build on GitHub push
- Automated deployment to S3
- Lightweight static website build pipeline

## AWS Services Used
- S3
- CodePipeline
- CodeBuild
- IAM

## Repository Structure
my-cicd-project/
│── buildspec.yml
│── index.html
│── css/style.css
│── js/script.js
│── README.md

## How to Use
1. Upload this repo to GitHub  
2. Create an S3 bucket with static hosting  
3. Create CodeBuild project  
4. Create CodePipeline  
5. Push changes → updates website automatically
