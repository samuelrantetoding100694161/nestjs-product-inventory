/*
  Warnings:

  - Changed the type of `category` on the `ProductList` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- AlterTable


-- Change the column type using a cast
ALTER TABLE "ProductList"
  ALTER COLUMN "category" TYPE "Category" USING "category"::"Category";

