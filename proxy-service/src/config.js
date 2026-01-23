require("dotenv").config();

module.exports = {
  rateLimit: {
    capacity: Number(process.env.RATE_LIMIT_CAPACITY),
    refill: Number(process.env.RATE_LIMIT_REFILL_PER_SEC)
  },
  circuitBreaker: {
    failureThreshold: Number(process.env.CB_FAILURE_THRESHOLD),
    resetTimeout: Number(process.env.CB_RESET_TIMEOUT),
    halfOpenMax: Number(process.env.CB_HALF_OPEN_MAX)
  },
  upstreamUrl: process.env.UPSTREAM_URL,
  redis: {
    host: process.env.REDIS_HOST,
    port: process.env.REDIS_PORT
  }
};
