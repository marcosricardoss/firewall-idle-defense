---
name: update-version
description: Update the local Firewall Idle Defense version and validate the itch.io ZIP when the user requests a game version bump.
---
Invoke the version project agent defined in .codex/agents/version.toml. Pass the full request, including patch, minor, major, or the requested version. Wait for completion and report the result. If the agent is unavailable, read developer_instructions from that file and perform the procedure directly, exactly once.
