const secret = process.env.JWT_SECRET;
if (!secret || Buffer.byteLength(secret, 'utf8') < 32) {
  throw new Error('Set JWT_SECRET to a randomly generated secret of at least 32 bytes.');
}

const lifetimeSeconds = Number(process.env.JWT_TTL_SECONDS ?? 900);
if (!Number.isInteger(lifetimeSeconds) || lifetimeSeconds < 1 || lifetimeSeconds > 86400) {
  throw new Error('JWT_TTL_SECONDS must be an integer between 1 and 86400.');
}

export const authentication = {
  key: new TextEncoder().encode(secret),
  lifetimeSeconds,
  issuer: 'service-platform-api',
  audience: 'service-platform',
};
