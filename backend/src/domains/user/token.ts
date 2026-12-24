import { jwtVerify, SignJWT } from 'jose';
import { authentication } from '../../config/authentication.ts';
import { isUserRole } from './user.ts';
import type { AuthUser, UserRole } from './user.ts';

export interface TokenClaims {
  userId: number;
  tenantId: number;
  role: UserRole;
}

export async function createAccessToken(user: AuthUser) {
  const issuedAt = Math.floor(Date.now() / 1000);
  const expiresAt = issuedAt + authentication.lifetimeSeconds;
  const accessToken = await new SignJWT({ tenantId: user.tenantId, role: user.role })
    .setProtectedHeader({ alg: 'HS256', typ: 'JWT' })
    .setSubject(String(user.id))
    .setIssuedAt(issuedAt)
    .setExpirationTime(expiresAt)
    .setIssuer(authentication.issuer)
    .setAudience(authentication.audience)
    .sign(authentication.key);
  return { accessToken, expiresAt };
}

//verify the signature and expiry before using the token data
export async function verifyAccessToken(token: string): Promise<TokenClaims> {
  const { payload } = await jwtVerify(token, authentication.key, {
    algorithms: ['HS256'],
    issuer: authentication.issuer,
    audience: authentication.audience,
    typ: 'JWT',
    requiredClaims: ['sub', 'iat', 'exp', 'tenantId', 'role'],
  });

  const userId = Number(payload.sub);
  const tenantId = payload.tenantId;
  const role = payload.role;

  if (!Number.isSafeInteger(userId) || userId < 1) {
    throw new Error('Invalid token claims.');
  }
  if (typeof tenantId !== 'number' || !Number.isSafeInteger(tenantId) || tenantId < 1) {
    throw new Error('Invalid token claims.');
  }
  if (!isUserRole(role)) {
    throw new Error('Invalid token claims.');
  }

  return { userId, tenantId, role };
}
