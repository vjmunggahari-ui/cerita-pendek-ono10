import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const story = `Setiap subuh, Nenek Sarmi mengecat matahari terbenam di tembok pemecah ombak — padahal matahari belum terbit. Kuasnya yang berbulu rontok menorehkan jingga di beton dingin, sementara ombak menjilat kaki telanjangnya. Tiga puluh tahun lalu laut mengambil suaminya, nelayan yang tak pernah pulang. Sejak itu Sarmi melukisnya: wajah Pak Darno di antara ombak, tersenyum, di tembok yang sama setiap pagi. Suatu pagi, air surut meninggalkan buih putih di beton — bentuknya persis senyum Pak Darno. Sarmi terdiam. Tangannya yang gemetar menyentuh buih itu, lalu ia tertawa keras sampai kucing-kucing pelabuhan menoleh. Ombak berikutnya menghapus senyum itu. Sarmi mencelupkan kuasnya ke kaleng cat. Kali ini ia melukis dua sosok: Pak Darno, dan dirinya yang muda, berdiri di sampingnya, menggenggam tangannya. “Besok,” bisiknya pada laut, “giliranmu lagi.”`;

const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), story, "utf8");
