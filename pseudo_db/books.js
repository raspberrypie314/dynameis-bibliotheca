const BOOKS = [
/*===================Bundel===================*/
  {
    id: 1001,
    title: "Bundel All Books",
    author: "Google Drive",
    genre: "Bundel",
    priceCategory: null,
    pages: 1,
    description: "Untuk mengakses semua buku yang tersedia, beli disini.",
    cover: "assets/allbundel.jpeg"
  },

/*==================Big Book==================*/
  {
    id: 2001,
    title: "Big Book Biologi SMA",
    author: "Annisa Rahmah",
    genre: "Big Book",
    priceCategory: "B",
    pages: 706,
    description: "Big Book Biologi SMA Kelas 1, 2, & 3 hadir sebagai solusi bagi siswa SMA dan MA yang ingin memahami biologi secara menyeluruh dan mendalam. \n Siswa akan mendapatkan: \n Kumpulan Ringkasan Materi Lengkap, disusun secara padat dan jelas dari materi yang diajarkan di kelas 1, 2, & 3 untuk memudahkan siswa dalam mempelajari materi yang ada. \n RATUSAN Soal dan Pembahasan, dibahas dengan Solusi Smart yang mudah dipahami untuk memberikan gambaran bagi siswa tentang soal-soal yang diberikan dalam setiap bab.\n RATUSAN Soal Latihan, dibuat berdasarkan soal-soal yang sering muncul sebelumnya untuk melatih siswa dalam pemahaman materi yang telah diberikan dalam setiap bab. \n Paket Soal Evaluasi, merupakan kumpulan soal-soal dari setiap bab yang dikumpulkan di bagian akhir buku sebagai evaluasi akhir pemahaman materi siswa. \n Dengan keunggulan-keunggulan tersebut, mendapatkan nilai 9 atau bahkan 10 dalam Ulangan Harian, Ujian Tengah dan Akhir Semester, Ujian Sekolah, hingga Ujian Nasional bukanlah perkara yang susah. Salam sukses!",
    cover: "assets/bigbook/bigbook1.jpeg"  
  },
  {
    id: 2002,
    title: "Big Book BUMN",
    author: "-",
    genre: "Big Book",
    priceCategory: "B",
    pages: 513,
    description: "PANDUAN LENGKAP TES BUMN TERBARU, KISI-KISI TES BUMN TERBARU, BEDAH MATERI TES, KEMAMPUAN DASAR [TKD], BEDAH MATERI TES CORE VALUE [AKHLAK] BUMN, BEDAH MATERI TES BAHASA INGGRIS, BEDAH MATERI TES KEMAMPUAN BIDANG [TKB].",
    cover: "assets/bigbook/bigbook2.jpeg"
  },
  {
    id: 2003,
    title: "Big Book CPNS",
    author: "-",
    genre: "Big Book",
    priceCategory: "B",
    pages: 765,
    description: "PANDUAN LENGKAP TES CPNS TERBARU, KISI-KISI TES CPNS TERBARU, BEDAH MATERI TES WAWASAN KEBANGSAAN [TWK], BEDAH MATERI TES INTELEGENSI UMUM [TIU], BEDAH MATERI TES KARAKTERISTIK PRIBADI [TKP].",
    cover: "assets/bigbook/bigbook3.jpeg"
  },
  {
    id: 2004,
    title: "Big Book Fisika",
    author: "Supadi",
    genre: "Big Book",
    priceCategory: "B",
    pages: 649,
    description: "Big Book Fisika SMA Kelas 1, 2, & 3 hadir sebagai solusi bagi siswa SMA dan MA yang ingin memahami fisika secara menyeluruh dan mendalam. \n Siswa akan mendapatkan: \n Kumpulan Ringkasan Materi Lengkap, disusun secara padat dan jelas dari materi yang diajarkan di kelas 1, 2, & 3 untuk memudahkan siswa dalam mempelajari materi yang ada. \n RATUSAN Soal dan Pembahasan, dibahas dengan Solusi Smart yang mudah dipahami untuk memberikan gambaran bagi siswa tentang soal-soal yang diberikan dalam setiap bab.\n RATUSAN Soal Latihan, dibuat berdasarkan soal-soal yang sering muncul sebelumnya untuk melatih siswa dalam pemahaman materi yang telah diberikan dalam setiap bab. \n Paket Soal Evaluasi, merupakan kumpulan soal-soal dari setiap bab yang dikumpulkan di bagian akhir buku sebagai evaluasi akhir pemahaman materi siswa. \n Dengan keunggulan-keunggulan tersebut, mendapatkan nilai 9 atau bahkan 10 dalam Ulangan Harian, Ujian Tengah dan Akhir Semester, Ujian Sekolah, hingga Ujian Nasional bukanlah perkara yang susah. Salam sukses!",    cover: "assets/bigbook/bigbook4.jpeg"
  },
  {
    id: 2005,
    title: "Jitu Menembus BUMN",
    author: "A.A Nariswari",
    genre: "Big Book",
    priceCategory: "B",
    pages: 186,
    description: "Lorem ipsum",
    cover: "assets/bigbook/bigbook5.jpeg"
  },
  {
    id: 2006,
    title: "Big Book Kimia",
    author: "Ir. Omang Komarudin",
    genre: "Big Book",
    priceCategory: "B",
    pages: 650,
    description: "Big Book Kimia SMA Kelas 1, 2, & 3 hadir sebagai solusi bagi siswa SMA dan MA yang ingin memahami kimia secara menyeluruh dan mendalam. \n Siswa akan mendapatkan: \n Kumpulan Ringkasan Materi Lengkap, disusun secara padat dan jelas dari materi yang diajarkan di kelas 1, 2, & 3 untuk memudahkan siswa dalam mempelajari materi yang ada. \n RATUSAN Soal dan Pembahasan, dibahas dengan Solusi Smart yang mudah dipahami untuk memberikan gambaran bagi siswa tentang soal-soal yang diberikan dalam setiap bab.\n RATUSAN Soal Latihan, dibuat berdasarkan soal-soal yang sering muncul sebelumnya untuk melatih siswa dalam pemahaman materi yang telah diberikan dalam setiap bab. \n Paket Soal Evaluasi, merupakan kumpulan soal-soal dari setiap bab yang dikumpulkan di bagian akhir buku sebagai evaluasi akhir pemahaman materi siswa. \n Dengan keunggulan-keunggulan tersebut, mendapatkan nilai 9 atau bahkan 10 dalam Ulangan Harian, Ujian Tengah dan Akhir Semester, Ujian Sekolah, hingga Ujian Nasional bukanlah perkara yang susah. Salam sukses!",    cover: "assets/bigbook/bigbook6.jpeg"
  },
  {
    id: 2007,
    title: "Big Book Matematika",
    author: "Tim BBM",
    genre: "Big Book",
    priceCategory: "B",
    pages: 754,
    description: "Big Book Matematika SMA Kelas 1, 2, & 3 hadir sebagai solusi bagi siswa SMA dan MA yang ingin memahami matematika secara menyeluruh dan mendalam. \n Siswa akan mendapatkan: \n Kumpulan Ringkasan Materi Lengkap, disusun secara padat dan jelas dari materi yang diajarkan di kelas 1, 2, & 3 untuk memudahkan siswa dalam mempelajari materi yang ada. \n RATUSAN Soal dan Pembahasan, dibahas dengan Solusi Smart yang mudah dipahami untuk memberikan gambaran bagi siswa tentang soal-soal yang diberikan dalam setiap bab.\n RATUSAN Soal Latihan, dibuat berdasarkan soal-soal yang sering muncul sebelumnya untuk melatih siswa dalam pemahaman materi yang telah diberikan dalam setiap bab. \n Paket Soal Evaluasi, merupakan kumpulan soal-soal dari setiap bab yang dikumpulkan di bagian akhir buku sebagai evaluasi akhir pemahaman materi siswa. \n Dengan keunggulan-keunggulan tersebut, mendapatkan nilai 9 atau bahkan 10 dalam Ulangan Harian, Ujian Tengah dan Akhir Semester, Ujian Sekolah, hingga Ujian Nasional bukanlah perkara yang susah. Salam sukses!",    cover: "assets/bigbook/bigbook7.jpeg"
  },
  {
    id: 2008,
    title: "Big Book Psikotes",
    author: "Tim Salemba",
    genre: "Big Book",
    priceCategory: "B",
    pages: 478,
    description: "Lorem ipsum",
    cover: "assets/bigbook/bigbook8.jpeg"
  },
  {
    id: 2009,
    title: "Big Book Sukses Psikotes",
    author: "Ardani Prawira",
    genre: "Big Book",
    priceCategory: "B",
    pages: 375,
    description: "Lorem ipsum",
    cover: "assets/bigbook/bigbook9.jpeg"
  },
  {
    id: 2010,
    title: "Pengantar Metode Penelitian",
    author: "Drs Rifai",
    genre: "Big Book",
    priceCategory: "A",
    pages: 161,
    description: "Lorem ipsum",
    cover: "assets/bigbook/bigbook10.jpeg"
  },
/*====================Fiksi====================*/
  {
    id: 3001,
    title: "Far Away",
    author: "Muthia K.D",
    genre: "Fiksi",
    priceCategory: "B",
    pages: 161,
    description: "Ssst, pernahkah kamu mendengar kisah ganjil tentang pohon terlarang di belakang sekolah? Barangkali tentang jin yang buang anak di sana, atau wanita berambut panjang yang sering cekikikan di cabang pohon tertinggi sambil makan jeruk. Kamu boleh tertawa. Semuanya cuma omong kosong. Sesungguhnya ada alasan lain mengapa pohon itu harus kamu jauhi. \n Rena adalah gadis yang tidak bisa duduk diam. 'Siapa aku? Apa yang kulakukan di sini?' Dia merasa lingkungan dan orang-orang di sekitarnya berputar dengan cara yang tidak lagi dipahaminya. Rena bukanlah bagian dari sekolah barunya. Sosok-sosok yang dahulu teman dekat, kini tidak bisa dia sebut begitu. \n Siapa sangka satu-satunya pendengar kerisauan Rena adalah Nathan? \n Padahal cowok itu dikenal dingin dan kerap mengabaikan ajakan main anak-anak lain. Bukan kebetulan jika sesungguhnya Nathanlah yang memegang kunci pertanyaan Rena. Semua jawaban mereka menanti di dunia yang bersembunyi di pohon terlarang. Dunia ....",
    cover: "assets/fiksi/fiksi1.jpeg"
  },
  {
    id: 3002,
    title: "Fearfacer Restart",
    author: "Esa Khairina",
    genre: "Fiksi",
    priceCategory: "B",
    pages: 182,
    description: "Dengan susah payah Kei mencoba menyembuhkan amnesia Lazu. Namun, usaha itu sia-sia walaupun Kei mengenalkan Cleo kepada kakaknya itu. \n Kenangan antara Lazu dan Cleo sama sekali tidak berpengaruh menyadarkan Lazu. Sementara itu, kehidupan Kei tidak pernah damai. Dia selalu dibayangi mimpi buruk perihal Frank, kehilangan Ares yang pindah ke Brisbane, hingga cekcok dengan anak fotografi yang menyebabkan Kei dipindahkan ke kelas paling jelek sebagai hukumannya. Hal yang lebih parah adalah hubungannya dan Lazu kian merenggang. Belum lagi Euglena yang tiba-tiba datang dan membongkar semua rahasia, mengurai paksa setiap benang kusut dalam hidup Kei. Kei benar-benar panik menghadapi itu semua. Apalagi ketika mengetahui Cleo menghilang sesaat sebelum dia beratraksi dengan 12th Pyramid-nya. Usaha penyelamatan dilakukan. Kei menemukan jejak penculik itu berada di Gunung Salak. Apakah Cleo dan Lazu dapat diselamatkan?",
    cover: "assets/fiksi/fiksi2.jpeg"
  },
  {
    id: 3003,
    title: "Gallery of Dolls",
    author: "Marsella Azuela",
    genre: "Fiksi",
    priceCategory: "B",
    pages: 179,
    description: "Hei sadarkah kamu bahwa inilah halaman terakhir buku ini? Baru saja kamu membaca kisahnya sampai habis. Bagaimana perasaanmu sekarang? Seperti melewati terowongan panjang yang tak tertebak di mana ujungnya, atau seperti jalan-jalan sore bersama teman terdekat? Bagaimana pun perjalananmu, mudah-mudahan ada yang membekas. Kisah yang, untuk satu dan lain hal, tak akan pernah lepas dari ingatanmu. \n Dan percayalah, kami di redaksi DAR! Mizan, kakak-kakak yang berupaya supaya buku ini bisa selamat sampai ke tanganmu, ingin sekali mendengar cerita yang kamu peroleh. Kamu bisa menulis kesan, resensi atau bahkan bercerita tentang adegan, maupun tokoh, yang paling meninggalkan jejak di hatimu.",
    cover: "assets/fiksi/fiksi3.jpeg"
  },
  {
    id: 3004,
    title: "Gamers",
    author: "Soup",
    genre: "Fiksi",
    priceCategory: "B",
    pages: 158,
    description: "Julian heran, sejak kapan Christ menjadi kuat dan percaya diri? \n Beberapa hari lalu, Julian sempat melihat Christ melawan Gank Storm seorang diri. Geng yang beranggotakan tiga anak kelas 3 ini tidak segan-segan merampas uang, bahkan melukai korban mereka. Ketua Gank Storm, Yudith, justru disegani karena kelakuan buruk tersebut. Maka Julian sulit percaya saat melihat mata Christ menyala menunjukkan keberanian, bahkan melawan anggota Gank Storm satu per satu. Yudith lari tunggang langgang karena dihajar Christ. Aneh. \n Menurut rumor, keberanian Christ muncul dari game Art of Devil yang dimainkannya. Bisa dibilang, di sekolah kasta Julian sama dengan kasta Christ. Keduanya sama-sama anak culun korban penindasan. Perubahan Christ jelas menjauhkannya dari Julian. \n Namun, apa yang terjadi ketika Julian kini melihat Christ ditelan asap hitam yang muncul akibat game maut tersebut? Apakah Julian berani menyelamatkan sahabatnya itu?",
    cover: "assets/fiksi/fiksi4.jpeg"
  },
  {
    id: 3005,
    title: "Ghost Dormitory in Cairo",
    author: "Marsella Azuela",
    genre: "Fiksi",
    priceCategory: "B",
    pages: 173,
    description: "Neferti: \n Kadang-kadang, aku merasa cantik. Meskipun kulitku hitam, tetapi hatiku putih. Aku berusaha bersikap baik ke setiap orang di sekitarku. Kadang-kadang, aku merasa dibuang. Apa yang kurang dariku? Oh tentu saja, kulitku hitam dan aku jelek. Pantas saja mereka membenciku. \n Air: \n Jika kamu melihat foto keluargaku, kamu akan menemukan Ayah berdiri sambil menatap langsung kamera. Beliau seorang diplomat. Tatapan matanya penuh keyakinan sekaligus keangkuhan. Ibuku secerdas Ayah. Walaupun ketika berhubungan dengan orang lain, lidah tajamnya hampir selalu mengalah kepada senyumnya yang manis. Kami kelihatan dekat satu sama lain. Padahal, kehidupan mereka yang sibuk membuatku harus tinggal di sekolah asrama. \n Neferti dan Air: \n Hidup ditentukan hal-hal di luar kendali kami. Nasib buruk berulang tanpa bisa dikendalikan. Inilah loop. Lingkaran kejadian yang tidak berhenti satu atau dua kali. Terus berulang meskipun isi perutmu nyaris keluar dan nyawamu makin pudar.",
    cover: "assets/fiksi/fiksi5.jpeg"
  },
  {
    id: 3006,
    title: "Ghost Dormitory in Den Haag",
    author: "Melsah Elmania",
    genre: "Fiksi",
    priceCategory: "B",
    pages: 149,
    description: "Vanda tak pernah menyangka hidupnya berubah sejak menemukan anggrek kelabu yang misterius itu. Dia melihat bunga itu tergeletak di atas tanah dan nyaris terinjak. Dia ambil dan dia rawat. Karena ketika dia menghirup wanginya... dia bisa menemukan ketenangan yang memabukkan. \n Hanya saja, pertumbuhannya agak abnormal dibandingkan anggrek lain. Bahkan, teror pembunuhan terjadi tak lama sejak anggrek kelabu itu Vanda bawa ke asrama. Korban memiliki aroma yang sama dengan wangi khas yang dikeluarkan sang anggrek kelabu. Vanda percaya, ini bukan ulah anggrek itu. Mana mungkin sekuntum bunga yang dia tanam dalam pot, dan dia rawat baik-baik di antara tanaman-tanaman hias, bisa berbuat sekeji itu. Mungkin kebetulan saja pembunuhan itu terjadi setelah dia membawanya ke sini. \n Namun tunggu... mengapa sejak saat itu Vanda mulai sering kehilangan kesadarannya? Dan mengapa ketika dia menatap anggrek kelabu dałam pot itu ... dia merasa anggrek itu sedang tersenyum kepadanya?",
    cover: "assets/fiksi/fiksi6.jpeg"
  },
  {
    id: 3007,
    title: "Ghost Dormitory in Hamburg",
    author: "Fida Aifiya",
    genre: "Fiksi",
    priceCategory: "B",
    pages: 181,
    description: "Apakah kamu akan percaya kalau aku bilang, ada Hantu Rambut Merah di asramaku? Aku tidak membual sewaktu kerasukan dan yakin bahwa Hantu Rambut Merahlah yang menyerangku. Hantu itu sudah muncul sejak pertama kali aku tiba di Philipp-Wagner Internat. Dan, selalu mengunjungiku setiap aku tidur. \n Bahkan meski aku tinggal sekamar dengan Sarah, gadis yang bisa melihat hantu, semua teror itu tidak berhenti. Hantu itu tetap mengejarku menuju elevator, menggapai-gapai dari pintu, dan memiringkan kepalanya. Aku histeris. Perawat rumah sakit bahkan memasangkan stretcher di badanku, mengira aku diserang gangguan jiwa dan bisa membahayakan keselamatanku serta orang-orang di sekitarku. \n Tunggu, mungkinkah aku memang mengidap penyakit jiwa? Mengapa hanya aku yang melihat Hantu Rambut Merah itu? Mengapa Sarah pun belum melihatnya sama sekali?",
    cover: "assets/fiksi/fiksi7.jpeg"
  },
  {
    id: 3008,
    title: "Ghost Dormitory in Hiroshima",
    author: "Adhisa Putri",
    genre: "Fiksi",
    priceCategory: "B",
    pages: 172,
    description: "Moinon memang berbeda. Dia tidak takut akan kematian. Kehidupannya yang tidak bahagia merupakan alasannya. Sejak kepergian orangtuanya tidak ada yang peduli kepada Moinon. Hebatnya dia bertahan hidup hingga usia lima belas tahun. Sampai bibi yang membesarkannya membawa Moinon ke asrama. \n Mendapat kebebasan di asrama, Moinon bermain-main dengan hidupnya. Dia bermain petak umpet dengan makhluk gaib, bereksperimen dengan tali gantungan, tapi kematian tidak juga menjemput. Hingga Shuu datang dan mengajarkan cara tersenyum kepada Moinon. \n Ketika Moinon merasakan secercah kebahagiaan, lagi-lagi kemalangan menimpa dirinya. Semua yang dilakukan Shuu dan teman-teman di asrama hanya sandiwara. Lebih parah dari itu Moinon terseret ke dalam peristiwa pengeboman Hiroshima. Bagaimana Moinon dapat lepas dari takdirnya",
    cover: "assets/fiksi/fiksi8.jpeg"
  },
  {
    id: 3009,
    title: "Ghost Dormitory in London",
    author: "Tessia",
    genre: "Fiksi",
    priceCategory: "B",
    pages: 148,
    description: "Clara sering dianggap aneh oleh orang-orang di sekitarnya. Beberapa kejadian tidak wajar mengisi hari-harinya. \n Suatu ketika Clara dibangunkan oleh sosok yang sangat mirip dirinya. \n Sosok itu mengajak Clara bermain petak umpet. Seolah seperti deja vu dengan sendirinya Clara mengikuti ajakannya. Saat bersembunyi di kolong tempat tidur, Clara menemukan catatan seseorang yang membuatnya bergidik. Catatan yang membawa kembali ingatannya. \n 'Hari ini, aku datang ke pemakaman mama... Di sana aku melihat pembunuhnya tertawa-tawa. Aku takut dia akan menyakitiku,' catat Sonnya. \n Clara menemukan dirinya sebagai Sonnya. Anak sepuluh tahun yang melihat kematian Ayah dan Ibunya di depan mata sendiri. Bagaimana Clara menjalani kehidupannya sebagai dua orang sekaligus?",
    cover: "assets/fiksi/fiksi9.jpeg"
  },
  {
    id: 3010,
    title: "Ghost Dormitory in Madrid",
    author: "Alief Wheza",
    genre: "Fiksi",
    priceCategory: "B",
    pages: 145,
    description: "Madrid, 16 September 2002 \n Querido Diario, semalam aku mimpi main layangan di halaman Asrama Aprendera. Layangannya seperti parasut, sewarna pelangi. Agak sulit menerbangkannya sendiri. Aku dibantu teman-temanku, Bella, Hugo, Edu, dan Aurellio. Kami berlari-lari di atas padang rumput hijau, menanti tiupan angin pertama yang akan melambungkan layangan kami lebih tinggi dari menara asrama. \n Pagi ini, bunga tidurku pun layu. Aku adalah Ogiwaua; seorang anak yang nyaris tanpa teman di sekolah ini. Hugo dingin. Bella galak. Edu hanya mau berteman denganku di kamar asrama. Namun yang paling parah Aurellio. Dia melanjutkan penyiksaan dan perlakuan buruk yang sudah jadi makananku ketika kami bersekolah dasar bersama. \n Padahal, tahun ini merupakan tahun kemunculan Enemigo. Setiap tiga belas tahun sekali, mereka bangun dan menghisap nyawa anak-anak berjiwa lemah. Guru kami berulang kali mengingatkan kami agar selalu riang bersama teman, 'Jangan tunjukkan ketakutan atau kesedihan. Tapi tunjukkan bahwa kebahagiaan menyertai kalian!' \n Apa iya aku masih ditemani nyawa pada akhir semester ini? :(",
    cover: "assets/fiksi/fiksi10.jpeg"
  },
  {
    id: 3011,
    title: "Hana dan Piano LA",
    author: "Firda Noor",
    genre: "Fiksi",
    priceCategory: "B",
    pages: 145,
    description: "Lorem",
    cover: "assets/fiksi/fiksi11.jpeg"
  },
  {
    id: 3012,
    title: "Haunted School",
    author: "Akbar",
    genre: "Fiksi",
    priceCategory: "B",
    pages: 162,
    description: "Lorem",
    cover: "assets/fiksi/fiksi12.jpeg"
  },
  {
    id: 3013,
    title: "Hunted",
    author: "Mahesi Moktikanana",
    genre: "Fiksi",
    priceCategory: "B",
    pages: 148,
    description: "Lorem",
    cover: "assets/fiksi/fiksi13.jpeg"
  },
  {
    id: 3014,
    title: "Lucid Dream",
    author: "Ziggy",
    genre: "Fiksi",
    priceCategory: "B",
    pages: 166,
    description: "Lorem",
    cover: "assets/fiksi/fiksi14.jpeg"
  },
  {
    id: 3015,
    title: "Noroi",
    author: "Marsella Azuela",
    genre: "Fiksi",
    priceCategory: "B",
    pages: 153,
    description: "Lorem",
    cover: "assets/fiksi/fiksi15.jpeg"
  },
  {
    id: 3016,
    title: "The Curse George",
    author: "Akbar Suganda",
    genre: "Fiksi",
    priceCategory: "B",
    pages: 169,
    description: "Lorem",
    cover: "assets/fiksi/fiksi16.jpeg"
  },
  {
    id: 3017,
    title: "The Legend of Hell’s Sword",
    author: "Wheza",
    genre: "Fiksi",
    priceCategory: "B",
    pages: 155,
    description: "Lorem",
    cover: "assets/fiksi/fiksi17.jpeg"
  },
  {
    id: 3018,
    title: "Ghost Dormitory in Alaska",
    author: "Nabilla Anasty",
    genre: "Fiksi",
    priceCategory: "B",
    pages: 183,
    description: "Lorem",
    cover: "assets/fiksi/fiksi18.jpeg"
  },
  {
    id: 3019,
    title: "Reinkarnasi",
    author: "Ditta Hakha",
    genre: "Fiksi",
    priceCategory: "B",
    pages: 167,
    description: "Lorem",
    cover: "assets/fiksi/fiksi19.jpeg"
  },
];

function getBookById(id) {
  return BOOKS.find(b => b.id === Number(id));
}

function getItemPrice(book, useReferral = false) {
  if (book.priceCategory === null) {
    return useReferral ? BUNDLE_PRICE_REFERRAL : BUNDLE_PRICE;
  }
  return PRICES[book.priceCategory] || 0;
}

function getSortedBooks() {
  return [...BOOKS].sort((a, b) => {
    // Bundel selalu di paling atas
    if (a.genre === "Bundel" && b.genre !== "Bundel") return -1;
    if (a.genre !== "Bundel" && b.genre === "Bundel") return 1;
    
    // Selain bundel, urutkan alfabet berdasarkan title
    return a.title.localeCompare(b.title, "id", { sensitivity: "base" });
  });
}