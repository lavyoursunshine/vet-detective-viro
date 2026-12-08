/* =========================================================
   BANK SOAL KUIS PEMAHAMAN — 100 soal
   Tipe: mc (pilihan ganda), tf (benar/salah),
         fill (isian singkat), multi (pilih semua yang benar)
   Bobot topik: VBD 31 · Emerging 32 · IBR 6 · BVDV 6
                VSV 6 · LSD 6 · SFTS 7 · Prion 6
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
  /* ================= VECTOR-BORNE DISEASES (31) ================= */
  {
    id: "q1", topic: "vbd", type: "mc",
    q: "Penyakit tular vektor (vector-borne diseases) menyumbang ... dari seluruh penyakit infeksi di dunia.",
    opts: ["lebih dari 17%", "sekitar 2%", "hampir 50%", "kurang dari 1%"],
    a: 0,
    why: "VBD mencakup lebih dari 17% penyakit infeksi global dan menyebabkan lebih dari 700.000 kematian manusia per tahun. Sekitar 23% penyakit infeksi baru (emerging) berkaitan dengan penularan melalui vektor."
  },
  {
    id: "q2", topic: "vbd", type: "fill",
    q: "Setiap tahun diperkirakan lebih dari ... kematian manusia terjadi akibat penyakit tular vektor. (tulis angka, contoh format: 700000)",
    a: ["700000", "700 ribu", "700ribu", "700.000"],
    why: "WHO memperkirakan >700.000 kematian per tahun akibat VBD. Beban tertinggi ada di kawasan tropis–subtropis dan paling berdampak pada masyarakat miskin dan rentan."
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
    id: "q4", topic: "vbd", type: "tf",
    q: "Pada vektor biologis, patogen harus bereplikasi dan melewati masa inkubasi ekstrinsik sebelum vektor mampu menularkannya.",
    a: true,
    why: "Vektor biologis mendukung replikasi/perkembangan patogen. EIP adalah waktu sampai patogen mencapai kelenjar saliva (atau organ transmisi lain), sehingga vektor baru infektif setelah periode tersebut."
  },
  {
    id: "q5", topic: "vbd", type: "fill",
    q: "Masa inkubasi ekstrinsik (waktu patogen berkembang di dalam tubuh vektor) disingkat ...",
    a: ["eip", "extrinsic incubation period", "masa inkubasi ekstrinsik"],
    why: "EIP = extrinsic incubation period. Pada arbovirus umumnya 7–14 hari, bergantung pada virus, spesies vektor, dan suhu lingkungan."
  },
  {
    id: "q6", topic: "vbd", type: "mc",
    q: "EIP arbovirus umumnya 7–14 hari. Bagaimana pengaruh suhu yang lebih tinggi (dalam rentang yang sesuai) terhadap EIP?",
    opts: [
      "memperpendek EIP sehingga vektor lebih cepat infektif",
      "memperpanjang EIP sehingga penularan melambat",
      "tidak berpengaruh sama sekali terhadap EIP",
      "hanya berpengaruh pada stadium larva dan nimfa"
    ],
    a: 0,
    why: "Suhu yang lebih tinggi dalam rentang optimal mempercepat replikasi virus di tubuh vektor → EIP lebih pendek → vektor lebih cepat menularkan. Inilah salah satu alasan perubahan iklim memperluas risiko VBD."
  },
  {
    id: "q7", topic: "vbd", type: "multi",
    q: "Manakah yang termasuk ciri vektor biologis? (pilih semua yang benar)",
    opts: [
      "patogen bereplikasi atau berkembang di dalam tubuh vektor",
      "terdapat masa inkubasi ekstrinsik sebelum vektor infektif",
      "vektor dapat tetap infektif sepanjang hidupnya",
      "masa inkubasi ekstrinsik memanjang saat suhu lingkungan naik",
      "patogen hanya menempel di alat mulut dan tidak bereplikasi"
    ],
    a: [0, 1, 2],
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
    id: "q9", topic: "vbd", type: "tf",
    q: "Transmisi transstadial berarti virus dipertahankan dari stadium larva → nimfa → dewasa pada caplak.",
    a: true,
    why: "Transstadial adalah pemeliharaan patogen antarstadium perkembangan vektor. Pada caplak, virus dapat bertahan melewati molting sehingga nimfa dan dewasa tetap infektif."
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
    id: "q12", topic: "vbd", type: "tf",
    q: "Manusia dan kuda merupakan dead-end host JE karena viremianya terlalu rendah untuk menginfeksi nyamuk.",
    a: true,
    why: "Pada dead-end host, viremia tidak mencapai ambang yang dibutuhkan vektor. Manusia dan kuda tetap bisa sakit ensefalitis, tetapi tidak menjadi sumber penularan — karena itu kontrol diarahkan ke babi/burung dan nyamuk."
  },
  {
    id: "q13", topic: "vbd", type: "multi",
    q: "Intervensi yang tepat untuk klaster Japanese encephalitis di desa agraris adalah ... (pilih semua yang benar)",
    opts: [
      "vaksinasi babi sebagai inang penguat",
      "pengendalian nyamuk dan pengelolaan genangan sawah",
      "vaksinasi manusia di daerah berisiko",
      "membunuh seluruh burung air di wilayah tersebut",
      "memberi antibiotik massal pada babi dan unggas"
    ],
    a: [0, 1, 2],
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
    id: "q15", topic: "vbd", type: "fill",
    q: "Genus nyamuk yang menjadi vektor utama West Nile virus adalah ...",
    a: ["culex", "genus culex", "culex spp", "culex sp"],
    why: "WNV ditularkan terutama oleh Culex pipiens, Cx. quinquefasciatus, dan spesies Culex lain. Karena itu surveilans nyamuk Culex dan kematian burung menjadi peringatan dini."
  },
  {
    id: "q16", topic: "vbd", type: "tf",
    q: "Sekitar 80% infeksi West Nile virus pada manusia tidak bergejala, dan kurang dari 1% berkembang menjadi penyakit neuroinvasif.",
    a: true,
    why: "Mayoritas infeksi WNV pada manusia asimtomatik (±80%). Sekitar 20% mengalami demam ringan (West Nile fever), dan <1% berkembang menjadi ensefalitis/meningitis, terutama pada usia lanjut dan imunosupresi."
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
    id: "q18", topic: "vbd", type: "fill",
    q: "Virus CCHF termasuk famili ...",
    a: ["nairoviridae", "family nairoviridae", "famili nairoviridae"],
    why: "CCHFV = Nairoviridae. Famili ini juga mencakup Nairobi sheep disease virus (Ganjam virus). Virus RNA negatif bersegmen tiga, vektor caplak."
  },
  {
    id: "q19", topic: "vbd", type: "multi",
    q: "Cara penularan CCHF ke manusia meliputi ... (pilih semua yang benar)",
    opts: [
      "gigitan caplak Hyalomma yang terinfeksi",
      "kontak dengan darah atau cairan tubuh hewan terinfeksi",
      "penularan nosokomial dari pasien ke tenaga kesehatan",
      "menghirup aerosol jarak jauh seperti pada influenza",
      "konsumsi daging babi mentah yang tidak dimasak"
    ],
    a: [0, 1, 2],
    why: "CCHF menular lewat gigitan caplak, kontak darah/jaringan hewan, dan cairan tubuh pasien. Penularan aerosol jarak jauh bukan pola utama, dan babi bukan inang CCHF."
  },
  {
    id: "q20", topic: "vbd", type: "mc",
    q: "Satu-satunya arbovirus dengan genom DNA dan vektor caplak lunak Ornithodoros adalah ...",
    opts: ["African swine fever virus", "Lumpy skin disease virus", "Bluetongue virus", "Rift Valley fever virus"],
    a: 0,
    why: "ASFV (Asfarviridae) adalah satu-satunya virus DNA dalam daftar arbovirus. Di Afrika bersiklus pada babi liar dan caplak lunak Ornithodoros; di Asia/Europe penyebaran utama justru melalui produk babi, fomit, dan kontak."
  },
  {
    id: "q21", topic: "vbd", type: "tf",
    q: "African swine fever bersifat zoonotik dan dapat menular ke manusia melalui gigitan nyamuk.",
    a: false,
    why: "ASF tidak zoonotik: hanya menginfeksi babi dan babi liar. Tidak ada risiko infeksi pada manusia, tetapi wabahnya berdampak ekonomi besar dan perlu biosekuriti ketat."
  },
  {
    id: "q22", topic: "vbd", type: "mc",
    q: "Mortalitas African swine fever pada babi dapat mencapai ...",
    opts: ["100%", "10%", "30%", "5%"],
    a: 0,
    why: "ASF adalah penyakit hemoragik akut dengan mortalitas hingga 100% pada populasi naif. Belum ada vaksin komersial yang luas; kunci kontrol adalah biosekuriti, larangan swill, dan pengendalian lalu lintas."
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
    id: "q24", topic: "vbd", type: "fill",
    q: "Vektor utama African horse sickness adalah agas penghisap darah genus ...",
    a: ["culicoides", "genus culicoides", "culicoides spp"],
    why: "AHS ditularkan Culicoides (midges), terutama C. imicola. Virus orbivirus ini menyebabkan penyakit kardiovaskular akut pada kuda dengan mortalitas tinggi."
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
  {
    id: "q26", topic: "vbd", type: "tf",
    q: "Rift Valley fever bersifat zoonotik dan dapat menyebabkan abortus pada ruminansia.",
    a: true,
    why: "RVF menyerang domba, kambing, sapi, dan manusia. Pada hewan ditandai demam, abortus, dan kematian anak; pada manusia umumnya flu-like sampai demam berdarah/ensefalitis. Sampel RVF memerlukan biosafety tinggi."
  },
  {
    id: "q27", topic: "vbd", type: "mc",
    q: "Nairobi sheep disease ditularkan oleh ...",
    opts: [
      "Rhipicephalus appendiculatus",
      "Hyalomma marginatum, caplak gurun",
      "Culicoides imicola, agas penghisap",
      "Aedes aegypti, nyamuk rumah"
    ],
    a: 0,
    why: "Nairobi sheep disease (Nairoviridae) ditularkan caplak Rhipicephalus appendiculatus; virus yang sama dengan Ganjam virus di India. Domba dan kambing menunjukkan demam serta perdarahan dengan mortalitas tinggi."
  },
  {
    id: "q28", topic: "vbd", type: "mc",
    q: "Louping ill dan tick-borne encephalitis ditularkan oleh caplak ...",
    opts: ["Ixodes ricinus", "Culex pipiens", "Ornithodoros moubata", "Phlebotomus papatasi"],
    a: 0,
    why: "Keduanya flavivirus yang ditularkan Ixodes ricinus. Louping ill terutama pada domba dan red grouse di Inggris/Irlandia; TBE pada manusia dengan rodent sebagai reservoir."
  },
  {
    id: "q29", topic: "vbd", type: "fill",
    q: "Japanese encephalitis virus termasuk famili ...",
    a: ["flaviviridae", "famili flaviviridae", "family flaviviridae"],
    why: "JEV = Flaviviridae, genus Orthoflavivirus, +ssRNA. Famili yang sama mencakup WNV, dengue, Zika, yellow fever, dan TBE."
  },
  {
    id: "q30", topic: "vbd", type: "mc",
    q: "Perkiraan dampak penyakit tular caplak (TBD) pada ternak global adalah ...",
    opts: [
      "sekitar 80% populasi sapi dunia terdampak, kerugian ±USD 7 miliar per tahun",
      "sekitar 10% populasi sapi dunia, kerugian ±USD 1 juta per tahun",
      "sekitar 50% populasi sapi dunia, kerugian ±USD 7 juta per tahun",
      "kurang dari 5% populasi sapi dunia, kerugian ±USD 70 miliar per tahun"
    ],
    a: 0,
    why: "Sekitar 80% dari ±1,2 miliar sapi dunia diperkirakan terdampak TBD, dengan kerugian ekonomi ±USD 7 miliar/tahun. Dampaknya: penurunan produksi susu, gangguan pertumbuhan, gangguan reproduksi, dan kematian."
  },
  {
    id: "q31", topic: "vbd", type: "multi",
    q: "Faktor yang mendorong kemunculan (emergence) arbovirus meliputi ... (pilih semua yang benar)",
    opts: [
      "perubahan iklim dan pergeseran ke dataran lebih tinggi",
      "perdagangan dan perjalanan internasional",
      "perubahan penggunaan lahan dan urbanisasi",
      "peningkatan cakupan vaksinasi hewan",
      "penurunan kepadatan vektor akibat pengendalian kimia"
    ],
    a: [0, 1, 2],
    why: "Iklim, perdagangan/travel, dan perubahan lahan memengaruhi distribusi vektor serta kontak dengan inang. Vaksinasi dan pengendalian vektor justru alat kontrol, bukan pendorong emergence."
  },

  /* ================= EMERGING & RE-EMERGING (32) ================= */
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
    id: "q33", topic: "emerging", type: "mc",
    q: "Penyakit re-emerging adalah penyakit yang ...",
    opts: [
      "baru teridentifikasi pertama kali dan belum pernah dilaporkan sebelumnya",
      "sudah dikenal dan pernah menimbulkan masalah, lalu kembali muncul saat ini",
      "selalu berasal dari patogen yang sengaja dilepas dan bersifat pandemik",
      "hanya menyerang satwa liar dan tidak pernah menimbulkan masalah pada manusia"
    ],
    a: 1,
    why: "Re-emerging menekankan kemunculan kembali penyakit yang sudah dikenal (mis. FMD, rabies, ASF) akibat lemahnya surveilans, penurunan cakupan vaksinasi, perubahan ekologi, atau mobilitas ternak."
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
    id: "q36", topic: "emerging", type: "tf",
    q: "Antigenic shift berpotensi menimbulkan pandemi karena populasi belum memiliki imunitas terhadap kombinasi antigen yang baru.",
    a: true,
    why: "Karena segmen genom bertukar, hemagglutinin/neuraminidase bisa sangat berbeda dari virus yang bersirkulasi. Imunitas populasi rendah → penularan luas dan potensi pandemi. Drift biasanya hanya menurunkan efektivitas imunitas yang sudah ada."
  },
  {
    id: "q37", topic: "emerging", type: "multi",
    q: "Faktor yang berkontribusi terhadap penyakit emerging meliputi ... (pilih semua yang benar)",
    opts: [
      "deforestasi dan perubahan ekosistem",
      "perdagangan dan perjalanan internasional",
      "resistensi antimikroba dan resistensi vektor terhadap pestisida",
      "peningkatan sanitasi dan akses air bersih",
      "penguatan surveilans dan kapasitas laboratorium"
    ],
    a: [0, 1, 2],
    why: "Emergence didorong perubahan ekologi, mobilitas, dan adaptasi mikroba. Sanitasi yang lebih baik serta surveilans yang kuat justru menurunkan risiko dan mempercepat deteksi."
  },
  {
    id: "q38", topic: "emerging", type: "fill",
    q: "Clade H5N1 yang menyebar global sejak 2020 dan kemudian menginfeksi sapi perah adalah ...",
    a: ["2.3.4.4b", "2344b", "clade 2.3.4.4b", "2 3 4 4b"],
    why: "H5N1 clade 2.3.4.4b menyebar luas pada burung liar dan mamalia. Sejak Maret 2024 dilaporkan pada sapi perah di Amerika Serikat dengan tropisme kelenjar mamari."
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
    id: "q40", topic: "emerging", type: "tf",
    q: "H5N1 pada sapi perah pertama kali terdeteksi di Amerika Serikat pada Maret 2024.",
    a: true,
    why: "Deteksi pertama Maret 2024, kemudian menyebar ke lebih dari 1.000 peternakan di 17–19 negara bagian. Dua genotipe utama (B3.13 dan D1.1) berasal dari spillover burung liar."
  },
  {
    id: "q41", topic: "emerging", type: "mc",
    q: "Januari 2026: antibodi H5N1 ditemukan pada sapi perah di ... setelah kucing di peternakan tersebut mati.",
    opts: ["Friesland, Belanda", "Riau, Indonesia", "Victoria, Australia", "Hokkaido, Jepang"],
    a: 0,
    why: "Kasus Friesland, Belanda (Januari 2026) adalah temuan pertama di luar Amerika Utara. Kematian kucing di peternakan menjadi petunjuk awal sebelum antibodi terdeteksi pada sapi."
  },
  {
    id: "q42", topic: "emerging", type: "mc",
    q: "Sejak 2020, H5N1 clade 2.3.4.4b dilaporkan menginfeksi ...",
    opts: [
      "sekitar 50 spesies burung liar dan kurang dari 5 spesies mamalia",
      "lebih dari 500 spesies burung liar dan lebih dari 50 spesies mamalia",
      "hanya unggas komersial dan babi domestik di peternakan intensif",
      "terutama manusia dan primata nonhuman di kawasan Asia Tenggara"
    ],
    a: 1,
    why: "Rentang inang H5N1 2.3.4.4b sangat luas: >500 spesies burung liar dan >50 mamalia, termasuk anjing laut, musang, dan sapi perah. Pada Oktober 2025–Januari 2026, ±13.359 anak anjing laut di Heard Island mati dengan mortalitas lokal hingga 97%."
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
    id: "q44", topic: "emerging", type: "fill",
    q: "Virus Nipah termasuk genus ... dalam famili Paramyxoviridae.",
    a: ["henipavirus", "genus henipavirus"],
    why: "Nipah = Henipavirus (Paramyxoviridae), bersama Hendra virus. Genom RNA negatif, amplop, dan dapat menular antarmanusia melalui kontak erat."
  },
  {
    id: "q45", topic: "emerging", type: "tf",
    q: "Saat ini sudah tersedia vaksin Nipah berlisensi untuk manusia.",
    a: false,
    why: "Belum ada vaksin Nipah berlisensi untuk manusia; penanganan bersifat suportif dan isolasi. Kandidat vaksin masih dalam pengembangan. Ini salah satu alasan Nipah masuk daftar patogen prioritas WHO."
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
    id: "q47", topic: "emerging", type: "mc",
    q: "Klaster kasus Nipah awal 2026 dilaporkan di ...",
    opts: [
      "West Bengal, India, dan Bangladesh",
      "Bali dan Jakarta, Indonesia",
      "Seoul dan Jeju, Korea Selatan",
      "Queensland dan Victoria, Australia"
    ],
    a: 0,
    why: "Januari 2026: dua kasus di West Bengal, India; Februari 2026: satu kasus fatal di Bangladesh terkait konsumsi nira kurma mentah. Ini menegaskan pola musiman Nipah di Asia Selatan."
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
    id: "q49", topic: "emerging", type: "mc",
    q: "Vaksin ASF live-attenuated asal Vietnam (sejak 2023) ...",
    opts: [
      "sudah menjadi standar global dan diwajibkan pada semua peternakan babi",
      "telah digunakan terbatas, tetapi keamanan dan reversi virulensi diperdebatkan",
      "tidak pernah dikembangkan karena virus ASF terlalu besar untuk dilemahkan",
      "hanya digunakan pada unggas dan tidak relevan untuk peternakan babi"
    ],
    a: 1,
    why: "Vaksin live-attenuated ASF Vietnam sudah dipakai terbatas, namun isu keamanan (reversi virulensi, rekomendasi genetik) masih diperdebatkan. Kunci kontrol tetap biosekuriti, larangan swill, depopulasi, dan pengendalian lalu lintas."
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
    id: "q51", topic: "emerging", type: "fill",
    q: "PPR pertama kali masuk kawasan ASEAN melalui ... pada November 2025.",
    a: ["vietnam", "viet nam"],
    why: "Vietnam melaporkan kasus PPR pertama November 2025 — yang pertama di ASEAN. Indonesia belum terdeteksi dan belum memiliki stok vaksin, sehingga deteksi dini dan karantina perbatasan menjadi pertahanan utama."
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
    id: "q54", topic: "emerging", type: "fill",
    q: "LSD pertama kali terdeteksi di Bali pada tanggal ... 2026. (contoh format: 13 Januari 2026)",
    a: ["13 januari 2026", "13 jan 2026", "13 01 2026", "13 1 2026"],
    why: "Deteksi pertama LSD di Bali adalah 13 Januari 2026. Indonesia pertama kali melaporkan LSD pada 2022 di Kabupaten Indragiri Hulu, Riau, dan sejak itu menyebar ke 21 provinsi (2026)."
  },
  {
    id: "q55", topic: "emerging", type: "mc",
    q: "Darurat rabies di Bali (Januari–Agustus 2026) mencatat ...",
    opts: [
      "45.365 kasus gigitan dan 7 kematian",
      "453 kasus gigitan tanpa kematian",
      "4.536 kasus dan 70 kematian",
      "100.000 kasus dan 1 kematian"
    ],
    a: 0,
    why: "Bali menetapkan darurat rabies dengan 45.365 kasus gigitan hewan penular rabies dan 7 kematian pada Januari–Agustus 2026. Rabies endemik di 26 provinsi; vaksinasi anjing dan penanganan gigitan segera adalah kunci."
  },
  {
    id: "q56", topic: "emerging", type: "mc",
    q: "Awal 2026 Korea Selatan menghadapi tiga wabah penyakit hewan sekaligus, yaitu ...",
    opts: ["FMD, ASF, dan HPAI", "rabies, LSD, dan PPR", "JE, WNV, dan CCHF", "IBR, BVDV, dan VSV"],
    a: 0,
    why: "Januari–Maret 2026 Korea Selatan menghadapi FMD, ASF, dan HPAI bersamaan; 9,8 juta ayam layer di-stamp out. Ini contoh beban ganda penyakit lintas sektor yang menuntut koordinasi One Health."
  },
  {
    id: "q57", topic: "emerging", type: "mc",
    q: "Deteksi H5N1 pertama di Australia (Juni 2026) terjadi melalui ...",
    opts: [
      "ayam komersial di sekitar Sydney, New South Wales, Australia",
      "burung laut Southern Ocean, bukan jalur migrasi burung pantai utara",
      "babi liar di peternakan Queensland bagian utara, Australia",
      "sapi perah di peternakan Victoria bagian selatan, Australia"
    ],
    a: 1,
    why: "Deteksi pertama 20 Juni 2026 pada brown skua di Cape Le Grand National Park, Australia Barat. Rute penyebaran melalui burung laut Southern Ocean, bukan northern shorebird flyway yang selama ini menjadi fokus pengawasan — implikasi besar bagi desain surveilans."
  },
  {
    id: "q58", topic: "emerging", type: "mc",
    q: "Mengapa Thailand dianggap berhasil dalam penanggulangan HPAI H5N1?",
    opts: [
      "vaksinasi massal seluruh unggas sejak 2004 dan karantina wilayah",
      "wabah 2004–2005 di 60 provinsi ditekan, tanpa kasus manusia sejak 2006",
      "pemusnahan seluruh unggas komersial dan penghentian peternakan rakyat",
      "tidak pernah mengalami wabah H5N1 sehingga tidak perlu intervensi"
    ],
    a: 1,
    why: "Thailand mengalami gelombang besar 2004–2005 di 60/76 provinsi, lalu menekan wabah melalui deteksi dini, depopulasi terfokus, biosekuriti, dan pengendalian pasar. Sejak 2006 tidak ada lagi kasus manusia yang dilaporkan."
  },
  {
    id: "q59", topic: "emerging", type: "multi",
    q: "Lima langkah respons One Health oleh dokter hewan (D-B-V-V+P) adalah ... (pilih semua yang benar)",
    opts: [
      "Detect & report — deteksi dan pelaporan penyakit",
      "Biosecurity — biosekuriti dan karantina",
      "Vaccination — vaksinasi sesuai kebijakan",
      "Vector control — pengendalian vektor",
      "Protect people — APD dan edukasi masyarakat",
      "Diagnostic necropsy — pemeriksaan patologi"
    ],
    a: [0, 1, 2, 3, 4],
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
  {
    id: "q61", topic: "emerging", type: "mc",
    q: "Perkiraan beban ekonomi zoonosis global per tahun adalah ...",
    opts: ["USD 2–3 triliun", "USD 2–3 juta", "USD 20 miliar", "USD 200.000"],
    a: 0,
    why: "Zoonosis menimbulkan beban ekonomi ±USD 2–3 triliun per tahun, mencakup biaya layanan kesehatan, kehilangan produktivitas, gangguan perdagangan, dan pariwisata."
  },
  {
    id: "q62", topic: "emerging", type: "mc",
    q: "CDC Center for Forecasting and Outbreak Analytics menilai risiko sebagai ...",
    opts: [
      "penjumlahan antara jumlah kasus baru dan jumlah kematian tahunan",
      "perkalian antara kemungkinan infeksi (likelihood) dan besarnya dampak (impact)",
      "perbandingan antara cakupan vaksinasi dan angka kesakitan populasi",
      "selisih antara biaya pengendalian dan nilai kerugian ekonomi ternak"
    ],
    a: 1,
    why: "Risiko = likelihood × impact pada tingkat populasi. Risiko meningkat bila kemungkinan infeksi dan/atau dampaknya meningkat. Penilaian ini membantu memprioritaskan respons."
  },
  {
    id: "q63", topic: "emerging", type: "mc",
    q: "Proyek USAID PREDICT bertujuan ...",
    opts: [
      "memberantas rabies pada anjing liar di seluruh dunia",
      "mendeteksi patogen berpotensi spillover dari hewan ke manusia",
      "mengembangkan vaksin ASF komersial berskala industri",
      "memantau fluktuasi harga pangan dan komoditas ternak"
    ],
    a: 1,
    why: "PREDICT mengembangkan surveilans global untuk patogen berpotensi spillover (Ebola, Nipah, influenza aviar, SARS, coronavirus) dan memperkuat kapasitas laboratorium di negara berisiko."
  },

  /* ================= IBR (6) ================= */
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
      "vaksin marker gE-deleted",
      "ELISA gE berkala untuk menemukan pembawa",
      "test-and-cull hewan pembawa",
      "antibiotik massal untuk seluruh kandang",
      "vaksinasi rabies tahunan pada semua sapi"
    ],
    a: [0, 1, 2],
    why: "Kontrol IBR bertumpu pada vaksin marker, uji berkala, dan penghapusan pembawa. Antibiotik tidak membunuh virus, dan rabies bukan target pengendalian IBR."
  },

  /* ================= BVDV (6) ================= */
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
      "vaksinasi sesuai genotipe lokal",
      "antibiotik preventif pada semua pedet",
      "pemusnahan seluruh sapi betina produktif"
    ],
    a: [0, 1, 2],
    why: "Reservoir utama BVDV adalah hewan PI. Deteksi dan pemusnahan PI, karantina, serta vaksinasi yang sesuai genotipe adalah kunci. Antibiotik tidak efektif pada virus, dan pemusnahan massal sapi produktif tidak rasional."
  },

  /* ================= VSV (6) ================= */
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
      "isolasi hewan berlesi dan batasi lalu lintas",
      "desinfeksi kandang, peralatan, dan kendaraan",
      "APD untuk pekerja karena VS zoonotik",
      "vaksinasi massal dengan vaksin FMD",
      "antibiotik massal untuk semua hewan berlesi"
    ],
    a: [0, 1, 2],
    why: "Tidak ada antivirus spesifik; kunci kontrol adalah isolasi, biosekuriti, dan APD karena VS zoonotik. Vaksin FMD tidak relevan, dan antibiotik massal tidak mencegah infeksi virus."
  },

  /* ================= LSD (6) ================= */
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

  /* ================= SFTS (7) ================= */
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
    q: "Semua stadium caplak Haemaphysalis longicornis (larva, nimfa, dewasa) dapat menularkan SFTSV.",
    a: true,
    why: "Setiap stadium membutuhkan darah dan dapat berpindah inang, membentuk siklus caplak–vertebrata–caplak. Burung migran membantu menyebarkan caplak pradewasa jarak jauh."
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
      "kontak darah/cairan tubuh hewan terinfeksi tanpa APD",
      "kontak dengan darah/cairan tubuh pasien (nosokomial)",
      "transmisi transovarial dari induk caplak ke telurnya",
      "konsumsi daging domba yang kurang matang"
    ],
    a: [0, 1, 2],
    why: "SFTS menular ke manusia melalui gigitan caplak dan kontak langsung dengan darah/cairan tubuh hewan atau pasien. Transovarial adalah cara virus bertahan pada caplak, bukan jalur infeksi ke manusia; daging domba bukan sumber penularan."
  },
  {
    id: "q94", topic: "sfts", type: "fill",
    q: "SFTSV termasuk genus ... dalam famili Phenuiviridae.",
    a: ["bandavirus", "genus bandavirus", "dabie bandavirus"],
    why: "SFTSV = Dabie bandavirus (sebelumnya kelompok Phlebovirus). Nama spesies modern: Bandavirus dabieense. Tiga segmen genom memungkinkan reassortment dan peningkatan keragaman genetik."
  },

  /* ================= PRION (6) ================= */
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
    q: "Prion tidak mengandung asam nukleat; infektivitasnya berasal dari protein yang salah lipat.",
    a: true,
    why: "Hipotesis protein-only didukung kegagalan mendeteksi genom pada preparat murni, tikus PrP-knockout yang resisten, dan PrP rekombinan yang dapat dilipat menjadi bentuk infeksius. Agennya adalah PrP-Sc."
  },
  {
    id: "q98", topic: "prion", type: "mc",
    q: "Wabah BSE Inggris (1986–1990-an, >172.000 kasus). Sumber dan pengendalian utamanya adalah ...",
    opts: [
      "air minum terkontaminasi; klorinasi dan filtrasi bertingkat",
      "tepung daging-dan-tulang terkontaminasi; larangan pakan dan penghapusan SRM",
      "vektor caplak; insektisida dan pemutusan siklus hidup caplak",
      "semen terinfeksi; uji semen dan inseminasi terpilih pejantan"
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
