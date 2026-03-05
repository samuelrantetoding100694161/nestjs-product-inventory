/*
  Warnings:

  - A unique constraint covering the columns `[no]` on the table `ProductList` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[no]` on the table `ReportOrder` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[no]` on the table `Reseller` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "ProductList_no_key" ON "ProductList"("no");

-- CreateIndex
CREATE UNIQUE INDEX "ReportOrder_no_key" ON "ReportOrder"("no");

-- CreateIndex
CREATE UNIQUE INDEX "Reseller_no_key" ON "Reseller"("no");
