/* =========================================================
   DATA KASUS — Detektif Veteriner
   Urutan materi mengikuti MASTER UAS:
   1 IBR · 2 BVDV · 3 VBD · 4 VSV · 5 LSD · 6 Emerging · 7 SFTS · 8 Prion
   ========================================================= */

const STAGES = [
  /* ---------------------------------------------------- 1 */
  {
    id: 1,
    emoji: "🐄",
    title: "Hidung Merah di Kandang Cisarua",
    topic: "Herpesviridae · IBR (BHV-1)",
    diff: "Pemula",
    intro:
      "Peternakan sapi perah dengan 40 ekor. Dalam lima hari, 30 ekor sakit. Demam mencapai 41 °C, leleran hidung mukopurulen, mukosa moncong hiperemis dan nekrotik. Dua induk abortus pada trimester akhir. Peternakan belum pernah vaksinasi IBR.",
    clues: [
      "Morbiditas tinggi (±75% dalam 5 hari), mortalitas rendah",
      "Leleran hidung serosa → mukopurulen, konjungtivitis",
      "Dua abortus trimester akhir",
      "Virus DNA beramplop, replikasi di nukleus, membentuk sinsitia"
    ],
    photo: {
      src: "assets/img0007.jpg",
      cap: "Bukti lapangan: sapi dengan leleran hidung mukopurulen dan hiperemia mukosa moncong — gambaran khas IBR."
    },
    questions: [
      {
        tag: "Identifikasi agen",
        q: "Swab hidung dikultur: virus DNA untai ganda beramplop, replikasi intranuklear, dan membentuk sinsitia. Sapi yang sembuh tetap menyimpan virus di ganglion trigeminal. Agen paling mungkin?",
        opts: [
          "Bovine viral diarrhea virus (BVDV)",
          "Bovine herpesvirus 1 (BHV-1)",
          "Vesicular stomatitis virus (VSV)",
          "Lumpy skin disease virus (LSDV)"
        ],
        a: 1,
        why:
          "BHV-1 adalah Alphaherpesvirinae, genus <i>Varicellovirus</i>: dsDNA beramplop, replikasi di nukleus, dan latensi di ganglion trigeminal. BVDV adalah virus RNA, VSV berbentuk peluru, sedangkan LSDV poxvirus dengan inklusi intrasitoplasmik.",
        hint: "Ciri kuncinya: DNA, intranuklear, sinsitia, dan latensi di ganglion."
      },
      {
        tag: "Pilihan uji laboratorium",
        q: "Peternakan ingin vaksinasi massal dengan vaksin marker, tetapi tetap mampu mendeteksi sapi pembawa. Uji apa yang menjadi kunci strategi DIVA?",
        opts: [
          "Uji netralisasi virus (VNT) tanpa serum berpasangan",
          "Pewarnaan Gram dari swab hidung",
          "ELISA gE (glikoprotein E)",
          "Uji kulit tuberkulin"
        ],
        a: 2,
        why:
          "Vaksin gE-deleted tidak memicu antibodi terhadap gE, sehingga ELISA gE hanya positif pada hewan yang terinfeksi virus lapangan. Inilah dasar DIVA (<i>Differentiating Infected from Vaccinated Animals</i>): vaksinasi massal tetap bisa disertai <i>test-and-cull</i> pembawa.",
        hint: "Pikirkan glikoprotein yang sengaja dihapus dari vaksin marker."
      },
      {
        tag: "Diagnosis banding",
        q: "Sapi lain menunjukkan erosi dan ulkus mulut, diare, serta riwayat abortus. Ada pula pedet yang tampak sehat tetapi menyebarkan virus seumur hidup. Diagnosis banding paling tepat?",
        opts: [
          "BVDV dengan hewan persistently infected (PI)",
          "Lumpy skin disease",
          "SFTS",
          "Rabies"
        ],
        a: 0,
        why:
          "BVDV (Flaviviridae, <i>Pestivirus</i>) juga menyebabkan abortus dan erosi mukosa, tetapi ciri khasnya adalah hewan PI yang imunotoleran dan terus <i>shedding</i>. IBR tidak menghasilkan hewan PI.",
        hint: "Cari penyakit yang punya hewan 'sehat tapi menularkan seumur hidup'."
      },
      {
        tag: "Patogenesis",
        q: "Enam bulan setelah wabah mereda, tiga sapi kembali mengeluarkan virus setelah transportasi panjang dan injeksi kortikosteroid. Mekanisme paling mungkin?",
        opts: [
          "Reinfeksi melalui gigitan caplak",
          "Antigenic shift",
          "Mutasi virus di lingkungan",
          "Reaktivasi virus laten di ganglion trigeminal"
        ],
        a: 3,
        why:
          "Setelah infeksi primer, BHV-1 laten di ganglion trigeminal (dan sakral). Stres transportasi, kortikosteroid, dan imunosupresi memicu reaktivasi serta <i>shedding</i> meski gejala klinis samar.",
        hint: "Herpesvirus terkenal dengan kemampuan 'tidur' di saraf."
      },
      {
        tag: "Pengendalian",
        q: "Program eradikasi IBR di peternakan besar. Kombinasi tindakan paling rasional?",
        opts: [
          "Antibiotik massal dan desinfeksi kandang saja",
          "Vaksin gE-deleted + ELISA gE berkala + test-and-cull pembawa + karantina",
          "Vaksinasi semua sapi lalu hentikan pengujian",
          "Pemusnahan seluruh ternak tanpa uji"
        ],
        a: 1,
        why:
          "Tidak ada terapi antivirus, sehingga pengendalian bertumpu pada vaksinasi (inaktif/MLV, marker gE-deleted), biosekuriti, dan penghapusan pembawa. Uji berkala menemukan pembawa laten; karantina mencegah masuknya sapi terinfeksi.",
        hint: "Vaksin marker hanya berguna bila diikuti pengujian dan pemisahan pembawa."
      }
    ],
    recap: [
      "BHV-1 = Herpesviridae, Alphaherpesvirinae, <i>Varicellovirus</i>; dsDNA beramplop.",
      "Spektrum: respirasi (“red nose”), reproduksi (abortus, IPV/balanoposthitis), saraf (ensefalitis pedet).",
      "Morbiditas hingga 100%, mortalitas ±10%; latensi di ganglion trigeminal.",
      "Diagnosis: PCR, IPMA, ELISA gE (DIVA), VNT serum berpasangan.",
      "Kontrol: vaksin marker + uji berkala + test-and-cull + karantina."
    ],
    mnemonic: {
      t: "IBR = “Infeksi BHV-1: Respirasi & Reproduksi”",
      s: "3R: Respirasi (hidung merah), Reproduksi (abortus/IPV), Reactivation (latensi ganglion)."
    }
  },

  /* ---------------------------------------------------- 2 */
  {
    id: 2,
    emoji: "🐮",
    title: "Pedet yang Selalu Sakit",
    topic: "Flaviviridae · BVDV & Mucosal Disease",
    diff: "Pemula+",
    intro:
      "Peternakan dengan riwayat abortus berulang dan pedet lemah. Seekor pedet berumur 8 bulan tibanya tampak sehat, lalu demam, ulkus mulut, diare profus berbau, dan emasiasi. Ia mati dalam 10 hari. Induknya pernah abortus saat kebuntingan muda.",
    clues: [
      "Pedet tampak sehat beberapa bulan, lalu memburuk cepat",
      "Ulkus/erosi mukosa mulut dan saluran cerna",
      "Diare profus, dehidrasi, emasiasi",
      "Riwayat abortus dan pedet lemah di peternakan"
    ],
    photo: {
      src: "assets/img0033.jpg", fit: "contain",
      cap: "Skema replikasi BVDV: perlekatan → endositosis → translasi poliprotein → sintesis RNA oleh RdRp → perakitan di RE/Golgi."
    },
    questions: [
      {
        tag: "Identifikasi agen",
        q: "Virus RNA untai positif, beramplop, 40–60 nm, genus <i>Pestivirus</i>; dua genotipe utama dan dua biotipe (NCP/CP). Agen pada kasus ini?",
        opts: ["BHV-1", "SFTSV", "BVDV", "LSDV"],
        a: 2,
        why:
          "BVDV = Flaviviridae, <i>Pestivirus</i>, +ssRNA, dengan BVDV-1/BVDV-2 serta biotipe noncytopathic (NCP) dan cytopathic (CP). Kombinasi ulkus mulut + diare + emasiasi pada pedet mengarah ke mucosal disease.",
        hint: "Virus RNA dari keluarga Flaviviridae, genus Pestivirus."
      },
      {
        tag: "Patogenesis",
        q: "Mucosal disease selalu fatal. Mekanisme yang mendasarinya?",
        opts: [
          "Reaktivasi herpesvirus dari ganglion",
          "Hewan PI (virus NCP) terinfeksi virus CP → kerusakan mukosa luas",
          "Infeksi bakteri sekunder pada vesikel",
          "Reaksi anafilaksis terhadap vaksin"
        ],
        a: 1,
        why:
          "MD terjadi pada hewan PI yang terinfeksi biotipe cytopathic (mutan endogen atau superinfeksi). BVDV NCP membentuk PI; virus CP memicu apoptosis dan nekrosis mukosa → selalu fatal.",
        hint: "Dua biotipe BVDV: yang satu membentuk PI, yang lain merusak mukosa."
      },
      {
        tag: "Sampel & uji",
        q: "Skrining 300 pedet untuk menemukan hewan PI. Pendekatan paling efisien?",
        opts: [
          "Antigen ELISA pada sampel ear notch, konfirmasi RT-PCR",
          "VNT serum berpasangan",
          "Biopsi otak semua pedet",
          "Kultur virus dari semen"
        ],
        a: 0,
        why:
          "Antigen ELISA <i>ear notch</i> cepat dan murah untuk skrining PI; konfirmasi dengan RT-PCR. Positif pada pedet muda perlu diuji ulang setelah kolostrum, lalu dimusnahkan (<i>test-and-cull</i>).",
        hint: "Skrining massal butuh uji cepat, murah, dan bisa memakai jaringan telinga."
      },
      {
        tag: "Jendela infeksi",
        q: "Sapi bunting terinfeksi BVDV pada masa kritis. Kapan infeksi menghasilkan pedet PI?",
        opts: [
          "Sekitar hari ke-200 kebuntingan",
          "Trimester ketiga",
          "Hari ke-150 kebuntingan",
          "Sebelum 120–125 hari kebuntingan"
        ],
        a: 3,
        why:
          "Sebelum sistem imun janin matang (<120–125 hari), virus dikenali sebagai 'self' → pedet imunotoleran (PI) dan shedding seumur hidup. Infeksi setelahnya menyebabkan abortus, mumifikasi, atau cacat kongenital.",
        hint: "PI terjadi saat janin belum mampu mengenali virus sebagai asing."
      },
      {
        tag: "Pengendalian",
        q: "Langkah kontrol BVDV yang paling menentukan?",
        opts: [
          "Vaksinasi saja tanpa uji PI",
          "Antibiotik preventif pada semua pedet",
          "Deteksi dan singkirkan hewan PI, disertai biosekuriti dan vaksinasi",
          "Karantina 24 jam lalu campur kandang"
        ],
        a: 2,
        why:
          "Hewan PI adalah reservoir utama dan tampak sehat. Tanpa deteksi + pemusnahan PI, vaksinasi saja tidak memutus penularan. Lengkapi dengan karantina, uji semen, dan manajemen kolostrum.",
        hint: "Reservoirnya hewan yang tampak sehat — harus ditemukan dan disingkirkan."
      }
    ],
    recap: [
      "BVDV = Flaviviridae, <i>Pestivirus</i>, +ssRNA; BVDV-1 & BVDV-2; biotipe NCP & CP.",
      "Infeksi <120–125 hari → pedet PI (imunotoleran, shedding seumur hidup).",
      "Mucosal disease = PI + virus CP → ulkus, diare profus, selalu fatal.",
      "Diagnosis: RT-PCR, antigen ELISA <i>ear notch</i>, isolasi virus, serologi.",
      "Kontrol: test-and-cull PI, biosekuriti, vaksinasi sesuai genotipe lokal."
    ],
    mnemonic: {
      t: "BVD = “Bau mulut, Vomit (diare), Deteksi PI”",
      s: "Kalau ada pedet sehat tapi selalu menularkan virus, curigai PI — bukan sapi biasa."
    }
  },

  /* ---------------------------------------------------- 3 */
  {
    id: 3,
    emoji: "🦟",
    title: "Wabah Setelah Musim Hujan",
    topic: "Vector-borne Diseases & Arbovirus",
    diff: "Menengah",
    intro:
      "Desa agraris dengan sawah irigasi dan kandang babi di belakang rumah. Setelah musim hujan, lima anak mengalami demam dan kejang. Nyamuk <i>Culex tritaeniorhynchus</i> melimpah; babi di kandang tampak sehat. Seorang peternak juga demam dengan trombositopenia dan riwayat membersihkan kandang domba di dekat caplak.",
    clues: [
      "Sawah irigasi + kandang babi + nyamuk Culex melimpah",
      "Ensefalitis pada anak, babi tanpa gejala",
      "Peternak demam + perdarahan + trombositopenia",
      "Banyak caplak di area kandang domba"
    ],
    photo: {
      src: "assets/img0621.jpg", fit: "contain",
      cap: "Peta distribusi penyakit tular nyamuk: DENV, ZIKV, CHIKV, WNV, demam kuning, JE, malaria, dan filariasis limfatik."
    },
    questions: [
      {
        tag: "Konsep vektor",
        q: "Pada vektor biologis, virus harus ... sebelum dapat menular pada gigitan berikutnya.",
        opts: [
          "menempel di kaki vektor",
          "bereplikasi dan mencapai kelenjar saliva (melewati EIP)",
          "dinetralisasi oleh antibodi vektor",
          "berubah menjadi spora"
        ],
        a: 1,
        why:
          "Vektor biologis mendukung replikasi virus; <i>extrinsic incubation period</i> (EIP) adalah waktu sampai vektor menjadi infeksius. Vektor mekanik hanya membawa patogen secara fisik (lalat, jarum, alat pemerahan).",
        hint: "Bedakan 'menumpang' dengan 'berkembang biak' di tubuh vektor."
      },
      {
        tag: "Epidemiologi JE",
        q: "Intervensi paling tepat untuk klaster ensefalitis Japanese encephalitis di desa tersebut?",
        opts: [
          "Eliminasi seluruh burung air",
          "Pengobatan antivirus massal pada babi",
          "Karantina manusia selama 40 hari",
          "Vaksinasi babi dan manusia + pengendalian nyamuk serta genangan sawah"
        ],
        a: 3,
        why:
          "JEV memakai babi dan burung air sebagai <i>amplifying host</i>; manusia dan kuda <i>dead-end host</i>. Karena manusia tidak menularkan ke nyamuk, kontrol harus di amplifier + vektor: vaksinasi babi, kelola irigasi, larvasida, kelambu.",
        hint: "Manusia adalah jalan buntu — kontrol harus di babi/burung dan nyamuk."
      },
      {
        tag: "Zoonosis caplak",
        q: "Peternak domba: demam, perdarahan, trombositopenia; kontak dengan caplak <i>Hyalomma</i> dan darah hewan. Case fatality 10–40%. Agen?",
        opts: [
          "Crimean-Congo haemorrhagic fever virus (Nairoviridae)",
          "Japanese encephalitis virus",
          "Vesicular stomatitis virus",
          "BVDV"
        ],
        a: 0,
        why:
          "CCHFV ditularkan <i>Hyalomma</i> spp., dapat transovarial dan transstadial pada caplak, serta menular nosokomial melalui darah/cairan tubuh. CFR 10–40% → APD ketat saat menangani pasien atau ternak.",
        hint: "Virus dari famili Nairoviridae, vektor caplak Hyalomma, CFR tinggi."
      },
      {
        tag: "Beban global",
        q: "Angka yang benar tentang penyakit tular vektor secara global?",
        opts: [
          "Kurang dari 1% beban penyakit infeksius dan 10.000 kematian per tahun",
          "50% penyakit infeksius dan 5 juta kematian per tahun",
          "Lebih dari 17% beban penyakit infeksius, >700.000 kematian/tahun, ±23% penyakit emerging",
          "Hanya menyerang hewan dan tidak pernah pada manusia"
        ],
        a: 2,
        why:
          "VBD menyumbang >17% beban penyakit infeksius global dan >700.000 kematian per tahun; sekitar 23% penyakit infeksius baru berkaitan dengan vektor. Perubahan iklim dan perubahan lahan memperluas habitat vektor.",
        hint: "Ingat tiga angka: 17%, 700.000, dan 23%."
      },
      {
        tag: "Transmisi & kontrol",
        q: "Pernyataan yang tepat tentang African swine fever (ASF)?",
        opts: [
          "Virus RNA yang menular ke manusia melalui susu",
          "Virus DNA Asfarviridae; babi & babi liar; juga ditularkan caplak lunak Ornithodoros; mortalitas hingga 100%",
          "Penyakit vesikular yang sama persis dengan FMD",
          "Disebabkan bakteri dan responsif terhadap antibiotik"
        ],
        a: 1,
        why:
          "ASFV adalah virus DNA besar (Asfarviridae) dengan transmisi oleh caplak lunak <i>Ornithodoros</i> pada siklus sylvatic. Tidak zoonotik, mortalitas hingga 100%; kontrol melalui biosekuriti, larangan <i>swill</i>, dan pengendalian lalu lintas.",
        hint: "Satu-satunya virus DNA yang juga memakai caplak sebagai vektor."
      }
    ],
    recap: [
      "VBD: >17% beban penyakit infeksius, >700.000 kematian/tahun, ±23% penyakit emerging.",
      "Vektor biologis = replikasi + EIP; vektor mekanik = membawa secara fisik.",
      "Arbovirus: amplifying host (babi, burung) vs dead-end host (manusia, kuda).",
      "JE → <i>Culex tritaeniorhynchus</i>; CCHF → <i>Hyalomma</i>; ASF → <i>Ornithodoros</i>.",
      "Kontrol: surveilans vektor, kelola habitat, insektisida, vaksinasi, One Health."
    ],
    mnemonic: {
      t: "“Biologis = Berkembang biak; Mekanik = Menempel saja.”",
      s: "Culex → babi/burung (amplifier) → manusia (dead-end). Manusia bukan sumber, jadi kontrol di hulu."
    }
  },

  /* ---------------------------------------------------- 4 */
  {
    id: 4,
    emoji: "🐴",
    title: "Vesikel di Tiga Tempat",
    topic: "Rhabdoviridae · Vesicular Stomatitis",
    diff: "Menengah+",
    intro:
      "Peternakan campuran kuda dan sapi. Tiga kuda dan lima sapi hipersalivasi, tidak mau makan, dan pincang. Vesikel ditemukan di lidah, pita koroner, dan puting. Dua pekerja kandang mengeluh demam dan nyeri otot. Sapi tetangga baru saja didiagnosis FMD.",
    clues: [
      "Vesikel di mulut, kaki, dan puting",
      "Kuda ikut sakit — FMD tidak menginfeksi kuda",
      "Hipersalivasi, anoreksia, pincang, produksi susu turun",
      "Dua pekerja dengan gejala mirip influenza"
    ],
    photo: {
      src: "assets/img3852.jpg",
      cap: "Virion VSV: (a) mikrograf elektron berbentuk peluru; (b) model glikoprotein G, matriks M, nukleokapsid N–RNA, dan kompleks P–L."
    },
    questions: [
      {
        tag: "Identifikasi agen",
        q: "Virion berbentuk peluru, −ssRNA sekitar 11.161 nukleotida, dan menginfeksi kuda maupun sapi. Agen?",
        opts: [
          "Foot-and-mouth disease virus (Picornaviridae)",
          "Vesicular stomatitis virus (Rhabdoviridae, Vesiculovirus)",
          "BHV-1",
          "LSDV"
        ],
        a: 1,
        why:
          "VSV = Rhabdoviridae, <i>Vesiculovirus</i>: −ssRNA ±11.161 nt, virion 180 × 65 nm berbentuk peluru. FMDV hanya menyerang hewan berkuku belah dan tidak menginfeksi kuda; VS penting justru karena kuda rentan dan bersifat zoonotik ringan.",
        hint: "Bentuk peluru + RNA negatif + kuda ikut sakit = VSV."
      },
      {
        tag: "Struktur genom",
        q: "Urutan gen VSV dari 3′ ke 5′ adalah ...",
        opts: ["G–N–P–L–M", "L–M–G–P–N", "P–N–G–M–L", "N–P–M–G–L"],
        a: 3,
        why:
          "Gen VSV: 3′-N-P-M-G-L-5′. N membungkus RNA, P kofaktor polimerase, M berperan pada perakitan/<i>budding</i>, G glikoprotein spike (perlekatan dan fusi), L adalah RdRp.",
        hint: "Hafalan menu: Nasi Putih Makan Goreng Lezat."
      },
      {
        tag: "Diagnosis banding",
        q: "Kasus vesikular hanya terjadi pada babi. Mana yang harus dipertimbangkan selain FMD?",
        opts: [
          "BVDV dan IBR",
          "SFTS dan LSD",
          "Swine vesicular disease, vesicular exanthema of swine, dan Senecavirus A",
          "Scrapie dan BSE"
        ],
        a: 2,
        why:
          "Sindrom vesikular babi mencakup FMD, SVD, VES, dan Senecavirus A; lesinya tidak dapat dibedakan secara klinis. Konfirmasi RT-PCR/isolasi wajib, dan FMD harus disingkirkan lebih dulu.",
        hint: "Tiga penyakit vesikular babi selain FMD."
      },
      {
        tag: "Sampel & pengiriman",
        q: "Sampel dan pengiriman paling tepat untuk suspek VS?",
        opts: [
          "Cairan vesikel/epitel vesikel baru, media TBTB/MEM, ice pack bila tiba ≤48 jam",
          "Feses segar tanpa media pada suhu ruang",
          "Swab rektal kering",
          "Darah EDTA disimpan seminggu pada suhu ruang"
        ],
        a: 0,
        why:
          "Titer virus tertinggi ada di cairan vesikel dan epitel vesikel yang baru pecah. Kirim dingin (ice pack) bila tiba ≤48 jam; lebih lama gunakan dry ice sesuai ketentuan. Probang orofaring-esofageal dapat menjadi alternatif pada ruminansia.",
        hint: "Ambil vesikelnya, bukan feses — dan jaga tetap dingin."
      },
      {
        tag: "Kontrol & One Health",
        q: "Tindakan paling tepat setelah kasus VS dikonfirmasi?",
        opts: [
          "Vaksinasi massal dengan vaksin FMD",
          "Isolasi hewan berlesi, batasi lalu lintas, desinfeksi, kendalikan vektor, APD untuk pekerja, dan laporkan",
          "Pengobatan antivirus spesifik",
          "Pemusnahan semua hewan di desa tanpa uji"
        ],
        a: 1,
        why:
          "Tidak ada antivirus spesifik; terapi bersifat suportif. Kunci: isolasi, biosekuriti, pengendalian vektor (nyamuk, lalat pasir, <i>Simulium</i>, <i>Culicoides</i>), serta APD karena VS zoonotik. Pelaporan penting agar FMD dapat disingkirkan.",
        hint: "Suportif + biosekuriti + vektor + APD. Bukan vaksin FMD."
      }
    ],
    recap: [
      "VSV = Rhabdoviridae, <i>Vesiculovirus</i>; −ssRNA 11.161 nt; virion peluru 180 × 65 nm.",
      "Gen: 3′-N-P-M-G-L-5′; lima protein struktural.",
      "Lesi: vesikel mulut, kaki/pita koroner, puting → hipersalivasi, pincang, mastitis.",
      "Diagnosis: RT-PCR, IS-ELISA, isolasi (Vero/BHK-21/IB-RS-2), serologi berpasangan.",
      "Kontrol: suportif, isolasi, biosekuriti, kendali vektor, APD; bedakan dari FMD."
    ],
    mnemonic: {
      t: "N–P–M–G–L = “Nasi Putih, Makan Goreng Lezat.”",
      s: "VS = “Vesikel + Saliva” di mulut–kaki–puting; mirip FMD, jadi uji dulu jangan vonis."
    }
  },

  /* ---------------------------------------------------- 5 */
  {
    id: 5,
    emoji: "🐂",
    title: "Benjolan di Kulit Sapi Bali",
    topic: "Poxviridae · Lumpy Skin Disease",
    diff: "Mahir",
    intro:
      "Peternakan sapi Bali di Bali. Sapi demam lebih dari 41 °C, leleran mata dan hidung, limfadenopati, dan nodul 1–3 cm tersebar di kepala, leher, punggung, serta ambing. Produksi susu turun drastis. Lalat dan nyamuk sangat banyak di kandang.",
    clues: [
      "Demam >41 °C selama ±1 minggu",
      "Nodul multipel 0,5–5 cm, firm, menonjol",
      "Limfadenopati superfisial, edema tungkai",
      "Vektor artropoda melimpah; beberapa nodul mulai nekrotik"
    ],
    photo: {
      src: "assets/img3857.jpg",
      cap: "Sapi dengan nodul kulit multipel khas LSD; lesi menonjol dan tersebar di seluruh tubuh."
    },
    questions: [
      {
        tag: "Identifikasi agen",
        q: "Histopatologi nodul: inklusi eosinofilik intrasitoplasmik dan vaskulitis dermal. Virus DNA ±150 kb, replikasi di sitoplasma. Agen?",
        opts: ["BHV-1", "BVDV", "Lumpy skin disease virus (Capripoxvirus)", "Vesicular stomatitis virus"],
        a: 2,
        why:
          "LSDV = Poxviridae, <i>Capripoxvirus</i>, dsDNA ±150 kb, bereplikasi di sitoplasma → inklusi intrasitoplasmik. Bandingkan BoHV-2 (pseudo-LSD) yang memberi inklusi intranuklear dan sinsitia.",
        hint: "Poxvirus: DNA besar, replikasi sitoplasma, inklusi intrasitoplasmik."
      },
      {
        tag: "Transmisi",
        q: "Mekanisme penyebaran LSDV antarpeternakan yang paling penting?",
        opts: [
          "Vektor artropoda penghisap darah secara mekanis",
          "Aerosol jarak jauh",
          "Transmisi transovarial pada sapi",
          "Air minum yang terkontaminasi"
        ],
        a: 0,
        why:
          "LSDV menyebar terutama melalui vektor artropoda (nyamuk, lalat penghisap darah, caplak) secara mekanis. Kontak langsung kurang efisien; fomit dan sekresi berperan dalam biosekuriti.",
        hint: "LSD dijuluki penyakit 'vector-driven', bukan aerosol-driven."
      },
      {
        tag: "Sampel & uji",
        q: "Sampel dengan hasil PCR paling diagnostik?",
        opts: ["Swab hidung saja", "Serum akut tanpa pasangan", "Urin segar", "Biopsi nodul kulit atau keropeng"],
        a: 3,
        why:
          "Nodul dan keropeng mengandung virus konsentrasi tinggi; PCR konvensional/real-time adalah metode utama. Darah EDTA/<i>buffy coat</i> berguna saat viremia; histopatologi menunjukkan inklusi intrasitoplasmik.",
        hint: "Virus 'bersembunyi' paling banyak di lesi kulit."
      },
      {
        tag: "Diagnosis banding",
        q: "Sapi dengan lesi mirip LSD, tetapi histopatologi menunjukkan sinsitia dan inklusi intranuklear. Kemungkinan?",
        opts: [
          "Bovine herpes mammillitis (BoHV-2 / pseudo-LSD)",
          "LSDV",
          "Dermatofilosis",
          "Demodikosis"
        ],
        a: 0,
        why:
          "BoHV-2 memberi lesi lebih superfisial dengan sinsitia dan inklusi intranuklear. Poxvirus (LSDV, pseudocowpox, cowpox) → inklusi intrasitoplasmik. Dermatofilosis dan demodikosis bukan penyakit virus.",
        hint: "Intranuklear + sinsitia = herpes, bukan poxvirus."
      },
      {
        tag: "Vaksin & respons",
        q: "Respons awal saat wabah LSD dicurigai di kecamatan baru?",
        opts: [
          "Isolasi & laporkan, ambil sampel nodul untuk PCR, batasi lalu lintas, vaksinasi cincin dengan vaksin homolog (Neethling) sesuai arahan",
          "Tunggu hasil laboratorium satu bulan sebelum tindakan apa pun",
          "Pemusnahan seluruh sapi di provinsi",
          "Antibiotik massal pada semua sapi"
        ],
        a: 0,
        why:
          "Alur: kenali – pisahkan – laporkan – konfirmasi – kendalikan. Vaksin hidup teratenuasi homolog (Neethling) atau heterolog (sheeppox/goatpox) dipakai sesuai kebijakan; vaksinasi cincin + pengendalian vektor + biosekuriti membatasi penyebaran. Indonesia: masuk 2022 (Riau), Bali Januari 2026.",
        hint: "Kenali, pisahkan, laporkan, konfirmasi, kendalikan — jangan menunggu sebulan."
      }
    ],
    recap: [
      "LSDV = Poxviridae, <i>Capripoxvirus</i>; dsDNA ±150 kb; virion bata 293–299 nm.",
      "Nodul 0,5–5 cm, demam >41 °C, limfadenopati, penurunan produksi susu.",
      "Transmisi utama: vektor artropoda mekanis; kontak langsung kurang efisien.",
      "Diagnosis: PCR nodul/keropeng, histopatologi (inklusi intrasitoplasmik), isolasi virus.",
      "Kontrol: vaksin Neethling/homolog, biosekuriti, kendali vektor; Indonesia sejak 2022."
    ],
    mnemonic: {
      t: "NODUL: Nyeri, Oedema, Demam, Ulkus, Limfadenopati.",
      s: "“Sapi berkulit batu: demam, benjol, keropeng — LSD.”"
    }
  },

  /* ---------------------------------------------------- 6 */
  {
    id: 6,
    emoji: "🌍",
    title: "Sinyal dari Tiga Benua",
    topic: "Emerging & Re-emerging · One Health",
    diff: "Mahir+",
    intro:
      "Rapat lintas sektor darurat. Laporan masuk beruntun: susu sapi perah menjadi kental dan produksi turun di satu peternakan; unggas mati mendadak; seorang pasien ensefalitis setelah minum nira kurma mentah; dan babi mati massal dengan perdarahan. Semua dalam satu triwulan.",
    clues: [
      "Sapi perah: susu kental, produksi turun, pekerja dengan konjungtivitis",
      "Unggas dan burung laut mati mendadak dalam jumlah besar",
      "Pasien ensefalitis dengan riwayat nira kurma mentah",
      "Babi mati massal dengan perdarahan, mortalitas mendekati 100%"
    ],
    photo: {
      src: "assets/img2854.jpg", fit: "contain",
      cap: "Peta wabah virus zoonotik emerging/re-emerging: SARS-CoV-2, H7N9, Ebola, Nipah, CCHF, MERS-CoV, H1N1, monkeypox, Rift Valley fever, dan West Nile."
    },
    questions: [
      {
        tag: "Genetika virus",
        q: "Dua virus influenza menginfeksi sel yang sama dan bertukar segmen genom, menghasilkan virus dengan antigen sangat baru. Proses ini disebut ...",
        opts: [
          "Antigenic drift — mutasi titik bertahap",
          "Conjugation — transfer plasmid",
          "Antigenic shift (reassortment) — berpotensi pandemi",
          "Latensi — virus dorman di ganglion"
        ],
        a: 2,
        why:
          "Shift = <i>reassortment</i> segmen (mis. manusia + unggas/babi) → populasi naif, potensi pandemi (1957, 1968, 2009). Drift = akumulasi mutasi titik → epidemi musiman; imunitas lama masih sebagian bekerja.",
        hint: "Pertukaran segmen genom = ganti seluruh 'baju' antigen."
      },
      {
        tag: "H5N1 sapi perah",
        q: "Sapi perah dengan susu kental dan penurunan produksi; H5N1 clade 2.3.4.4b terdeteksi di kelenjar mamari. Rekomendasi kesehatan masyarakat paling langsung?",
        opts: [
          "Pasteurisasi susu, buang susu dari sapi terinfeksi, surveilans susu tangki, APD pekerja",
          "Minum susu mentah agar membentuk imunitas",
          "Vaksinasi semua sapi dengan vaksin influenza manusia",
          "Tidak ada tindakan karena H5N1 tidak zoonotik"
        ],
        a: 0,
        why:
          "H5N1 2.3.4.4b memiliki tropisme mamari pada sapi perah; virus dilepas dalam jumlah besar ke susu. Pasteurisasi menginaktifkan virus; susu mentah dan kontak tanpa APD adalah risiko. Belanda Januari 2026: antibodi ditemukan pada sapi Friesland setelah kucing di peternakan mati.",
        hint: "Susu adalah jalur ekskresi utama — panas dan biosekuriti."
      },
      {
        tag: "Nipah",
        q: "Klaster ensefalitis terkait konsumsi nira kurma mentah; reservoir kelelawar <i>Pteropus</i>, babi sebagai amplifier, CFR 40–75%. Agen?",
        opts: [
          "Japanese encephalitis virus",
          "Prion",
          "SFTS virus",
          "Nipah virus (Henipavirus, Paramyxoviridae)"
        ],
        a: 3,
        why:
          "Nipah = <i>Henipavirus</i> (Paramyxoviridae); reservoir <i>Pteropus</i>, amplifier babi (Malaysia 1998–99), CFR 40–75%, belum ada vaksin manusia berlisensi. Nira kurma mentah terkontaminasi urin/liur kelelawar adalah jalur infeksi yang dikenal.",
        hint: "Kelelawar buah + babi + nira kurma = Nipah."
      },
      {
        tag: "ASF",
        q: "Pernyataan yang benar tentang African swine fever?",
        opts: [
          "Menular ke manusia melalui gigitan nyamuk",
          "dsDNA Asfarviridae; hanya babi/babi liar; mortalitas hingga 100%; menular via produk babi, swill, fomit; tidak zoonotik",
          "Disebabkan prion dan menyerang otak babi",
          "Dapat diobati dengan antibiotik spektrum luas"
        ],
        a: 1,
        why:
          "ASF bukan zoonosis dan belum ada vaksin komersial yang luas; kunci adalah biosekuriti, larangan <i>swill</i>, pengendalian lalu lintas, dan depopulasi. Vaksin live-attenuated Vietnam (2023) masih diperdebatkan keamanannya.",
        hint: "Babi saja, DNA, mortalitas 100%, tidak menular ke manusia."
      },
      {
        tag: "One Health & Indonesia",
        q: "PPR masuk Vietnam November 2025, Indonesia belum terdeteksi dan belum punya stok vaksin. Prioritas paling tepat?",
        opts: [
          "Menunggu sampai ada kasus lalu melakukan vaksinasi",
          "Melarang semua peternakan kambing",
          "Memperkuat deteksi dini & pelaporan (iSIKHNAS), karantina perbatasan, kesiapan vaksin, edukasi peternak",
          "Fokus hanya pada babi karena PPR tidak penting"
        ],
        a: 2,
        why:
          "PPR (<i>Morbillivirus caprinae</i>) menyebabkan stomatitis erosif, diare, dan pneumonia dengan morbiditas/mortalitas hingga 100% pada <i>naïve flock</i>; target eradikasi global 2030. Tanpa stok vaksin, deteksi dini + karantina + kesiapsiagaan adalah pertahanan utama.",
        hint: "Belum ada vaksin → pertahanan ada di deteksi dan perbatasan."
      }
    ],
    recap: [
      "Emerging = baru/meningkat/meluas; re-emerging = muncul kembali. Mayoritas zoonotik.",
      "Drift = mutasi titik (musiman); shift = reassortment (pandemi).",
      "H5N1 2.3.4.4b: >500 spesies burung, >50 mamalia, tropisme mamari pada sapi perah.",
      "Nipah (Pteropus, CFR 40–75%), ASF (babi, 100%, non-zoonotik), PPR (target eradikasi 2030).",
      "Indonesia 2026: FMD aktif, LSD menyebar, ASF endemik, rabies darurat di Bali, PPR ancaman."
    ],
    mnemonic: {
      t: "“Drift = geser pelan; Shift = ganti seluruh baju.”",
      s: "H5N1 suka susu, Nipah suka nira, ASF suka sisa makanan. Respons: D-B-V-V + P."
    }
  },

  /* ---------------------------------------------------- 7 */
  {
    id: 7,
    emoji: "🐈",
    title: "Kucing Kuning di Klinik",
    topic: "Phenuiviridae · SFTS",
    diff: "Ahli",
    intro:
      "Kucing 4 tahun dibawa dengan demam 40 °C, ikterus, muntah, dan lemas. Darah: leukosit 2.100/µL, trombosit 45.000/µL, enzim hati meningkat. Ditemukan caplak di telinga. Pemilik sempat membersihkan luka kucing tanpa sarung tangan; dokter hewan juga terpapar darah saat pengambilan sampel.",
    clues: [
      "Demam, ikterus, muntah, letargi",
      "Leukopenia + trombositopenia + enzim hati naik",
      "Caplak ditemukan pada kucing",
      "Paparan darah tanpa APD pada pemilik dan staf klinik"
    ],
    photo: {
      src: "assets/img3924.jpg",
      cap: "Ikterus pada kucing terinfeksi SFTS: sklera, telinga, dan gusi tampak menguning akibat gangguan hati dan hemolisis."
    },
    questions: [
      {
        tag: "Identifikasi agen",
        q: "Virus RNA tiga segmen (L/M/S), strategi ambisense, sel target monosit dan makrofag. Agen paling mungkin?",
        opts: [
          "Feline calicivirus",
          "SFTS virus (Dabie bandavirus, Phenuiviridae)",
          "BVDV",
          "Nipah virus"
        ],
        a: 1,
        why:
          "SFTSV = Phenuiviridae, <i>Bandavirus</i>; genom −ssRNA tiga segmen: L (RdRp), M (Gn/Gc), S (NP + NSs, ambisense). NSs menekan interferon. Infeksi monosit/makrofag → trombositopenia dan leukopenia.",
        hint: "Tiga segmen L-M-S dengan strategi ambisense."
      },
      {
        tag: "Vektor",
        q: "Vektor utama SFTSV di Asia Timur?",
        opts: [
          "Haemaphysalis longicornis (Asian longhorned tick)",
          "Aedes aegypti",
          "Culicoides sonorensis",
          "Phlebotomus papatasi"
        ],
        a: 0,
        why:
          "<i>H. longicornis</i> adalah vektor utama; virus juga ditemukan pada <i>H. flava</i>, <i>H. kitaokai</i>, <i>H. megaspinosa</i>, dan <i>Amblyomma testudinarium</i>. Semua stadium (larva, nimfa, dewasa) dapat menularkan; burung migran membantu penyebaran jarak jauh.",
        hint: "Caplak berleher panjang asal Asia Timur."
      },
      {
        tag: "Risiko nosokomial",
        q: "Dokter hewan menangani kucing SFTS tanpa APD dan terpapar darah. Mengapa ini berbahaya?",
        opts: [
          "SFTSV hanya menular melalui udara",
          "SFTSV tidak menular ke manusia",
          "Risiko hanya jika tergigit caplak",
          "SFTSV menular lewat darah/cairan tubuh; CFR manusia 6–12%; ada kasus fatal pada dokter hewan Jepang 2025"
        ],
        a: 3,
        why:
          "Selain gigitan caplak, penularan terjadi melalui kontak darah/cairan tubuh hewan atau pasien. Pada 2025 seorang dokter hewan di Prefektur Mie, Jepang, meninggal setelah merawat kucing SFTS → APD, triase, dan disinfeksi wajib.",
        hint: "Bukan hanya caplak — darah dan cairan tubuh juga infeksius."
      },
      {
        tag: "Diagnosis",
        q: "Uji konfirmasi paling tepat pada fase akut?",
        opts: [
          "Pewarnaan Gram darah",
          "Uji tuberkulin",
          "RT-PCR / real-time RT-PCR dari darah, saliva, atau swab",
          "ELISA antigen pada urin tiga minggu kemudian"
        ],
        a: 2,
        why:
          "Fase akut: deteksi RNA dengan RT-PCR. Serologi (IgM/IgG, netralisasi) memerlukan serum berpasangan. Viremia dapat sangat tinggi (hingga 10<sup>11</sup> kopi/mL) pada kasus fatal kucing.",
        hint: "Fase akut = cari RNA virus, bukan antibodi."
      },
      {
        tag: "Kontrol & angka",
        q: "Pasangan fatalitas dan tindakan yang benar?",
        opts: [
          "Kucing ±60%, anjing ±40%, manusia 6–12%; kontrol caplak + APD + One Health",
          "Kucing 1%, manusia 90%; cukup antibiotik",
          "Semua spesies 100%; tidak ada tindakan",
          "Hanya manusia yang terinfeksi; hewan tidak perlu diperiksa"
        ],
        a: 0,
        why:
          "CFR kucing dilaporkan 62,5% pada satu studi kasus (≈60%), anjing ±40% pada kasus berat, manusia 6–12%. Belum ada antivirus spesifik → terapi suportif, kontrol caplak, perlindungan tenaga veteriner, dan surveilans lintas sektor.",
        hint: "Kucing paling fatal, manusia paling rendah — tetapi tetap zoonotik."
      }
    ],
    recap: [
      "SFTSV = <i>Dabie bandavirus</i>, Phenuiviridae; −ssRNA 3 segmen (L/M/S), ambisense.",
      "Vektor utama <i>Haemaphysalis longicornis</i>; semua stadium dapat menularkan.",
      "Kucing: demam, ikterus, muntah, leukopenia, trombositopenia; CFR ±60%.",
      "Anjing sering subklinis (CFR ±40% pada kasus berat); manusia 6–12%.",
      "Diagnosis RT-PCR fase akut; kontrol caplak, APD, One Health."
    ],
    mnemonic: {
      t: "3T: Temperature (demam), Thrombocyte turun, leukocyte Turun.",
      s: "“Kucing kuning, caplak kecil, dokter waspada.”"
    }
  },

  /* ---------------------------------------------------- 8 */
  {
    id: 8,
    emoji: "🧠",
    title: "Otak yang Menjadi Spons",
    topic: "Prion · Transmissible Spongiform Encephalopathy",
    diff: "Master",
    intro:
      "Sapi 5 tahun dari peternakan lama: perilaku agresif, hipersensitivitas terhadap suara, tremor, ataksia tungkai belakang, dan penurunan berat badan. Tidak ada demam. Riwayat pakan mengandung tepung daging-dan-tulang. Di peternakan yang sama, seekor domba tua menggaruk-garuk hingga wolnya rontok.",
    clues: [
      "Perubahan perilaku, tremor, ataksia, wasting — tanpa demam",
      "Riwayat pakan tepung daging-dan-tulang (MBM)",
      "Domba tua dengan pruritus hebat dan wool loss",
      "Lesi histopatologi: vakuolisasi neuropil (spongiosis)"
    ],
    photo: {
      src: "assets/img3906.jpg",
      cap: "Histopatologi TSE: (A) spongiosis neuropil dengan vakuola optik; (B) deposisi PrP<sup>Sc</sup> pada imunohistokimia anti-PrP."
    },
    questions: [
      {
        tag: "Struktur prion",
        q: "Perbedaan utama PrP<sup>C</sup> dan PrP<sup>Sc</sup>?",
        opts: [
          "PrP<sup>Sc</sup> mengandung DNA untai ganda",
          "PrP<sup>C</sup> hanya terdapat di otak manusia",
          "PrP<sup>C</sup> kaya α-helix dan larut; PrP<sup>Sc</sup> kaya β-sheet (±43%), tidak larut, resisten proteinase K",
          "PrP<sup>Sc</sup> lebih kecil karena dipotong oleh ribosom"
        ],
        a: 2,
        why:
          "Urutan asam amino keduanya sama; yang berbeda adalah konformasi. PrP<sup>C</sup>: α-helix ±43%, β-sheet ±3%. PrP<sup>Sc</sup>: β-sheet ±43%, resisten proteinase K → fragmen PrP 27-30, dasar deteksi western blot.",
        hint: "C = Coil (α-helix); Sc = Sheet (β-sheet)."
      },
      {
        tag: "BSE",
        q: "Wabah BSE Inggris 1986–1990-an (>172.000 kasus). Sumber dan pengendalian utama?",
        opts: [
          "Tepung daging-dan-tulang (MBM) terkontaminasi; larangan pakan + penghapusan specified risk material",
          "Air minum terkontaminasi; klorinasi",
          "Vektor caplak; insektisida",
          "Semen terinfeksi; uji semen"
        ],
        a: 0,
        why:
          "BSE muncul dari daur ulang MBM ruminansia. Larangan pakan (1989) + penghapusan <i>specified risk material</i> (otak, medula, limpa, tonsil, usus) + surveilans menurunkan kasus drastis. Masa inkubasi panjang dan selalu fatal.",
        hint: "Daur ulang protein ruminansia = akar wabah BSE."
      },
      {
        tag: "Scrapie",
        q: "Domba 4 tahun: pruritus hebat, wool loss, ataksia, staring eyes, emasiasi; spongiosis otak. Penyakit?",
        opts: [
          "BSE",
          "Scrapie (termasuk kemungkinan Nor98 atipikal)",
          "LSD",
          "Rabies"
        ],
        a: 1,
        why:
          "Scrapie = prototipe TSE domba/kambing, inkubasi 2–5 tahun, pruritus dan perilaku menggaruk khas. Nor98 atipikal: lesi di serebelum, sering pada domba tua, tampak sporadis. Diagnosis: histopatologi, IHC anti-PrP, western blot.",
        hint: "Domba menggaruk-garuk sampai wol rontok = scrapie."
      },
      {
        tag: "Kesehatan manusia",
        q: "vCJD berbeda dari sCJD karena ...",
        opts: [
          "Disebabkan bakteri dan dapat diobati",
          "Hanya terjadi pada peternak sapi",
          "Menular melalui gigitan nyamuk",
          "Terkait konsumsi prion BSE, pasien lebih muda, florid plaques, 167 kasus di Inggris"
        ],
        a: 3,
        why:
          "vCJD (1996) akibat penularan BSE ke manusia; hingga 2009: 167 kasus di Inggris + 47 di negara lain; usia 19–45 tahun, durasi ±14 bulan, <i>florid plaques</i>. sCJD 85% sporadis, insidensi ±1 per juta populasi per tahun.",
        hint: "v = variant, berasal dari BSE, menyerang usia muda."
      },
      {
        tag: "Inaktivasi & biosekuriti",
        q: "Instrumen bedah terkontaminasi jaringan suspek TSE. Dekontaminasi paling efektif?",
        opts: [
          "Formalin 3% selama 30 menit",
          "Sinar UV 10 menit",
          "Autoklaf 132 °C 90 menit atau NaOH 1 M",
          "Alkohol 70%"
        ],
        a: 2,
        why:
          "PrP<sup>Sc</sup> sangat resisten: autoklaf 132 °C 90 menit menurunkan titer ~10<sup>7,4</sup>; NaOH 1 M ~10<sup>6–8</sup>; formaldehida hanya ~10<sup>2</sup> dan UV tidak efektif. Ikuti SOP dekontaminasi khusus dan prinsip SRM.",
        hint: "Panas tinggi + alkali kuat. Formalin dan UV gagal."
      }
    ],
    recap: [
      "Prion = protein infeksius tanpa asam nukleat; menyebabkan TSE yang selalu fatal.",
      "PrP<sup>C</sup> (α-helix, larut) → PrP<sup>Sc</sup> (β-sheet ±43%, resisten proteinase K).",
      "Scrapie (domba), BSE (sapi, MBM), CWD (cervid), kuru, sCJD/fCJD, vCJD.",
      "Diagnosis: histopatologi (spongiosis), IHC anti-PrP, western blot; PMCA riset.",
      "Kontrol: larangan pakan, penghapusan SRM, surveilans, dekontaminasi khusus."
    ],
    mnemonic: {
      t: "“Protein salah lipat, otak jadi spons, hewan jadi gila.”",
      s: "Scrapie = Sheep Scratch; BSE = Beef Spongiform; CWD = Cervid Wasting."
    }
  }
];

/* =========================================================
   BUKU SAKU
   ========================================================= */

const POCKET = [
  {
    id: "agen",
    tab: "Agen & Genom",
    title: "Kartu identitas agen",
    note: "Kolom genom adalah pembeda tercepat saat soal meminta 'virus DNA/RNA apa?'.",
    cols: ["Penyakit", "Agen", "Famili / Genus", "Genom & catatan"],
    rows: [
      ["IBR", "BHV-1", "Herpesviridae / <i>Varicellovirus</i>", "dsDNA beramplop; latensi ganglion trigeminal"],
      ["BVDV", "BVDV-1, BVDV-2", "Flaviviridae / <i>Pestivirus</i>", "+ssRNA; biotipe NCP & CP"],
      ["VBD (JE)", "JEV", "Flaviviridae / <i>Flavivirus</i>", "+ssRNA; <i>Culex tritaeniorhynchus</i>"],
      ["VS", "VSV (NJ & IND)", "Rhabdoviridae / <i>Vesiculovirus</i>", "−ssRNA 11.161 nt; virion peluru"],
      ["LSD", "LSDV", "Poxviridae / <i>Capripoxvirus</i>", "dsDNA ±150 kb; replikasi sitoplasma"],
      ["H5N1", "Influenza A H5N1", "Orthomyxoviridae", "−ssRNA 8 segmen; shift via reassortment"],
      ["Nipah", "Nipah virus", "Paramyxoviridae / <i>Henipavirus</i>", "−ssRNA; reservoir <i>Pteropus</i>"],
      ["ASF", "ASFV", "Asfarviridae", "dsDNA; hanya babi; non-zoonotik"],
      ["PPR", "<i>Morbillivirus caprinae</i>", "Paramyxoviridae", "−ssRNA; target eradikasi 2030"],
      ["SFTS", "SFTSV / <i>Dabie bandavirus</i>", "Phenuiviridae / <i>Bandavirus</i>", "−ssRNA 3 segmen (L/M/S), ambisense"],
      ["Prion", "PrP<sup>Sc</sup>", "—", "Tanpa asam nukleat; protein salah lipat"]
    ]
  },
  {
    id: "diagnosis",
    tab: "Diagnosis",
    title: "Sampel & uji kunci",
    note: "Prinsip: ambil jaringan tempat virus paling banyak, lalu pilih uji yang sesuai fase penyakit.",
    cols: ["Penyakit", "Sampel kunci", "Uji utama", "Catatan"],
    rows: [
      ["IBR", "Swab hidung/konjungtiva, semen, jaringan abortus", "PCR, IPMA, ELISA gE, VNT", "ELISA gE = DIVA; VNT serum berpasangan"],
      ["BVDV", "Darah, <i>ear notch</i>, jaringan", "RT-PCR, antigen ELISA", "Skrining PI; konfirmasi ulang setelah kolostrum"],
      ["VBD", "Darah/serum, cairan CSF, caplak", "RT-PCR, ELISA IgM, PRNT", "Surveilans vektor dengan PCR"],
      ["VS", "Cairan & epitel vesikel", "RT-PCR, IS-ELISA, isolasi", "Kirim dingin; bedakan FMD/SVD/VES"],
      ["LSD", "Biopsi nodul, keropeng", "PCR (utama), histopatologi", "Inklusi intrasitoplasmik; darah saat viremia"],
      ["Emerging", "Swab/unGGas, susu, darah", "RT-PCR, sekuensing, isolasi", "H5N1: uji susu tangki; ASF: PCR darah/organ"],
      ["SFTS", "Darah, saliva, swab", "RT-PCR fase akut; serologi berpasangan", "Viremia tinggi pada kucing fatal"],
      ["Prion", "Otak (obex), jaringan limfoid", "Histopatologi, IHC anti-PrP, western blot", "PMCA sensitif tetapi belum rutin"]
    ]
  },
  {
    id: "transmisi",
    tab: "Transmisi",
    title: "Vektor, reservoir, dan amplifier",
    note: "Satu kalimat kunci: kontrol di hulu (reservoir/vektor), bukan hanya di penderita.",
    cols: ["Penyakit", "Rute / vektor", "Reservoir / amplifier", "Kata kunci"],
    rows: [
      ["IBR", "Kontak, aerosol, semen", "Sapi pembawa laten", "Reaktivasi saat stres"],
      ["BVDV", "Kontak, fomit, transplasental", "Hewan PI", "Shedding seumur hidup"],
      ["JE", "<i>Culex tritaeniorhynchus</i>", "Babi & burung air (amplifier)", "Manusia dead-end"],
      ["WNV", "<i>Culex</i> spp.", "Burung", "Kuda & manusia dead-end"],
      ["CCHF", "<i>Hyalomma</i> spp.", "Caplak (transovarial/transstadial)", "Zoonosis, nosokomial"],
      ["VS", "Kontak, fomit, serangga", "Belum pasti", "Vektor mekanik & biologis"],
      ["LSD", "Artropoda mekanis", "Sapi/kerbau", "Vektor-driven"],
      ["ASF", "Produk babi, swill, fomit", "Babi & babi liar; <i>Ornithodoros</i>", "Mortalitas 100%"],
      ["PPR", "Kontak erat", "Kambing/domba", "Naïve flock rentan"],
      ["SFTS", "<i>Haemaphysalis longicornis</i>", "Caplak & vertebrata", "Semua stadium menularkan"],
      ["Prion", "Pakan, iatrogenik, familial", "PrP<sup>Sc</sup> di jaringan", "Tanpa vektor"]
    ]
  },
  {
    id: "kontrol",
    tab: "Kontrol",
    title: "Vaksin, biosekuriti, dan One Health",
    note: "Hafalkan pasangan penyakit–vaksin. Sisanya selalu biosekuriti + surveilans.",
    cols: ["Penyakit", "Vaksin", "Biosekuriti kunci"],
    rows: [
      ["IBR", "Inaktif/MLV; marker gE-deleted", "Karantina, uji semen, test-and-cull"],
      ["BVDV", "Inaktif/MLV sesuai genotipe", "Deteksi & singkirkan PI, kolostrum"],
      ["VBD", "JE, demam kuning, TBE (sesuai wilayah)", "Kelola habitat vektor, insektisida, repelant"],
      ["VS", "Terbatas, belum luas", "Isolasi lesi, desinfeksi, kendali vektor, APD"],
      ["LSD", "Neethling (homolog); sheeppox (heterolog)", "Vaksinasi cincin, lalu lintas, vektor"],
      ["H5N1", "Vaksin unggas sesuai kebijakan", "Biosekuriti kandang, pasteurisasi susu"],
      ["ASF", "Belum luas (Vietnam live-attenuated)", "Larangan swill, depopulasi, lalu lintas"],
      ["PPR", "Vaksin PPR (belum ada stok di Indonesia)", "Karantina perbatasan, deteksi dini"],
      ["SFTS", "Belum ada", "Kontrol caplak, APD, triage pasien"],
      ["Prion", "Tidak ada", "Larangan MBM, hapus SRM, dekontaminasi khusus"]
    ]
  },
  {
    id: "angka",
    tab: "Angka",
    title: "Angka yang sering keluar di ujian",
    note: "Bacakan sekali lagi sebelum masuk ruang ujian.",
    cols: ["Topik", "Angka / fakta"],
    rows: [
      ["IBR", "Morbiditas hingga 100%; mortalitas ±10%; demam 40–42 °C; 33 protein struktural + 15 nonstruktural"],
      ["BVDV", "40–60 nm; PI bila infeksi <120–125 hari; mucosal disease selalu fatal"],
      ["VBD", ">17% beban penyakit infeksius; >700.000 kematian/tahun; ±23% penyakit emerging"],
      ["VSV", "11.161 nt; 180 × 65 nm; CPE 48–72 jam; antibodi 4–8 hari"],
      ["LSD", "dsDNA ±150 kb; virion 293–299 nm; nodul 0,5–5 cm; virus di nodul ±35 hari"],
      ["H5N1", ">500 spesies burung; >50 mamalia; 13.359 anak anjing laut mati (Heard Island); mortalitas lokal 97%"],
      ["SFTS", "Virion 80–100 nm; inkubasi 6–14 hari; CFR kucing ±60%, anjing ±40%, manusia 6–12%"],
      ["Prion", "PrP 208–254 aa, 27–30 kDa; α-helix 43% → β-sheet 43%; BSE 1986; vCJD 167 kasus Inggris"],
      ["BSE/vCJD", ">172.000 kasus BSE hingga 1997; vCJD 1996, usia 19–45 tahun"]
    ]
  },
  {
    id: "mnemonic",
    tab: "Mnemonic",
    title: "Jembatan keledai semua bab",
    note: "Gunakan saat lupa; satu kalimat sering cukup untuk membuka ingatan.",
    list: [
      ["Herpesviridae", "A-B-G: Alpha saraf, Beta kelenjar, Gamma limfoid/onkogenik.", "Latensi = herpes."],
      ["IBR", "3R: Respirasi, Reproduksi, Reactivation.", "“Hidung merah, susu turun, pedet mencret, induk abortus.”"],
      ["BVDV", "PI = Persistent Infection; MD = Mucosal Disease.", "“Bau mulut, Vomit (diare), Deteksi PI.”"],
      ["VBD", "EIP = Extrinsic Incubation Period.", "Biologis = berkembang biak; mekanik = menempel."],
      ["VSV", "N–P–M–G–L = “Nasi Putih, Makan Goreng Lezat.”", "VS = Vesikel + Saliva; mirip FMD, uji dulu."],
      ["LSD", "NODUL: Nyeri, Oedema, Demam, Ulkus, Limfadenopati.", "“Sapi berkulit batu: demam, benjol, keropeng.”"],
      ["Emerging", "Drift = geser pelan; Shift = ganti baju.", "H5N1 suka susu, Nipah suka nira, ASF suka swill."],
      ["SFTS", "3T: Temperature, Thrombocyte, leukocyte Turun.", "“Kucing kuning, caplak kecil, dokter waspada.”"],
      ["Prion", "C = Coil (α-helix); Sc = Sheet (β-sheet).", "“Protein salah lipat, otak jadi spons, hewan jadi gila.”"],
      ["One Health", "D-B-V-V + P: Detect, Biosecurity, Vaccination, Vector control, Protect people.", "Kesehatan hewan–manusia–lingkungan satu rantai."]
    ]
  }
];
