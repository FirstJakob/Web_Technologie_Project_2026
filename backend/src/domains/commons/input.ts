import { HttpError } from '../../middleware/http-error.ts';

export function readId(value: unknown, name = 'ID'): number {
  if (typeof value !== 'number' && (typeof value !== 'string' || !/^\d+$/.test(value))) {
    throw new HttpError(400, `Enter a valid ${name}.`);
  }

  const id = Number(value);
  if (!Number.isSafeInteger(id) || id < 1) {
    throw new HttpError(400, `Enter a valid ${name}.`);
  }
  return id;
}

export function readBody(value: unknown): Record<string, unknown> {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    throw new HttpError(400, 'Enter a valid request body.');
  }
  return value as Record<string, unknown>;
}

export function readRequiredText(value: unknown, name: string, maxLength: number): string {
  if (typeof value !== 'string' || !value.trim() || value.length > maxLength) {
    throw new HttpError(400, `Enter a ${name} between 1 and ${maxLength} characters.`);
  }
  return value.trim();
}
