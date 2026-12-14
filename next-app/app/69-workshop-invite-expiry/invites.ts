const startedAt = Date.now();

export const invites = [
  { code: "woodwork-live", expiresAt: startedAt + 5 * 60_000, claimedBy: null as string | null },
  { code: "woodwork-expired", expiresAt: startedAt - 1000, claimedBy: null as string | null },
];
