import type { Priority, TicketStatus } from '../../src/generated/prisma_client/enums.ts';

export interface TicketExample {
  service: string;
  status: TicketStatus;
  priority: Priority;
  daysAgo: number;
  client?: string;
  owner?: string;
  title: string;
  description: string;
  summary?: string;
  cancelReason?: string;
  reopenReason?: string;
  note?: string;
  materials?: string;
  review?: { rating: number; comment: string };
}

const zid = 'zidarbeiter1@aau.at';
const nora = 'nora.leitner@aau.at';
const simon = 'simon.haas@aau.at';
const omar = 'omar.malik@company-two.example.test';
const julia = 'julia.wolf@company-two.example.test';

export const ticketsByTenant: Record<string, TicketExample[]> = {
  'AAU': [
    {
      service: 'Email Services', status: 'RESOLVED', priority: 'HIGH', daysAgo: 9, owner: zid,
      client: 'max.mustermann@aau.at',
      title: 'Email setup needed',
      description: 'Need help with email setup.',
      summary: 'Email setup successfully.',
      review: { rating: 4.5, comment: 'Quick setup.' },
      note: 'Test sending and receiving on the desktop and phone.',
    },
    {
      service: 'Email Services', status: 'ASSIGNED', priority: 'MEDIUM', daysAgo: 0, owner: zid,
      title: 'Shared mailbox missing in Outlook',
      description: 'The admissions inbox disappeared on my office PC after the profile migration.',
    },
    {
      service: 'Email Services', status: 'IN_PROGRESS', priority: 'MEDIUM', daysAgo: 7, owner: simon,
      title: 'Calendar invitations arrive twice',
      description: 'Every invitation for our methods seminar appears twice on my phone.',
      note: 'Compare mobile sync settings with the single calendar subscription in webmail.',
    },
    {
      service: 'Email Services', status: 'NEW', priority: 'LOW', daysAgo: 0,
      title: 'Forwarding for a research stay',
      description: 'Can I forward my campus mail to my host university for one term?',
    },
    {
      service: 'Password Reset', status: 'CLOSED', priority: 'HIGH', daysAgo: 160, owner: simon,
      title: 'Password expired before enrollment',
      description: 'I can no longer sign in to confirm my course places.',
      summary: 'Verified identity at the desk and issued a reset link for the student portal.',
      review: { rating: 5, comment: 'I was able to enroll before the deadline. Thank you for walking me through the reset.' },
    },
    {
      service: 'Password Reset', status: 'ON_HOLD', priority: 'MEDIUM', daysAgo: 36, owner: nora,
      title: 'Reset code sent to an old number',
      description: 'The portal still lists my previous mobile number.',
      note: 'Awaiting in-person verification before updating the recovery number.',
    },
    {
      service: 'Password Reset', status: 'ASSIGNED', priority: 'LOW', daysAgo: 3, owner: zid,
      title: 'Change password on a loan laptop',
      description: 'The library laptop still expects my previous password when offline.',
    },
    {
      service: 'Password Reset', status: 'IN_PROGRESS', priority: 'MEDIUM', daysAgo: 3, owner: simon,
      title: 'Reset link expires immediately',
      description: 'The first click from my staff mailbox already shows an expired link.',
      note: 'Check whether the mail scanner opens one-time links before delivery.',
    },
    {
      service: 'Account Unlock', status: 'NEW', priority: 'URGENT', daysAgo: 0,
      title: 'Locked out of exam supervision',
      description: 'I need to access the seating plan before the exam in HS A.',
    },
    {
      service: 'Account Unlock', status: 'ASSIGNED', priority: 'HIGH', daysAgo: 8, owner: nora,
      title: 'Repeated lockout after phone change',
      description: 'My university account locks again each time the old tablet reconnects.',
    },
    {
      service: 'Account Unlock', status: 'RESOLVED', priority: 'MEDIUM', daysAgo: 17, owner: zid,
      title: 'Student account disabled after exchange',
      description: 'My registration is active again but I cannot access Moodle.',
      summary: 'Reactivated the student account after checking enrollment and tested Moodle access.',
      review: { rating: 3, comment: 'My courses are back. A confirmation email would have saved a trip to the desk.' },
    },
    {
      service: 'Account Unlock', status: 'CLOSED', priority: 'LOW', daysAgo: 121, owner: zid,
      title: 'Library terminal rejects my login',
      description: 'I exceeded the sign-in limit at the journal terminal.',
      summary: 'Cleared the lockout after verifying the library card.',
      review: { rating: 4, comment: 'The library terminal accepted my card on the next attempt.' },
    },
    {
      service: 'Permission Request', status: 'IN_PROGRESS', priority: 'HIGH', daysAgo: 9, owner: zid,
      title: 'Research assistants cannot edit survey data',
      description: 'Our approved team can read the fieldwork share but cannot save changes.',
      note: 'Check group inheritance on the fieldwork folder against the approved roster.',
    },
    {
      service: 'Permission Request', status: 'ON_HOLD', priority: 'LOW', daysAgo: 25, owner: nora,
      title: 'Guest lecturer needs course access',
      description: 'Please add our visiting lecturer to the linguistics workspace.',
      note: 'Waiting for the course lead to confirm the end date.',
    },
    {
      service: 'Permission Request', status: 'ASSIGNED', priority: 'MEDIUM', daysAgo: 2, owner: simon,
      title: 'Access to finance export folder',
      description: 'I have taken over invoice reconciliation and need access to the department exports.',
    },
    {
      service: 'Permission Request', status: 'CLOSED', priority: 'MEDIUM', daysAgo: 88, owner: simon,
      title: 'Missing lab booking rights',
      description: 'The robotics calendar is read-only despite my coordinator role.',
      summary: 'Added the coordinator group to the booking calendar and verified write access.',
      review: { rating: 2, comment: 'I can book the lab now, but I had to chase the request twice.' },
    },
    {
      service: 'Wi-Fi Support', status: 'RESOLVED', priority: 'MEDIUM', daysAgo: 55, owner: simon,
      title: 'Wi-Fi drops between lecture halls',
      description: 'My laptop disconnects whenever I walk from HS B to the annex.',
      summary: 'Updated the roaming profile and checked both access points.',
      review: { rating: 5, comment: 'I walked across campus during a call without dropping out.' },
    },
    {
      service: 'Wi-Fi Support', status: 'IN_PROGRESS', priority: 'URGENT', daysAgo: 3, owner: nora,
      title: 'No Wi-Fi in the exam room',
      description: 'All exam tablets in E.2.05 lost connectivity at once.',
      summary: 'Restarted the affected access point and tested a sample tablet.',
      reopenReason: 'All tablets dropped again when the second group signed in.',
      note: 'Inspect uplink counters and compare tablet associations across both access points.',
    },
    {
      service: 'Wi-Fi Support', status: 'NEW', priority: 'HIGH', daysAgo: 2,
      title: 'Certificate prompt on campus Wi-Fi',
      description: 'My Android phone asks for a new certificate when connecting in the library.',
    },
    {
      service: 'Wi-Fi Support', status: 'CLOSED', priority: 'LOW', daysAgo: 156,
      title: 'Guest network for a workshop',
      description: 'Our workshop guests need internet in the seminar wing.',
      cancelReason: 'The workshop moved online so guest access is no longer needed.',
    },
    {
      service: 'VPN Access', status: 'ASSIGNED', priority: 'URGENT', daysAgo: 1, owner: nora,
      title: 'VPN blocks access to compute cluster',
      description: 'Remote researchers cannot submit jobs before the grant deadline.',
    },
    {
      service: 'VPN Access', status: 'RESOLVED', priority: 'HIGH', daysAgo: 21, owner: zid,
      title: 'VPN fails after operating system upgrade',
      description: 'The tunnel closes just after the second factor on my home PC.',
      summary: 'Reinstalled the supported VPN client and verified a remote session.',
      review: { rating: 4, comment: 'The instructions for reconnecting from home were easy to follow.' },
    },
    {
      service: 'VPN Access', status: 'NEW', priority: 'MEDIUM', daysAgo: 0,
      title: 'Access journals from abroad',
      description: 'I need help choosing a VPN profile for off-campus journal access.',
    },
    {
      service: 'VPN Access', status: 'IN_PROGRESS', priority: 'LOW', daysAgo: 4, owner: zid,
      title: 'VPN icon missing from menu bar',
      description: 'The client runs but I can no longer see its connection status.',
      note: 'Review startup permissions for the menu bar helper.',
    },
    {
      service: 'Network Troubleshooting', status: 'IN_PROGRESS', priority: 'MEDIUM', daysAgo: 26, owner: zid,
      title: 'Packet loss in computer lab',
      description: 'Students at the back row of LAB 3 lose their remote shells every few minutes.',
      note: 'Trace the affected desks to the same patch panel and check port errors.',
    },
    {
      service: 'Network Troubleshooting', status: 'CLOSED', priority: 'HIGH', daysAgo: 45, owner: zid,
      title: 'No network at reception desk',
      description: 'The front desk lost access to the visitor system after furniture was moved.',
      summary: 'Replaced the damaged patch cable and tested the visitor system.',
      review: { rating: 5, comment: 'Reception was back online before our visitors arrived.' },
      note: 'Link light returns with a temporary cable. Replace the damaged lead.',
      materials: 'Cat 6 patch cable',
    },
    {
      service: 'Network Troubleshooting', status: 'ASSIGNED', priority: 'MEDIUM', daysAgo: 0, owner: nora,
      title: 'Slow uploads to storage server',
      description: 'Uploading microscopy images from the north wing now takes an hour.',
    },
    {
      service: 'Network Troubleshooting', status: 'ON_HOLD', priority: 'LOW', daysAgo: 48, owner: zid,
      title: 'Intermittent connection in archive room',
      description: 'The basement archive PC loses its wired link overnight.',
      note: 'Arrange after-hours access to capture switch events.',
    },
    {
      service: 'Network Configuration', status: 'ASSIGNED', priority: 'LOW', daysAgo: 12, owner: zid,
      title: 'Activate spare port for a scanner',
      description: 'Our new document scanner needs the unused outlet in B.1.12.',
    },
    {
      service: 'Network Configuration', status: 'NEW', priority: 'MEDIUM', daysAgo: 5,
      title: 'Separate network for sensor trials',
      description: 'The engineering team needs an isolated segment for a week of measurements.',
    },
    {
      service: 'Network Configuration', status: 'CLOSED', priority: 'URGENT', daysAgo: 17, owner: zid,
      title: 'Lecture stream encoder offline',
      description: 'The encoder in the main hall cannot reach the streaming server.',
      summary: 'Corrected the port VLAN and confirmed a live test stream.',
      review: { rating: 4, comment: 'The stream worked throughout the event after the repair.' },
    },
    {
      service: 'Network Configuration', status: 'RESOLVED', priority: 'MEDIUM', daysAgo: 97, owner: nora,
      title: 'Lab computers receive wrong addresses',
      description: 'The newly moved machines still receive addresses from the old subnet.',
      summary: 'Updated the DHCP relay and renewed the lab leases.',
    },
    {
      service: 'Laptop Repair', status: 'ON_HOLD', priority: 'MEDIUM', daysAgo: 69, owner: zid,
      title: 'Cracked hinge on field laptop',
      description: 'The display housing lifts when I open the lid of our survey laptop.',
      note: 'Replacement hinge ordered. Keep the lid open until the part arrives.',
    },
    {
      service: 'Laptop Repair', status: 'ASSIGNED', priority: 'HIGH', daysAgo: 4, owner: zid,
      title: 'Laptop shuts down during lectures',
      description: 'The battery gauge falls from half full to zero within minutes.',
    },
    {
      service: 'Laptop Repair', status: 'CLOSED', priority: 'LOW', daysAgo: 134, owner: zid,
      title: 'Loose charging socket',
      description: 'The training laptop only charges if the cable is held at an angle.',
      summary: 'Fitted a new charging socket and tested the adapter under load.',
      review: { rating: 2, comment: 'The repair works, but nobody told me the laptop was ready for pickup.' },
      note: 'Bench test confirms intermittent contact at the socket.',
      materials: 'DC jack assembly',
    },
    {
      service: 'Laptop Repair', status: 'IN_PROGRESS', priority: 'HIGH', daysAgo: 6, owner: nora,
      title: 'Fan rattles after transport',
      description: 'The loan notebook makes a grinding noise as soon as the fan starts.',
      note: 'Inspect the fan mount and check for contact with the housing.',
    },
    {
      service: 'Monitor Replacement', status: 'NEW', priority: 'LOW', daysAgo: 4,
      title: 'Second monitor for thesis desk',
      description: 'Could I use a portrait display at my assigned library desk?',
    },
    {
      service: 'Monitor Replacement', status: 'CLOSED', priority: 'MEDIUM', daysAgo: 73,
      title: 'Screen flickers on the docking station',
      description: 'The left display flashes when I connect my laptop.',
      cancelReason: 'A spare docking cable fixed the flicker before collection.',
    },
    {
      service: 'Monitor Replacement', status: 'RESOLVED', priority: 'HIGH', daysAgo: 32, owner: zid,
      title: 'Dark band across editing monitor',
      description: 'A black strip obscures subtitles in the media lab.',
      summary: 'Replaced the faulty panel and calibrated the new display.',
      review: { rating: 5, comment: 'I can finally check subtitles without moving the video window.' },
      note: 'The fault follows the display across two workstations.',
      materials: '27-inch monitor',
    },
    {
      service: 'Monitor Replacement', status: 'IN_PROGRESS', priority: 'MEDIUM', daysAgo: 17, owner: zid,
      title: 'External display wakes at low resolution',
      description: 'My monitor switches to a blurry image each morning.',
      summary: 'Replaced the display cable and restored native resolution.',
      reopenReason: 'The image is blurry again after the first overnight sleep.',
      note: 'Tested the dock with a reference panel. Check the original display firmware next.',
    },
    {
      service: 'Keyboard Replacement', status: 'NEW', priority: 'LOW', daysAgo: 0,
      title: 'Quiet keyboard for reading room',
      description: 'The mechanical switches disturb other readers at desk 14.',
    },
    {
      service: 'Keyboard Replacement', status: 'IN_PROGRESS', priority: 'MEDIUM', daysAgo: 5, owner: nora,
      title: 'Number pad skips digits',
      description: 'The keypad at the circulation desk often misses the first digit of a code.',
      note: 'Compare input on a spare USB keyboard before replacing the unit.',
    },
    {
      service: 'Keyboard Replacement', status: 'RESOLVED', priority: 'LOW', daysAgo: 67, owner: zid,
      title: 'Missing keycaps on lab keyboard',
      description: 'Three keys are missing from the keyboard at the CAD station.',
      summary: 'Installed a matching keyboard and tested the shortcuts in CAD.',
      note: 'The original keycaps are no longer available separately.',
      materials: 'USB keyboard',
    },
    {
      service: 'Keyboard Replacement', status: 'ASSIGNED', priority: 'HIGH', daysAgo: 3, owner: simon,
      title: 'Accessible keyboard for tutoring room',
      description: 'Please supply a large-print keyboard for our next tutorial.',
    },
    {
      service: 'Hardware Diagnostics', status: 'ASSIGNED', priority: 'HIGH', daysAgo: 1, owner: zid,
      title: 'Workstation restarts during rendering',
      description: 'The animation PC powers off halfway through a render.',
    },
    {
      service: 'Hardware Diagnostics', status: 'IN_PROGRESS', priority: 'MEDIUM', daysAgo: 13, owner: zid,
      title: 'Disk health warning on office PC',
      description: 'The desktop reports a storage warning at every boot.',
      note: 'Confirm a current backup before running extended disk diagnostics.',
    },
    {
      service: 'Hardware Diagnostics', status: 'ON_HOLD', priority: 'LOW', daysAgo: 32, owner: simon,
      title: 'Memory check for donated desktops',
      description: 'We need to know which machines can run the new training image.',
      note: 'Waiting for inventory to release the remaining desktops for testing.',
    },
    {
      service: 'Hardware Diagnostics', status: 'CLOSED', priority: 'URGENT', daysAgo: 170, owner: zid,
      title: 'File server console will not boot',
      description: 'Our lab cannot start the workstation used to administer the file server.',
      summary: 'Replaced a failed memory module and completed two clean boot cycles.',
      review: { rating: 3, comment: 'The console works again. I would have liked an estimate of the downtime.' },
      note: 'One module failed the extended memory test.',
      materials: '16 GB memory module',
    },
    {
      service: 'Software Installation', status: 'CLOSED', priority: 'MEDIUM', daysAgo: 83, owner: nora,
      title: 'Install statistics package for tutorials',
      description: 'The teaching image lacks the packages used in the regression course.',
      summary: 'Deployed the approved package bundle and ran the sample worksheet.',
      review: { rating: 5, comment: 'Every student could run the exercises on the first try.' },
    },
    {
      service: 'Software Installation', status: 'RESOLVED', priority: 'HIGH', daysAgo: 13, owner: simon,
      title: 'Administrator prompt blocks microscope tools',
      description: 'The imaging suite requests elevated rights on each launch.',
      summary: 'Installed the device driver system-wide and tested a standard user session.',
      review: { rating: 4, comment: 'The camera now starts without an administrator prompt.' },
    },
    {
      service: 'Software Installation', status: 'ASSIGNED', priority: 'LOW', daysAgo: 0, owner: nora,
      title: 'Reference manager for staff laptop',
      description: 'Please add the campus reference manager and its editor extension.',
    },
    {
      service: 'Software Installation', status: 'NEW', priority: 'MEDIUM', daysAgo: 3,
      title: 'Python tools for geography lab',
      description: 'The spatial analysis course needs a local notebook environment.',
    },
    {
      service: 'License Request', status: 'CLOSED', priority: 'LOW', daysAgo: 60, owner: zid,
      title: 'Release unused design license',
      description: 'My old laptop still occupies a design suite seat.',
      summary: 'Returned the old activation and verified the available seat count.',
    },
    {
      service: 'License Request', status: 'IN_PROGRESS', priority: 'URGENT', daysAgo: 9, owner: nora,
      title: 'No licenses available for programming exam',
      description: 'The compiler license pool refuses every new session in LAB 2.',
      summary: 'Released stale sessions and tested compiler checkout.',
      reopenReason: 'The pool fills up again after the first ten students connect.',
      note: 'Review concurrent seat usage during a full class sign-in.',
    },
    {
      service: 'License Request', status: 'ON_HOLD', priority: 'MEDIUM', daysAgo: 14, owner: nora,
      title: 'Temporary access to translation tools',
      description: 'Our visiting researchers need access until the end of term.',
      note: 'Awaiting license terms for external researchers from procurement.',
    },
    {
      service: 'License Request', status: 'ASSIGNED', priority: 'HIGH', daysAgo: 9, owner: simon,
      title: 'Simulation license expires this week',
      description: 'A long-running climate simulation needs uninterrupted license access.',
    },
    {
      service: 'Software Update', status: 'IN_PROGRESS', priority: 'MEDIUM', daysAgo: 24, owner: nora,
      title: 'Browser update breaks lecture playback',
      description: 'Recorded sessions show a blank player on managed PCs.',
      note: 'Check codec support on the pilot image before rolling back the browser.',
    },
    {
      service: 'Software Update', status: 'RESOLVED', priority: 'MEDIUM', daysAgo: 5, owner: simon,
      title: 'Outdated spreadsheet import tool',
      description: 'The current add-in rejects exports from the new finance system.',
      summary: 'Updated the import extension and verified the latest export format.',
    },
    {
      service: 'Software Update', status: 'CLOSED', priority: 'LOW', daysAgo: 118,
      title: 'Update the workshop image',
      description: 'We planned to use a newer text editor for the summer school.',
      cancelReason: 'The instructor decided to keep the current editor for this course.',
    },
    {
      service: 'Software Update', status: 'NEW', priority: 'HIGH', daysAgo: 7,
      title: 'Update required for secure exam browser',
      description: 'The practice exam refuses to start on the seminar laptops.',
    },
    {
      service: 'Projector Repair', status: 'IN_PROGRESS', priority: 'URGENT', daysAgo: 11, owner: zid,
      title: 'Projector shows no HDMI signal',
      description: 'None of the presenters can display slides in the auditorium.',
      note: 'Test the lectern switch with a known working source before replacing the receiver.',
    },
    {
      service: 'Projector Repair', status: 'ASSIGNED', priority: 'URGENT', daysAgo: 1, owner: nora,
      title: 'Projector shuts off after warm-up',
      description: 'The only projector in HS C switches off after five minutes.',
    },
    {
      service: 'Projector Repair', status: 'NEW', priority: 'HIGH', daysAgo: 2,
      title: 'Purple tint on lecture slides',
      description: 'The projector in the biology room renders white backgrounds in purple.',
    },
    {
      service: 'Projector Repair', status: 'RESOLVED', priority: 'MEDIUM', daysAgo: 145, owner: nora,
      title: 'Image cut off on the right',
      description: 'The last column of my slides is outside the screen in HS D.',
      summary: 'Reset the projector aspect ratio and saved the correct input preset.',
      review: { rating: 3, comment: 'The image fits the screen again. The initial appointment was rescheduled twice.' },
    },
    {
      service: 'Microphone Support', status: 'ON_HOLD', priority: 'MEDIUM', daysAgo: 9, owner: zid,
      title: 'Wireless microphone loses signal',
      description: 'Audio cuts out near the rear wall in seminar room S.04.',
      note: 'Book a quiet slot for a frequency scan with the room technician.',
    },
    {
      service: 'Microphone Support', status: 'ASSIGNED', priority: 'LOW', daysAgo: 2, owner: nora,
      title: 'Extra lapel microphone for panel',
      description: 'Our guest panel needs a third microphone for the moderator.',
    },
    {
      service: 'Microphone Support', status: 'IN_PROGRESS', priority: 'MEDIUM', daysAgo: 8, owner: zid,
      title: 'Lecture recording has no voice track',
      description: 'The room speakers work but the recording contains only system audio.',
      summary: 'Routed the wireless receiver to the capture unit.',
      reopenReason: 'The second microphone is still missing in the published recording.',
      note: 'Inspect the recorder input separately from the room amplifier.',
    },
    {
      service: 'Microphone Support', status: 'CLOSED', priority: 'HIGH', daysAgo: 106, owner: nora,
      title: 'Feedback during hybrid seminars',
      description: 'Remote speakers hear a loud echo when the desk microphone is active.',
      summary: 'Enabled echo cancellation and tested with a remote participant.',
      review: { rating: 1, comment: 'The echo is gone, but we had to cancel a seminar while waiting for updates.' },
    },
    {
      service: 'Smartboard Support', status: 'RESOLVED', priority: 'LOW', daysAgo: 28, owner: simon,
      title: 'Whiteboard pen draws offset lines',
      description: 'Annotations appear a finger width above the stylus tip.',
      summary: 'Recalibrated the touch grid and tested all four corners.',
    },
    {
      service: 'Smartboard Support', status: 'CLOSED', priority: 'MEDIUM', daysAgo: 38, owner: zid,
      title: 'Board ignores touch after standby',
      description: 'The interactive screen stops responding after lunch breaks.',
      summary: 'Disabled USB power saving for the touch controller.',
    },
    {
      service: 'Printer Setup', status: 'ASSIGNED', priority: 'MEDIUM', daysAgo: 1, owner: zid,
      title: 'Set up printer for poster proofs',
      description: 'We need the color proofing queue on our design workstation.',
    },
    {
      service: 'Smartboard Support', status: 'CLOSED', priority: 'LOW', daysAgo: 35,
      title: 'Training on annotation gestures',
      description: 'Our tutors requested an introduction to the new board.',
      cancelReason: 'The equipment supplier already provided a training session.',
    },
    {
      service: 'Printer Setup', status: 'ASSIGNED', priority: 'MEDIUM', daysAgo: 4, owner: nora,
      title: 'Map faculty printer on macOS',
      description: 'The new staff laptop cannot discover the hallway printer.',
    },
    {
      service: 'Printer Setup', status: 'ON_HOLD', priority: 'LOW', daysAgo: 71, owner: nora,
      title: 'Card release for visiting fellows',
      description: 'The guest badges need access to the shared print queue.',
      note: 'Request badge activation dates from the faculty office.',
    },
    {
      service: 'Printer Setup', status: 'IN_PROGRESS', priority: 'HIGH', daysAgo: 4, owner: zid,
      title: 'Thesis printer not listed',
      description: 'The binding office cannot select the high-volume printer on its new PC.',
      note: 'Compare deployed queue permissions with the previous workstation.',
    },
    {
      service: 'Printer Setup', status: 'NEW', priority: 'MEDIUM', daysAgo: 1,
      title: 'Default tray uses letter paper',
      description: 'The department printer asks for a manual feed for every document.',
    },
    {
      service: 'Printing Errors', status: 'CLOSED', priority: 'MEDIUM', daysAgo: 6,
      title: 'Paper jam near library entrance',
      description: 'The public printer reports a blockage behind the duplex cover.',
      cancelReason: 'Library staff removed the jam while I was reporting it.',
    },
    {
      service: 'Printing Errors', status: 'NEW', priority: 'MEDIUM', daysAgo: 6,
      title: 'Faint streaks on handouts',
      description: 'The printer near the language lab leaves grey lines in the margin.',
    },
    {
      service: 'Printing Errors', status: 'IN_PROGRESS', priority: 'HIGH', daysAgo: 7, owner: simon,
      title: 'Print queue stalls on PDF files',
      description: 'Long reading lists block every job behind them at the service counter.',
      note: 'Capture the failing spool job and compare it with a flattened PDF.',
    },
    {
      service: 'Printing Errors', status: 'RESOLVED', priority: 'HIGH', daysAgo: 8, owner: zid,
      title: 'Exam papers print on one side only',
      description: 'The secure printer ignores duplex settings for exam booklets.',
      summary: 'Reinstalled the duplex driver and printed a sample booklet.',
      review: { rating: 5, comment: 'The test booklet saved us a lot of paper.' },
    },
  ],
  'Test Company Two': [
    {
      service: 'Docking Station Support', status: 'ASSIGNED', priority: 'MEDIUM', daysAgo: 1, owner: omar,
      title: 'USB ports inactive at shared desk',
      description: 'Neither the mouse nor the scanner works through the dock at desk B4.',
    },
    {
      service: 'Docking Station Support', status: 'IN_PROGRESS', priority: 'HIGH', daysAgo: 12, owner: julia,
      title: 'Dock drops Ethernet during calls',
      description: 'Video freezes when the laptop switches from the dock to Wi-Fi.',
      note: 'Compare firmware versions at the two affected hot desks.',
    },
    {
      service: 'Docking Station Support', status: 'RESOLVED', priority: 'LOW', daysAgo: 3, owner: julia,
      title: 'Laptop does not charge at hot desk',
      description: 'The device reports low power whenever I use the window desk.',
      summary: 'Fitted the correct power supply and verified charging under load.',
      review: { rating: 4, comment: 'My laptop stays charged through a full day at the shared desk.' },
      note: 'The loan unit needs a higher output than the installed adapter.',
      materials: '90 W power supply',
    },
    {
      service: 'Docking Station Support', status: 'NEW', priority: 'MEDIUM', daysAgo: 0,
      title: 'Two displays mirror each other',
      description: 'Both external screens show the same window at the sales desk.',
    },
    {
      service: 'Secure Printing', status: 'CLOSED', priority: 'HIGH', daysAgo: 151, owner: julia,
      title: 'Badge releases another print queue',
      description: 'The east office reader points to the west office printer.',
      summary: 'Corrected the reader mapping and confirmed local job release.',
      review: { rating: 5, comment: 'My badge now releases jobs at the correct printer.' },
    },
    {
      service: 'Secure Printing', status: 'ON_HOLD', priority: 'LOW', daysAgo: 22, owner: omar,
      title: 'Temporary badge cannot release jobs',
      description: 'A replacement card is not recognized in the copy room.',
      note: 'Waiting for facilities to deactivate the missing card.',
    },
    {
      service: 'Secure Printing', status: 'ASSIGNED', priority: 'MEDIUM', daysAgo: 0, owner: julia,
      title: 'Payslip printer absent from list',
      description: 'The private queue disappeared from the payroll office desktops.',
    },
    {
      service: 'Secure Printing', status: 'IN_PROGRESS', priority: 'MEDIUM', daysAgo: 5, owner: omar,
      title: 'Released job remains pending',
      description: 'The reader confirms release but no paper comes out.',
      note: 'Trace the release event from the badge reader to the print server.',
    },
    {
      service: 'Meeting Room Video', status: 'NEW', priority: 'URGENT', daysAgo: 0,
      title: 'Camera offline before board meeting',
      description: 'The boardroom camera is missing from the meeting console.',
    },
    {
      service: 'Meeting Room Video', status: 'ASSIGNED', priority: 'HIGH', daysAgo: 6, owner: omar,
      title: 'Remote participants see a frozen image',
      description: 'The training room camera stops updating after screen sharing begins.',
    },
    {
      service: 'Meeting Room Video', status: 'RESOLVED', priority: 'MEDIUM', daysAgo: 42, owner: omar,
      title: 'Conference camera faces the wall',
      description: 'The camera turns away from participants at the start of each call.',
      summary: 'Saved a new home position and tested the room preset on restart.',
    },
    {
      service: 'Meeting Room Video', status: 'CLOSED', priority: 'LOW', daysAgo: 72, owner: omar,
      title: 'Video preview appears mirrored',
      description: 'Printed text looks reversed on the local room display.',
      summary: 'Disabled preview mirroring and confirmed the remote view.',
    },
    {
      service: 'Payroll Access', status: 'IN_PROGRESS', priority: 'URGENT', daysAgo: 6, owner: julia,
      title: 'Payroll approvers cannot sign in',
      description: 'The payroll run is waiting for two approvals at head office.',
      summary: 'Refreshed the payroll role mapping and tested the first approver.',
      reopenReason: 'Our second approver still gets an access error.',
      note: 'Trace sign-in failures for the second approval group.',
    },
    {
      service: 'Payroll Access', status: 'ON_HOLD', priority: 'MEDIUM', daysAgo: 18, owner: omar,
      title: 'New starter missing payslip access',
      description: 'The employee portal shows no payroll tab after onboarding.',
      note: 'Awaiting confirmation of the start date from HR.',
    },
    {
      service: 'Payroll Access', status: 'ASSIGNED', priority: 'HIGH', daysAgo: 2, owner: julia,
      title: 'Access denied to year-end statement',
      description: 'My other payslips open but the annual statement is unavailable.',
    },
    {
      service: 'Payroll Access', status: 'CLOSED', priority: 'MEDIUM', daysAgo: 93, owner: omar,
      title: 'Team transfer removed payroll history',
      description: 'I cannot view statements issued before my department transfer.',
      summary: 'Restored the employee history link and checked the previous year.',
    },
    {
      service: 'Archive Migration', status: 'RESOLVED', priority: 'LOW', daysAgo: 90, owner: omar,
      title: 'Duplicate folders after archive move',
      description: 'Several completed projects appear twice in the archive index.',
      summary: 'Rebuilt the index and confirmed one entry per project.',
      review: { rating: 3, comment: 'The folder list looks right again. The follow-up could have been clearer.' },
    },
    {
      service: 'Archive Migration', status: 'IN_PROGRESS', priority: 'MEDIUM', daysAgo: 15, owner: julia,
      title: 'Archive search misses old contracts',
      description: 'Searching by supplier name returns only this year\'s files.',
      note: 'Check the date scope of the index against the original manifest.',
    },
    {
      service: 'Meeting Room Video', status: 'NEW', priority: 'LOW', daysAgo: 1,
      title: 'Save seating presets',
      description: 'Can we switch between panel and round table views on the conference camera?',
    },
    {
      service: 'Archive Migration', status: 'CLOSED', priority: 'HIGH', daysAgo: 13, owner: omar,
      title: 'Missing attachments in archived cases',
      description: 'Case records open but the signed appendices are absent.',
      summary: 'Restored the attachment links and checked them against the transfer manifest.',
    },
  ],
};
