import "dotenv/config";
import { prisma } from "../src/config/database";
import { hashPassword } from "../src/domains/user/password";
import {Priority, Role, TicketStatus} from "../src/generated/prisma_client/enums";

const password = process.env.AUTH_SEED_PASSWORD;
if (!password || password.length < 12) {
    throw new Error('Set AUTH_SEED_PASSWORD to a local development password of at least 12 characters.');
}

async function main() {
    const tenant = await prisma.tenant.create({
        data: {
            name: 'AAU',
        },
    });

    const secondTenant = await prisma.tenant.create({
        data: {
            name: 'Test Company Two',
        },
    });

    //three hard-coded development users; all log in with the password from AUTH_SEED_PASSWORD
    const serviceOwner = await prisma.user.create({
        data: {
            tenantId: tenant.id,
            name: 'ZID Arbeiter',
            email: 'zidArbeiter1@aau.at',
            passwordHash: await hashPassword(password),
            role: Role.SERVICE_OWNER,
        },
    });

    const client = await prisma.user.create({
        data: {
            tenantId: tenant.id,
            name: 'Max Mustermann',
            email: 'max.mustermann@aau.at',
            passwordHash: await hashPassword(password),
            role: Role.CLIENT,
        },
    });

    const manager = await prisma.user.create({
        data: {
            tenantId: tenant.id,
            name: 'Erika Musterfrau',
            email: 'erika.musterfrau@aau.at',
            passwordHash: await hashPassword(password),
            role: Role.MANAGER,
        },
    });

    const category = await prisma.category.create({
        data: {
            id: 1,
            tenantId: tenant.id,
            name: 'IT Support',
        },
    });

    const service = await prisma.service.create({
        data: {
            categoryId: category.id,
            name: 'Email Services',
            description: 'Some email service description.',
            price: '125.50',
            availability: true,
            visibility: true,
            latitude: 123.123,
            longitude: 123.123,
            coverageRadiusKm: 123.0,
        },
    });

    const ticket = await prisma.ticket.create({
        data: {
            clientId: client.id,
            serviceId: service.id,
            assigneeId: serviceOwner.id,
            title: 'Email setup needed',
            description: 'Need help with email setup.',
            openedAt: new Date('2026-12-20T00:00:00Z'),
            closedAt: new Date('2026-12-21T10:00:00Z'),
            status: TicketStatus.RESOLVED,
            priority: Priority.HIGH,
            cancelReason: null,
            reopenReason: null,
            resolutionSummary: 'Email setup successfully.',
        },
    });

    await prisma.review.create({
        data: {
            ticketId: ticket.id,
            rating: 4.5,
            comment: 'Quick setup.',
            createdAt: new Date('2026-12-21T11:00:00Z'),
        },
    });

    await prisma.statusLog.create({
        data: {
            ticketId: ticket.id,
            status: TicketStatus.RESOLVED,
            description: 'Technician marked the ticket as resolved after testing.',
            timestamp: new Date('2026-12-21T12:00:00Z'),
        },
    });

    await prisma.workLog.create({
        data: {
            ticketId: ticket.id,
            authorId: serviceOwner.id,
            internalNotes: 'Email setup needed.',
            timeSpentMin: 90,
            materialsUsed: 'My time',
        },
    });

    // 9. SavedReport (Depends on User)
    await prisma.savedReport.create({
        data: {
            authorId: serviceOwner.id,
            name: 'Monthly Resolution Times',
            metric: 'AVG_RESOLUTION_TIME',
            timeRange: { start: '2026-12-01', end: '2026-12-31' },
            filters: { priority: ['HIGH', 'URGENT'] },
            isShared: true,
        },
    });

    console.log('Seed completed successfully.');
}


main()
    .then(async () => {
        await prisma.$disconnect();
    })
    .catch(async (e) => {
        console.error(e);
        await prisma.$disconnect();
        process.exit(1);
    });