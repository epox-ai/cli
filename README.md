# @epox-ai/cli

Run [Epox](https://www.epox.ai) on a folder of product photos from your terminal. Epox turns product photos into
studio packshots, lifestyle scenes and video for ecommerce stores, and publishes them to Shopify or WooCommerce.

```bash
npx @epox-ai/cli login --key epox_wsk_...          # a workspace API key: Settings → API Keys in app.epox.ai
npx @epox-ai/cli run ./photos --prompt "on a marble counter, soft morning light"
```

Node.js 22 or newer. The CLI talks only to the Epox MCP endpoint (`https://app.epox.ai/api/mcp`) with your key,
and only over HTTPS.

Keep the key out of your shell history: `--key` is fine once, but a script or CI job should set `EPOX_API_KEY`
from its secret store instead (`epox login` with no `--key` saves `EPOX_API_KEY`). The key is a workspace
credential: never paste it into an AI chat or commit it. Create a read-only key unless the CLI should spend credits.

## Commands

| Command                               | What it does                                                                                 | Spends credits                  |
| ------------------------------------- | -------------------------------------------------------------------------------------------- | ------------------------------- |
| `epox login --key epox_wsk_…`         | Saves the key to `~/.config/epox/config.json` (mode 0600)                                    | no                              |
| `epox status [--json]`                | Plan, spendable credits and usage this month                                                 | no                              |
| `epox import <folder>`                | Uploads the photos (after you confirm you have the rights) and creates one product per photo | no                              |
| `epox generate <folder> --prompt "…"` | Prices the run first, shows the cost, then starts it after you confirm                       | **yes**, only after you confirm |
| `epox download <folder> [--wait]`     | Downloads the finished images into `<folder>/epox-results/`                                  | no                              |
| `epox run <folder> --prompt "…"`      | import → generate → download                                                                 | as generate                     |

Options for `generate` and `run`: `--mode studio|lifestyle`, `--aspect 4:5`, `--model <id>`, `--name "My look"`,
`--yes` (skips the question, never the price check). The key can also come from `EPOX_API_KEY`.

## Safe by design

- **Never spends on a guess.** Every generation is priced with a dry run first, and starts only with the confirmation token
  that dry run returned. Retries reuse an idempotency key, so a dropped connection never bills twice.
- **Re-runs are safe.** The folder keeps `.epox/manifest.json`, so running again skips what is already done.
- **Your key goes only to Epox.** Upload and download links are fetched without it.

## Links

- Developer docs: https://docs.epox.ai/docs/developers/overview
- MCP server for AI agents: https://www.epox.ai/mcp
- Agent skills: https://www.epox.ai/.well-known/agent-skills/index.json
- Support: support@epox.ai

MIT licensed.
