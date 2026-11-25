-- CreateTable
CREATE TABLE "films" (
    "id" TEXT NOT NULL,
    "judul" TEXT NOT NULL,
    "genre" TEXT NOT NULL,
    "tahun" INTEGER NOT NULL,
    "rating" DOUBLE PRECISION NOT NULL,
    "sudahDitonton" BOOLEAN NOT NULL DEFAULT false,
    "dibuatPada" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "diubahPada" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "films_pkey" PRIMARY KEY ("id")
);
