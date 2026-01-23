const express = require("express");
const Redis = require("ioredis");
const config = require("./config");
const RateLimiter = require("./services/rateLimiter");
const CircuitBreaker = require("./services/circuitBreaker");
const callUpstream = require("./services/upStreamClient");
const proxyRoute = require("./routes/proxyRoutes");

const app = express();

const redis = new Redis({
  host: config.redis.host,
  port: config.redis.port
});

const rateLimiter = new RateLimiter(redis, config.rateLimit.capacity, config.rateLimit.refill);
const circuitBreaker = new CircuitBreaker(
  config.circuitBreaker.failureThreshold,
  config.circuitBreaker.resetTimeout,
  config.circuitBreaker.halfOpenMax
);

app.get("/health", (req, res) => res.json({ status: "ok" }));

app.get("/api/data", proxyRoute(rateLimiter, circuitBreaker, config.upstreamUrl, callUpstream));

app.listen(8080, () => {
  console.log("Proxy service running on port 8080");
});
