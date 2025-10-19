-- CreateEnum
CREATE TYPE "SheetSport" AS ENUM ('SOCCER', 'BASKETBALL');

-- CreateEnum
CREATE TYPE "SheetMonth" AS ENUM ('JANUARY', 'FEBRUARY', 'MARCH', 'APRIL', 'MAY', 'JUNE', 'JULY', 'AUGUST', 'SEPTEMBER', 'OCTOBER', 'NOVEMBER', 'DECEMBER');

-- CreateEnum
CREATE TYPE "BetResult" AS ENUM ('GREEN', 'RED', 'VOID');

-- CreateTable
CREATE TABLE "Sheet" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "month" "SheetMonth" NOT NULL,
    "sport" "SheetSport" NOT NULL,
    "userId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Sheet_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Bet" (
    "id" TEXT NOT NULL,
    "sheetId" TEXT NOT NULL,
    "date" TIMESTAMP(3) NOT NULL,
    "competition" TEXT NOT NULL,
    "homeTeam" TEXT NOT NULL,
    "awayTeam" TEXT NOT NULL,
    "athlete" TEXT,
    "market" TEXT NOT NULL,
    "stake" DECIMAL(10,2) NOT NULL,
    "odd" DECIMAL(5,2) NOT NULL,
    "result" "BetResult" NOT NULL,
    "profit" DECIMAL(10,2) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Bet_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Stats" (
    "id" TEXT NOT NULL,
    "sheetId" TEXT NOT NULL,
    "totalBets" INTEGER NOT NULL,
    "totalStake" DECIMAL(10,2) NOT NULL,
    "greenBets" INTEGER NOT NULL,
    "redBets" INTEGER NOT NULL,
    "voidBets" INTEGER NOT NULL,
    "roi" DECIMAL(5,2) NOT NULL,
    "profit" DECIMAL(10,2) NOT NULL,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Stats_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Stats_sheetId_key" ON "Stats"("sheetId");

-- AddForeignKey
ALTER TABLE "Bet" ADD CONSTRAINT "Bet_sheetId_fkey" FOREIGN KEY ("sheetId") REFERENCES "Sheet"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Stats" ADD CONSTRAINT "Stats_sheetId_fkey" FOREIGN KEY ("sheetId") REFERENCES "Sheet"("id") ON DELETE CASCADE ON UPDATE CASCADE;
