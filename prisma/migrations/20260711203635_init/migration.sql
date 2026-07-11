-- CreateTable
CREATE TABLE "CarAsset" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "make" TEXT NOT NULL,
    "makeLabel" TEXT NOT NULL,
    "label" TEXT NOT NULL,
    "year" TEXT,
    "format" TEXT NOT NULL,
    "filePath" TEXT NOT NULL,
    "author" TEXT NOT NULL,
    "sourceUrl" TEXT NOT NULL,
    "licenseType" TEXT NOT NULL,
    "commercialUse" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "CarAsset_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Lead" (
    "id" TEXT NOT NULL,
    "firstName" TEXT NOT NULL,
    "lastName" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "phone" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "vehicleMake" TEXT NOT NULL,
    "vehicleAssetId" TEXT NOT NULL,
    "vehicleLabel" TEXT NOT NULL,
    "vehicleYear" TEXT,
    "vehicleColor" TEXT NOT NULL,
    "windshieldTint" INTEGER NOT NULL,
    "frontWindowTint" INTEGER NOT NULL,
    "rearWindowTint" INTEGER NOT NULL,
    "rearWindshieldTint" INTEGER NOT NULL,
    "sunroofTint" INTEGER NOT NULL,
    "goals" TEXT NOT NULL,
    "timeline" TEXT NOT NULL,
    "recommendedTint" INTEGER,
    "recommendedFilm" TEXT,
    "privacyScore" INTEGER,
    "heatRejectionScore" INTEGER,
    "uvProtectionScore" INTEGER,

    CONSTRAINT "Lead_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Appointment" (
    "id" TEXT NOT NULL,
    "leadId" TEXT NOT NULL,
    "scheduledAt" TIMESTAMP(3) NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'requested',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Appointment_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "CarAsset_slug_key" ON "CarAsset"("slug");

-- CreateIndex
CREATE INDEX "CarAsset_make_idx" ON "CarAsset"("make");

-- CreateIndex
CREATE INDEX "CarAsset_commercialUse_idx" ON "CarAsset"("commercialUse");

-- CreateIndex
CREATE INDEX "Lead_email_idx" ON "Lead"("email");

-- CreateIndex
CREATE UNIQUE INDEX "Appointment_leadId_key" ON "Appointment"("leadId");

-- AddForeignKey
ALTER TABLE "Appointment" ADD CONSTRAINT "Appointment_leadId_fkey" FOREIGN KEY ("leadId") REFERENCES "Lead"("id") ON DELETE CASCADE ON UPDATE CASCADE;
