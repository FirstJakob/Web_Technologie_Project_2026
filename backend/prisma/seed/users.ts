import type { Role } from '../../src/generated/prisma_client/enums.ts';
import { hashPassword } from '../../src/domains/user/password.ts';

type Account = { name: string; email: string; role: Role };

export const tenants: { name: string; accounts: Account[] }[] = [
  {
    name: 'AAU',
    accounts: [
      { name: 'ZID Arbeiter', email: 'zidarbeiter1@aau.at', role: 'SERVICE_OWNER' },
      { name: 'Max Mustermann', email: 'max.mustermann@aau.at', role: 'CLIENT' },
      { name: 'Erika Musterfrau', email: 'erika.musterfrau@aau.at', role: 'MANAGER' },
      { name: 'Lea Berger', email: 'lea.berger@aau.at', role: 'CLIENT' },
      { name: 'Jonas Winkler', email: 'jonas.winkler@aau.at', role: 'CLIENT' },
      { name: 'Amira Yilmaz', email: 'amira.yilmaz@aau.at', role: 'CLIENT' },
      { name: 'Tobias Kern', email: 'tobias.kern@aau.at', role: 'CLIENT' },
      { name: 'Elena Koller', email: 'elena.koller@aau.at', role: 'CLIENT' },
      { name: 'David Steiner', email: 'david.steiner@aau.at', role: 'CLIENT' },
      { name: 'Mira Horvat', email: 'mira.horvat@aau.at', role: 'CLIENT' },
      { name: 'Felix Mayr', email: 'felix.mayr@aau.at', role: 'CLIENT' },
      { name: 'Sara Conti', email: 'sara.conti@aau.at', role: 'CLIENT' },
      { name: 'Paul Fuchs', email: 'paul.fuchs@aau.at', role: 'MANAGER' },
      { name: 'Nora Leitner', email: 'nora.leitner@aau.at', role: 'SERVICE_OWNER' },
      { name: 'Simon Haas', email: 'simon.haas@aau.at', role: 'SERVICE_OWNER' },
      { name: 'Ida Winter', email: 'ida.winter@aau.at', role: 'SERVICE_OWNER' },
      { name: 'Clara Hofer', email: 'clara.hofer@aau.at', role: 'ACCOUNTANT' },
      { name: 'Lukas Gruber', email: 'lukas.gruber@aau.at', role: 'ACCOUNTANT' },
    ],
  },
  {
    name: 'Test Company Two',
    accounts: [
      { name: 'Eva Reiter', email: 'eva.reiter@company-two.example.test', role: 'CLIENT' },
      { name: 'Niko Novak', email: 'niko.novak@company-two.example.test', role: 'CLIENT' },
      { name: 'Linda Frei', email: 'linda.frei@company-two.example.test', role: 'CLIENT' },
      { name: 'Rita Gruber', email: 'rita.gruber@company-two.example.test', role: 'MANAGER' },
      { name: 'Omar Malik', email: 'omar.malik@company-two.example.test', role: 'SERVICE_OWNER' },
      { name: 'Julia Wolf', email: 'julia.wolf@company-two.example.test', role: 'SERVICE_OWNER' },
      { name: 'Leon Graf', email: 'leon.graf@company-two.example.test', role: 'ACCOUNTANT' },
    ],
  },
];

export async function prepareUsers(password: string) {
  const emails = new Set<string>();
  const users = [];
  for (const tenant of tenants) {
    for (const account of tenant.accounts) {
      const { email } = account;
      if (email !== email.trim().toLowerCase() || emails.has(email)) {
        throw new Error('Seed emails must be unique and lowercase.');
      }
      emails.add(email);
      users.push({ tenant: tenant.name, account, passwordHash: await hashPassword(password) });
    }
  }
  return users;
}
