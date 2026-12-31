export const ticketPriorities = ["LOW", "MEDIUM", "HIGH", "URGENT"] as const;
export type TicketPriority = (typeof ticketPriorities)[number]; // guaranteed to be one of the values in ticketPriorities as it is type of
