import assert from 'node:assert/strict';
import { findTransition } from '../../src/domains/ticket/ticket-status.ts';
import type { Prisma, User } from '../../src/generated/prisma_client/client.ts';
import type { TicketStatus } from '../../src/generated/prisma_client/enums.ts';
import type { TicketExample } from './tickets.ts';

type Actor = Pick<User, 'id' | 'tenantId' | 'role'>;
type StatusEntry = Omit<Prisma.StatusLogCreateManyInput, 'ticketId' | 'timestamp'> & { timestamp: Date };
type WorkEntry = Omit<Prisma.WorkLogCreateManyInput, 'ticketId'>;

const minute = 60_000;
const hour = 60 * minute;
const day = 24 * hour;

export function ticketHistory(
  example: TicketExample, client: Actor, manager: Actor, owner: Actor | undefined,
  index: number, now: Date,
) {
  const { status, cancelReason, reopenReason, summary } = example;
  const original = example.title === 'Email setup needed';
  const originalStart = Date.parse('2026-12-20T00:00:00Z');
  const age = now.getTime() - originalStart;
  // Das ursprüngliche Beispiel bleibt im rollierenden Sechsmonatsfenster.
  const keepDate = original && age >= 35 * hour && age <= 170 * day;
  const start = keepDate ? originalStart : now.getTime() - example.daysAgo * day - (75 + index * 3) * minute;
  const openedAt = new Date(start);
  assert(client.role === 'CLIENT' && openedAt <= now);
  assert.equal(Boolean(owner), status !== 'NEW' && !cancelReason);
  if (owner) assert(owner.role === 'SERVICE_OWNER' && owner.tenantId === client.tenantId);

  const logs: StatusEntry[] = [
    { authorId: client.id, fromStatus: null, status: 'NEW', timestamp: openedAt },
  ];
  const work: WorkEntry[] = [];

  function record(to: TicketStatus, actor: Actor, timestamp: Date, description?: string) {
    const previous = logs[logs.length - 1];
    const transition = findTransition(previous.status, to);
    assert(transition && transition.roles.includes(actor.role));
    assert(actor.tenantId === client.tenantId && timestamp > previous.timestamp && timestamp <= now);
    if (transition.requires === 'assignee') assert(owner);
    if (transition.requires === 'summary' || transition.requires === 'reason') assert(description?.trim());
    logs.push({ authorId: actor.id, fromStatus: previous.status, status: to, timestamp, description });
  }

  if (cancelReason) {
    record('CLOSED', client, new Date(start + (20 + index * 2) * minute), cancelReason);
  } else if (owner) {
    const assigned = start + (15 + index % 9 * 5) * minute;
    record('ASSIGNED', manager, new Date(assigned));
    if (status !== 'ASSIGNED') {
      const started = assigned + (1 + index % 6) * hour;
      record('IN_PROGRESS', owner, new Date(started));
      const finished = original ? start + 34 * hour : started + (4 + index * 7 % 39) * hour;

      function logWork(at: number, minutes: number, notes?: string, materials?: string) {
        const createdAt = new Date(at + minutes * minute);
        assert(createdAt <= now && owner);
        work.push({
          authorId: owner.id, timeSpentMin: minutes, internalNotes: notes,
          materialsUsed: materials, createdAt, updatedAt: createdAt,
        });
      }

      logWork(started, original ? 90 : 15 + index % 8 * 10,
        reopenReason ? undefined : example.note, example.materials);
      if (status === 'RESOLVED') logWork(finished - hour, 10 + index % 5 * 5);

      if (status === 'ON_HOLD') {
        record('ON_HOLD', owner, new Date(finished));
      } else if (summary) {
        record('RESOLVED', owner, new Date(finished), summary);
        if (reopenReason) {
          const reopened = finished + (6 + index % 15) * hour;
          record('IN_PROGRESS', client, new Date(reopened), reopenReason);
          logWork(reopened, 25 + index % 6 * 5, example.note);
        } else if (status === 'CLOSED') {
          record('CLOSED', client, new Date(finished + (3 + index % 24) * hour));
        }
      }
    }
  }

  const last = logs[logs.length - 1];
  assert.equal(last.status, status);
  const closedAt = status === 'CLOSED' ? last.timestamp : null;
  return { logs, work, openedAt, closedAt };
}
