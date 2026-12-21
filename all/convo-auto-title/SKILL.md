---
name: convo-auto-title
description: >-
  Install and wire up a harness-agnostic conversation auto-title hook across
  Antigravity, Claude Code, and Codex. Keeps sidebar titles clear and up to
  date on checkpoint turns (2, 5, 10, then every 10) with zero extra API keys
  or background models, while locking out automatically if the user manually
  renames a chat.
---

# Conversation Auto-Title (`convo-auto-title`)

Keep conversation titles accurate as chats grow or pivot, without paying for a separate titler model.

## Source Script

Install or copy [`auto_title.py`](https://raw.githubusercontent.com/iice257/convo-auto-title/main/auto_title.py) (zero external dependencies, Python 3.10+ stdlib only) to a stable location on the machine, for example:
- Windows: `~/bin/auto_title.py` (or `~/.local/bin/auto_title.py`)
- macOS / Linux: `~/.local/bin/auto_title.py`

## How It Works

- **Checkpoints:** Runs on turns `2, 5, 10`, then every `10` turns (`20, 30, ...`). Pre-existing chats with `turn_count >= 2` catch up on their next turn.
- **Conservative:** Never churns titles that are already clear and accurate. Only fixes vague, ambiguous, generic, or pivoted titles using a plain 3–7 word phrase.
- **Zero extra API calls:** Piggybacks on the active turn via a hidden `<!-- convo-title: ... -->` HTML comment (Claude Code / Codex) or a lightweight shell bridge (`--agv-check` / `--agv-set` in Antigravity).
- **Manual-rename lock:** Snapshots the initial built-in turn-1 title as a baseline (`expected_title`). If the user renames the chat externally later, it locks out permanently for that conversation.
- **Subagent skip:** Ignores child/subagent conversations.

## Harness Setup

Detect which harness(es) are installed on the machine and wire the matching hook(s) to the installed `<script_path>`.

### 1. Antigravity
Create a local plugin under `~/.gemini/config/plugins/auto-title/`:
- `plugin.json`:
  ```json
  {
    "name": "auto-title",
    "displayName": "Auto Title",
    "description": "Keeps conversation titles clear and accurate on checkpoint turns without extra API calls.",
    "version": "1.0.0"
  }
  ```
- `hooks.json`:
  ```json
  {
    "auto-title": {
      "PreInvocation": [
        { "type": "command", "command": "python <script_path> --harness antigravity", "timeout": 10 }
      ],
      "Stop": [
        { "type": "command", "command": "python <script_path> --harness antigravity", "timeout": 10 }
      ]
    }
  }
  ```
  (Note: `auto_title.py` automatically normalizes `localhost:` to `127.0.0.1:` on Windows and bridges RPC calls via `--agv-check` / `--agv-set` when hook subprocesses don't receive `ANTIGRAVITY_LS_ADDRESS`.)

### 2. Claude Code
Merge into `~/.claude/settings.json` under `hooks`:
```json
{
  "hooks": {
    "UserPromptSubmit": [
      {
        "hooks": [
          { "type": "command", "command": "python <script_path> --harness claude", "timeout": 10 }
        ]
      }
    ],
    "Stop": [
      {
        "hooks": [
          { "type": "command", "command": "python <script_path> --harness claude", "timeout": 10 }
        ]
      }
    ]
  }
}
```

### 3. Codex
Wire `python <script_path> --harness codex` into Codex's `UserPromptSubmit` and `Stop` hooks (the Codex adapter reads/updates `~/.codex/session_index.jsonl` and `state_*.sqlite` `threads.title` / `threads.name`).

## Verification

Confirm Python 3 can execute `<script_path> --help`, validate the modified JSON config file(s), and verify no duplicate hooks were created.
