# PromGra Project 🚀

End-to-End Application Monitoring using Prometheus and Grafana.

## Overview
This project demonstrates monitoring a Node.js application with:
- Prometheus (metrics collection)
- Grafana (dashboard visualization)

## Architecture
App → Prometheus → Grafana

## Tech Stack
- Node.js
- Prometheus
- Grafana
- Docker / Docker Compose

## Getting Started

Clone the repo:

```bash
git clone https://github.com/Adeyinka081/app-monitoring.git
cd promgra-project
docker-compose up --build
Access Services
Service	URL
App	http://localhost:3000

Prometheus	http://localhost:9090

Grafana	http://localhost:3002
Metrics & Dashboard
http_requests_total — total HTTP requests
rate(http_requests_total[1m]) — request rate per minute
CPU / Memory metrics (default Node.js metrics)

Grafana dashboards update in real-time as traffic hits the app.