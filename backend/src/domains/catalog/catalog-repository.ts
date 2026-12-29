import { prisma } from '../../config/database.ts';
import type { Prisma } from '../../generated/prisma_client/client.ts';

const serviceFields = {
  id: true,
  name: true,
  description: true,
  price: true,
  availability: true,
  latitude: true,
  longitude: true,
  coverageRadiusKm: true,
  category: { select: { id: true, name: true } },
} satisfies Prisma.ServiceSelect;

export const catalogRepository = {
  findCategories(tenantId: number) {
    return prisma.category.findMany({
      where: { tenantId, services: { some: { visibility: true } } },
      select: { id: true, name: true },
      orderBy: { name: 'asc' },
    });
  },

  findServices(tenantId: number) {
    return prisma.service.findMany({
      where: { category: { tenantId }, visibility: true },
      select: {
        ...serviceFields,
        tickets: {
          where: { client: { tenantId }, review: { isNot: null } },
          select: { review: { select: { rating: true } } },
        },
      },
      orderBy: { name: 'asc' },
    });
  },

  findService(tenantId: number, serviceId: number) {
    return prisma.service.findFirst({
      where: { id: serviceId, category: { tenantId }, visibility: true },
      select: serviceFields,
    });
  },

  getRating(tenantId: number, serviceId: number) {
    return prisma.review.aggregate({
      where: { ticket: { serviceId, client: { tenantId } } },
      _avg: { rating: true },
      _count: true,
    });
  },

  findRecentReviews(tenantId: number, serviceId: number) {
    return prisma.review.findMany({
      where: { ticket: { serviceId, client: { tenantId } } },
      select: {
        id: true,
        rating: true,
        comment: true,
        createdAt: true,
        ticket: { select: { client: { select: { name: true } } } },
      },
      orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
      take: 5,
    });
  },
};
