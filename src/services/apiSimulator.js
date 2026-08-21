/**
 * Simulates a real backend call: artificial latency + occasional errors.
 * Every "service" in this app funnels through here instead of fetch(),
 * so swapping in a real API later only means changing this one file.
 */
export function simulateRequest(payloadFactory, { minMs = 300, maxMs = 800, errorRate = 0 } = {}) {
  const delay = Math.floor(minMs + Math.random() * (maxMs - minMs));
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (errorRate > 0 && Math.random() < errorRate) {
        reject(new Error("Simulated network error: request failed. Please retry."));
        return;
      }
      try {
        resolve(payloadFactory());
      } catch (err) {
        reject(err);
      }
    }, delay);
  });
}
