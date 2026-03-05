-- CreateTable
CREATE TABLE "Reseller" (
    "id" SERIAL NOT NULL,
    "no" INTEGER NOT NULL,
    "storephoto" BYTEA NOT NULL,
    "shopname" TEXT NOT NULL,
    "owner" TEXT NOT NULL,
    "roles" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "phone" TEXT NOT NULL,
    "address1" TEXT NOT NULL,
    "address2" TEXT NOT NULL,
    "city" TEXT NOT NULL,
    "printera3" BOOLEAN NOT NULL,
    "printera4" BOOLEAN NOT NULL,

    CONSTRAINT "Reseller_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Reseller_shopname_key" ON "Reseller"("shopname");

-- CreateIndex
CREATE UNIQUE INDEX "Reseller_email_key" ON "Reseller"("email");
