import { mkdir, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import { authDataFile } from '../domains/user/json-user-repository.ts';
import { hashPassword } from '../domains/user/password.ts';
import { userRoles } from '../domains/user/user.ts';
import type { StoredUser } from '../domains/user/user.ts';

const password = process.env.AUTH_SEED_PASSWORD;
if (!password || password.length < 12) {
  throw new Error('Set AUTH_SEED_PASSWORD to a local development password of at least 12 characters.');
}

const tenants = [{ id: 1, name: 'Example Company One' }, { id: 2, name: 'Example Company Two' }];
const users: StoredUser[] = [];
for (const tenant of tenants) {
  for (const role of userRoles) {
    users.push({
      id: users.length + 1,
      tenantId: tenant.id,
      name: `${role.toLowerCase().replaceAll('_', ' ')} ${tenant.id}`,
      email: `${role.toLowerCase().replaceAll('_', '-')}@tenant${tenant.id}.example.test`,
      passwordHash: await hashPassword(password),
      role,
    });
  }
}

await mkdir(dirname(authDataFile), { recursive: true, mode: 0o700 });
//create the file only if it does not already exist
await writeFile(authDataFile, JSON.stringify({ tenants, users }, null, 2) + '\n', { flag: 'wx', mode: 0o600 });
console.log('Created eight development users across two tenants. Existing data is never overwritten.');
