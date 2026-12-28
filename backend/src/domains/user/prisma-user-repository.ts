import { prisma } from "../../config/database.ts";
import { HttpError } from "../../middleware/http-error.ts";
import type { UserRepository } from "./user-repository.ts";

async function read<T>(query: Promise<T>): Promise<T> {
  try {
    return await query;
  } catch {
    throw new HttpError(503, "Authentication is temporarily unavailable.");
  }
}

export const prismaUserRepository: UserRepository = {
  async findByEmail(email) {
    const user = await read(prisma.user.findUnique({ where: { email } }));
    return user ?? undefined;
  },
  async findById(id) {
    const user = await read(prisma.user.findUnique({ where: { id } }));
    return user ?? undefined;
  },
  async findTenantById(id) {
    const tenant = await read(prisma.tenant.findUnique({ where: { id } }));
    return tenant ?? undefined;
  },
};
