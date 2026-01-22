
# Resilient Backend Proxy Service

A production-style backend proxy service designed to protect an upstream API from overload and cascading failures using:

- Distributed Rate Limiting (Redis – Token Bucket)
- Circuit Breaker Pattern (CLOSED / OPEN / HALF-OPEN)
- Docker & Docker Compose microservices setup

This project demonstrates real-world fault-tolerant backend system design.

---

## 🚀 Features

- Proxy server built with Node.js & Express
- Mock upstream API service
- Redis-based distributed rate limiting (atomic Lua script)
- Circuit breaker with automatic recovery
- Dockerized services
- Health checks
- Automated test script

---

## 🏗 Architecture

```

Client
|
v
Proxy Service (Node.js)
|
|-- Rate Limiter (Redis)
|-- Circuit Breaker
|
v
Mock Upstream API

```

Services:

- `proxy` → Main backend proxy
- `mock-api` → Simulated upstream API
- `redis` → Shared state for rate limiting

---

## 📁 Project Structure

```

resilient-proxy/
│
├── proxy-service/
│   ├── Dockerfile
│   ├── package.json
│   └── src/
│
├── mock-api/
│   ├── Dockerfile
│   ├── package.json
│   └── index.js
│
├── tests/
│   └── test.sh
│
├── docker-compose.yml
├── .env.example
└── README.md

````

---

## ⚙️ Requirements

- Docker Desktop
- Docker Compose
- Windows / Linux / macOS

---

## ▶️ How to Run

From the project root directory:

```bash
docker compose up --build
````

Wait until you see:

```
Mock API running on port 8081
Proxy service running on port 8080
```

---

## 🧪 API Endpoints

### Health Check

```
GET /health
```

### Proxy Endpoint

```
GET /api/data
```

Example:

```bash
curl.exe http://localhost:8080/api/data
```

---

## 🚦 Rate Limiting Test

```bash
for ($i=1; $i -le 10; $i++) { curl.exe http://localhost:8080/api/data }
```

Expected:

* First few → 200 OK
* Later → 429 Too Many Requests

---

## 🔌 Circuit Breaker Test

Trigger failures:

```bash
curl.exe "http://localhost:8080/api/data?fail=true"
curl.exe "http://localhost:8080/api/data?fail=true"
curl.exe "http://localhost:8080/api/data?fail=true"
```

Then:

```bash
curl.exe http://localhost:8080/api/data
```

Expected:

```
503 Service Unavailable
```

Circuit will auto-recover after 10 seconds.

---

## 🤖 Automated Tests

```bash
docker compose exec proxy ./tests/test.sh
```

Expected output:

```
Rate limit OK
Circuit breaker OK
All tests passed!
```

---

## 🛑 Stop Services

```bash
Ctrl + C
docker compose down
```

---

## 🧠 Concepts Implemented

* Token Bucket Algorithm
* Distributed rate limiting using Redis
* Circuit Breaker state machine
* Fault isolation
* Graceful degradation
* Containerized microservices

---

## 💼 Use Cases

* Backend system design practice
* Interview project
* Learning distributed systems
* API protection layer

---

## 📜 License

MIT (Free to use and modify)

---

## ✨ Author

Built as a backend engineering learning project.

---


