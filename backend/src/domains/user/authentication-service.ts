import { randomBytes } from 'node:crypto';
import { HttpError } from '../../middleware/http-error.ts';
import { hashPassword, verifyPassword } from './password.ts';
import { createAccessToken } from './token.ts';
import { publicUser } from './user.ts';
import { userRepository } from './user-repository.ts';

//unknown emails still go through password verification
const dummyPasswordHash = hashPassword(randomBytes(32).toString('hex'));

function readCredentials(body: unknown) {
  if (typeof body !== 'object' || body === null) {
    throw new HttpError(400, 'Enter a valid email address and password.');
  }

  if (!('email' in body) || !('password' in body)) {
    throw new HttpError(400, 'Enter a valid email address and password.');
  }

  const email = body.email;
  const password = body.password;
  if (typeof email !== 'string' || typeof password !== 'string') {
    throw new HttpError(400, 'Enter a valid email address and password.');
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const invalidEmail = email.length > 254 || !emailPattern.test(email.trim());
  const invalidPassword = password.length === 0 || password.length > 1024;
  if (invalidEmail || invalidPassword) {
    throw new HttpError(400, 'Enter a valid email address and password.');
  }

  //normalize the email but leave the password unchanged
  return { email: email.trim().toLowerCase(), password };
}

export async function login(body: unknown) {
  const credentials = readCredentials(body);
  const user = await userRepository.findByEmail(credentials.email);

  let passwordHash: string;
  if (user) {
    passwordHash = user.passwordHash;
  } else {
    passwordHash = await dummyPasswordHash;
  }

  const passwordMatches = await verifyPassword(passwordHash, credentials.password);
  if (!user || !passwordMatches) {
    throw new HttpError(401, 'Invalid email or password.');
  }

  const tenant = await userRepository.findTenantById(user.tenantId);
  if (!tenant) {
    throw new HttpError(401, 'Invalid email or password.');
  }

  const token = await createAccessToken(user);
  return {
    accessToken: token.accessToken,
    expiresAt: token.expiresAt,
    user: publicUser(user),
  };
}
