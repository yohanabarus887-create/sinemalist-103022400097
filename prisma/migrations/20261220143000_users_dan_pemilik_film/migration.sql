-- CreateTable
CREATE TABLE "users" (
    "id" TEXT NOT NULL,
    "username" TEXT NOT NULL,
    "passwordHash" TEXT NOT NULL,
    "dibuatPada" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "users_username_key" ON "users"("username");

-- Film dari Tugas 10 belum punya pemilik, sedangkan kolom userId wajib diisi.
-- Supaya data lama tidak hilang, film lama dititipkan dulu ke akun sementara "pemilik-lama".
-- Akun ini tidak bisa dipakai login (passwordHash bukan hash bcrypt). Seed (npx prisma db seed)
-- nanti memindahkan film-film ini ke akun demo. Di database kosong (misalnya production),
-- akun sementara ini tidak dibuat.
INSERT INTO "users" ("id", "username", "passwordHash")
SELECT 'pemilik-lama', 'pemilik-lama', '!'
WHERE EXISTS (SELECT 1 FROM "films");

-- AlterTable
ALTER TABLE "films" ADD COLUMN "userId" TEXT;
UPDATE "films" SET "userId" = 'pemilik-lama' WHERE "userId" IS NULL;
ALTER TABLE "films" ALTER COLUMN "userId" SET NOT NULL;

-- CreateIndex
CREATE INDEX "films_userId_idx" ON "films"("userId");

-- AddForeignKey
ALTER TABLE "films" ADD CONSTRAINT "films_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
