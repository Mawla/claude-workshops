#!/usr/bin/env bash
# PreToolUse hook for Claude Code's Bash tool.
# Reads the JSON tool-call payload from stdin, pulls out .tool_input.command,
# and exits 2 (hard block) if the command appears to contain or expose a secret.
#
# Hook config lives in .claude/settings.json under hooks.PreToolUse[].
set -euo pipefail

payload=$(cat)

if command -v jq >/dev/null 2>&1; then
  cmd=$(printf '%s' "$payload" | jq -r '.tool_input.command // empty')
else
  cmd=$(printf '%s' "$payload" | sed -n 's/.*"command":[[:space:]]*"\([^"]*\)".*/\1/p')
fi

[ -z "$cmd" ] && exit 0

patterns=(
  'AKIA[0-9A-Z]{16}'
  'ghp_[A-Za-z0-9]{36}'
  'github_pat_[A-Za-z0-9_]{82}'
  'sk-[A-Za-z0-9]{48}'
  'sk-ant-[A-Za-z0-9_-]{50,}'
  'xox[abprs]-[A-Za-z0-9-]{10,}'
  'cat[[:space:]]+[^|;&]*\.env'
)

for p in "${patterns[@]}"; do
  if printf '%s' "$cmd" | grep -E -q "$p"; then
    printf 'blocked: command matched secret pattern (%s)\n' "$p" >&2
    exit 2
  fi
done

exit 0
