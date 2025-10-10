/*
  Warnings:

  - You are about to drop the column `ratint` on the `reviews` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "public"."reviews" DROP COLUMN "ratint",
ADD COLUMN     "rating" DECIMAL(65,30) NOT NULL DEFAULT 0.0;
