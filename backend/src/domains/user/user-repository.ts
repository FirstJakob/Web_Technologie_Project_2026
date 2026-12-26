import type { StoredUser, Tenant } from "./user.ts";
import { prismaUserRepository } from "./prisma-user-repository.ts";

export interface UserRepository {
  findByEmail(email: string): Promise<StoredUser | undefined>;
  findById(id: number): Promise<StoredUser | undefined>;
  findTenantById(id: number): Promise<Tenant | undefined>;
}

export const userRepository: UserRepository = prismaUserRepository;
