# Production Deployment & Environment Configuration Guide

## 1. Hosting Architecture
LedgerGuard is deployed and running across modern cloud infrastructure:
* **Live Production URL**: https://ledgerguard-1.onrender.com
* **Application API**: Node.js microservice hosted on **Render, Railway, or AWS Elastic Beanstalk**.
* **Database Layer**: Managed **MongoDB Atlas (M10+)** cluster with automated replica set failover.
* **Cache & Coordination**: Managed **Redis Cloud / Upstash / AWS ElastiCache** for distributed locks.

## 2. Environment Variables Checklist

| Variable Name | Environment | Description | Example / Format |
| :--- | :--- | :--- | :--- |
| `PORT` | All | Port on which the Express server listens | `5000` |
| `NODE_ENV` | All | Runtime environment mode | `production` / `development` |
| `MONGODB_URI` | Production | Connection string to MongoDB Atlas cluster | `mongodb+srv://<user>:<pwd>@cluster.mongodb.net/ledgerguard` |
| `REDIS_URL` | Production | Connection string to Redis Cloud | `redis://default:<password>@redis-host:6379` |
| `JWT_SECRET` | Production | High-entropy secret for authentication tokens | `openssl rand -hex 64` |
| `CLIENT_URL` | Production | Allowed origin for Cross-Origin Resource Sharing | `https://app.ledgerguard.io` |

## 3. Docker Deployment Specification
```dockerfile
FROM node:20-alpine
WORKDIR /usr/src/app
COPY server/package*.json ./
RUN npm ci --only=production
COPY server/ ./
EXPOSE 5000
CMD ["node", "src/server.js"]
```

## 4. Production Health Monitoring
* Continuous container health probing via `GET /health`.
* Centralized logging avoiding exposure of passwords, tokens, or PII.
