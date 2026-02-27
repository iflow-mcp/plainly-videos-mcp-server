#!/usr/bin/env node

import { createApiClient } from "./axiosConfig";
import env from "./env";
import { PlainlyMcpServer } from "./server";

// Validate required environment variables
if (!env.PLAINLY_API_KEY && !process.env.SKIP_API_KEY_CHECK) {
  console.error("\nERROR: PLAINLY_API_KEY environment variable is required.\n");
  process.exit(1);
}

const apiClient = createApiClient({
  baseUrl: env.PLAINLY_API_URL,
  apiKey: env.PLAINLY_API_KEY || "test-key-for-purposes-only",
});
const server = new PlainlyMcpServer(apiClient);
await server.startStdio();
