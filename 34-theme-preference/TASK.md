# 34. Theme Preference

React · Frontend · Medium · 45 minutes

Run `pnpm dev` from the pack root and open `/34-theme-preference/`. Edit `34-theme-preference/src/App.tsx`.

## Implement

1. Support Light, Dark, and System preferences. Apply the effective theme to the preview and status through one shared provider.
2. Persist the preference using the key interview-theme and default to System for missing, invalid, or unavailable storage.
3. Subscribe to system color-scheme changes only in System mode and synchronize preference changes from other tabs. Clean up listeners on unmount.

## Check your work

- In System mode, changing the browser's simulated color scheme updates both components immediately.
- Choose Light and reload, then set Dark in another tab. Both previews become Dark.

Discuss how a preference differs from the resolved appearance, and which subscriptions need cleanup.
