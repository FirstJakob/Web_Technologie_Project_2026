import type { Prisma } from '../../src/generated/prisma_client/client.ts';

type CatalogCategory = {
  id: number;
  tenant: string;
  name: string;
  services: Omit<Prisma.ServiceCreateManyInput, 'categoryId'>[];
};

// Nur Kategorien benötigen manuell vergebene, mandantenübergreifend eindeutige IDs.
export const catalog: CatalogCategory[] = [
  {
    id: 1, tenant: 'AAU', name: 'IT Support',
    services: [
      {
        name: 'Email Services', price: '125.50',
        description: 'Set up university mail, shared folders and calendar sync on staff and student devices.',
        latitude: 46.616, longitude: 14.266, coverageRadiusKm: 123,
      },
      {
        name: 'Password Reset', price: '0',
        description: 'Restore account access after identity verification at the help desk.',
      },
      {
        name: 'Account Unlock', price: '0',
        description: 'Investigate repeated lockouts and reactivate university accounts.',
      },
      {
        name: 'Permission Request', price: '15',
        description: 'Grant approved access to research shares and departmental applications.',
      },
    ],
  },
  {
    id: 2, tenant: 'AAU', name: 'Network & Connectivity',
    services: [
      {
        name: 'Wi-Fi Support', price: '10',
        description: 'Connect laptops and phones to campus Wi-Fi and diagnose roaming issues.',
      },
      {
        name: 'VPN Access', price: '25',
        description: 'Configure remote access to licensed resources and internal servers.',
      },
      {
        name: 'Network Troubleshooting', price: '55',
        description: 'Trace packet loss and repair wired connections in offices and labs.',
      },
      {
        name: 'Network Configuration', price: '80',
        description: 'Activate wall ports and configure network segments for teaching equipment.',
      },
    ],
  },
  {
    id: 3, tenant: 'AAU', name: 'Hardware',
    services: [
      {
        name: 'Laptop Repair', price: '95',
        description: 'Diagnose and repair university laptops, including batteries and charging ports.',
      },
      {
        name: 'Monitor Replacement', price: '145',
        description: 'Test display faults and fit a replacement monitor at the workstation.',
      },
      {
        name: 'Keyboard Replacement', price: '29',
        description: 'Replace faulty keyboards and supply accessible layouts for shared desks.',
      },
      {
        name: 'Hardware Diagnostics', price: '49',
        description: 'Run memory, disk and thermal checks on managed workstations.',
      },
    ],
  },
  {
    id: 4, tenant: 'AAU', name: 'Software',
    services: [
      {
        name: 'Software Installation', price: '35',
        description: 'Install approved applications and dependencies on managed computers.',
      },
      {
        name: 'License Request', price: '60',
        description: 'Assign academic software seats and renew expiring research licenses.',
      },
      {
        name: 'Software Update', price: '20',
        description: 'Schedule security patches and compatibility upgrades for teaching labs.',
      },
    ],
  },
  {
    id: 5, tenant: 'AAU', name: 'Classroom Technology',
    services: [
      {
        name: 'Projector Repair', price: '110',
        description: 'Restore projection and test input switching in lecture halls.',
      },
      {
        name: 'Microphone Support', price: '40',
        description: 'Set up wireless microphones and check lecture capture audio.',
      },
      {
        name: 'Smartboard Support', price: '75', availability: false,
        description: 'Calibrate touch displays and restore annotation tools in seminar rooms.',
      },
    ],
  },
  {
    id: 6, tenant: 'AAU', name: 'Printing',
    services: [
      {
        name: 'Printer Setup', price: '18',
        description: 'Install secure print queues and configure card release on campus.',
      },
      {
        name: 'Printing Errors', price: '32',
        description: 'Clear stalled jobs and diagnose paper feed or print quality issues.',
      },
    ],
  },
  {
    id: 7, tenant: 'Test Company Two', name: 'Office IT',
    services: [
      {
        name: 'Docking Station Support', price: '45',
        description: 'Connect peripherals and update firmware at shared office desks.',
      },
      {
        name: 'Secure Printing', price: '22',
        description: 'Configure badge release for confidential documents at branch printers.',
      },
      {
        name: 'Meeting Room Video', price: '65',
        description: 'Test cameras and video conferencing equipment before hybrid meetings.',
      },
    ],
  },
  {
    id: 8, tenant: 'Test Company Two', name: 'Business Applications',
    services: [
      {
        name: 'Payroll Access', price: '30',
        description: 'Restore authorized access to payslips and payroll approvals.',
      },
      {
        name: 'Archive Migration', price: '160', availability: false,
        description: 'Move project folders to the company archive and verify retention settings.',
      },
    ],
  },
];
