import type { ErrorRequestHandler } from 'express';
import { HttpError } from './http-error.ts';

export const errorHandler: ErrorRequestHandler = (error: unknown, _request, response, next) => {
  if (response.headersSent) {
    next(error);
    return;
  }

  if (error instanceof HttpError) {
    if (error.status === 401) {
      response.setHeader('WWW-Authenticate', 'Bearer');
    }
    response.status(error.status).json({ message: error.message });
    return;
  }

  if (error instanceof Error && 'status' in error) {
    switch (error.status) {
      case 400:
        response.status(400).json({ message: 'Bad request' });
        return;
      case 413:
        response.status(413).json({ message: 'Request body too large' });
        return;
      case 415:
        response.status(415).json({ message: 'Unsupported media type' });
        return;
    }
  }

  response.status(500).json({ message: 'Internal server error' });
};
