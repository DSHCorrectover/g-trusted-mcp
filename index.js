#!/usr/bin/env node
// G-Trusted Data Center MCP server (stdio). Read-only, public endpoints only.
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const BASE = process.env.GTRUSTED_API_BASE || "https://correctover-api.pages.dev";
const server = new McpServer({ name: "g-trusted-mcp", version: "0.1.0" });

async function jget(path) {
  const r = await fetch(BASE + path, { headers: { "User-Agent": "g-trusted-mcp" } });
  if (!r.ok) throw new Error(`API ${r.status}`);
  return r.json();
}

server.tool("datacenter_stats", "Overview of the G-Trusted Data Center: 42,163-server MCP census totals, verdict corpus size, and dataset references.", {}, async () => {
  const d = await jget("/v1/factory/stats");
  return { content: [{ type: "text", text: JSON.stringify(d, null, 2) }] };
});

server.tool("latest_verdicts", "Today's verdict batch from the verdict factory (frozen batches, freshness-checked). Use for daily security-intelligence digestion.", { limit: z.number().int().min(1).max(100).default(20) }, async ({ limit }) => {
  const d = await jget("/v1/factory/verdicts");
  const entries = (d.entries || []).slice(0, limit);
  return { content: [{ type: "text", text: JSON.stringify({ batch_id: d.batch_id, updated_at: d.updated_at, count: entries.length, entries }, null, 2) }] };
});

server.tool("census_snapshot", "Frozen MCP registry census snapshot metadata (batches, SHA-256 pins, registration no. 202611240000004).", {}, async () => {
  const d = await jget("/v1/factory/census");
  return { content: [{ type: "text", text: JSON.stringify(d, null, 2) }] };
});

const transport = new StdioServerTransport();
await server.connect(transport);
