import { HttpError } from '../../middleware/http-error.ts';
import { readId } from '../commons/input.ts';
import { catalogRepository } from './catalog-repository.ts';

function optionalNumber(value: unknown, name: string, min: number, max = Number.MAX_SAFE_INTEGER) {
  if (value === undefined) {
    return undefined;
  }
  if (typeof value !== 'string' || !value.trim()) {
    throw new HttpError(400, `Enter a valid ${name}.`);
  }
  const number = Number(value);
  if (!Number.isFinite(number) || number < min || number > max) {
    throw new HttpError(400, `Enter a valid ${name}.`);
  }
  return number;
}

function readFilters(query: Record<string, unknown>) {
  const search = query.search === undefined ? '' : query.search;
  if (typeof search !== 'string' || search.length > 200) {
    throw new HttpError(400, 'Search must be at most 200 characters.');
  }
  if (query.availability !== undefined && query.availability !== 'true' && query.availability !== 'false') {
    throw new HttpError(400, 'Availability must be true or false.');
  }

  const minPrice = optionalNumber(query.minPrice, 'minimum price', 0);
  const maxPrice = optionalNumber(query.maxPrice, 'maximum price', 0);
  if (minPrice !== undefined && maxPrice !== undefined && minPrice > maxPrice) {
    throw new HttpError(400, 'Minimum price cannot exceed maximum price.');
  }

  const latitude = optionalNumber(query.latitude, 'latitude', -90, 90);
  const longitude = optionalNumber(query.longitude, 'longitude', -180, 180);
  const maxDistanceKm = optionalNumber(query.maxDistanceKm, 'maximum distance', 0);
  if ((latitude === undefined) !== (longitude === undefined)) {
    throw new HttpError(400, 'Enter both latitude and longitude.');
  }
  if (maxDistanceKm !== undefined && latitude === undefined) {
    throw new HttpError(400, 'Coordinates are required to filter by distance.');
  }

  const sort = query.sort ?? 'name';
  if (typeof sort !== 'string' || !['name', 'price-asc', 'price-desc', 'rating-asc', 'rating-desc'].includes(sort)) {
    throw new HttpError(400, 'Enter a valid service sort order.');
  }

  return {
    search: search.trim().toLowerCase(),
    categoryId: query.categoryId === undefined ? undefined : readId(query.categoryId, 'category'),
    availability: query.availability === undefined ? undefined : query.availability === 'true',
    minPrice,
    maxPrice,
    minRating: optionalNumber(query.minRating, 'minimum rating', 0, 5),
    latitude,
    longitude,
    maxDistanceKm,
    sort,
  };
}

// Haversine distance between two coordinate pairs, in kilometres.
function distanceKm(latitude: number, longitude: number, serviceLatitude: number, serviceLongitude: number) {
  const toRadians = (degrees: number) => degrees * Math.PI / 180;
  const latitudeDifference = toRadians(serviceLatitude - latitude);
  const longitudeDifference = toRadians(serviceLongitude - longitude);
  const a = Math.sin(latitudeDifference / 2) ** 2
    + Math.cos(toRadians(latitude)) * Math.cos(toRadians(serviceLatitude))
    * Math.sin(longitudeDifference / 2) ** 2;
  return 6371 * 2 * Math.asin(Math.sqrt(Math.min(1, a)));
}

export async function listServices(tenantId: number, query: Record<string, unknown>) {
  const filters = readFilters(query);
  const records = await catalogRepository.findServices(tenantId);
  const services = records.map(({ tickets, price, ...service }) => {
    const ratings = tickets.flatMap(ticket => ticket.review ? [ticket.review.rating] : []);
    const averageRating = ratings.length
      ? ratings.reduce((sum, rating) => sum + rating, 0) / ratings.length
      : null;
    let distance: number | null = null;
    if (filters.latitude !== undefined && filters.longitude !== undefined
      && service.latitude !== null && Math.abs(service.latitude) <= 90
      && service.longitude !== null && Math.abs(service.longitude) <= 180) {
      distance = distanceKm(filters.latitude, filters.longitude, service.latitude, service.longitude);
    }

    return { ...service, price: price.toNumber(), averageRating, reviewCount: ratings.length, distanceKm: distance };
  });

  const filtered = services.filter(service => {
    const searchableText = `${service.name} ${service.description}`.toLowerCase();
    if (filters.search && !searchableText.includes(filters.search)) {
      return false;
    }
    if (filters.categoryId !== undefined && service.category.id !== filters.categoryId) {
      return false;
    }
    if (filters.availability !== undefined && service.availability !== filters.availability) {
      return false;
    }
    if (filters.minPrice !== undefined && service.price < filters.minPrice) {
      return false;
    }
    if (filters.maxPrice !== undefined && service.price > filters.maxPrice) {
      return false;
    }
    if (filters.minRating !== undefined
      && (service.averageRating === null || service.averageRating < filters.minRating)) {
      return false;
    }

    if (filters.latitude !== undefined) {
      if (service.distanceKm === null) {
        return false;
      }
      if (service.coverageRadiusKm !== null && service.distanceKm > service.coverageRadiusKm) {
        return false;
      }
      if (filters.maxDistanceKm !== undefined && service.distanceKm > filters.maxDistanceKm) {
        return false;
      }
    }
    return true;
  });

  return filtered.sort((a, b) => {
    const byName = a.name.localeCompare(b.name) || a.id - b.id;
    if (filters.sort === 'price-asc') {
      return a.price - b.price || byName;
    }
    if (filters.sort === 'price-desc') {
      return b.price - a.price || byName;
    }
    if (filters.sort === 'rating-asc' || filters.sort === 'rating-desc') {
      if (a.averageRating === null) {
        return b.averageRating === null ? byName : 1;
      }
      if (b.averageRating === null) {
        return -1;
      }
      const difference = a.averageRating - b.averageRating;
      return (filters.sort === 'rating-asc' ? difference : -difference) || byName;
    }
    return byName;
  });
}

export async function getService(tenantId: number, serviceId: number) {
  const service = await catalogRepository.findService(tenantId, serviceId);
  if (!service) {
    throw new HttpError(404, 'Service not found.');
  }

  const [rating, reviews] = await Promise.all([
    catalogRepository.getRating(tenantId, serviceId),
    catalogRepository.findRecentReviews(tenantId, serviceId),
  ]);
  return {
    ...service,
    price: service.price.toNumber(),
    averageRating: rating._avg.rating,
    reviewCount: rating._count,
    recentReviews: reviews.map(({ ticket, ...review }) => ({ ...review, authorName: ticket.client.name })),
  };
}
