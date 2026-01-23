class RateLimiter {
  constructor(redis, capacity, refillPerSec) {
    this.redis = redis;
    this.capacity = capacity;
    this.refillPerSec = refillPerSec;
  }

  async isAllowed(key) {
    const now = Date.now();

    const lua = `
local tokens = tonumber(redis.call("HGET", KEYS[1], "tokens") or ARGV[1])
local last = tonumber(redis.call("HGET", KEYS[1], "last") or ARGV[2])

local delta = math.max(0, ARGV[2] - last)
local refill = delta * ARGV[3] / 1000
tokens = math.min(ARGV[1], tokens + refill)

local allowed = tokens >= 1
if allowed then tokens = tokens - 1 end

redis.call("HSET", KEYS[1], "tokens", tokens, "last", ARGV[2])
redis.call("EXPIRE", KEYS[1], 60)

return allowed
`;

    const result = await this.redis.eval(
      lua,
      1,
      `bucket:${key}`,
      this.capacity,
      now,
      this.refillPerSec
    );

    return result === 1;
  }
}

module.exports = RateLimiter;
