# g-trusted-mcp

MCP server for the **Correctover G-Trusted Data Center** — real-world MCP security intelligence as metered data.

## What it exposes

- **`datacenter_stats`** — 42,163-server MCP census totals, verdict corpus size, dataset references
- **`latest_verdicts`** — today's verdict batch (frozen, freshness-checked, daily)
- **`census_snapshot`** — sample rows from the 42,163-server MCP registry census (optional category / text filter / limit 1-20; snapshot SHA-pinned, registration no. 202611240000004)

## Which tools need a key

- No key needed: `datacenter_stats`, `latest_verdicts`.
- Needs a key: `census_snapshot` (set `GTRUSTED_API_KEY`; without it the call returns an error). Free self-serve key: 100 calls/day. Key requests: `POST /v1/factory/key`.

## Data basis

Every product-layer record ships with a real reproducible PoC. Dataset registration: Shanghai IP Office 202611240000004. Related spec: draft-correctover-ccs (individual submission, not an RFC or IETF endorsement).

## Usage

```json
{ "mcpServers": { "g-trusted": { "command": "npx", "args": ["-y", "g-trusted-mcp"] } } }
```

## Data subscription

Subscribe via the data center API (`POST /v1/factory/key`). Commercial terms provided 1:1.

Guigui Wang | Correctover — AI Agent 行为的独立可核验判定数据
