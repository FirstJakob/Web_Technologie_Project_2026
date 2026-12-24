import { Router } from 'express';
import { login } from '../domains/user/authentication-service.ts';
import { authenticate } from '../middleware/authentication.ts';

export const authenticationRouter = Router();
authenticationRouter.use((_request, response, next) => {
  response.setHeader('Cache-Control', 'no-store');
  next();
});

authenticationRouter.post('/login', async (request, response) => {
  response.json(await login(request.body));
});

authenticationRouter.get('/me', authenticate, (request, response) => {
  response.json({ user: request.auth });
});
