#!/bin/bash
# Install dependencies in Claude Code cloud sessions (fresh containers have no node_modules).
set -euo pipefail
[ "${CLAUDE_CODE_REMOTE:-}" = "true" ] || exit 0
cd "${CLAUDE_PROJECT_DIR:-.}"
[ -d node_modules ] || npm ci --no-audit --no-fund
