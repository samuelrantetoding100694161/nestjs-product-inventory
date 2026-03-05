-- CreateEnum
CREATE TYPE "BuyerRole" AS ENUM ('CUSTOMER', 'RESELLER', 'DISTRIBUTOR');

-- CreateEnum
CREATE TYPE "Category" AS ENUM ('A3', 'A4');

-- CreateEnum
CREATE TYPE "OrderStatus" AS ENUM ('FINISH', 'PROGRESS', 'CANCEL');

-- CreateEnum
CREATE TYPE "PaymentStatus" AS ENUM ('PENDING', 'SUCCESS', 'SETTLEMENT', 'CANCEL', 'REFUND', 'REJECTED');

-- CreateEnum
CREATE TYPE "TaskStatus" AS ENUM ('WAITING', 'APPROVED', 'COMPLETE');

-- CreateTable
CREATE TABLE "ReportOrder" (
    "id" SERIAL NOT NULL,
    "no" INTEGER NOT NULL,
    "date" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "invoice" BYTEA NOT NULL,
    "invoicenumber" TEXT NOT NULL,
    "roles" "BuyerRole" NOT NULL,
    "category" "Category" NOT NULL,
    "orderstatus" "OrderStatus" NOT NULL DEFAULT 'PROGRESS',
    "paymentstatus" "PaymentStatus" NOT NULL DEFAULT 'PENDING',
    "taskstatus" "TaskStatus" NOT NULL DEFAULT 'WAITING',
    "notes" TEXT NOT NULL,

    CONSTRAINT "ReportOrder_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "ReportOrder_invoicenumber_key" ON "ReportOrder"("invoicenumber");
