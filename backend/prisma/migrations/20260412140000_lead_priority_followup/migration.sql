-- CreateEnum
CREATE TYPE "LeadPriority" AS ENUM ('NORMAL', 'HIGH', 'URGENT');

-- AlterTable
ALTER TABLE "Lead" ADD COLUMN     "priority" "LeadPriority" NOT NULL DEFAULT 'NORMAL',
ADD COLUMN     "followUpAt" TIMESTAMP(3);
