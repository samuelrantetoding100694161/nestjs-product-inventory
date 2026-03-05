/*
  Warnings:

  - You are about to drop the column `customerprice` on the `ProductList` table. All the data in the column will be lost.
  - You are about to drop the column `productname` on the `ProductList` table. All the data in the column will be lost.
  - You are about to drop the column `resellerprice` on the `ProductList` table. All the data in the column will be lost.
  - You are about to drop the column `videotutorial` on the `ProductList` table. All the data in the column will be lost.
  - You are about to drop the column `invoicenumber` on the `ReportOrder` table. All the data in the column will be lost.
  - You are about to drop the column `orderstatus` on the `ReportOrder` table. All the data in the column will be lost.
  - You are about to drop the column `paymentstatus` on the `ReportOrder` table. All the data in the column will be lost.
  - You are about to drop the column `taskstatus` on the `ReportOrder` table. All the data in the column will be lost.
  - You are about to drop the column `printera3` on the `Reseller` table. All the data in the column will be lost.
  - You are about to drop the column `printera4` on the `Reseller` table. All the data in the column will be lost.
  - You are about to drop the column `shopname` on the `Reseller` table. All the data in the column will be lost.
  - You are about to drop the column `storephoto` on the `Reseller` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[invoiceNumber]` on the table `ReportOrder` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[shopName]` on the table `Reseller` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `customerPrice` to the `ProductList` table without a default value. This is not possible if the table is not empty.
  - Added the required column `productName` to the `ProductList` table without a default value. This is not possible if the table is not empty.
  - Added the required column `resellerPrice` to the `ProductList` table without a default value. This is not possible if the table is not empty.
  - Added the required column `videoTutorial` to the `ProductList` table without a default value. This is not possible if the table is not empty.
  - Added the required column `invoiceNumber` to the `ReportOrder` table without a default value. This is not possible if the table is not empty.
  - Added the required column `printerA3` to the `Reseller` table without a default value. This is not possible if the table is not empty.
  - Added the required column `printerA4` to the `Reseller` table without a default value. This is not possible if the table is not empty.
  - Added the required column `shopName` to the `Reseller` table without a default value. This is not possible if the table is not empty.
  - Added the required column `storePhoto` to the `Reseller` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX "ReportOrder_invoicenumber_key";

-- DropIndex
DROP INDEX "Reseller_shopname_key";

-- AlterTable
ALTER TABLE "ProductList" DROP COLUMN "customerprice",
DROP COLUMN "productname",
DROP COLUMN "resellerprice",
DROP COLUMN "videotutorial",
ADD COLUMN     "customerPrice" DECIMAL(15,0) NOT NULL,
ADD COLUMN     "productName" TEXT NOT NULL,
ADD COLUMN     "resellerPrice" DECIMAL(15,0) NOT NULL,
ADD COLUMN     "videoTutorial" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "ReportOrder" DROP COLUMN "invoicenumber",
DROP COLUMN "orderstatus",
DROP COLUMN "paymentstatus",
DROP COLUMN "taskstatus",
ADD COLUMN     "invoiceNumber" TEXT NOT NULL,
ADD COLUMN     "orderStatus" "OrderStatus" NOT NULL DEFAULT 'NEW',
ADD COLUMN     "paymentStatus" "PaymentStatus" NOT NULL DEFAULT 'PENDING',
ADD COLUMN     "taskStatus" "TaskStatus" NOT NULL DEFAULT 'WAITING';

-- AlterTable
ALTER TABLE "Reseller" DROP COLUMN "printera3",
DROP COLUMN "printera4",
DROP COLUMN "shopname",
DROP COLUMN "storephoto",
ADD COLUMN     "printerA3" BOOLEAN NOT NULL,
ADD COLUMN     "printerA4" BOOLEAN NOT NULL,
ADD COLUMN     "shopName" TEXT NOT NULL,
ADD COLUMN     "storePhoto" BYTEA NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "ReportOrder_invoiceNumber_key" ON "ReportOrder"("invoiceNumber");

-- CreateIndex
CREATE UNIQUE INDEX "Reseller_shopName_key" ON "Reseller"("shopName");
