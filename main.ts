import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const story = `Setiap subuh, Nenek Sarmi mengecat matahari terbenam di tembok pemecah ombak — padahal matahari belum terbit. Kuasnya yang berbulu rontok menorehkan jingga di beton dingin, sementara ombak menjilat kaki telanjangnya. Tiga puluh tahun lalu laut mengambil suaminya, nelayan yang tak pernah pulang, dan setiap pagi buih meninggalkan senyum Pak Darno di tembok — lalu ombak berikutnya menghapusnya. Pagi ini buih itu kembali, tapi senyumnya lain: senyum lelaki yang tak pernah ia kenal. Sarmi terpaku. Tiap ombak ternyata tidak menghapus — ia menukar. Satu kenangan diambil, satu kenangan lain dikembalikan — dan tawa suaminya sudah tak lagi ia ingat. Sarmi menatap kuasnya, lalu mengecat matahari itu padam: hitam pekat menelan jingga, dan langit di atas pelabuhan ikut gelap. Ia mencelupkan kuasnya sekali lagi. “Kalau kau mau menukar,” bisiknya sambil mengecat ombak menelan tembok, “tukar aku juga.”`;

const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), story, "utf8");
