<img width="1910" height="980" alt="Screenshot 2025-12-10 190800" src="https://github.com/user-attachments/assets/596fe0ba-b06f-498f-9e88-9503e54ad757" /># AWS CI/CD Pipeline (CodePipeline + CodeBuild + S3)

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

## Images
<img width="1541" height="774" alt="Screenshot 2025-12-10 190216" src="https://github.com/user-attachments/assets/7c1d04b6-e7cc-4264-aaca-eff271566437" />
<img width="1907" height="878" alt="Screenshot 2025-12-10 191401" src="https://github.com/user-attachments/assets/c3822671-95d4-45f2-b564-1fa4d0f50607" />
<img width="1910" height="980" alt="Screenshot 2025-12-10 190800" src="https://github.com/user-attachments/assets/29ee1570-d9d6-42b1-932a-247382c6b1b9" />
<img width="1916" height="829" alt="Screenshot 2025-12-10 190941" src="https://github.com/user-attachments/assets/fc9e46ff-2d89-47d7-a774-233a439d9f5f" />



