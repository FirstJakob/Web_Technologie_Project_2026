/*
  Warnings:

  - Made the column `openedAt` on table `Ticket` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "Ticket" ALTER COLUMN "openedAt" SET NOT NULL,
ALTER COLUMN "openedAt" SET DEFAULT CURRENT_TIMESTAMP;
