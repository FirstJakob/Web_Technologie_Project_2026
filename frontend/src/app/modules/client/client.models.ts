export interface NamedEntity {
  id: number;
  name: string;
}

export interface ServiceSummary {
  id: number;
  name: string;
  description: string;
  price: number;
  availability: boolean;
  category: NamedEntity;
  latitude: number | null;
  longitude: number | null;
  coverageRadiusKm: number | null;
  averageRating: number | null;
  reviewCount: number;
  distanceKm?: number | null;
}

export interface ServiceDetails extends ServiceSummary {
  recentReviews: {
    id: number;
    rating: number;
    comment: string | null;
    createdAt: string;
    authorName: string;
  }[];
}

export interface ServiceFilters {
  search: string;
  categoryId: string;
  availability: string;
  minPrice: number | null;
  maxPrice: number | null;
  minRating: number | null;
  latitude: number | null;
  longitude: number | null;
  maxDistanceKm: number | null;
  sort: string;
}

export const defaultServiceFilters: ServiceFilters = {
  search: '',
  categoryId: '',
  availability: '',
  minPrice: null,
  maxPrice: null,
  minRating: null,
  latitude: null,
  longitude: null,
  maxDistanceKm: null,
  sort: 'name',
};

export interface TicketOptions {
  statuses: string[];
  priorities: string[];
}

export interface TicketSummary {
  id: number;
  title: string;
  service: NamedEntity;
  priority: string;
  status: string;
  openedAt: string | null;
  updatedAt: string | null;
}

export interface TicketAction {
  action: string;
  toStatus: string;
  requires: 'reason' | 'summary' | 'assignee' | null;
}

export interface TicketDetails extends TicketSummary {
  tenantId: number;
  clientId: number;
  assigneeId: number | null;
  assignee: NamedEntity | null;
  description: string;
  closedAt: string | null;
  cancelReason: string | null;
  reopenReason: string | null;
  resolutionSummary: string | null;
  review: { rating: number; comment: string | null; createdAt: string } | null;
  statusLogs: {
    id: number;
    fromStatus: string | null;
    status: string;
    description: string | null;
    timestamp: string;
    author: NamedEntity | null;
  }[];
  allowedActions: TicketAction[];
  canReview: boolean;
}

export interface TicketInput {
  serviceId: number;
  title: string;
  description: string;
  priority: string;
}
