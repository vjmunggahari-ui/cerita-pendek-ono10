import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const story = `Subuh pertama setelah laut mengambil Pak Darno, Nenek Sarmi berdiri di tembok pemecah ombak dengan kuas berbulu rontok — dan mengecat matahari terbenam, padahal matahari belum terbit. Tangannya gemetar. Satu goresan jingga meluncur dari kuas, memanjang lalu hidup: menjadi ombak kecil di beton. Ombak itu berbisik, “Darno… Darno…” dengan tawa suaminya — tapi tawanya salah, terlalu tinggi, tawa orang asing yang menirukan. Sarmi merogoh saku, meraih tali pancingnya — jarinya berhenti. Simpul yang biasa ia ikat tiap pagi… ia tak lagi ingat caranya. Simpul terlepas, dan buih meninggalkan senyum di tembok: senyum lelaki yang tak pernah ia kenal. “Tiap ombak menukar,” gumamnya. “Satu kenangan diambil.” Ia mencelupkan kuas, menorehkan satu goresan panjang yang menjadi gelombang besar menelan tembok — dan tembok itu kosong. Lalu, di balik kabut, matahari terbit juga: bulat, jingga — dan di tengahnya, wajah Pak Darno yang sesungguhnya, tersenyum, dikenalinya, lalu hilang bersama cahaya.`;

const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), story, "utf8");
