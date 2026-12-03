---
title: Choosing AWS Services for a Small Team
date: 2025-09-03
author: Suroj Dangol
excerpt: A practical guide to picking the right AWS services for a small team building a web application—EC2 versus ECS, RDS versus DynamoDB, and which managed services actually save time.
tags: ['AWS', 'Cloud', 'DevOps', 'Infrastructure']
image: /images/card-design.webp
readingTime: 6
---
Small teams often over-invest in cloud complexity. Every AWS service looks powerful in documentation, but few are necessary in the first year. This note covers what I've learned deploying applications like Uffride and Domain Management through AWS.

## EC2 vs ECS vs App Runner—pick one path

- **EC2** gives full control and lowest unit cost when you understand sizing and auto-scaling. It pays off for long-running Spring Boot services with steady traffic.
- **ECS (Fargate)** removes server management but introduces task definitions, service configs, and networking concepts that slow small teams down.
- **App Runner** abstracts both away and deploys directly from a container image or GitHub repo. It's worth trying first for prototypes; migrate to ECS only if you hit scaling or cost limits.

A reasonable default for a new SaaS in its first year: App Runner or EC2, depending on whether you want to manage capacity yourself.

## RDS is usually the right default database choice

Relational data with transactions—user accounts, billing records, inventory—belongs in RDS. PostgreSQL offers the richest feature set among the supported engines and integrates cleanly with Spring Boot via Hibernate.

DynamoDB shines for low-latency key-value lookups or event ingestion pipelines, but it demands a different data modeling mindset. Switching from DynamoDB back to relational after you've built queries against it is painful; pick carefully at the start.

## Managed services that genuinely save time

- **Route 53** for DNS—it is reliable and cheap, and integrating it with Certificate Manager avoids manual renewal headaches.
- **CloudWatch Logs Insights** for debugging—shipping structured logs to CloudWatch and querying them directly prevents ssh-ing into containers during incidents.
- **Systems Manager Parameter Store** for secrets—keeping database passwords and API keys out of environment variables and source code reduces credential leak risk.

Services like Lambda, Step Functions, or EventBridge are valuable later, but they add conceptual overhead that small teams rarely need upfront.

## Cost visibility to expect

Running a small Spring Boot application on a single t3.medium EC2 instance with an r6g.small PostgreSQL companion typically stays under $80/month at modest traffic levels. Adding managed logging and monitoring increases that by roughly $20–$40. Knowing these baselines prevents surprise invoices during growth phases.
