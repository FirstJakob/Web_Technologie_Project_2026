import type { AuthUser } from '../domains/user/user.ts';

declare global {
  namespace Express {
    interface Request {
      auth?: AuthUser;
    }
  }
}
