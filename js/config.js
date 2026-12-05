var LINKS = {
  wa: "",
  dc: ""
};

var ASSETS = {
  crest:       "images/Valthera.png",
  bannerLeft:  "images/banner.png",
  bannerRight: "images/banner.png"
};

var SCHEDULE = {
  week: "30 November 2026 – 6 Desember 2026",
  items: [
    { day: "Selasa, 1 Des",  time: "18:30 WIB", title: "Grand Opening", note: "Pembukaan Chronicles I: First Light." },
    { day: "Kamis, 3 Des",  time: "18:30 WIB", title: "Expedition", note: "Ekspedisi pertama Valthera Legion" },
    { day: "Jumat, 4 Des",  time: "18:30 WIB", title: "Expedition", note: "" },
    { day: "Sabtu, 5 Des", time: " 18:30 WIB", title: "Expedition", note: "" }
  ]
};

var STAFF = [
  {
    tier: "Triune",
    desc: "",
    positions: [
      { role: "Marshal", tag: "Great General",
        desc: "Pemimpin tertinggi sekaligus pelopor dari Valthera Legion. Marshal memiliki kendali penuh atas operasi Legion.",
        members: [
          { name: "Zero", id: "1126000", status: "Active", sub: "Leadership", wa: "", dc: "" },
          { name: "One", id: "1126001", status: "Active", sub: "Organizer", wa: "", dc: "" }
        ] },
      { role: "Legate", tag: "Legion Commander",
        desc: "Leader untuk setiap dinamika aktivitas Valthera Legion, mulai dari expedition hingga event khusus. Legate menjadi wajah dari Legion itu sendiri.",
        members: [
           { name: "Leader",   id: "-"}
        ] }
    ]
  },
  {
    tier: "Segate",
    boxed: true,
     tag: "Staff",
    desc: "Staff yang menjalankan tugas operasional berdasarkan bidang masing-masing. Segate memiliki wewenang untuk mengatur, mengawasi, dan memastikan seluruh kegiatan dalam divisinya berjalan dengan baik, serta wajib mempertanggungjawabkan pelaksanaan tugasnya kepada Marshal.",
    positions: [
      { role: "Arbiter", tag: "Trainer",
        desc: "Melatih, mengarahkan, dan memastikan setiap Aspirant memiliki kesiapan, serta mendapat pembekalan terkait pengetahuan sistem, aturan baris-berbaris, sampai persiapan penobatannya menjadi Knight of Aldervane.",
        members: [
           { name: "Jirō", id: "1126002", status: "Active", wa: "", dc: "" },
           { name: "Lena", id: "1126005", status: "Active", wa: "", dc: "" }
        ] },
      { role: "Provost", tag: "Field Enforcement",
        desc: "Bertanggung jawab menjaga kedisiplinan dan ketertiban Legion. Mengawasi kegiatan lapangan, menjadi instruktur ekspedisi, mencatat waktu kegiatan, serta memastikan seluruh personel menjalankan tugas sesuai arahan.",
        members: [
          { name: "Staff", id: "-" },
          { name: "Staff", id: "-" }
        ] },
      { role: "Herald", tag: "Public Relation",
        desc: "Mengendalikan seluruh alur pemerataan informasi dan komunikasi Legion. Mengelola server, chat grup, menyampaikan pengumuman resmi, mempublikasikan kegiatan, serta menjadi penghubung antara Triune dan Legionnaires.",
        members: [
           { name: "Staff", id: "-"},
           { name: "Staff", id: "-"}
        ] },
      { role: "Scrivener", tag: "Archiver",
        desc: "Mengelola seluruh arsip dokumen dan administrasi Legion. Mencatat kegiatan, mengelola formulir, mengatur database, serta memastikan arsip dan catatan resmi tersusun dengan rapi.",
        members: [
           { name: "Staff",   id: "-"}
        ] },
      { role: "Artificer", tag: "Designer",
        desc: "Menciptakan dan mengembangkan identitas visual Legion. Merancang uniform, insignia, serta berbagai perlengkapan yang menjadi kebanggaan seluruh Legionnaires.",
        members: [
           { name: "Staff",   id: "-"}
        ] }
    ]
  },
  {
    tier: "Knighthood",
    desc: "",
    positions: [
      { role: "Vanguard", tag: "Honorary Knight", desc: "Legionnaires yang berdiri di garis terdepan Valthera Legion. Vanguards adalah para pelopor dalam menghadapi tantangan, membuka jalan, dan membawa nama Legion ke luar Arx Divina.\n\nUntuk menjadi Vanguard, Legionnaires harus mengikuti seleksi bertahap dan uji kompetensi yang diadakan secara berkala. Vanguards direkrut, dilatih, dan dikomandoi langsung oleh Marshal."},
      { role: "Legionnaire", tag: "Sworn Knight", desc: "Para pejuang yang telah menjadi bagian dari barisan Valthera Legion. Legionnaires adalah Knights yang berdiri di bawah satu panji, terikat oleh sumpah, kehormatan, dan persaudaraan.\n\nLegionnaires pada awalnya merupakan seorang Aspirant yang telah membuktikan kelayakannya menjadi Knight. Aspirant dibimbing oleh para Arbiter dari awal bergabung hingga penobatan."}
    ]
  }
];
