import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { HttpError } from '../../middleware/http-error.ts';
import { isUserRole } from './user.ts';
import type { StoredUser, Tenant } from './user.ts';
import type { UserRepository } from './user-repository.ts';

const backendDirectory = fileURLToPath(new URL('../../../', import.meta.url));
export const authDataFile = resolve(backendDirectory, process.env.AUTH_DATA_FILE ?? '.local/auth.json');

interface AuthData {
  tenants: Tenant[];
  users: StoredUser[];
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function isId(value: unknown): value is number {
  return typeof value === 'number' && Number.isSafeInteger(value) && value > 0;
}

function isTenant(value: unknown): value is Tenant {
  if (!isRecord(value)) {
    return false;
  }

  return isId(value.id) && typeof value.name === 'string';
}

function isUser(value: unknown): value is StoredUser {
  if (!isRecord(value)) {
    return false;
  }
  if (!isId(value.id) || !isId(value.tenantId)) {
    return false;
  }
  if (typeof value.name !== 'string' || typeof value.email !== 'string') {
    return false;
  }
  if (typeof value.passwordHash !== 'string' || !value.passwordHash.startsWith('$argon2id$')) {
    return false;
  }

  return isUserRole(value.role);
}

//validate the local data before using it for authentication
async function readData(): Promise<AuthData> {
  try {
    const fileContent = await readFile(authDataFile, 'utf8');
    const data: unknown = JSON.parse(fileContent);

    if (!isRecord(data)) {
      throw new Error('Invalid authentication data.');
    }
    if (!Array.isArray(data.tenants) || !data.tenants.every(isTenant)) {
      throw new Error('Invalid authentication data.');
    }
    if (!Array.isArray(data.users) || !data.users.every(isUser)) {
      throw new Error('Invalid authentication data.');
    }

    const users = data.users;
    const tenants = data.tenants;

    const userIds = new Set<number>();
    const emails = new Set<string>();
    for (const user of users) {
      const email = user.email.trim().toLowerCase();
      if (userIds.has(user.id) || emails.has(email)) {
        throw new Error('Duplicate authentication data.');
      }
      userIds.add(user.id);
      emails.add(email);
    }

    const tenantIds = new Set<number>();
    for (const tenant of tenants) {
      if (tenantIds.has(tenant.id)) {
        throw new Error('Duplicate authentication data.');
      }
      tenantIds.add(tenant.id);
    }

    return { users, tenants };
  } catch {
    throw new HttpError(503, 'Authentication is temporarily unavailable.');
  }
}

export const jsonUserRepository: UserRepository = {
  async findByEmail(email) {
    const data = await readData();
    return data.users.find((user) => user.email.trim().toLowerCase() === email);
  },
  async findById(id) {
    const data = await readData();
    return data.users.find((user) => user.id === id);
  },
  async findTenantById(id) {
    const data = await readData();
    return data.tenants.find((tenant) => tenant.id === id);
  },
};
