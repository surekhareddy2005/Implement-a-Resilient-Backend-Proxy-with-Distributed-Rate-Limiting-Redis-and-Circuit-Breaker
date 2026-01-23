# Resilient Backend Proxy Service

A production‑style backend proxy system that protects an upstream API from overload and cascading failures using:

* Distributed Rate Limiting (Redis – Token Bucket)
* Circuit Breaker Pattern (CLOSED / OPEN / HALF‑OPEN)
* Docker & Docker Compose microservices setup

This project demonstrates **real‑world fault‑tolerant backend system design**.

---

## 🚀 Features

* Proxy server built with Node.js & Express
* Mock upstream API service
* Redis‑based distributed rate limiting (atomic Lua script)
* Circuit breaker with automatic recovery
* Dockerized services
* Health checks
* Automated test script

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

* `proxy` → Main backend proxy
* `mock-api` → Simulated upstream API
* `redis` → Shared state for rate limiting

---

## 📁 Project Structure

```
resilient-proxy/
│
├── proxy-service/
│   ├── Dockerfile
│   ├── package.json
│   ├── tests/
│   │   └── test.sh
│   └── src/
│
├── mock-api/
│   ├── Dockerfile
│   ├── package.json
│   └── index.js
│
├── docker-compose.yml
├── .env.example
└── README.md
```

---

## ⚙️ Requirements

* Docker Desktop
* Docker Compose
* Windows / Linux / macOS

---

## ▶️ How to Run

From the project root directory:

```bash
docker compose up --build
```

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

## ✅ Expected Normal Output

```json
{"message":"Data from upstream","timestamp":1769062373052}
```

(Your timestamp value will be different.)

Meaning:

* Proxy forwarded request
* Rate limiter allowed it
* Circuit breaker is CLOSED
* Upstream API responded

---

## 🚦 Rate Limiting Test

Run:

```bash
for ($i=1; $i -le 10; $i++) { curl.exe http://localhost:8080/api/data }
```

### Expected Output Pattern

```json
{"message":"Data from upstream"}
{"message":"Data from upstream"}
{"message":"Data from upstream"}
{"message":"Data from upstream"}
{"message":"Data from upstream"}
{"message":"Too many requests. Please try again later."}
{"message":"Too many requests. Please try again later."}
{"message":"Too many requests. Please try again later."}
...
```

Status codes:

* First requests → `200 OK`
* Later requests → `429 Too Many Requests`

---

## 🔌 Circuit Breaker Test (Precise & Correct)

> ⚠ Important: The **rate limiter runs before the circuit breaker**.
>
> If you recently triggered rate limiting, **wait 10–15 seconds** before testing the circuit breaker so tokens can refill.

### Step 1 – Wait 10–15 seconds

This allows the Redis token bucket to refill.

---

### Step 2 – Trigger upstream failures (3 times)

```bash
curl.exe "http://localhost:8080/api/data?fail=true"
curl.exe "http://localhost:8080/api/data?fail=true"
curl.exe "http://localhost:8080/api/data?fail=true"
```

### Expected Output

```json
{"message":"Upstream error"}
```

(repeated 3 times)

This causes the circuit breaker to switch to **OPEN** state.

---

### Step 3 – Call normal endpoint

```bash
curl.exe http://localhost:8080/api/data
```

### Expected Output (when circuit is OPEN)

```json
{"message":"Service unavailable due to upstream failure, circuit is open."}
```

Status code: `503 Service Unavailable`

---

### Step 4 – Automatic Recovery Test

Wait **10 seconds** (reset timeout), then:

```bash
curl.exe http://localhost:8080/api/data
```

### Expected Output

```json
{"message":"Data from upstream","timestamp":1769062373052}
```

Meaning: Circuit breaker moved from **HALF‑OPEN → CLOSED**.

---

## 🤖 Automated Tests

Run inside another terminal:

```bash
docker compose exec proxy sh ./tests/test.sh
```

### Expected Output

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

## ✅ Project Status

**Completed and fully functional**

* Rate limiting working
* Circuit breaker working
* Docker setup working
* Manual & automated tests verified

---
