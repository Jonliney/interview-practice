# 89. Atomic Settings Update

Node.js · Backend · Medium · 45 minutes

From the pack root, run `node 89-atomic-settings-update/src/report.ts 89-atomic-settings-update/fixtures/settings.json light`.

## Implement

1. Read the JSON settings, validate the requested theme (light, dark, or system), and return a preview preserving every unrelated field.
2. Only with a --write flag, write to a temporary sibling and atomically rename it over the original. Preserve readable JSON and end the file with a newline.
3. If an error occurs before rename, leave the original unchanged and clean up the temporary file. Use a disposable copy of the fixture for write checks.

## Check your work

- The documented command previews theme light while the original file still says system.
- On a temporary copy, run with --write and confirm unrelated fields survive. An invalid theme leaves the copy byte-for-byte unchanged.

Discuss why the temporary file must share a filesystem with the destination.
