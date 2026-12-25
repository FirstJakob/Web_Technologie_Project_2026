import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma_client/client.ts";

const adapter = new PrismaPg({
    connectionString: process.env.DATABASE_URL,
});

export const prisma = new PrismaClient({ adapter });