import http from "k6/http";
import { sleep } from "k6";

// Read URL and API key from the environment variables or set defaults
const testUrl = __ENV.URL || "https://uph-payment.dev.qx.val.id/test/inquiry";
const apiKey = __ENV.API_KEY || "e78f531c-b0d6-4d03-b74d-236834d4b7c0";

export const options = {
  stages: [
    { duration: "10m", target: 200 }, // ramp-up to 200 users over 10 minutes
    { duration: "30m", target: 200 }, // stay at 200 users for 30 minutes
    { duration: "5m", target: 0 }, // ramp-down to 0 users over 5 minutes
  ],
};

export default () => {
  const params = {
    headers: {
      "x-api-key": apiKey,
    },
  };

  const urlRes = http.get(testUrl, params);
  sleep(1);

  // MORE STEPS
  // Step1
  // Step2
  // etc.
};
