import type { StoredUser, Tenant } from './user.ts';
import { jsonUserRepository } from './json-user-repository.ts';

export interface UserRepository {
  findByEmail(email: string): Promise<StoredUser | undefined>;
  findById(id: number): Promise<StoredUser | undefined>;
  findTenantById(id: number): Promise<Tenant | undefined>;
}

//replace this with postgres queries when the schema is ready
export const userRepository: UserRepository = jsonUserRepository;
