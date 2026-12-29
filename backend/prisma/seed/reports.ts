import type { Prisma } from '../../src/generated/prisma_client/client.ts';

export async function seedReports(tx: Prisma.TransactionClient, now: Date) {
  const accountants = await tx.user.findMany({ where: { role: 'ACCOUNTANT' }, select: { id: true, email: true } });
  const day = 86_400_000;

  function report(email: string, name: string, metric: string, days: number, isShared: boolean, filters?: Prisma.InputJsonObject) {
    const author = accountants.find(user => user.email === email);
    if (!author) throw new Error('Missing seed accountant.');
    const start = new Date(now.getTime() - (days - 1) * day);
    return {
      authorId: author.id, name, metric, filters, isShared,
      timeRange: { start: start.toISOString().slice(0, 10), end: now.toISOString().slice(0, 10) },
      createdAt: now, updatedAt: now,
    };
  }

  await tx.savedReport.createMany({
    data: [
      report('clara.hofer@aau.at', 'Monthly Resolution Times', 'AVG_RESOLUTION_TIME', 30, true,
        { priority: ['HIGH', 'URGENT'] }),
      report('clara.hofer@aau.at', 'Campus Ticket Volume', 'TICKETS_PER_MONTH', 180, false),
      report('lukas.gruber@aau.at', 'Active Owner Workload', 'SERVICE_OWNER_WORKLOAD', 90, true,
        { status: ['ASSIGNED', 'IN_PROGRESS', 'ON_HOLD'] }),
      report('leon.graf@company-two.example.test', 'Most Requested Office Services', 'MOST_REQUESTED_SERVICES', 120, true),
    ],
  });
}
