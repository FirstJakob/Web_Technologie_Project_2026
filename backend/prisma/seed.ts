import 'dotenv/config';
import assert from 'node:assert/strict';
import { prisma } from '../src/config/database.ts';
import type { Prisma } from '../src/generated/prisma_client/client.ts';
import { catalog } from './seed/catalog.ts';
import { seedReports } from './seed/reports.ts';
import { ticketHistory } from './seed/ticket-history.ts';
import { ticketsByTenant } from './seed/tickets.ts';
import { prepareUsers, tenants } from './seed/users.ts';

class SeedError extends Error {}

async function seedTickets(tx: Prisma.TransactionClient, tenant: { id: number; name: string }, now: Date) {
  const users = await tx.user.findMany({
    where: { tenantId: tenant.id },
    select: { id: true, tenantId: true, role: true, email: true },
    orderBy: { id: 'asc' },
  });
  const clients = users.filter(user => user.role === 'CLIENT');
  const managers = users.filter(user => user.role === 'MANAGER');
  const services = await tx.service.findMany({ where: { category: { tenantId: tenant.id } } });
  const statusLogs: Prisma.StatusLogCreateManyInput[] = [];
  const workLogs: Prisma.WorkLogCreateManyInput[] = [];
  const reviews: Prisma.ReviewCreateManyInput[] = [];

  for (const [index, example] of ticketsByTenant[tenant.name].entries()) {
    const client = example.client
      ? clients.find(user => user.email === example.client)
      : clients[index % clients.length];
    const manager = managers[index % managers.length];
    const owner = users.find(user => user.email === example.owner);
    const service = services.find(item => item.name === example.service);
    assert(client && service && (!example.owner || owner));
    const { logs, work, openedAt, closedAt } = ticketHistory(example, client, manager, owner, index, now);
    const { id } = await tx.ticket.create({
      data: {
        clientId: client.id, serviceId: service.id, assigneeId: owner?.id,
        title: example.title, description: example.description, priority: example.priority,
        area: example.area ?? null,
        status: example.status, openedAt, closedAt, resolutionSummary: example.summary,
        cancelReason: example.cancelReason, reopenReason: example.reopenReason,
      },
    });
    statusLogs.push(...logs.map(log => ({ ...log, ticketId: id })));
    workLogs.push(...work.map(log => ({ ...log, ticketId: id })));
    if (example.review) {
      // Bewertungen gehören über das Ticket zum Client und entstehen vor der Bestätigung.
      const resolved = logs.find(log => log.status === 'RESOLVED');
      assert(resolved && !example.reopenReason);
      const createdAt = new Date(resolved.timestamp.getTime() + 60 * 60_000);
      assert(createdAt <= now && (!closedAt || createdAt < closedAt));
      assert(example.review.rating >= 1 && example.review.rating <= 5);
      reviews.push({ ticketId: id, ...example.review, createdAt });
    }
  }
  await tx.statusLog.createMany({ data: statusLogs });
  await tx.workLog.createMany({ data: workLogs });
  await tx.review.createMany({ data: reviews });
}

async function main() {
  const password = process.env.AUTH_SEED_PASSWORD;
  if (!password || password.length < 12 || password.length > 1024) {
    throw new SeedError('Set AUTH_SEED_PASSWORD to a local development password of 12 to 1024 characters.');
  }
  if (!process.env.DATABASE_URL?.trim()) {
    throw new SeedError('Set DATABASE_URL to an empty, migrated development database.');
  }

  // Für jedes Konto separat hashen, bevor die Transaktion beginnt.
  const accounts = await prepareUsers(password);
  const now = new Date();
  await prisma.$transaction(async (tx) => {
    // Alle anderen Tabellen hängen direkt oder indirekt von Tenant ab.
    if (await tx.tenant.count()) {
      throw new SeedError('Seed stopped. Use an empty, migrated database. Existing data was left untouched.');
    }

    const createdTenants = await tx.tenant.createManyAndReturn({
      data: tenants.map(({ name }) => ({ name })),
    });
    for (const tenant of createdTenants) {
      await tx.user.createMany({
        data: accounts.filter(item => item.tenant === tenant.name)
          .map(({ account, passwordHash }) => ({ ...account, passwordHash, tenantId: tenant.id })),
      });

      for (const category of catalog.filter(item => item.tenant === tenant.name)) {
        const { id } = await tx.category.create({
          data: { id: category.id, name: category.name, tenantId: tenant.id },
        });
        await tx.service.createMany({
          data: category.services.map(service => ({ ...service, categoryId: id })),
        });
      }
    }
    for (const tenant of createdTenants) {
      await seedTickets(tx, tenant, now);
    }
    await seedReports(tx, now);
  }, { timeout: 30000 });

  console.log('Seed completed successfully.');
}

try {
  await main();
} catch (error) {
  // Prisma-Fehler können vertrauliche Eingabewerte enthalten.
  console.error(error instanceof SeedError ? error.message : 'Seed failed. Check the connection, migrations and seed data.');
  process.exitCode = 1;
} finally {
  await prisma.$disconnect();
}
