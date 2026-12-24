import type { RequestHandler } from 'express';
import { verifyAccessToken } from '../domains/user/token.ts';
import type { TokenClaims } from '../domains/user/token.ts';
import { publicUser } from '../domains/user/user.ts';
import type { UserRole } from '../domains/user/user.ts';
import { userRepository } from '../domains/user/user-repository.ts';
import { HttpError } from './http-error.ts';

export const authenticate: RequestHandler = async (request, _response, next) => {
  const authorizationHeader = request.get('authorization') ?? '';
  const match = /^Bearer ([^\s]+)$/i.exec(authorizationHeader);
  if (!match) {
    throw new HttpError(401, 'Authentication required.');
  }

  const token = match[1];
  let claims: TokenClaims;
  try {
    claims = await verifyAccessToken(token);
  } catch {
    throw new HttpError(401, 'Authentication required.');
  }

  //reload the user so role or tenant changes invalidate old tokens
  const user = await userRepository.findById(claims.userId);
  if (!user) {
    throw new HttpError(401, 'Authentication required.');
  }

  const sameTenant = user.tenantId === claims.tenantId;
  const sameRole = user.role === claims.role;
  if (!sameTenant || !sameRole) {
    throw new HttpError(401, 'Authentication required.');
  }

  const tenant = await userRepository.findTenantById(user.tenantId);
  if (!tenant) {
    throw new HttpError(403, 'Access denied.');
  }

  request.auth = publicUser(user);
  next();
};

export function requireRole(role: UserRole): RequestHandler {
  return (request, _response, next) => {
    const user = request.auth;
    if (!user) {
      throw new HttpError(401, 'Authentication required.');
    }
    if (user.role !== role) {
      throw new HttpError(403, 'Access denied.');
    }
    next();
  };
}

export const requireTenant: RequestHandler = (request, _response, next) => {
  const user = request.auth;
  if (!user) {
    throw new HttpError(401, 'Authentication required.');
  }

  const requestedTenantId = request.params['tenantId'];
  if (String(user.tenantId) !== requestedTenantId) {
    throw new HttpError(403, 'Access denied.');
  }
  next();
};
