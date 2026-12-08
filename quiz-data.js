/* =========================================================
   BANK SOAL KUIS PEMAHAMAN — 100 soal
   Tipe: mc (pilihan ganda), tf (benar/salah),
         fill (isian singkat), multi (pilih semua yang benar)
   Bobot topik seimbang: VBD 13 · Emerging 13 · IBR 13 · BVDV 13
                VSV 12 · LSD 12 · SFTS 12 · Prion 12
   ========================================================= */

const TOPICS = {
  vbd:      { name: "Vector-borne Diseases", short: "VBD", emoji: "🦟", tone: "mint" },
  emerging: { name: "Emerging & Re-emerging", short: "Emerging", emoji: "🌍", tone: "blue" },
  ibr:      { name: "Herpesviridae · IBR", short: "IBR", emoji: "🐄", tone: "pink" },
  bvdv:     { name: "Flaviviridae · BVDV", short: "BVDV", emoji: "🐮", tone: "yellow" },
  vsv:      { name: "Rhabdoviridae · VSV", short: "VSV", emoji: "🐴", tone: "lav" },
  lsd:      { name: "Poxviridae · LSD", short: "LSD", emoji: "🐂", tone: "mint" },
  sfts:     { name: "Phenuiviridae · SFTS", short: "SFTS", emoji: "🐈", tone: "pink" },
  prion:    { name: "Prion · TSE", short: "Prion", emoji: "🧠", tone: "lav" }
};

const QUIZ = [
  /* ================= VECTOR-BORNE DISEASES (13) ================= */
  {
    id: "q1", topic: "vbd", type: "mc",
    q: "Penyakit tular vektor (vector-borne diseases) menyumbang ... dari seluruh penyakit infeksi di dunia.",
    opts: ["lebih dari 17%", "sekitar 2%", "hampir 50%", "kurang dari 1%"],
    a: 0,
    why: "VBD mencakup lebih dari 17% penyakit infeksi global dan menyebabkan lebih dari 700.000 kematian manusia per tahun. Sekitar 23% penyakit infeksi baru (emerging) berkaitan dengan penularan melalui vektor."
  },
  {
    id: "q3", topic: "vbd", type: "mc",
    q: "Ciri utama vektor mekanik adalah ...",
    opts: [
      "patogen bereplikasi di vektor tanpa melewati masa inkubasi ekstrinsik",
      "patogen melewati masa inkubasi ekstrinsik sebelum mencapai kelenjar saliva",
      "patogen tidak bereplikasi di vektor dan hanya menempel di alat mulut atau kaki",
      "patogen menetap di ganglion vektor dan aktif kembali saat vektor stres"
    ],
    a: 2,
    why: "Vektor mekanik membawa patogen secara fisik (alat mulut, kaki, alat pemerahan) tanpa replikasi; patogen hanya bertahan menit hingga jam. Contoh klasik: lalat penghisap darah pada LSD, EIA, dan surra."
  },
  {
    id: "q5", topic: "vbd", type: "fill",
    q: "Masa inkubasi ekstrinsik (waktu patogen berkembang di dalam tubuh vektor) disingkat ...",
    a: ["eip", "extrinsic incubation period", "masa inkubasi ekstrinsik"],
    why: "EIP = extrinsic incubation period. Pada arbovirus umumnya 7–14 hari, bergantung pada virus, spesies vektor, dan suhu lingkungan."
  },
  {
    id: "q7", topic: "vbd", type: "multi",
    q: "Manakah yang termasuk ciri vektor biologis? (pilih semua yang benar)",
    opts: [
      "patogen bereplikasi atau berkembang di dalam tubuh vektor",
      "masa inkubasi ekstrinsik memanjang saat suhu lingkungan naik",
      "terdapat masa inkubasi ekstrinsik sebelum vektor infektif",
      "patogen hanya menempel di alat mulut dan tidak bereplikasi",
      "vektor dapat tetap infektif sepanjang hidupnya"
    ],
    a: [0, 2, 4],
    why: "Ciri vektor biologis: patogen bereplikasi di tubuh vektor, ada masa inkubasi ekstrinsik, dan vektor dapat tetap infektif sepanjang hidupnya. Suhu naik justru memperpendek EIP, sedangkan patogen yang hanya menempel di alat mulut adalah ciri vektor mekanik."
  },
  {
    id: "q8", topic: "vbd", type: "mc",
    q: "Contoh transmisi transovarial pada vektor adalah ...",
    opts: [
      "virus CCHF diteruskan dari induk caplak Hyalomma ke telurnya",
      "virus LSD berpindah dari lalat ke sapi saat menggigit",
      "virus rabies menular dari anjing ke manusia melalui saliva",
      "virus IBR menular melalui semen saat inseminasi"
    ],
    a: 0,
    why: "Transovarial = penularan dari induk ke telur. Contoh: RVF pada Aedes dan CCHF pada Hyalomma. Transstadial = dipertahankan lintas stadium larva → nimfa → dewasa, khas virus tular caplak."
  },
  {
    id: "q10", topic: "vbd", type: "mc",
    q: "Vektor utama Japanese encephalitis di Asia adalah ...",
    opts: [
      "Culex tritaeniorhynchus (nyamuk sawah)",
      "Aedes aegypti (nyamuk demam berdarah)",
      "Anopheles gambiae (nyamuk malaria)",
      "Hyalomma marginatum (caplak CCHF)"
    ],
    a: 0,
    why: "JEV ditularkan terutama oleh Culex tritaeniorhynchus (nyamuk sawah) dan spesies Culex lain. Aedes lebih terkait dengue/Zika/chikungunya, Anopheles dengan malaria, Hyalomma dengan CCHF."
  },
  {
    id: "q11", topic: "vbd", type: "mc",
    q: "Pada siklus Japanese encephalitis, babi berperan sebagai ...",
    opts: [
      "inang buntu (dead-end host) bagi virus",
      "inang penguat (amplifying host) bagi virus",
      "vektor biologis nyamuk Culex di sawah",
      "reservoir utama pada burung air dan kuntul"
    ],
    a: 1,
    why: "Babi adalah amplifier karena viremianya cukup tinggi untuk menginfeksi nyamuk, terutama di sekitar permukiman. Burung kuntul/cangak mempertahankan sirkulasi virus di alam, sedangkan manusia dan kuda adalah dead-end."
  },
  {
    id: "q13", topic: "vbd", type: "multi",
    q: "Intervensi yang tepat untuk klaster Japanese encephalitis di desa agraris adalah ... (pilih semua yang benar)",
    opts: [
      "membunuh seluruh burung air di wilayah tersebut",
      "vaksinasi babi sebagai inang penguat",
      "pengendalian nyamuk dan pengelolaan genangan sawah",
      "memberi antibiotik massal pada babi dan unggas",
      "vaksinasi manusia di daerah berisiko"
    ],
    a: [1, 2, 4],
    why: "Kontrol JE menyasar amplifier (babi), vektor (Culex), dan manusia berisiko. Eliminasi burung air merusak ekosistem dan tidak rasional, sedangkan antibiotik tidak bekerja pada virus."
  },
  {
    id: "q14", topic: "vbd", type: "mc",
    q: "Reservoir/amplifier utama West Nile virus adalah ...",
    opts: [
      "babi domestik dan babi liar",
      "sapi perah laktasi",
      "burung pengicau dan gagak",
      "caplak Hyalomma"
    ],
    a: 2,
    why: "WNV bersiklus pada burung passerine dan nyamuk Culex. Kematian khas dilaporkan pada Corvidae (gagak, jay) dan raptor. Kuda dan manusia adalah dead-end host."
  },
  {
    id: "q17", topic: "vbd", type: "mc",
    q: "Pasangan yang benar untuk Crimean-Congo haemorrhagic fever (CCHF) adalah ...",
    opts: [
      "Nairoviridae · caplak Hyalomma · CFR 10–40%",
      "Flaviviridae · nyamuk Culex · CFR <1%",
      "Asfarviridae · caplak Ornithodoros · CFR 100%",
      "Phenuiviridae · nyamuk Aedes · CFR 50%"
    ],
    a: 0,
    why: "CCHFV adalah Nairoviridae yang ditularkan caplak Hyalomma (dapat transovarial dan transstadial). CFR 10–40%; penularan nosokomial melalui darah/cairan tubuh membuat APD sangat penting."
  },
  {
    id: "q19", topic: "vbd", type: "multi",
    q: "Cara penularan CCHF ke manusia meliputi ... (pilih semua yang benar)",
    opts: [
      "gigitan caplak Hyalomma yang terinfeksi",
      "kontak dengan darah atau cairan tubuh hewan terinfeksi",
      "menghirup aerosol jarak jauh seperti pada influenza",
      "penularan nosokomial dari pasien ke tenaga kesehatan",
      "konsumsi daging babi mentah yang tidak dimasak"
    ],
    a: [0, 1, 3],
    why: "CCHF menular lewat gigitan caplak, kontak darah/jaringan hewan, dan cairan tubuh pasien. Penularan aerosol jarak jauh bukan pola utama, dan babi bukan inang CCHF."
  },
  {
    id: "q23", topic: "vbd", type: "mc",
    q: "Bluetongue, African horse sickness, dan epizootic haemorrhagic disease disebabkan oleh virus ...",
    opts: [
      "Sedoreoviridae/Orbivirus, dsRNA 10 segmen, vektor Culicoides",
      "Flaviviridae, +ssRNA satu segmen, vektor Culex",
      "Asfarviridae, dsDNA untai ganda, vektor Ornithodoros",
      "Rhabdoviridae, −ssRNA, vektor lalat penghisap darah"
    ],
    a: 0,
    why: "Ketiganya orbivirus (Sedoreoviridae) dengan genom dsRNA 10 segmen dan vektor agas Culicoides. Flaviviridae mencakup JE/WNV, Asfarviridae = ASF, Rhabdoviridae = VSV/BEF."
  },
  {
    id: "q25", topic: "vbd", type: "mc",
    q: "Pasangan yang tepat untuk Rift Valley fever adalah ...",
    opts: [
      "Phenuiviridae · Aedes · dapat ditularkan transovarial",
      "Flaviviridae · Culex · tanpa transmisi vertikal",
      "Nairoviridae · Hyalomma · hanya transstadial",
      "Asfarviridae · Ornithodoros · hanya pada babi"
    ],
    a: 0,
    why: "RVFV (Phenuiviridae, bunyavirus) mempertahankan diri pada Aedes melalui transmisi transovarial; telur terinfeksi bertahan di genangan kering dan menetas saat hujan. Virus juga zoonotik dan menyebabkan abortus pada ruminansia."
  },

  /* ================= EMERGING & RE-EMERGING (13) ================= */
  {
    id: "q32", topic: "emerging", type: "mc",
    q: "Menurut CDC, penyakit infeksius emerging adalah ...",
    opts: [
      "penyakit lama yang sudah dikenal dan kembali muncul setelah eradikasi terhenti",
      "agen infeksius baru atau insidensinya meningkat dalam dua dekade terakhir",
      "penyakit genetik yang prevalensinya meningkat pada populasi ternak rentan",
      "penyakit yang muncul hanya setelah vaksinasi massal dan bersifat iatrogenik"
    ],
    a: 1,
    why: "Emerging = agen baru teridentifikasi atau insidensi meningkat pada manusia/hewan dalam ±20 tahun terakhir dan berpotensi terus naik. Re-emerging = penyakit yang sudah dikenal, pernah menimbulkan masalah, lalu muncul kembali."
  },
  {
    id: "q34", topic: "emerging", type: "fill",
    q: "Sekitar ...% patogen yang baru diidentifikasi bersifat zoonosis. (tulis angka)",
    a: ["70", "70%", "70 persen"],
    why: "Dari 1.415 mikroba infeksius yang dikenal pada manusia, sekitar 70% patogen baru bersifat zoonotik. Karena itu pendekatan One Health menjadi kunci deteksi dan respons."
  },
  {
    id: "q35", topic: "emerging", type: "mc",
    q: "Antigenic shift pada virus influenza terjadi karena ...",
    opts: [
      "akumulasi mutasi titik kecil secara bertahap dari musim ke musim",
      "pertukaran segmen genom antara dua virus yang menginfeksi sel yang sama",
      "integrasi genom virus ke DNA inang sehingga menjadi provirus permanen",
      "latensi virus di ganglion saraf lalu reaktivasi saat imunitas menurun"
    ],
    a: 1,
    why: "Shift = reassortment segmen (mis. virus manusia + unggas/babi) → kombinasi antigen sangat baru → populasi naif → potensi pandemi (1957, 1968, 2009). Drift = akumulasi mutasi titik → epidemi musiman."
  },
  {
    id: "q37", topic: "emerging", type: "multi",
    q: "Faktor yang berkontribusi terhadap penyakit emerging meliputi ... (pilih semua yang benar)",
    opts: [
      "peningkatan sanitasi dan akses air bersih",
      "deforestasi dan perubahan ekosistem",
      "penguatan surveilans dan kapasitas laboratorium",
      "perdagangan dan perjalanan internasional",
      "resistensi antimikroba dan resistensi vektor terhadap pestisida"
    ],
    a: [1, 3, 4],
    why: "Emergence didorong perubahan ekologi, mobilitas, dan adaptasi mikroba. Sanitasi yang lebih baik serta surveilans yang kuat justru menurunkan risiko dan mempercepat deteksi."
  },
  {
    id: "q39", topic: "emerging", type: "mc",
    q: "H5N1 pada sapi perah: tropisme dan rekomendasi kesehatan masyarakat yang paling tepat adalah ...",
    opts: [
      "tropisme saluran napas; vaksinasi influenza musiman dan karantina kandang 14 hari",
      "tropisme kelenjar mamari; pasteurisasi, buang susu sakit, APD, surveilans susu tangki",
      "tropisme saluran cerna; antibiotik massal dan penggantian pakan konsentrat",
      "tropisme saraf pusat; vaksinasi rabies dan isolasi hewan agresif"
    ],
    a: 1,
    why: "H5N1 2.3.4.4b memiliki tropisme mamari pada sapi perah: susu menjadi kental/berubah warna dan mengandung virus dalam jumlah besar. Pasteurisasi menginaktivasi virus; susu mentah dan kontak tanpa APD adalah risiko. Pemeriksaan susu tangki membantu deteksi dini."
  },
  {
    id: "q43", topic: "emerging", type: "mc",
    q: "Pasangan yang tepat untuk virus Nipah adalah ...",
    opts: [
      "reservoir Pteropus · amplifier babi · CFR 40–75%",
      "reservoir Culex · amplifier burung · CFR <1%",
      "reservoir Hyalomma · amplifier domba · CFR 10–40%",
      "reservoir Aedes · amplifier kuda · CFR 90%"
    ],
    a: 0,
    why: "Nipah (Henipavirus, Paramyxoviridae) beresonator pada kelelawar buah Pteropus; babi menjadi amplifier (Malaysia 1998–99). CFR 40–75%, belum ada vaksin manusia berlisensi. Indonesia memiliki Pteropus tetapi belum ada laporan kasus manusia."
  },
  {
    id: "q46", topic: "emerging", type: "mc",
    q: "Jalur infeksi Nipah yang khas di Bangladesh adalah ...",
    opts: [
      "gigitan nyamuk Culex yang sebelumnya menghisap darah babi terinfeksi",
      "konsumsi nira kurma mentah yang terkontaminasi urin atau liur kelelawar",
      "konsumsi susu sapi mentah dari peternakan dekat habitat kelelawar",
      "kontak dengan daging babi mentah saat penyembelihan di pasar tradisional"
    ],
    a: 1,
    why: "Nira kurma (date palm sap) yang dipanen terbuka dapat terkontaminasi urin/liur Pteropus. Babi berperan sebagai amplifier pada wabah Malaysia, tetapi di Bangladesh jalur sap dan kontak antarmanusia lebih menonjol."
  },
  {
    id: "q48", topic: "emerging", type: "mc",
    q: "Sejak kapan ASF dilaporkan di Indonesia dan berapa provinsi yang terdampak (2026)?",
    opts: [
      "Desember 2019; 32 dari 38 provinsi",
      "Januari 2022; 21 dari 34 provinsi",
      "Maret 2024; 10 dari 38 provinsi",
      "Agustus 2018; seluruh 38 provinsi"
    ],
    a: 0,
    why: "ASF masuk Indonesia sejak Desember 2019 dan telah dilaporkan di 32 dari 38 provinsi. Januari 2026 impor produk babi asal Spanyol ditutup karena wabah ASF di sana. ASF endemik dan tidak zoonotik."
  },
  {
    id: "q50", topic: "emerging", type: "mc",
    q: "Pasangan yang tepat untuk PPR (peste des petits ruminants) adalah ...",
    opts: [
      "Morbillivirus caprinae · target eradikasi global 2030",
      "Coronavirus betacoronavirus · target eradikasi 2025",
      "Pestivirus ruminansia · target eradikasi 2040",
      "Capripoxvirus bovinae · target eradikasi 2035"
    ],
    a: 0,
    why: "PPR (goat plague) disebabkan Morbillivirus caprinae (Paramyxoviridae). Gejala: demam, leleran oculonasal, stomatitis erosif, diare, pneumonia; morbiditas/mortalitas hingga 100% pada naive flock. FAO/WOAH menargetkan eradikasi global 2030."
  },
  {
    id: "q52", topic: "emerging", type: "tf",
    q: "Indonesia saat ini memiliki stok vaksin PPR yang memadai untuk vaksinasi massal.",
    a: false,
    why: "Indonesia belum memiliki stok vaksin PPR. Prioritas saat ini: penguatan deteksi dini dan pelaporan (iSIKHNAS), karantina perbatasan, kesiapsiagaan pengadaan vaksin, dan edukasi peternak."
  },
  {
    id: "q53", topic: "emerging", type: "mc",
    q: "Gambaran status penyakit hewan Indonesia 2026 yang paling tepat adalah ...",
    opts: [
      "FMD, LSD, ASF, dan rabies sudah tereradikasi dari seluruh provinsi",
      "FMD aktif dan meningkat, LSD menyebar hingga Bali, ASF endemik, rabies darurat",
      "hanya ASF yang masih menjadi masalah, sementara penyakit lain terkendali",
      "FMD sudah bebas, LSD belum pernah masuk, dan rabies hanya ada di luar Bali"
    ],
    a: 1,
    why: "Per April 2026: FMD aktif (Jawa Timur dan Riau meningkat), LSD menyebar sejak 2022 dan pertama di Bali 13 Jan 2026, ASF endemik sejak Des 2019, rabies darurat di Bali, avian influenza endemik, dan PPR menjadi ancaman."
  },
  {
    id: "q59", topic: "emerging", type: "multi",
    q: "Lima langkah respons One Health oleh dokter hewan (D-B-V-V+P) adalah ... (pilih semua yang benar)",
    opts: [
      "Detect & report — deteksi dan pelaporan penyakit",
      "Biosecurity — biosekuriti dan karantina",
      "Diagnostic necropsy — pemeriksaan patologi",
      "Vaccination — vaksinasi sesuai kebijakan",
      "Vector control — pengendalian vektor",
      "Protect people — APD dan edukasi masyarakat"
    ],
    a: [0, 1, 3, 4, 5],
    why: "Kerangka D-B-V-V+P terdiri dari detect & report, biosecurity, vaccination, vector control, dan protect people. Pemeriksaan patologi penting untuk diagnosis, tetapi bukan bagian dari lima langkah tersebut."
  },
  {
    id: "q60", topic: "emerging", type: "mc",
    q: "iSIKHNAS adalah ...",
    opts: [
      "aplikasi game edukasi untuk pelatihan detektif veteriner dan mahasiswa",
      "sistem informasi kesehatan hewan Indonesia untuk pelaporan dan respons penyakit",
      "jenis vaksin kombinasi untuk penyakit viral pada ruminansia dan unggas",
      "laboratorium rujukan regional untuk diagnosis penyakit eksotik dan zoonosis"
    ],
    a: 1,
    why: "iSIKHNAS adalah sistem informasi kesehatan hewan nasional untuk pelaporan dan respons penyakit. Pelaporan wajib (notifiable diseases) seperti FMD dan HPAI melalui iSIKHNAS, Dinas Peternakan, atau Balai Veteriner."
  },

  /* ================= IBR (13) ================= */
  {
    id: "q64", topic: "ibr", type: "mc",
    q: "Virus DNA untai ganda beramplop, replikasi intranuklear, membentuk sinsitia, dan laten di ganglion trigeminal adalah ...",
    opts: ["Bovine herpesvirus 1 (BHV-1)", "Bovine viral diarrhea virus (BVDV)", "Vesicular stomatitis virus (VSV)", "Lumpy skin disease virus (LSDV)"],
    a: 0,
    why: "BHV-1 = Herpesviridae, Alphaherpesvirinae, Varicellovirus; dsDNA beramplop, replikasi di nukleus, sinsitia, dan latensi di ganglion trigeminal/sakral. BVDV = RNA, VSV = peluru, LSDV = poxvirus dengan inklusi intrasitoplasmik."
  },
  {
    id: "q65", topic: "ibr", type: "fill",
    q: "Tempat latensi BHV-1 yang menjadi sumber reaktivasi saat stres adalah ganglion ...",
    a: ["trigeminal", "ganglion trigeminal", "trigeminus", "ganglion trigeminus"],
    why: "Setelah infeksi primer, BHV-1 laten di ganglion trigeminal (dan sakral). Stres transportasi, kortikosteroid, dan imunosupresi memicu reaktivasi serta shedding virus meski gejala klinis samar."
  },
  {
    id: "q66", topic: "ibr", type: "tf",
    q: "IBR dapat mencapai morbiditas hingga 100% dengan mortalitas sekitar 10%.",
    a: true,
    why: "Pada kandang naif, morbiditas IBR bisa mendekati 100% karena penularan cepat melalui kontak/aerosol, tetapi mortalitas umumnya ±10% kecuali ada komplikasi (pneumonia sekunder) atau ensefalitis pedet."
  },
  {
    id: "q67", topic: "ibr", type: "mc",
    q: "Uji kunci untuk strategi DIVA pada IBR adalah ...",
    opts: [
      "uji Gram dari swab hidung untuk melihat bakteri sekunder",
      "ELISA gE, yang hanya positif pada hewan terinfeksi virus lapangan",
      "uji tuberkulin kulit untuk membedakan infeksi mikobakterium",
      "VNT tanpa serum berpasangan untuk mendeteksi antibodi total"
    ],
    a: 1,
    why: "Vaksin marker gE-deleted tidak memicu antibodi terhadap gE. ELISA gE positif hanya pada infeksi lapangan, sehingga vaksinasi massal tetap bisa disertai test-and-cull pembawa. Ini dasar DIVA (Differentiating Infected from Vaccinated Animals)."
  },
  {
    id: "q68", topic: "ibr", type: "mc",
    q: "Sapi dengan demam, leleran hidung mukopurulen, dan abortus trimester akhir. Sampel dan uji paling tepat adalah ...",
    opts: [
      "feses segar dan usap rektal untuk kultur bakteri aerob",
      "swab hidung/konjungtiva dan jaringan abortus untuk PCR atau IPMA",
      "darah EDTA dan pewarnaan Gram untuk melihat bakteri intrasel",
      "urin segar dan ELISA antigen untuk mendeteksi protein virus"
    ],
    a: 1,
    why: "BHV-1 dapat dideteksi dengan PCR, IPMA, isolasi virus, dan ELISA gE (DIVA). VNT serum berpasangan mendukung serokonversi. Feses/Gram/urin bukan pilihan utama untuk IBR."
  },
  {
    id: "q69", topic: "ibr", type: "multi",
    q: "Kombinasi pengendalian IBR yang rasional meliputi ... (pilih semua yang benar)",
    opts: [
      "ELISA gE berkala untuk menemukan pembawa",
      "antibiotik massal untuk seluruh kandang",
      "vaksin marker gE-deleted",
      "test-and-cull hewan pembawa",
      "vaksinasi rabies tahunan pada semua sapi"
    ],
    a: [0, 2, 3],
    why: "Kontrol IBR bertumpu pada vaksin marker, uji berkala, dan penghapusan pembawa. Antibiotik tidak membunuh virus, dan rabies bukan target pengendalian IBR."
  },
  {
    id: "ibr7", topic: "ibr", type: "mc",
    q: "Subtipe BHV-1 yang paling dikaitkan dengan gangguan neurologis adalah ...",
    opts: [
      "BHV-1.1, yang terutama menyerang saluran napas",
      "BHV-1.2a, yang terutama menyerang saluran genital",
      "BHV-1.2b, yang jarang menimbulkan abortus",
      "BHV-5, yang dahulu disebut BHV-1.3"
    ],
    a: 3,
    why: "BHV-5 (dahulu BHV-1.3) terkait ensefalitis sapi. BHV-1.1 terutama respirasi; 1.2a genital dan abortus; 1.2b genital dan jarang abortus."
  },
  {
    id: "ibr8", topic: "ibr", type: "fill",
    q: "Masa inkubasi IBR umumnya ... hari. (contoh format: 2-4)",
    a: ["2-4", "2 4", "2 sampai 4", "2–4", "dua sampai empat"],
    why: "Masa inkubasi IBR 2–4 hari. Gejala respirasi dapat berupa demam, leleran hidung mukopurulen, salivasi, dan konjungtivitis."
  },
  {
    id: "ibr9", topic: "ibr", type: "mc",
    q: "Rute penularan IBR yang paling penting dalam program inseminasi buatan adalah ...",
    opts: [
      "semen terinfeksi pejantan pembawa virus",
      "embrio beku dari donor yang seronegatif",
      "jerami kering dari gudang yang tertutup",
      "air minum yang sudah difiltrasi rutin"
    ],
    a: 0,
    why: "BHV-1 dapat berada di semen pejantan terinfeksi dan menular melalui inseminasi buatan. Karena itu semen harus bebas BHV-1 dan ternak baru dikarantina serta diuji serologis."
  },
  {
    id: "ibr10", topic: "ibr", type: "mc",
    q: "CPE khas BHV-1 pada kultur sel MDBK adalah ...",
    opts: [
      "kluster anggur, sel raksasa, inklusi nuklear",
      "lisis cepat tanpa inklusi dan tanpa sinsitia",
      "inklusi intrasitoplasmik dengan viral factory",
      "pembengkakan sitoplasma tanpa perubahan inti"
    ],
    a: 0,
    why: "Pada MDBK, CPE BHV-1 tampak setelah 1–3 hari sebagai grape-like cluster, sel raksasa, dan badan inklusi intranuklear. Inklusi intrasitoplasmik lebih khas poxvirus seperti LSDV."
  },
  {
    id: "ibr11", topic: "ibr", type: "mc",
    q: "Pada IPMA untuk BHV-1, warna cokelat di sitoplasma sel MDBK menunjukkan ...",
    opts: [
      "antigen virus terikat antibodi monoklonal",
      "antibodi netralisasi di dalam serum pasien",
      "kerusakan membran akibat toksin bakteri",
      "endapan substrat nonspesifik pada monolayer"
    ],
    a: 0,
    why: "IPMA memakai antibodi monoklonal anti-BHV-1, protein G-HRP, dan substrat. Warna cokelat di sitoplasma berarti antigen virus terdeteksi; monolayer negatif tetap transparan."
  },
  {
    id: "ibr12", topic: "ibr", type: "mc",
    q: "Keterbatasan utama ELISA gE pada strategi DIVA IBR adalah ...",
    opts: [
      "sensitivitas ±70% dan antibodi gE terlambat ±42 hari",
      "tidak membedakan sapi divaksin dari yang tidak divaksin",
      "hanya bekerja pada sapi jantan, bukan sapi betina",
      "mendeteksi DNA virus, bukan antibodi terhadap gE"
    ],
    a: 0,
    why: "Respons antibodi terhadap gE lemah dan baru terdeteksi sekitar 42 hari; sensitivitas ELISA gE dilaporkan ±70%. Karena itu pembawa dapat terlewat bila hanya diuji sekali."
  },
  {
    id: "ibr13", topic: "ibr", type: "multi",
    q: "Pernyataan yang benar tentang vaksinasi IBR adalah ... (pilih semua yang benar)",
    opts: [
      "vaksin marker gE-deleted memungkinkan uji DIVA",
      "vaksinasi menghilangkan kemungkinan infeksi laten",
      "vaksin inaktif dan live attenuated tidak dapat dibedakan serologis",
      "vaksinasi menggantikan kebutuhan karantina ternak baru",
      "sapi jantan sebaiknya tidak divaksin karena risiko latensi"
    ],
    a: [0, 2, 4],
    why: "Vaksin marker menghilangkan gE sehingga infeksi lapangan dapat dibedakan. Vaksin inaktif dan live attenuated konvensional tidak memungkinkan DIVA. Sapi jantan berisiko latensi sehingga tidak divaksin. Vaksinasi tidak menghapus latensi dan tidak menggantikan karantina."
  },

  /* ================= BVDV (13) ================= */
  {
    id: "q70", topic: "bvdv", type: "mc",
    q: "Virus RNA untai positif, beramplop 40–60 nm, genus Pestivirus, dengan biotipe NCP dan CP adalah ...",
    opts: ["BVDV", "BHV-1", "SFTSV", "LSDV"],
    a: 0,
    why: "BVDV = Flaviviridae, Pestivirus, +ssRNA. Dua genotipe utama (BVDV-1, BVDV-2) dan dua biotipe: noncytopathic (NCP) dan cytopathic (CP). NCP membentuk hewan PI; CP memicu mucosal disease."
  },
  {
    id: "q71", topic: "bvdv", type: "fill",
    q: "Infeksi BVDV pada sapi bunting menghasilkan pedet persistently infected (PI) bila terjadi sebelum usia kebuntingan ... hari.",
    a: ["120 125", "120", "125", "120 125 hari"],
    why: "Sebelum sistem imun janin matang (<120–125 hari), virus dikenali sebagai 'self' sehingga pedet imunotoleran (PI) dan shedding seumur hidup. Infeksi setelahnya menyebabkan abortus, mumifikasi, atau cacat kongenital."
  },
  {
    id: "q72", topic: "bvdv", type: "tf",
    q: "Mucosal disease selalu fatal.",
    a: true,
    why: "MD terjadi pada hewan PI yang terinfeksi virus CP (mutan endogen atau superinfeksi). Kerusakan mukosa luas, ulkus, diare profus, dan emasiasi; belum ada terapi efektif sehingga selalu fatal."
  },
  {
    id: "q73", topic: "bvdv", type: "mc",
    q: "Mekanisme yang mendasari mucosal disease adalah ...",
    opts: [
      "reaktivasi herpesvirus dari ganglion trigeminal saat hewan stres",
      "hewan PI dengan virus NCP terinfeksi virus CP, lalu mukosa nekrosis luas",
      "reaksi anafilaksis terhadap vaksin yang diberikan berulang",
      "infeksi bakteri sekunder pada vesikel yang pecah di mulut"
    ],
    a: 1,
    why: "Hewan PI imunotoleran terhadap BVDV NCP. Ketika virus CP muncul (mutasi atau superinfeksi), sistem imun menyerang sel terinfeksi → kerusakan mukosa hebat. Karena itu MD selalu fatal dan pencegahan berfokus pada eliminasi PI."
  },
  {
    id: "q74", topic: "bvdv", type: "mc",
    q: "Skrining 300 pedet untuk menemukan hewan PI paling efisien dengan ...",
    opts: [
      "VNT serum berpasangan pada semua pedet sekaligus",
      "antigen ELISA pada ear notch, dikonfirmasi RT-PCR",
      "biopsi otak seluruh pedet sebelum disapih",
      "kultur virus dari semen pejantan dewasa"
    ],
    a: 1,
    why: "Antigen ELISA ear notch cepat dan murah untuk skrining massal; konfirmasi RT-PCR. Positif pada pedet muda perlu diuji ulang setelah kolostrum (antibodi maternal), lalu dimusnahkan (test-and-cull)."
  },
  {
    id: "q75", topic: "bvdv", type: "multi",
    q: "Langkah kontrol BVDV yang paling menentukan meliputi ... (pilih semua yang benar)",
    opts: [
      "deteksi dan singkirkan hewan PI",
      "biosekuriti dan karantina ternak baru",
      "antibiotik preventif pada semua pedet",
      "vaksinasi sesuai genotipe lokal",
      "pemusnahan seluruh sapi betina produktif"
    ],
    a: [0, 1, 3],
    why: "Reservoir utama BVDV adalah hewan PI. Deteksi dan pemusnahan PI, karantina, serta vaksinasi yang sesuai genotipe adalah kunci. Antibiotik tidak efektif pada virus, dan pemusnahan massal sapi produktif tidak rasional."
  },
  {
    id: "bvdv7", topic: "bvdv", type: "mc",
    q: "Reseptor sel yang digunakan BVDV untuk masuk ke sel inang adalah ...",
    opts: [
      "CD46 dan heparan sulfat",
      "ACE2 dan neuropilin-1",
      "CD4 dan reseptor kemokin",
      "asam sialat dan integrin"
    ],
    a: 0,
    why: "BVDV memakai CD46 dan heparan sulfat sebagai reseptor. ACE2 lebih terkait SARS-CoV-2, CD4 dengan HIV, dan asam sialat dengan influenza."
  },
  {
    id: "bvdv8", topic: "bvdv", type: "mc",
    q: "Perbedaan utama biotipe CP dan NCP BVDV adalah ...",
    opts: [
      "CP menimbulkan CPE dan punya insersi ubiquitin",
      "CP tidak menimbulkan CPE dan tidak punya insersi",
      "NCP selalu berasal dari mutasi virus CP di lapangan",
      "NCP hanya menginfeksi sel limfoid, bukan epitel"
    ],
    a: 0,
    why: "Biotipe CP menimbulkan CPE pada kultur sel dan genomnya mengandung insersi mirip ubiquitin. NCP tidak menimbulkan CPE dan merupakan biotipe yang membentuk infeksi persisten."
  },
  {
    id: "bvdv9", topic: "bvdv", type: "mc",
    q: "Infeksi akut BVDV pada sapi rentan khas ditandai oleh ...",
    opts: [
      "leukopenia, demam, imunosupresi, susu turun",
      "trombositosis, ikterus, dan limpa membesar",
      "vesikel pada mulut, kaki, dan puting susu",
      "nodul kulit multipel yang keras dan nekrotik"
    ],
    a: 0,
    why: "Infeksi akut BVDV memiliki masa inkubasi 5–7 hari dan ditandai leukopenia, demam, imunosupresi, serta penurunan produksi susu. Vesikel dan nodul kulit lebih khas penyakit vesikular atau LSD."
  },
  {
    id: "bvdv10", topic: "bvdv", type: "mc",
    q: "Infeksi BVDV pada kebuntingan usia 100–150 hari paling khas menyebabkan ...",
    opts: [
      "hipoplasia serebelar dan cacat lahir",
      "kematian fetus dan mumifikasi dini",
      "infeksi persisten tanpa gejala pada pedet",
      "abortus akut dengan perdarahan hebat"
    ],
    a: 0,
    why: "Infeksi sekitar 100–150 hari mengganggu organogenesis sehingga muncul hipoplasia serebelar, kelainan mata, dan cacat sistem saraf. Infeksi lebih dini dapat menyebabkan kematian fetus atau mumifikasi; infeksi sebelum maturasi imun (±120–125 hari) dapat membentuk pedet PI."
  },
  {
    id: "bvdv11", topic: "bvdv", type: "mc",
    q: "Profil serologis khas pedet persistently infected (PI) BVDV adalah ...",
    opts: [
      "antigen positif dan antibodi negatif",
      "antigen negatif dan antibodi positif",
      "antigen positif dan antibodi positif tinggi",
      "antigen negatif dan antibodi negatif"
    ],
    a: 0,
    why: "Pedet PI imunotoleran sehingga tidak membentuk antibodi, tetapi terus mengeluarkan virus. Sapi divaksin biasanya antigen negatif dan antibodi positif; infeksi akut dapat menunjukkan antigen dan antibodi positif."
  },
  {
    id: "bvdv12", topic: "bvdv", type: "fill",
    q: "Vaksinasi BVDV pada pedet sebaiknya dimulai setelah antibodi maternal turun, sekitar usia ... bulan. (contoh format: 5-6)",
    a: ["5-6", "5 6", "5 sampai 6", "5–6", "lima sampai enam"],
    why: "Antibodi maternal BVDV dapat menghambat respons vaksin. Vaksinasi umumnya dimulai setelah antibodi maternal turun, sekitar usia 5–6 bulan, disertai karantina dan pemantauan ternak baru."
  },
  {
    id: "bvdv13", topic: "bvdv", type: "mc",
    q: "Mengapa pedet PI tidak membentuk antibodi terhadap BVDV?",
    opts: [
      "virus dikenali sebagai self saat imun belum matang",
      "virus menghancurkan semua sel plasma sebelum terbentuk",
      "antibodi maternal menetralkan virus seumur hidup",
      "virus tidak punya protein yang dikenali imun"
    ],
    a: 0,
    why: "Infeksi terjadi sebelum sistem imun janin matang, sehingga virus dikenali sebagai self dan pedet menjadi imunotoleran. Akibatnya antibodi tidak terbentuk, tetapi virus terus dishedding seumur hidup."
  },

  /* ================= VSV (12) ================= */
  {
    id: "q76", topic: "vsv", type: "mc",
    q: "Virion berbentuk peluru, −ssRNA ±11.161 nukleotida, dan menginfeksi kuda maupun sapi adalah ...",
    opts: [
      "Vesicular stomatitis virus (Rhabdoviridae)",
      "Foot-and-mouth disease virus (Picornaviridae)",
      "Bovine herpesvirus 1 (Herpesviridae)",
      "Lumpy skin disease virus (Poxviridae)"
    ],
    a: 0,
    why: "VSV = Rhabdoviridae, Vesiculovirus; −ssRNA 11.161 nt, virion 180 × 65 nm berbentuk peluru. FMDV (Picornaviridae) tidak menginfeksi kuda dan hanya hewan berkuku belah."
  },
  {
    id: "q77", topic: "vsv", type: "fill",
    q: "Urutan gen VSV dari 3′ ke 5′ adalah ... (tulis dengan tanda hubung, contoh: A-B-C-D-E)",
    a: ["n p m g l", "npmgl", "3 n p m g l 5"],
    why: "Genom VSV: 3′-N-P-M-G-L-5′. N membungkus RNA, P kofaktor polimerase, M perakitan/budding, G glikoprotein spike, L RdRp. Jembatan keledai: Nasi Putih Makan Goreng Lezat."
  },
  {
    id: "q78", topic: "vsv", type: "tf",
    q: "Kuda rentan terhadap vesicular stomatitis, sedangkan FMD tidak menginfeksi kuda.",
    a: true,
    why: "Karena itu keterlibatan kuda merupakan petunjuk penting untuk membedakan VS dari FMD. Meski demikian, diagnosis pasti tetap memerlukan RT-PCR/isolasi dan pelaporan ke otoritas veteriner."
  },
  {
    id: "q79", topic: "vsv", type: "mc",
    q: "Kasus vesikular hanya pada babi. Selain FMD, diagnosis banding yang harus dipertimbangkan adalah ...",
    opts: [
      "bovine viral diarrhea, IBR, dan bovine ephemeral fever pada sapi",
      "swine vesicular disease, vesicular exanthema of swine, dan Senecavirus A",
      "SFTS, lumpy skin disease, dan African swine fever pada babi",
      "scrapie, BSE, dan chronic wasting disease pada ruminansia"
    ],
    a: 1,
    why: "Sindrom vesikular babi mencakup FMD, SVD, VES, dan Senecavirus A; lesinya tidak dapat dibedakan secara klinis. Konfirmasi RT-PCR/isolasi wajib, dan FMD harus disingkirkan lebih dulu."
  },
  {
    id: "q80", topic: "vsv", type: "mc",
    q: "Sampel dan pengiriman paling tepat untuk suspek vesicular stomatitis adalah ...",
    opts: [
      "feses segar tanpa media pada suhu ruang selama satu minggu",
      "cairan/epitel vesikel baru dalam media TBTB/MEM, kirim dingin ≤48 jam",
      "swab rektal kering yang disimpan pada suhu 37 °C selama seminggu",
      "darah EDTA yang disimpan seminggu pada suhu ruang tanpa media"
    ],
    a: 1,
    why: "Titer virus tertinggi ada di cairan dan epitel vesikel yang baru pecah. Kirim dingin (ice pack) bila tiba ≤48 jam; lebih lama gunakan dry ice. Probang orofaring-esofageal dapat menjadi alternatif pada ruminansia."
  },
  {
    id: "q81", topic: "vsv", type: "multi",
    q: "Tindakan setelah VS dikonfirmasi meliputi ... (pilih semua yang benar)",
    opts: [
      "vaksinasi massal dengan vaksin FMD",
      "isolasi hewan berlesi dan batasi lalu lintas",
      "desinfeksi kandang, peralatan, dan kendaraan",
      "antibiotik massal untuk semua hewan berlesi",
      "APD untuk pekerja karena VS zoonotik"
    ],
    a: [1, 2, 4],
    why: "Tidak ada antivirus spesifik; kunci kontrol adalah isolasi, biosekuriti, dan APD karena VS zoonotik. Vaksin FMD tidak relevan, dan antibiotik massal tidak mencegah infeksi virus."
  },
  {
    id: "vsv7", topic: "vsv", type: "mc",
    q: "Dua kelompok virus utama penyebab vesicular stomatitis adalah ...",
    opts: [
      "New Jersey dan Indiana vesiculovirus",
      "Cocal dan Alagoas vesiculovirus",
      "Vesiculovirus dan ephemerovirus",
      "Indiana vesiculovirus dan lyssavirus"
    ],
    a: 0,
    why: "VSV terdiri dari New Jersey vesiculovirus (VSNJV) dan Indiana vesiculovirus (VSIV). Cocal dan Alagoas merupakan kelompok yang terkait Indiana; ephemerovirus menyebabkan bovine ephemeral fever, bukan VS."
  },
  {
    id: "vsv8", topic: "vsv", type: "mc",
    q: "Protein VSV yang membentuk spike dan berperan dalam perlekatan serta fusi adalah ...",
    opts: ["G", "N", "P", "M"],
    a: 0,
    why: "G (glycoprotein) membentuk spike dan berperan pada perlekatan serta fusi. N membungkus RNA, P menjadi kofaktor polimerase, dan M membantu perakitan serta budding."
  },
  {
    id: "vsv9", topic: "vsv", type: "mc",
    q: "Karena genom VSV berpolaritas negatif, langkah awal setelah virus masuk adalah ...",
    opts: [
      "RdRp mentranskripsi genom menjadi mRNA",
      "ribosom inang langsung menerjemahkan genom",
      "genom disalin menjadi DNA lalu ke nukleus",
      "genom dipecah menjadi segmen sebelum transkripsi"
    ],
    a: 0,
    why: "RNA negatif tidak dapat langsung diterjemahkan ribosom. Kompleks N–P–L membawa RdRp yang mentranskripsi genom menjadi mRNA virus; replikasi genom memakai salinan RNA positif penuh sebagai cetakan."
  },
  {
    id: "vsv10", topic: "vsv", type: "mc",
    q: "Pola musiman VSV di wilayah beriklim sedang adalah ...",
    opts: [
      "meningkat saat panas dan berhenti setelah frost",
      "meningkat pada musim dingin dan memuncak saat salju",
      "tidak berubah sepanjang tahun karena kontak langsung",
      "hanya muncul pada musim gugur setelah panen"
    ],
    a: 0,
    why: "Di wilayah beriklim sedang, kasus VSV muncul pada musim panas dan berhenti setelah frost pertama, sejalan dengan aktivitas vektor. Di daerah tropis, kasus dapat meningkat pada akhir musim hujan atau awal kemarau."
  },
  {
    id: "vsv11", topic: "vsv", type: "mc",
    q: "Vektor yang bukti transmisi biologis eksperimentalnya paling kuat untuk VSV adalah ...",
    opts: [
      "Simulium (black flies)",
      "Aedes aegypti",
      "Culicoides sonorensis",
      "Lutzomyia sand flies"
    ],
    a: 0,
    why: "Simulium (black flies) memiliki bukti eksperimental transmisi biologis paling kuat, termasuk transmisi ke babi dan sapi. Culicoides sonorensis juga dapat terinfeksi oral dan mencapai kelenjar saliva; peran Aedes masih kontroversial."
  },
  {
    id: "vsv12", topic: "vsv", type: "tf",
    q: "VSV bersifat zoonotik, tetapi gejala pada manusia umumnya mirip influenza dan jarang berupa vesikel.",
    a: true,
    why: "Menurut WOAH Manual, manusia yang terpapar VSV dapat mengalami sindrom mirip influenza, umumnya tanpa vesikel. Karena itu APD dan higiene tangan penting saat menangani hewan sakit atau virus hidup."
  },

  /* ================= LSD (12) ================= */
  {
    id: "q82", topic: "lsd", type: "mc",
    q: "Histopatologi nodul menunjukkan inklusi eosinofilik intrasitoplasmik dan vaskulitis dermal. Virus DNA ±150 kb, replikasi di sitoplasma. Agennya ...",
    opts: [
      "Bovine herpesvirus 1 (Herpesviridae)",
      "Lumpy skin disease virus (Capripoxvirus)",
      "Bovine viral diarrhea virus (Flaviviridae)",
      "Vesicular stomatitis virus (Rhabdoviridae)"
    ],
    a: 1,
    why: "LSDV = Poxviridae, Capripoxvirus, dsDNA ±150 kb, replikasi di sitoplasma → inklusi intrasitoplasmik dan viral factory perinuklear. BoHV-2 (pseudo-LSD) justru memberi inklusi intranuklear dan sinsitia."
  },
  {
    id: "q83", topic: "lsd", type: "fill",
    q: "LSDV menyebar terutama secara mekanis melalui vektor ... penghisap darah (kelompok hewan).",
    a: ["artropoda", "arthropoda", "serangga", "vektor artropoda"],
    why: "Transmisi utama LSD adalah vektor artropoda (nyamuk, lalat penghisap darah, caplak) secara mekanis. Kontak langsung kurang efisien; fomit dan sekresi berperan dalam biosekuriti."
  },
  {
    id: "q84", topic: "lsd", type: "tf",
    q: "LSD adalah penyakit zoonotik yang dapat menular ke manusia melalui kontak kulit.",
    a: false,
    why: "LSDV tidak menular ke manusia dan tidak dikategorikan zoonosis. Namun penanganan sampel/kultur tetap memerlukan biosafety sesuai penilaian risiko biologis."
  },
  {
    id: "q85", topic: "lsd", type: "mc",
    q: "Sampel dengan hasil PCR paling diagnostik untuk LSD adalah ...",
    opts: [
      "swab hidung dari sapi yang sedang demam",
      "biopsi nodul kulit atau keropeng lesi",
      "serum akut tanpa serum konvalesen",
      "urin segar yang dikumpulkan pagi hari"
    ],
    a: 1,
    why: "Nodul dan keropeng mengandung virus konsentrasi tinggi; PCR konvensional/real-time adalah metode utama. Darah EDTA/buffy coat berguna saat viremia; histopatologi menunjukkan inklusi intrasitoplasmik."
  },
  {
    id: "q86", topic: "lsd", type: "mc",
    q: "Vaksin homolog yang digunakan untuk LSD adalah ...",
    opts: [
      "vaksin FMD inaktif dengan adjuvan",
      "Neethling, LSDV hidup teratenuasi",
      "vaksin rabies inaktif",
      "vaksin PPR hidup teratenuasi"
    ],
    a: 1,
    why: "Vaksin hidup teratenuasi homolog strain Neethling (LSDV) atau heterolog sheeppox/goatpox memanfaatkan respons silang Capripoxvirus. Reaksi pascavaksinasi dapat berupa demam dan penurunan produksi susu sementara."
  },
  {
    id: "q87", topic: "lsd", type: "mc",
    q: "Riwayat masuknya LSD ke Indonesia yang benar adalah ...",
    opts: [
      "2019 di Badung, Bali; Riau pertama 13 Januari 2026",
      "2022 di Indragiri Hulu, Riau; Bali pertama 13 Januari 2026",
      "2020 di Jakarta; Bali pertama 13 Januari 2022",
      "2024 di Indragiri Hulu; Bali pertama 13 Januari 2025"
    ],
    a: 1,
    why: "Kasus LSD pertama Indonesia dilaporkan 2022 di Indragiri Hulu, Riau. Pada 13 Januari 2026 LSD terdeteksi pertama kali di Bali. Sejak 2022 LSD menyebar ke 21 provinsi."
  },
  {
    id: "lsd7", topic: "lsd", type: "mc",
    q: "LSD pertama kali dikenali pada tahun 1929 di ...",
    opts: ["Zambia", "Kenya", "India", "Australia"],
    a: 0,
    why: "LSD pertama kali dikenali di Zambia pada 1929, lalu menyebar di Afrika dan Timur Tengah. Pada 2012–2022 terjadi perluasan ke Eropa Tenggara, Balkan, Rusia, dan Asia; Indonesia melaporkan kasus pertama pada 2022 di Riau."
  },
  {
    id: "lsd8", topic: "lsd", type: "mc",
    q: "Pernyataan yang paling tepat tentang kerentanan terhadap LSD adalah ...",
    opts: [
      "Bos taurus umumnya lebih berat daripada Bos indicus",
      "Bos indicus selalu menunjukkan penyakit paling berat",
      "kerbau air kebal dan tidak pernah terinfeksi",
      "sapi potong lebih rentan daripada sapi perah laktasi"
    ],
    a: 0,
    why: "Bos taurus umumnya menunjukkan penyakit lebih berat daripada Bos indicus; breed berkulit tipis dan sapi laktasi dapat lebih rentan. Kerbau air juga rentan, dan keparahan dipengaruhi strain, umur, breed, imunitas, serta kepadatan vektor."
  },
  {
    id: "lsd9", topic: "lsd", type: "mc",
    q: "Pernyataan yang paling tepat tentang transmisi LSD adalah ...",
    opts: [
      "vektor artropoda berperan utama secara mekanis",
      "kontak langsung antarsapi adalah jalur paling efisien",
      "penularan hanya terjadi melalui semen beku",
      "virus menyebar terutama melalui aerosol jarak jauh"
    ],
    a: 0,
    why: "LSDV menyebar terutama secara mekanis melalui vektor artropoda penghisap darah seperti nyamuk, lalat, dan caplak. Kontak langsung alami dinilai kurang efisien; fomit dan sekresi lebih sebagai perhatian biosekuriti."
  },
  {
    id: "lsd10", topic: "lsd", type: "mc",
    q: "Nodul kulit khas LSD memiliki ciri ...",
    opts: [
      "multiple, firm, 0,5–5 cm, dapat sit-fast",
      "tunggal, lunak, kurang dari 1 cm, cepat hilang",
      "vesikel berisi cairan jernih di sekitar mulut",
      "plak bersisik tanpa penebalan pada dermis"
    ],
    a: 0,
    why: "Nodul LSD umumnya multipel, berbatas tegas, firm, berukuran 0,5–5 cm, dan dapat mengalami nekrosis membentuk sit-fast. Lesi melibatkan epidermis dan dermis, kadang sampai subkutis atau otot."
  },
  {
    id: "lsd11", topic: "lsd", type: "mc",
    q: "Lesi nodular pada sapi yang lebih ringan, disertai sinsitia dan inklusi intranuklear, lebih mengarah ke ...",
    opts: [
      "pseudo-LSD / bovine herpes mammillitis",
      "LSDV, karena inklusinya juga intranuklear",
      "dermatofitosis, karena jamur membentuk sinsitia",
      "besnoitiosis, karena kista berisi bradizoit"
    ],
    a: 0,
    why: "Pseudo-LSD (bovine herpes mammillitis, BoHV-2) umumnya lebih ringan dan superfisial, dengan sinsitia serta badan inklusi intranuklear. LSDV justru memberi inklusi eosinofilik intrasitoplasmik."
  },
  {
    id: "lsd12", topic: "lsd", type: "mc",
    q: "Mengapa PCR tetap dapat mendeteksi LSDV setelah antibodi netralisasi terbentuk?",
    opts: [
      "PCR mendeteksi genom virus, bukan antibodi",
      "PCR menetralkan antibodi sebelum amplifikasi",
      "PCR hanya bekerja pada serum konvalesen",
      "PCR mengukur titer antibodi secara kuantitatif"
    ],
    a: 0,
    why: "PCR mendeteksi materi genetik LSDV, bukan antibodi, sehingga tetap positif meskipun antibodi netralisasi sudah terbentuk. PCR tetap tidak otomatis membuktikan virus masih infeksius."
  },

  /* ================= SFTS (12) ================= */
  {
    id: "q88", topic: "sfts", type: "mc",
    q: "Virus RNA tiga segmen (L/M/S) dengan strategi ambisense pada segmen S adalah ...",
    opts: [
      "Bovine viral diarrhea virus (Pestivirus)",
      "SFTS virus (Dabie bandavirus)",
      "Nipah virus (Henipavirus)",
      "Japanese encephalitis virus (Flavivirus)"
    ],
    a: 1,
    why: "SFTSV = Phenuiviridae, Bandavirus; −ssRNA tiga segmen: L (RdRp), M (Gn/Gc), S (NP + NSs, ambisense). NSs menekan interferon; sel target monosit, makrofag, dan sel B."
  },
  {
    id: "q89", topic: "sfts", type: "fill",
    q: "Vektor utama SFTS virus di Asia Timur adalah caplak ...",
    a: ["haemaphysalis longicornis", "hemaphysalis longicornis", "asian longhorned tick", "h longicornis"],
    why: "Haemaphysalis longicornis (Asian longhorned tick) adalah vektor utama. Virus juga terdeteksi pada H. flava, H. kitaokai, H. megaspinosa, dan Amblyomma testudinarium."
  },
  {
    id: "q90", topic: "sfts", type: "tf",
    q: "Hanya caplak Haemaphysalis longicornis dewasa yang dapat menularkan SFTSV; larva dan nimfa tidak.",
    a: false,
    why: "Semua stadium — larva, nimfa, dan dewasa — membutuhkan darah dan dapat berpindah inang, sehingga semuanya berperan menularkan SFTSV. Burung migran membantu menyebarkan caplak pradewasa jarak jauh."
  },
  {
    id: "q91", topic: "sfts", type: "mc",
    q: "Angka fatalitas kasus (CFR) SFTS yang paling tepat adalah ...",
    opts: [
      "kucing ±6%, anjing ±12%, manusia 40–60% pada kasus berat",
      "kucing ±60%, anjing ±40% pada kasus berat, manusia 6–12%",
      "kucing ±40%, anjing ±60% pada kasus berat, manusia 1–6%",
      "kucing ±12%, anjing ±6% pada kasus berat, manusia 40–60%"
    ],
    a: 1,
    why: "CFR kucing dilaporkan 62,5% pada satu studi (≈60%), anjing ±40% pada kasus berat, manusia 6–12%. Kucing sering menunjukkan demam, ikterus, leukopenia, trombositopenia, dan viremia sangat tinggi."
  },
  {
    id: "q92", topic: "sfts", type: "mc",
    q: "Uji konfirmasi paling tepat pada fase akut SFTS adalah ...",
    opts: [
      "pewarnaan Gram dari darah tepi untuk bakteri piogenik",
      "RT-PCR/real-time RT-PCR dari darah, saliva, atau swab",
      "uji tuberkulin intradermal pada lengan bagian volar",
      "ELISA antigen urin yang diperiksa tiga minggu kemudian"
    ],
    a: 1,
    why: "Fase akut dideteksi dengan RT-PCR (RNA virus). Serologi IgM/IgG dan netralisasi memerlukan serum berpasangan. Pada kucing fatal, viremia dapat mencapai 10^11 kopi/mL."
  },
  {
    id: "q93", topic: "sfts", type: "multi",
    q: "Cara penularan SFTSV ke manusia meliputi ... (pilih semua yang benar)",
    opts: [
      "gigitan caplak yang terinfeksi",
      "transmisi transovarial dari induk caplak ke telurnya",
      "kontak darah/cairan tubuh hewan terinfeksi tanpa APD",
      "kontak dengan darah/cairan tubuh pasien (nosokomial)",
      "konsumsi daging domba yang kurang matang"
    ],
    a: [0, 2, 3],
    why: "SFTS menular ke manusia melalui gigitan caplak dan kontak langsung dengan darah/cairan tubuh hewan atau pasien. Transovarial adalah cara virus bertahan pada caplak, bukan jalur infeksi ke manusia; daging domba bukan sumber penularan."
  },
  {
    id: "q94", topic: "sfts", type: "fill",
    q: "SFTSV termasuk genus ... dalam famili Phenuiviridae.",
    a: ["bandavirus", "genus bandavirus", "dabie bandavirus"],
    why: "SFTSV = Dabie bandavirus (sebelumnya kelompok Phlebovirus). Nama spesies modern: Bandavirus dabieense. Tiga segmen genom memungkinkan reassortment dan peningkatan keragaman genetik."
  },
  {
    id: "sfts8", topic: "sfts", type: "mc",
    q: "Segmen M genom SFTSV mengode ...",
    opts: [
      "glikoprotein Gn dan Gc",
      "RNA-dependent RNA polymerase",
      "nukleokapsid dan protein NSs",
      "protein matriks dan protein G"
    ],
    a: 0,
    why: "Segmen L mengode RdRp, segmen M mengode prekursor glikoprotein yang diproses menjadi Gn dan Gc, sedangkan segmen S mengode NP dan NSs dengan strategi ambisense."
  },
  {
    id: "sfts9", topic: "sfts", type: "mc",
    q: "Sel target utama SFTSV dan efek protein NSs adalah ...",
    opts: [
      "monosit, makrofag, sel B; NSs menekan interferon",
      "neuron, astrosit, oligodendrosit; NSs memicu apoptosis",
      "sel epitel usus; NSs meningkatkan replikasi bakteri",
      "eritrosit, trombosit, sel plasma; NSs mengaktifkan komplemen"
    ],
    a: 0,
    why: "SFTSV menargetkan monosit, makrofag, dan sel B. Protein NSs menghambat respons imun bawaan, terutama jalur interferon, sehingga membantu virus menghindari pertahanan awal inang."
  },
  {
    id: "sfts10", topic: "sfts", type: "mc",
    q: "Temuan klinis khas SFTS pada kucing adalah ...",
    opts: [
      "demam, ikterus, leukopenia, trombositopenia",
      "batuk kering, sesak napas, dan polisitemia",
      "vesikel mulut, hipersalivasi, pododermatitis",
      "pruritus hebat, wool loss, dan ataksia"
    ],
    a: 0,
    why: "Kucing dengan SFTS dapat menunjukkan anoreksia, letargi, demam, muntah, diare, ikterus, leukopenia, trombositopenia, dan peningkatan enzim hati. Viremia dapat sangat tinggi dan CFR dilaporkan 62,5% pada satu studi."
  },
  {
    id: "sfts11", topic: "sfts", type: "mc",
    q: "SFTS pada anjing umumnya ...",
    opts: [
      "subklinis, tetapi kasus berat bisa terjadi",
      "selalu fatal dengan ikterus dalam beberapa hari",
      "tanpa kemungkinan menularkan virus ke manusia",
      "hanya terjadi pada anjing yang belum divaksin rabies"
    ],
    a: 0,
    why: "Sebagian besar infeksi SFTS pada anjing bersifat subklinis; seroprevalensi pada studi tertentu mencapai sekitar 52%. Kasus berat dan kematian tetap dapat terjadi, dan anjing berpotensi menularkan virus melalui gigitan atau cairan tubuh."
  },
  {
    id: "sfts12", topic: "sfts", type: "fill",
    q: "Masa inkubasi SFTS setelah gigitan caplak terinfeksi umumnya ... hari. (contoh format: 6-14)",
    a: ["6-14", "6 14", "6 sampai 14", "6–14", "enam sampai empat belas"],
    why: "Masa inkubasi SFTS umumnya 6–14 hari. Gejala khas berupa demam, trombositopenia, leukopenia, dan peningkatan enzim hati; kasus berat dapat berkembang menjadi kegagalan multiorgan."
  },

  /* ================= PRION (12) ================= */
  {
    id: "q95", topic: "prion", type: "mc",
    q: "Perbedaan utama PrP-C dan PrP-Sc adalah ...",
    opts: [
      "PrP-C kaya β-sheet dan tidak larut; PrP-Sc kaya α-helix dan tetap larut",
      "PrP-C kaya α-helix dan larut; PrP-Sc kaya β-sheet, tidak larut, resisten proteinase K",
      "PrP-C mengandung DNA untai ganda; PrP-Sc hanya mengandung RNA untai tunggal",
      "PrP-C lebih kecil karena dipotong ribosom; PrP-Sc adalah protein utuh yang resisten"
    ],
    a: 1,
    why: "Urutan asam amino sama; yang berbeda adalah konformasi. PrP-C: α-helix ±43%, β-sheet ±3%, larut, sensitif protease. PrP-Sc: β-sheet ±43%, tidak larut, resisten proteinase K → fragmen PrP 27–30."
  },
  {
    id: "q96", topic: "prion", type: "fill",
    q: "Fragmen PrP-Sc yang resisten proteinase K dan terdeteksi pada western blot berukuran ... kDa.",
    a: ["27 30", "27 30 kda", "prp 27 30", "27-30"],
    why: "Digesti proteinase K memotong bagian N-terminal dan menyisakan inti resisten PrP 27–30 kDa. Inilah dasar deteksi western blot dan IHC anti-PrP."
  },
  {
    id: "q97", topic: "prion", type: "tf",
    q: "Infektivitas prion berasal dari asam nukleatnya yang sangat resisten terhadap nuklease.",
    a: false,
    why: "Prion tidak mengandung asam nukleat; infektivitasnya berasal dari protein salah lipat (PrP-Sc). Hipotesis protein-only didukung kegagalan mendeteksi genom pada preparat murni dan tikus PrP-knockout yang resisten."
  },
  {
    id: "q98", topic: "prion", type: "mc",
    q: "Wabah BSE Inggris (1986–1990-an, >172.000 kasus). Sumber dan pengendalian utamanya adalah ...",
    opts: [
      "air minum terkontaminasi; klorinasi dan filtrasi bertingkat",
      "tepung daging-tulang terkontaminasi; larangan pakan, hapus SRM",
      "vektor caplak; insektisida dan pemutusan siklus hidup caplak",
      "semen terinfeksi; uji semen dan inseminasi pejantan terpilih"
    ],
    a: 1,
    why: "BSE muncul dari daur ulang MBM ruminansia. Larangan pakan (1989), penghapusan SRM (otak, medula, limpa, tonsil, usus), dan surveilans menurunkan kasus drastis. Masa inkubasi panjang dan selalu fatal."
  },
  {
    id: "q99", topic: "prion", type: "mc",
    q: "Domba 4 tahun dengan pruritus hebat, wool loss, ataksia, staring eyes, dan spongiosis otak. Penyakitnya ...",
    opts: [
      "Scrapie pada domba",
      "BSE pada sapi",
      "LSD pada sapi",
      "Rabies pada domba"
    ],
    a: 0,
    why: "Scrapie adalah prototipe TSE domba/kambing; inkubasi 2–5 tahun, pruritus dan perilaku menggaruk khas. Nor98 atipikal memiliki lesi di serebelum dan sering pada domba tua. Diagnosis: histopatologi, IHC anti-PrP, western blot."
  },
  {
    id: "q100", topic: "prion", type: "fill",
    q: "Protokol autoklaf yang disarankan untuk dekontaminasi instrumen terkontaminasi prion adalah 132 °C selama ... menit.",
    a: ["90", "90 menit", "sembilan puluh"],
    why: "Autoklaf 132 °C selama 90 menit menurunkan titer ~10^7,4; NaOH 1 M ~10^6–8. Formaldehida hanya ~10^2 dan UV tidak efektif. Prion sangat resisten terhadap inaktivasi rutin."
  },
  {
    id: "prion7", topic: "prion", type: "mc",
    q: "Istilah prion merupakan akronim dari ...",
    opts: [
      "proteinaceous infectious particle",
      "proteinase-resistant infectious agent",
      "prion-induced neurotoxic aggregate",
      "proteolipid infectious virion"
    ],
    a: 0,
    why: "Prion adalah akronim proteinaceous infectious particle, yaitu partikel infeksius yang tersusun dari protein salah lipat (PrP-Sc). Prion tidak diklasifikasikan seperti virus; tidak ada famili, genus, atau spesies."
  },
  {
    id: "prion8", topic: "prion", type: "multi",
    q: "Manakah yang termasuk penyakit prion pada hewan? (pilih semua yang benar)",
    opts: [
      "scrapie pada domba dan kambing",
      "rabies pada anjing dan kucing",
      "BSE pada sapi",
      "lumpy skin disease pada sapi",
      "chronic wasting disease pada rusa dan elk"
    ],
    a: [0, 2, 4],
    why: "Penyakit prion hewan meliputi scrapie, BSE, chronic wasting disease, ensefalopati menular pada mink, dan ensefalopati spongiformis pada kucing. Rabies disebabkan virus, sedangkan LSD disebabkan poxvirus."
  },
  {
    id: "prion9", topic: "prion", type: "mc",
    q: "Setelah prion scrapie tertelan, infeksi paling awal terdeteksi di ...",
    opts: [
      "usus, tonsil, limpa, dan getah bening",
      "korteks serebri dan hipokampus",
      "medula spinalis dan ganglion trigeminal",
      "paru, hati, dan ginjal"
    ],
    a: 0,
    why: "Setelah masuk melalui rute oral, PrP-Sc terdeteksi lebih dulu di usus, tonsil, limpa, dan kelenjar getah bening, lalu menyebar ke sistem saraf pusat. Plasenta dan cairan kelahiran dapat mencemari padang penggembalaan."
  },
  {
    id: "prion10", topic: "prion", type: "mc",
    q: "Kerentanan domba terhadap scrapie klasik paling dipengaruhi oleh ...",
    opts: [
      "polimorfisme gen prion pada residu 136 dan 171",
      "jumlah antibodi anti-PrP yang beredar di darah",
      "kadar tembaga pada pakan hijauan yang diberikan",
      "spesies caplak yang menggigit domba di padang"
    ],
    a: 0,
    why: "Kerentanan scrapie klasik sangat dipengaruhi polimorfisme gen prion, terutama pada residu 136 dan 171. Breed seperti Suffolk dan Hampshire lebih rentan; seleksi genotipe resisten menjadi dasar program pengendalian."
  },
  {
    id: "prion11", topic: "prion", type: "mc",
    q: "Prion tidak menimbulkan respons inflamasi atau imun yang nyata karena ...",
    opts: [
      "PrP-Sc berasal dari protein self inang",
      "prion membunuh semua sel imun sebelum dikenali",
      "prion tidak pernah mencapai jaringan limfoid",
      "prion dilapisi oleh antibodi maternal"
    ],
    a: 0,
    why: "PrP-Sc merupakan isoform salah lipat dari protein inang sendiri (PrP-C), sehingga sistem imun tidak mengenalinya sebagai benda asing. Akibatnya lesi spongiform dan degenerasi neuron terjadi tanpa inflamasi yang nyata."
  },
  {
    id: "prion12", topic: "prion", type: "mc",
    q: "Chronic wasting disease (CWD) pada rusa dan elk paling tepat digambarkan sebagai ...",
    opts: [
      "TSE menular di kandang, sumbernya belum pasti",
      "penyakit bakteri yang dapat diobati antibiotik",
      "zoonosis yang telah terbukti menular ke manusia",
      "penyakit genetik yang hanya muncul pada rusa tua"
    ],
    a: 0,
    why: "CWD adalah TSE pada rusa dan elk dengan sumber infeksi yang belum pasti dan sangat menular di antara hewan yang dikandangkan berdekatan. Belum ada bukti kuat penularan CWD ke manusia, tetapi kehati-hatian tetap diterapkan."
  }
];

/* Sebar posisi kunci pilihan ganda agar tidak selalu di A saat pengacakan opsi dimatikan. */
(function varyMcAnswerPositions() {
  QUIZ.forEach(function (q, qi) {
    if (q.type !== "mc" || !q.opts || q.opts.length < 2) return;
    const n = q.opts.length;
    const shift = (qi * 3 + 1) % n;
    if (!shift) return;
    const old = q.opts.slice();
    q.opts = old.slice(shift).concat(old.slice(0, shift));
    q.a = (q.a - shift + n) % n;
  });
})();
