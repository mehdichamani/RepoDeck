#!/usr/bin/env bash
set -euo pipefail

if ! command -v wrangler >/dev/null 2>&1; then
  echo "Wrangler CLI is not installed. Install it with: npm install -g wrangler"
  exit 1
fi

if [ -n "${CLOUDFLARE_API_TOKEN:-}" ]; then
  echo "Using CLOUDFLARE_API_TOKEN from environment."
else
  echo "No API token found; using your Wrangler login session."
fi

wrangler deploy --config wrangler.toml "$@"
