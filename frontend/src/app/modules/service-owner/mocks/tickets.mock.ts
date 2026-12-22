import { Ticket } from '../models/ticket.model';

export const mockTickets: readonly Ticket[] = [
  {
    id: 1047,
    serviceName: 'Wi-Fi Support',
    status: 'ASSIGNED',
    priority: 'MEDIUM',
    openedAt: '2026-12-17',
    description: 'The Wi-Fi connection in seminar room B.2.14 drops every few minutes. Several students reported the same problem during the morning lecture.',
    internalNotes: 'The room is available for a signal check after 14:00.',
  },
  {
    id: 1046,
    serviceName: 'Projector Repair',
    status: 'IN_PROGRESS',
    priority: 'HIGH',
    openedAt: '2026-12-16',
    description: 'The projector in lecture hall 3 turns on but shows no picture from the lectern computer or a connected laptop.',
    internalNotes: 'Bring a spare HDMI cable and an adapter.',
  },
  {
    id: 1045,
    serviceName: 'Key Card Access',
    status: 'ON_HOLD',
    priority: 'URGENT',
    openedAt: '2026-12-15',
    description: 'The research team cannot access the equipment room with their new staff cards. They need access before the next lab session.',
    internalNotes: 'Waiting for the lab manager to confirm the access list.',
  },
  {
    id: 1044,
    serviceName: 'Printer Setup',
    status: 'RESOLVED',
    priority: 'LOW',
    openedAt: '2026-12-14',
    description: 'Please connect the new reception computer to the shared printer on the first floor and enable double-sided printing.',
    internalNotes: 'A double-sided test page printed successfully.',
  },
  {
    id: 1043,
    serviceName: 'Software Installation',
    status: 'CLOSED',
    priority: 'MEDIUM',
    openedAt: '2026-12-11',
    description: 'The statistics package for the winter workshop is missing from two computers in the teaching lab.',
  },
];
