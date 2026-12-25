/* ============================================================================
 * KISAH KANTOR : Petualangan Membangun Karir Masa Depan (v5)
 * File: story.js
 *
 * 10 Karakter Pendukung:
 *   - 5 Cowok: raka, bima, budi, hendra, arga
 *   - 5 Cewek: sinta, nadia, maya, citra, laras
 * ============================================================================ */

const ASSETS = {
  bgOffice: "images/bg_office.jpg",
  bgRooftop: "images/bg_rooftop.jpg",
  bgCG: "images/bg_cg.jpg",
  bgCGPitch: "images/cg_pitch.jpg",
  bgCGStudio: "images/cg_studio.jpg",
  raka: "images/raka.jpg",
  sinta: "images/sinta.jpg",
  budi: "images/budi.jpg",
  maya: "images/maya.jpg",
  nadia: "images/nadia.jpg",
  bima: "images/bima.jpg",
  hendra: "images/hendra.jpg",
  citra: "images/citra.jpg",
  laras: "images/laras.jpg",
  arga: "images/arga.jpg"
};

const CHARS = {
  raka:   { id: 'raka',   gender: 'male',   name: 'Raka',       role: 'Senior Creative',        badgeClass: 'bg-sky-500 text-slate-950',     borderClass: 'border-sky-400/80',     portrait: ASSETS.raka },
  bima:   { id: 'bima',   gender: 'male',   name: 'Bima',       role: 'Creative Intern',        badgeClass: 'bg-violet-400 text-slate-950',  borderClass: 'border-violet-400/80',  portrait: ASSETS.bima },
  budi:   { id: 'budi',   gender: 'male',   name: 'Pak Budi',   role: 'Creative Manager',       badgeClass: 'bg-slate-200 text-slate-950',   borderClass: 'border-slate-300/80',   portrait: ASSETS.budi },
  hendra: { id: 'hendra', gender: 'male',   name: 'Pak Hendra', role: 'Direktur Utama (CEO)',   badgeClass: 'bg-emerald-300 text-slate-950', borderClass: 'border-emerald-300/80', portrait: ASSETS.hendra },
  arga:   { id: 'arga',   gender: 'male',   name: 'Arga',       role: 'Tech & Product Lead',    badgeClass: 'bg-lime-400 text-slate-950',    borderClass: 'border-lime-400/80',    portrait: ASSETS.arga },
  sinta:  { id: 'sinta',  gender: 'female', name: 'Sinta',      role: 'Creative Associate',     badgeClass: 'bg-amber-400 text-slate-950',   borderClass: 'border-amber-400/80',   portrait: ASSETS.sinta },
  nadia:  { id: 'nadia',  gender: 'female', name: 'Nadia',      role: 'VIP Brand Director',     badgeClass: 'bg-rose-400 text-slate-950',    borderClass: 'border-rose-400/80',    portrait: ASSETS.nadia },
  maya:   { id: 'maya',   gender: 'female', name: 'Maya',       role: 'HR Specialist',          badgeClass: 'bg-emerald-400 text-slate-950', borderClass: 'border-emerald-400/80', portrait: ASSETS.maya },
  citra:  { id: 'citra',  gender: 'female', name: 'Citra',      role: 'Social Media Strategist',badgeClass: 'bg-orange-400 text-slate-950',  borderClass: 'border-orange-400/80',  portrait: ASSETS.citra },
  laras:  { id: 'laras',  gender: 'female', name: 'Laras',      role: 'Finance & Legal Officer',badgeClass: 'bg-indigo-300 text-slate-950',  borderClass: 'border-indigo-300/80',  portrait: ASSETS.laras }
};

const ENDINGS_INFO = [
  { id: 'ceo',      title: 'Jadi CEO',                   desc: 'Skor performa > 75%: naik ke puncak tertinggi memimpin Kreativa Studio!' },
  { id: 'company',  title: 'Build Own Company',          desc: 'Mendirikan perusahaan kreatif mandiri berbekal skill & tabungan.' },
  { id: 'marriage', title: 'Menikah & Financial Freedom',desc: 'Memilih pasangan hidup dari 5 kandidat lawan jenis & bebas finansial.' }
];

// STORY EVENTS (Pekerjaan, strategi menyelesaikan masalah, psikotes)
const STORY_EVENTS_POOL = [
  () => [
    { bg: 'office', tint: 'day', char: 'budi', mood: '🧐 Krisis', text: 'Klien besar tiba-tiba minta konsep presentasi dirombak dalam 24 jam. Langkah pertamamu?',
      choices: [
        { label: 'Audit data brief & susun 2 opsi solusi tajam untuk klien', effect: { skill: 3, rep: 5, energy: -10, aff: { budi: 4, sinta: -2 } } },
        { label: 'Traktir kopi sekantor biar semua semangat lembur bareng', effect: { money: -250000, rep: 4, aff: { raka: 4, sinta: 4, citra: 4 } } },
        { label: 'Langsung kerja cepat tanpa diskusi tim dulu', effect: { skill: -2, rep: -4, aff: { budi: -4 } } }
      ]
    }
  ],
  () => [
    { bg: 'office', tint: 'day', char: 'arga', mood: '💻 Teknis', text: 'Server aset desain mendadak melambat menjelang deadline. Kamu diminta memimpin penanganan!',
      choices: [
        { label: 'Prioritaskan file final dulu & koordinasi bareng Arga', effect: { skill: 4, rep: 4, aff: { arga: 6, budi: 3 } } },
        { label: 'Tunggu saja tim IT beresin sambil kerjakan hal lain', effect: { skill: -2, rep: -3, aff: { arga: -4 } } }
      ]
    }
  ],
  () => [
    { bg: 'office', tint: 'day', char: 'laras', mood: '📑 Kontrak', text: 'Laras menemukan satu pasal berisiko tinggi di kontrak klien VIP yang bisa merugikan perusahaan.',
      choices: [
        { label: 'Minta negosiasi ulang pasal sebelum tanda tangan', effect: { skill: 3, rep: 6, aff: { laras: 6, hendra: 4, nadia: -3 } } },
        { label: 'Setujui saja supaya proyek cepat jalan', effect: { skill: -4, rep: -5, aff: { laras: -6, nadia: 4 } } }
      ]
    }
  ],
  () => [
    { bg: 'office', tint: 'day', char: 'citra', mood: '📱 Viral', text: 'Kampanye media sosial Citra hampir kena komentar negatif massal! Apa strategimu?',
      choices: [
        { label: 'Balas transparan, tenang, & ubah jadi humor positif', effect: { skill: 4, rep: 5, aff: { citra: 7, maya: 3 } } },
        { label: 'Hapus semua komentar negatif diam-diam', effect: { skill: -3, rep: -6, aff: { citra: -5 } } }
      ]
    }
  ],
  () => [
    { bg: 'cg_pitch', tint: 'day', hideChar: true, speaker: 'Nadia', text: 'Presentasi besar! Deret pola kampanye: 2, 6, 12, 20, 30... Berapa target berikutnya untuk meyakinkan dewan klien?',
      choices: [
        { label: '42', effect: { skill: 5, rep: 6, aff: { nadia: 6, hendra: 4 } } },
        { label: '40', effect: { skill: -3, rep: -3, aff: { nadia: -3 } } }
      ]
    }
  ],
  () => [
    { bg: 'office', tint: 'sunset', char: 'hendra', mood: '📋 Strategi', text: 'Pak Hendra menanyakan prioritas kuartal ini: margin profit cepat atau investasi kualitas tim?',
      choices: [
        { label: 'Investasi kualitas tim untuk pertumbuhan jangka panjang', effect: { skill: 3, rep: 5, aff: { hendra: 5, raka: 4, maya: 4 } } },
        { label: 'Pangkas biaya lembur untuk profit cepat', effect: { rep: 3, aff: { hendra: 5, laras: 4, raka: -5, sinta: -5, bima: -4 } } }
      ]
    }
  ],
  () => [
    { bg: 'office', tint: 'day', char: 'maya', mood: '🧠 Psikotes', text: 'Ujian cepat HR: jika dua bintang di tim bertengkar tepat sehari sebelum presentasi, langkah terbaik?',
      choices: [
        { label: 'Ajak bicara empat mata masing-masing untuk redam emosi', effect: { skill: 4, rep: 5, aff: { maya: 5, budi: 4 } } },
        { label: 'Biarkan keduanya debat terbuka di rapat tim', effect: { skill: -2, rep: -4, aff: { maya: -4, sinta: -4 } } }
      ]
    }
  ],
  () => [
    { bg: 'office', tint: 'day', char: 'bima', mood: '😥 Panik', text: 'Bima salah kirim versi lama slide ke klien internal! Kamu harus mengambil sikap.',
      choices: [
        { label: 'Ambil tanggung jawab bersama & segera kirim revisi benar', effect: { rep: 5, skill: 2, aff: { bima: 8, budi: 3 } } },
        { label: 'Tegur Bima keras-keras di grup besar', effect: { rep: -3, aff: { bima: -10, raka: -4 } } }
      ]
    }
  ]
];

// MICRO EVENTS (Romansa lawan jenis, cinta segitiga, persaingan kerja)
const MICRO_EVENTS = [
  {
    forGender: 'male', romance: true, char: 'sinta', bg: 'rooftop', tint: 'sunset', mood: '😳 Jujur',
    text: 'Sinta diam-diam menatapmu di rooftop. “Jujur ya {MC}, kalau aku dan Nadia sama-sama mengajakmu makan malam malam ini, kamu pilih siapa?”',
    choices: [
      { label: 'Pilih Sinta untuk makan malam berdua', effect: { money: -200000, aff: { sinta: 8, nadia: -6 } } },
      { label: 'Pilih Nadia karena urusan klien juga', effect: { money: -200000, aff: { nadia: 8, sinta: -7 } } },
      { label: 'Pulang istirahat saja biar adil', effect: { energy: 10, aff: { sinta: -4, nadia: -4 } } }
    ]
  },
  {
    forGender: 'male', romance: true, char: 'citra', bg: 'office', tint: 'day', mood: '😊 Ceria',
    text: 'Citra dan Laras sama-sama mengundangmu makan siang di tempat berbeda hari ini!',
    choices: [
      { label: 'Traktir makan siang Citra di kafe kekinian', effect: { money: -150000, aff: { citra: 8, laras: -5 } } },
      { label: 'Temani Laras makan siang tenang & bahas investasi', effect: { money: -150000, aff: { laras: 8, citra: -5 }, skill: 2 } }
    ]
  },
  {
    forGender: 'female', romance: true, char: 'raka', bg: 'rooftop', tint: 'sunset', mood: '😳 Cemburu',
    text: 'Raka terlihat cemburu melihat Arga sering mengobrol berdua denganmu. “Menurutmu siapa yang lebih bisa diandalkan di sini, {MC}?”',
    choices: [
      { label: 'Puji perhatian dan bimbingan Raka', effect: { aff: { raka: 8, arga: -6 } } },
      { label: 'Puji inovasi dan cara berpikir Arga', effect: { aff: { arga: 8, raka: -6 } } }
    ]
  },
  {
    forGender: 'female', romance: true, char: 'bima', bg: 'office', tint: 'day', mood: '💗 Malu-malu',
    text: 'Bima membawakan kopi dingin untukmu, tepat saat Pak Budi juga mengajakmu diskusi sambil ngopi!',
    choices: [
      { label: 'Terima kopi Bima & ngobrol santai sebentar', effect: { aff: { bima: 8, budi: -4 }, energy: 8 } },
      { label: 'Ikut diskusi ngopi bareng Pak Budi', effect: { aff: { budi: 7, bima: -5 }, rep: 3 } }
    ]
  },
  {
    bg: 'office', tint: 'day', char: 'maya', mood: '🤫 Persaingan',
    text: 'Beredar gosip di pantry bahwa kamu dianggap “anak emas” atasan karena sering dipuji.',
    choices: [
      { label: 'Bagikan pujian proyek secara terbuka ke seluruh rekan', effect: { aff: { raka: 4, sinta: 4, citra: 4, budi: -3 }, rep: 3 } },
      { label: 'Abaikan gosip & tetap fokus mendekati pimpinan', effect: { aff: { budi: 5, hendra: 5, raka: -5, sinta: -5 }, rep: -2 } }
    ]
  },
  {
    bg: 'office', tint: 'sunset', char: 'sinta', mood: '😏 Rivalitas',
    text: 'Sinta mengajakmu berlomba siapa yang paling cepat menyelesaikan draft konsep baru minggu ini.',
    choices: [
      { label: 'Terima tantangan dengan gaya profesional', effect: { skill: 3, rep: 3, aff: { sinta: 4, arga: -2 } } },
      { label: 'Ajak kolaborasi daripada saling sikut', effect: { aff: { sinta: 5, raka: 3 }, skill: 1 } }
    ]
  },
  {
    bg: 'office', tint: 'day', speaker: 'Narator',
    text: 'Sebuah traktiran makan malam dadakan bareng tim diadakan untuk merayakan selesainya revisi panjang!',
    choices: [
      { label: 'Ikut patungan & ramaikan suasana', effect: { money: -150000, energy: 12, aff: { raka: 3, sinta: 3, citra: 3, arga: 3 } } },
      { label: 'Pulang lebih awal untuk hemat uang', effect: { energy: 10, aff: { citra: -3, raka: -2 } } }
    ]
  }
];

// NETWORK DIALOGUES untuk SEMUA 10 KARAKTER
const NETWORK_DIALOGUES = {
  sinta: [
    { topic: 'Kerjaan', text: 'Sinta memeriksa deck presentasi.', q: '“Slide lebih baik padat data atau visual kuat?”', a: '“Visual kuat dengan data kunci.”', b: '“Padat data biar logis.”', effA: { aff: { sinta: 5, laras: -2 } }, effB: { aff: { sinta: -2, laras: 4 }, skill: 1 } },
    { topic: 'Romansa', text: 'Sinta menaruh teh dingin di mejamu.', q: '“Kamu lagi capek banget ya?”', a: '“Perhatianmu bikin semangatku balik.”', b: '“Makasih, nanti aku ganti.”', effA: { aff: { sinta: 6, nadia: -3, maya: -3 } }, effB: { aff: { sinta: -3 } } },
    { topic: 'Personal', text: 'Kalian bahas makanan favorit.', q: '“Makanan andalan saat stres?”', a: '“Mie instan panas pakai telur!”', b: '“Salad sehat biar fokus.”', effA: { aff: { sinta: 4, citra: 2 } }, effB: { aff: { sinta: -1, laras: 3 } } },
    { topic: 'Persaingan', text: 'Sinta tersenyum menantang.', q: '“Kalau kita berebut posisi yang sama, kamu mundur?”', a: '“Nggak! Biar persaingan kita sehat.”', b: '“Aku lebih suka kita bikin bisnis bareng.”', effA: { aff: { sinta: 4, budi: 2 } }, effB: { aff: { sinta: 5, hendra: -2 } } }
  ],
  nadia: [
    { topic: 'Bisnis', text: 'Nadia meninjau kontrak kampanye.', q: '“Modal 100 juta enaknya buka apa?”', a: '“Agensi kreatif butik.”', b: '“Konsultan digital berbasis data.”', effA: { aff: { nadia: 5, sinta: -2 } }, effB: { aff: { nadia: 3, arga: 3 } } },
    { topic: 'Romansa', text: 'Nadia tersenyum di lobi.', q: '“Kalau proyek selesai, mau dinner berdua?”', a: '“Mau banget, tanpa bahas kerjaan.”', b: '“Ajak satu tim sekalian ya.”', effA: { aff: { nadia: 7, sinta: -4, maya: -3 }, money: -200000 }, effB: { aff: { nadia: -4, sinta: 2 } } },
    { topic: 'Personal', text: 'Kalian melihat hujan dari lantai 18.', q: '“Akhir pekan pilih eksplor kota atau di rumah?”', a: '“Eksplor kafe & galeri seni!”', b: '“Istirahat santai di rumah.”', effA: { aff: { nadia: 4, citra: 2 } }, effB: { aff: { nadia: 2, laras: 2 } } }
  ],
  maya: [
    { topic: 'Kantor', text: 'Maya merapikan jadwal evaluasi.', q: '“Acara bonding tim enaknya ngapain?”', a: '“Board game & pizza di kantor!”', b: '“Workshop pengembangan skill.”', effA: { aff: { maya: 5, bima: 3 } }, effB: { aff: { maya: 2, budi: 3 }, skill: 1 } },
    { topic: 'Romansa', text: 'Maya menawarkan teh hangat.', q: '“Cuma kamu yang selalu enak diajak cerita di sini.”', a: '“Aku juga paling nyaman ngobrol sama kamu.”', b: '“Sebagai HR kamu memang ramah ke semua orang.”', effA: { aff: { maya: 6, sinta: -3, citra: -2 } }, effB: { aff: { maya: -3 } } },
    { topic: 'Personal', text: 'Maya bercerita soal hobi memasak.', q: '“Suka masakan rumahan atau restoran modern?”', a: '“Masakan rumahan hangat selalu juara.”', b: '“Restoran modern untuk pengalaman baru.”', effA: { aff: { maya: 4 } }, effB: { aff: { maya: -1, nadia: 2 } } }
  ],
  citra: [
    { topic: 'Tren', text: 'Citra memperlihatkan konten viral terbaru.', q: '“Hook 3 detik pertama lebih penting visual atau kalimat?”', a: '“Kombinasi visual mencolok & kalimat jujur.”', b: '“Kalimat kontroversial biar ramai komentar.”', effA: { aff: { citra: 5, arga: 2 }, skill: 1 }, effB: { aff: { citra: 3, budi: -3 } } },
    { topic: 'Romansa', text: 'Citra mengajakmu bikin konten santai sepulang kerja.', q: '“Kamu mau nggak nemenin aku hunting kafe baru Sabtu ini?”', a: '“Boleh banget, aku siap jadi fotografer pribadimu!”', b: '“Lihat nanti ya, jadwal lagi padat.”', effA: { aff: { citra: 7, sinta: -3, laras: -2 }, money: -100000 }, effB: { aff: { citra: -4 } } },
    { topic: 'Personal', text: 'Citra memamerkan koleksi playlist.', q: '“Tim musik ceria atau lo-fi tenang?”', a: '“Musik ceria biar semangat!”', b: '“Lo-fi tenang biar fokus.”', effA: { aff: { citra: 5 } }, effB: { aff: { citra: -1, laras: 2 } } }
  ],
  laras: [
    { topic: 'Finansial', text: 'Laras memeriksa laporan anggaran bulanan.', q: '“Menurutmu gajian langsung ditabung atau dinikmati dulu?”', a: '“Sisihkan investasi dulu sejak hari pertama!”', b: '“Nikmati secukupnya buat self-reward.”', effA: { aff: { laras: 6, hendra: 2 }, skill: 1 }, effB: { aff: { laras: -3, citra: 3 } } },
    { topic: 'Romansa', text: 'Laras tersenyum lembut di dekat ruang arsip.', q: '“Jarang ada yang sabar dengerin ceritaku soal angka dan kontrak.”', a: '“Karena aku suka melihat cara berpikirmu yang tenang.”', b: '“Itu memang bagian penting dari kerjaan kantor.”', effA: { aff: { laras: 7, sinta: -3, maya: -2 } }, effB: { aff: { laras: -4 } } },
    { topic: 'Personal', text: 'Laras mengajakmu ngopi tanpa gula.', q: '“Kamu lebih suka perencanaan matang atau spontan?”', a: '“Perencanaan matang agar aman.”', b: '“Spontan biar hidup terasa seru.”', effA: { aff: { laras: 5 } }, effB: { aff: { laras: -2, citra: 2 } } }
  ],
  raka: [
    { topic: 'Kerjaan', text: 'Raka menunjukkan sketsa lamanya.', q: '“Kapan seseorang siap naik jabatan?”', a: '“Saat berani bertanggung jawab & bantu tim.”', b: '“Saat hasil pribadinya jauh di atas yang lain.”', effA: { aff: { raka: 5, maya: 2 } }, effB: { aff: { raka: -2, budi: 3 } } },
    { topic: 'Romansa', text: 'Raka menunggumu di rooftop senja.', q: '“Kalau akhir pekan ini kosong, mau ngopi berdua?”', a: '“Mau banget, Mas Raka!”', b: '“Maaf, aku lagi fokus ke target kerja.”', effA: { aff: { raka: 7, arga: -3, bima: -2 } }, effB: { aff: { raka: -4 } } }
  ],
  bima: [
    { topic: 'Mentoring', text: 'Bima membawa catatan kecilnya.', q: '“Dulu pas baru masuk, Kakak pernah minder?”', a: '“Pernah banget! Yang penting terus belajar.”', b: '“Fokus kerja saja, jangan banyak mikir.”', effA: { aff: { bima: 5, maya: 2 } }, effB: { aff: { bima: -3, budi: 2 } } },
    { topic: 'Romansa', text: 'Bima tersipu menyerahkan es kopi.', q: '“Kakak itu alasanku semangat datang tiap pagi!”', a: '“Makasih ya Bima, kamu manis banget.”', b: '“Fokus selesaikan magangmu dulu ya.”', effA: { aff: { bima: 7, raka: -3 } }, effB: { aff: { bima: -4 } } }
  ],
  budi: [
    { topic: 'Kerjaan', text: 'Pak Budi mengecek laporan tim.', q: '“Pemimpin ideal: tegas atau fleksibel?”', a: '“Tegas pada target, fleksibel pada proses.”', b: '“Tegas penuh agar tidak pernah meleset.”', effA: { aff: { budi: 5, raka: 2 }, rep: 2 }, effB: { aff: { budi: 4, sinta: -3 }, rep: 1 } },
    { topic: 'Romansa', text: 'Pak Budi mengajakmu ngopi di lounge eksekutif.', q: '“Di luar jam kantor, saya suka melihat sisi tenangmu, {MC}.”', a: '“Saya juga nyaman berdiskusi santai dengan Bapak.”', b: '“Terima kasih atas bimbingan profesionalnya, Pak.”', effA: { aff: { budi: 7, hendra: -2 } }, effB: { aff: { budi: -3 }, rep: 2 } }
  ],
  hendra: [
    { topic: 'Visi', text: 'Pak Hendra mengamati kota dari jendela.', q: '“Kecepatan atau kedalaman ide?”', a: '“Kedalaman ide dengan eksekusi terukur.”', b: '“Kecepatan agar selalu di depan kompetitor.”', effA: { aff: { hendra: 5, laras: 2 }, rep: 2 }, effB: { aff: { hendra: 3, arga: 2 } } },
    { topic: 'Romansa', text: 'Pak Hendra tersenyum hangat setelah jam kantor.', q: '“Boleh saya mengajakmu makan malam di luar urusan perusahaan?”', a: '“Dengan senang hati, Pak Hendra.”', b: '“Sebaiknya kita tetap menjaga batas profesional, Pak.”', effA: { aff: { hendra: 7, budi: -3 }, money: 0 }, effB: { aff: { hendra: -4 }, rep: 2 } }
  ],
  arga: [
    { topic: 'Teknologi', text: 'Arga menunjukkan prototipe sistem baru.', q: '“Otomasi atau sentuhan manusia?”', a: '“Otomasi untuk rutinitas, manusia untuk rasa.”', b: '“Otomasi penuh biar super cepat.”', effA: { aff: { arga: 5, citra: 2 }, skill: 1 }, effB: { aff: { arga: 4, raka: -3 } } },
    { topic: 'Romansa', text: 'Arga mengajakmu berjalan keluar kantor saat gerimis.', q: '“Kalau suatu hari aku ajak kamu jalan berdua, kamu mau?”', a: '“Mau banget, Arga!”', b: '“Aku rasa lebih enak kita tetap berteman.”', effA: { aff: { arga: 7, raka: -4 } }, effB: { aff: { arga: -4 } } }
  ]
};
