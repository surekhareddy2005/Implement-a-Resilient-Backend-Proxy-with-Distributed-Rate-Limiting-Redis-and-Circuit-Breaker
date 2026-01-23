module.exports = (rateLimiter, circuitBreaker, upstreamUrl, callUpstream) => {
  return async (req, res) => {
    const clientId = req.headers["x-client-id"] || req.ip;

    const allowed = await rateLimiter.isAllowed(clientId);
    if (!allowed) {
      return res.status(429).set("Retry-After", "5").json({
        message: "Too many requests. Please try again later."
      });
    }

    if (!circuitBreaker.allowRequest()) {
      return res.status(503).json({
        message: "Service unavailable due to upstream failure, circuit is open."
      });
    }

    try {
      const response = await callUpstream(upstreamUrl + req.url.replace("/api/data", ""));
      circuitBreaker.recordSuccess();
      res.status(response.status).json(response.data);
    } catch (err) {
      circuitBreaker.recordFailure();
      res.status(500).json({ message: "Upstream error" });
    }
  };
};
