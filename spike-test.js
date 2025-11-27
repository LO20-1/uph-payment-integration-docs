import http from "k6/http";
import { sleep } from "k6";

// Read URL from the environment variable
const testUrl = __ENV.URL || "https://uph-payment.dev.qx.val.id/test/inquiry";

// Read API key from the environment variable or set it directly here
const apiKey = __ENV.API_KEY || "e78f531c-b0d6-4d03-b74d-236834d4b7c0";

export const options = {
  stages: [
    { duration: "5m", target: 2000 },
    { duration: "1m", target: 0 },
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
