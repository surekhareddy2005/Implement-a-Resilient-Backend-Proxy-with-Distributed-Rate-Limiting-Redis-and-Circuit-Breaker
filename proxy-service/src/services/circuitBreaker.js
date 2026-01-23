const STATES = {
  CLOSED: "CLOSED",
  OPEN: "OPEN",
  HALF_OPEN: "HALF_OPEN"
};

class CircuitBreaker {
  constructor(failureThreshold, resetTimeout, halfOpenMax) {
    this.failureThreshold = failureThreshold;
    this.resetTimeout = resetTimeout * 1000;
    this.halfOpenMax = halfOpenMax;

    this.state = STATES.CLOSED;
    this.failures = 0;
    this.lastFailure = 0;
    this.halfOpenRequests = 0;
  }

  allowRequest() {
    if (this.state === STATES.OPEN) {
      if (Date.now() - this.lastFailure > this.resetTimeout) {
        this.state = STATES.HALF_OPEN;
        this.halfOpenRequests = 0;
        return true;
      }
      return false;
    }

    if (this.state === STATES.HALF_OPEN) {
      return this.halfOpenRequests++ < this.halfOpenMax;
    }

    return true;
  }

  recordSuccess() {
    this.failures = 0;
    this.state = STATES.CLOSED;
  }

  recordFailure() {
    this.failures++;
    this.lastFailure = Date.now();

    if (this.failures >= this.failureThreshold) {
      this.state = STATES.OPEN;
    }
  }

  getState() {
    return this.state;
  }
}

module.exports = CircuitBreaker;
