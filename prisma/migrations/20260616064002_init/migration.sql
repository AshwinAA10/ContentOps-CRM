-- DropForeignKey
ALTER TABLE "ConnectedAccount" DROP CONSTRAINT "ConnectedAccount_channelId_fkey";

-- AlterTable
ALTER TABLE "ConnectedAccount" ADD COLUMN     "accessTokenIv" TEXT,
ADD COLUMN     "accessTokenTag" TEXT,
ADD COLUMN     "refreshTokenIv" TEXT,
ADD COLUMN     "refreshTokenTag" TEXT,
ALTER COLUMN "channelId" DROP NOT NULL;

-- AddForeignKey
ALTER TABLE "ConnectedAccount" ADD CONSTRAINT "ConnectedAccount_channelId_fkey" FOREIGN KEY ("channelId") REFERENCES "Channel"("id") ON DELETE SET NULL ON UPDATE CASCADE;
