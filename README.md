#  Task Management Microservices Platform

An event-driven task management backend built with **Node.js, TypeScript, PostgreSQL, Neon, API Gateway, JWT authentication, RBAC, S3-compatible object storage, Apache Kafka, KafkaJS, and Docker**.

The project demonstrates a production-style microservices architecture with independent services, secure service-to-service communication, centralized authentication and authorization, file attachments, and asynchronous event-driven workflows.

##  Architecture

<img width="1408" height="768" alt="Gemini_Generated_Image_lmhlsflmhlsflmhl" src="https://github.com/user-attachments/assets/90f4d925-8a4d-4eae-b79c-08fc91fef835" />

## Features
* 🚪 API Gateway with request proxying
* 🔐 JWT authentication
* 🛡️ Role-Based Access Control (RBAC)
* 🔑 Secure service-to-service communication using gateway secrets
* 👤 Trusted user identity propagation
* 📋 Task management
* 📎 Task attachment uploads
* ☁️ S3-compatible object storage
* 🐘 PostgreSQL with Neon
* 🌿 Neon database branching
* 📨 Kafka event-driven communication
* ⚡ KafkaJS producers and consumers
* 🔄 Workflow/event history service
* 🐳 Docker-based Kafka setup
* 🛡️ Helmet, CORS, and rate limiting
* 📝 Structured logging
* ✅ Centralized error handling
* ✔️ Request validation with Zod

## Services
| Service | Port | Responsibility |
|---|---:|---|
| API Gateway | `3000` | Routing, JWT, RBAC, security |
| Auth Service | `3001` | Registration, login, users |
| Task Service | `3002` | Task management |
| Media Service | `3003` | File uploads and attachments |
| Workflow Service | `3004` | Kafka event processing |

## API Gateway

The API Gateway is the single public entry point for the application.

It handles:

* Request routing
* Reverse proxying
* JWT authentication
* RBAC authorization
* Gateway secret validation
* User identity propagation
* CORS
* Helmet
* Rate limiting
* Request logging

## Routing
/auth/*                       → Auth Service
/tasks/*                      → Task Service
/tasks/*/attachments          → Media Service
/tasks/*/workflows            → Workflow Service

## Trusted headers:

x-user-id
x-user-role
x-gateway-secret

##  Event-Driven Flow

Task and media services publish events to Kafka.
```
Task Service
     │
     │ TASK_CREATED
     ▼
   Kafka
     │
     ▼
Workflow Service
     │
     ▼
task_workflows
```

## Attachment Flow

```
Client
  ↓
API Gateway
  ↓
Media Service
  ↓
Multer
  ↓
S3-Compatible Storage
  ↓
PostgreSQL Metadata
  ↓
Kafka Event
  ↓
Workflow Service
```

## Tech Stack

* Node.js
* TypeScript
* Express.js
* PostgreSQL
* Neon
* JWT
* RBAC
* Multer
* S3-compatible storage
* Apache Kafka
* KafkaJS
* Docker
* Zod
* Helmet
* CORS
* Express Rate Limit

## What This Project Demonstrates

This project was built to understand real-world backend architecture, including:

* Microservices
* API Gateway pattern
* Authentication and authorization
* Secure internal communication
* Event-driven architecture
* Kafka producers and consumers
* File/object storage
* PostgreSQL and Neon
* Docker
* Distributed service communication

## Future Improvements

* Refresh tokens
* Notifications
* WebSockets
* Kafka retry/DLQ
* Transactional Outbox
* Distributed tracing
* Monitoring with Prometheus/Grafana
* CI/CD
* Kubernetes
