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
    description: "Berstatus sebagai karyawan BUMN menjadi mimpi banyak orang. Jumlahnya tak kalah banyak dengan banyaknya calon pegawai negeri sipil (CPNS). Gaji relatif besar dan fasilitas yang didapat merupakan salah satu faktor ramainya penerimaan karyawan BUMN. Dahulu, proses seleksi seringkali hanya berdasarkan pada surat lamaran, nilai akademis, dan gelar. Namun, kini calon karyawan BUMN dituntut untuk semakin cerdas secara akademis, emosional, dan memiliki kematangan sosial yang tinggi. \n Mempersiapkan diri menjelang tes tidak saja hanya dengan kerja keras, tetapi dengan kerja cerdas. Mempelajari semua kisi-kisi soal seleksi karyawan sangat dianjurkan, tetapi harus disesuaikan juga dengan masing-masing porsi soal yang biasa muncul. Dalam buku ini antarjenis soal disajikan dalam jumlah yang bervariasi mengikuti kebiasaan yang umum terjadi dalam tes-tes BUMN. Mau jadi karyawan BUMN? Baca buku ini!",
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
    description: "Psikotes merupakan alat atau sarana yang digunakan bagi Psikolog untuk memahami secara utuh aspek-aspek psikologis setiap individu yang mengikuti tes tersebut. Tes ini biasa digunakan perusahaan dalam merekrut karyawannya, seleksi masuk PTN, dan lain-lain. Ada banyak jenis tes dalam rangkaian psikotes, yang sering digunakan adalah tes kemampuan Verbal, Numerik, Penalaran, Spasial, Tes Kemampuan Umum (TKU), maupun tes Kepribadian. \n Sampai saat ini banyak orang beranggapan bahwa psikotes adalah tes keberuntungan. Faktanya, tidak jarang orang pandai yang tidak lolos psikotes. Lalu, apa faktor lolos psikotes? Ternyata, orang yang lolos psikotes adalah mereka yang melakukan persiapan yang matang. Dalam buku ini dibahas semua jenis rangkaian psikotes Plus Tips & Trik melaluinya dan dibahas langsung oleh Pakarnya. \n 'Sukses bukan sebuah kebetulan. la adalah hasil kerja keras. Pemenang bukan mereka yang tak pernah gagal, tapi mereka yang tak pernah menyerah.'",
    cover: "assets/bigbook/bigbook8.jpeg"
  },
  {
    id: 2009,
    title: "Big Book Sukses Psikotes",
    author: "Ardani Prawira",
    genre: "Big Book",
    priceCategory: "B",
    pages: 375,
    description: "Kumpulan 1001 Soal + Bahas Psikotes Terlengkap. Untuk Keperluan Tes: Tes CPNS, Tes BUMN, Tes masuk TNI/POLRI, Tes Masuk Bank, Tes Masuk Perusahaan Swasta, Tes Promosi Jabatan, Tes Masuk PTN, Tes Masuk, Pascasarjana (S2/S3)",
    cover: "assets/bigbook/bigbook9.jpeg"
  },
  {
    id: 2010,
    title: "Pengantar Metodologi",
    author: "Drs Rifai",
    genre: "Big Book",
    priceCategory: "A",
    pages: 161,
    description: "Perkembangan ilmu pengetahuan dan teknologi tidak dapat dilepaskan dari kontribusi penelitian. Oleh karena itu, kualitas seorang peneliti manjadi faktor yang sangat penting dalam perkembangan ilmu pengetahuan dan teknologi tersebut. Satu diantara upaya meningkatkan kualitas peneliti itu adalah dengan menyediakan sebanyak-banyaknya bahan bacaan terkait dengan metodologi penelitian. Penulisan Buku Pengantar Metodologi Penelitian ini adalah untuk ikut serta menyediakan bahan bacaan terkait metode penelitian dimaksud. Buku ini dapat dibaca oleh setiap orang yang mempunyai minat dalam metode penelitian, utamanya bagi mahasiswa, karena mau tidak mau harus mempelajari metode penelitian untuk menyelesaikan tugas akhir studinya. Mudah-mudahan usaha permulaan ini mendapat dukungan dan bermanfaat bagi khasanah kepustakaan dan pengembangan ilmu pengetahuan.",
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
    description: "Hana Alisanwe merasa aneh dengan kejadian-kejadian yang terus menerus terjadi dalam kehidupannya. \n Penyebabnya adalah piano tanpa tuts not La yang merupakan hadiah ulang tahunnya. Piano itu membuat Hana tersiksa. Arwah-arwah misterius selalu menghantui dan berusaha mencelakakannya. Sampai suatu ketika, Hana ingin mengakhiri hidupnya. Dia sudah lelah dengan semua yang dialaminya. Tetapi, usahanya terhenti, karena tiba-tiba saja Elsi, teman sekelasnya, membawa Hana ke tahun 1989. Semua menjadi jelas. Tapi, tetap saja nyawa Hana terancam. Cuma satu sumber semua kengerian itu, piano tanpa tuts not La. Hana harus segera menghentikannya!",
    cover: "assets/fiksi/fiksi11.jpeg"
  },
  {
    id: 3012,
    title: "Haunted School",
    author: "Akbar",
    genre: "Fiksi",
    priceCategory: "B",
    pages: 162,
    description: "Steven mengajak teman-temannya membuka pintu yang selama ini tak pernah dibuka. Dia memberanikan diri mengungkap rahasia terpendam yang ada di sekolahnya. Selama ini, penghuni sekolah selalu diganggu. Selama ini pula, Steven mengumpulkan keberanian. \n Sayang..., ketika pintu telah dibuka, Steven dan teman-temannya tidak dapat berbuat apa-apa. Mereka tidak dapat bergerak sedikit pun. Hanya mampu berteriak ketika sebuah pisau mengancam keselamatan mereka. \n Beruntunglah seseorang datang menjadi pahlawan. Siapakah dia? \n Mampukah menyelamatkan Steven dan teman lainnya?",
    cover: "assets/fiksi/fiksi12.jpeg"
  },
  {
    id: 3013,
    title: "Hunted",
    author: "Mahesi Moktikanana",
    genre: "Fiksi",
    priceCategory: "B",
    pages: 148,
    description: "Yunda menemukan album tua ketika sedang membersihkan gudang. Dalam album tersebut, gadis tomboi ini menemukan foto ayah ketika menyusuri Taman Nasional Meru Betiri, di Jawa Timur. Rupanya kala itu ayah bertugas melacak keberadaan Manusia Siwil. Manusia kerdil yang hingga kini keberadaannya masih jadi misteri. \n Sejak itu Yunda mulai mencari tahu tentang Manusia Siwil. Dia menggali berbagai sumber, mulai dari internet, ensiklopedia, hingga artikel koran lama. Namun, pertanyaannya tidak kunjung terjawab. Melihat rasa ingin tahu Yunda yang besar, ayah mengajaknya mengunjungi Meru Betiri saat libur sekolah. Yunda sangat bersemangat. Dia bertekad mengungkap misteri yang belum pernah dipecahkan oleh ayahnya. \n Saat liburan tiba, ternyata ayah Yunda berhalangan berangkat. Yunda dan kawan-kawan nekat berangkat sendiri. Pengalaman apa yang mereka alami di hutan? Mengapa foto hasil jepretan mereka selalu menghilang? Akankah Yunda berkenalan dengan Manusia Siwil?",
    cover: "assets/fiksi/fiksi13.jpeg"
  },
  {
    id: 3014,
    title: "Lucid Dream",
    author: "Ziggy",
    genre: "Fiksi",
    priceCategory: "B",
    pages: 166,
    description: "Aku menceritakan hal ini kepada teman-temanku, tapi mereka malah ketakutan. Kemudian, mereka mulai mengataiku sinting. Dan parahnya, kini aku sendirian. Teman-temanku yang manusia ternyata lebih mengerikan daripada makhluk halus yang kuhadapi. Masih lebih baik satpam tanpa kepala yang kutemui di koridor, atau guru IPA yang kepalanya meledak di laboratorium ... \n atau siswa yang lehernya tergantung di ruang musik. \n Satu-satunya manusia yang waras adalah Chris. Dia tercipta sama sepertiku. Bahkan, kemampuan supernaturalnya lebih keren daripada aku. Kami berdua sepakat untuk menguak rahasia kemampuan aneh kami. Namun ... semakin banyak kami mencari Informasi, semakin banyak makhluk halus gentayangan yang menyerang kami. Haruskah kami lanjutkan? Eh, tunggu... apa itu di belakangmu?",
    cover: "assets/fiksi/fiksi14.jpeg"
  },
  {
    id: 3015,
    title: "Noroi",
    author: "Marsella Azuela",
    genre: "Fiksi",
    priceCategory: "B",
    pages: 153,
    description: "Bukan keinginanku untuk menghabiskan liburan musim panas di rumah Paman. Entahlah, terlalu banyak kenangan buruk di desa itu. Namun Ibu memintaku menemani Paman yang kesepian sejak ditinggal Bibi bertahun-tahun lalu. Jadi, aku mengajak Sakuya dan Yuu untuk liburan di sana. \n Kami menaiki Shinkansen dan dijemput mobil box pengantar sayuran. Rumah Paman besar sekali. Lebih besar dibandingkan yang terakhir kali kuingat. Pelayan berjejer dari pintu gerbang sampai pintu depan. Pintu-pintunya dilapisi kertas minyak berlukiskan pemandangan alam. Tampak sangat tradisional. Semua kukira akan menyenangkan.... \n Sampai akhirnya keanehan-keanehan itu terjadi. Mulai dari ketukan misterius di pintu gerbang, larangan memasuki kuil, festival lokal yang tidak boleh kami hadiri, dan puncaknya ... sesosok wanita berjari kurus, pucat, kebiruan, menyobek dinding kamarku dan melongok masuk. \n Dan wanita itu jelas bukan manusia.",
    cover: "assets/fiksi/fiksi15.jpeg"
  },
  {
    id: 3016,
    title: "The Curse George",
    author: "Akbar Suganda",
    genre: "Fiksi",
    priceCategory: "B",
    pages: 169,
    description: "Kamu tahu tidak, persimpangan bisa menyimpan banyak hal aneh? Mungkin persimpangan sekadar tempat di mana ruas jalan bertemu satu sama lain. Namun, bisa saja suatu cerita pernah hidup di sana. Kita tidak pernah tahu bukan, peristiwa apa yang pernah direkam dan dimiliki sebuah persimpangan? Meski begitu, persimpangan tetap merupakan tempat yang tepat supaya kamu bisa memilih. \n Beberapa kali Key dan Chris tersesat pada persimpangan jalan di tengah hutan ketika mencari kediaman majikan barunya, Tuan George. Tidak ada yang mau tinggal di hutan, kecuali keluarga George. Untuk mencapainya, mereka harus melewati hutan lebat penuh aura jahat. Rumor mengatakan, sesuatu bersemayam di sana, dan siap memangsa siapa saja. \n 'Dengar, Nak, ketika seseorang dilanda keputusasaan dan itu membuatnya menderita, dia pasti akan berdoa kepada Tuhan. Aku juga sering berdoa kepada Tuhan, walaupun aku bukanlah orang yang religius,' kata Si Pengemis kepada Key dan Chris. \n 'Namun, bukan hanya Tuhan yang mampu mendengar doamu. Ada sesuatu lain yang juga bisa mendengar permintaanmu. Berhati-hatilah! Dia adalah iblis...'",
    cover: "assets/fiksi/fiksi16.jpeg"
  },
  {
    id: 3017,
    title: "The Legend of Hell’s Sword",
    author: "Wheza",
    genre: "Fiksi",
    priceCategory: "B",
    pages: 155,
    description: "Andaikan aku tetap melanjutkannya, mungkin aku akan binasa ditelan waktu. Mati begitu saja. Tapi, setidaknya orang-orang pada masaku bisa bahagia menyaksikan pepohonan yang ada. Bukankah berbagi kesenangan adalah kesenangan tersendiri bagi yang memberikannya? \n Mungkin inilah hari terakhirku melihat dunia. Aku tetap pada pendirianku. Menyelamatkan bumi tercinta. Mungkin aku akan binasa setelah ini. Aku tak bisa hidup lebih lama dari ini. Aku tak pernah tahu apa yang akan terjadi setelah ini. Aku hanya bisa berharap anak cucuku mau menjaga bumi ini agar tetap terlihat indah. Agar generasi penerus bisa melihat apa yang kulihat saat ini .....",
    cover: "assets/fiksi/fiksi17.jpeg"
  },
  {
    id: 3018,
    title: "Ghost Dormitory in Alaska",
    author: "Nabilla Anasty",
    genre: "Fiksi",
    priceCategory: "B",
    pages: 183,
    description: "Autumn Fray mendapat kejutan pada ulang tahunnya yang ketujuh belas. Dia sudah paham, dia hanyalah anak yang diadopsi. Jadi ketika orangtua angkatnya mengirim Autumn ke asrama paling dingin di Alaska dia hanya bisa pasrah. Musim gugur tampak tak bekerja sama dengannya tahun ini. Tidak seindah namanya sendiri. \n Asrama itu berada di pinggir danau. Permukaan airnya dingin dan sangat gelap pada malam hari. Deretan pepohonan konifer berbaris rapi di seberangnya. Rumor bilang, ada kehidupan lain yang selalu terjadi lewat tengah malam. Misalnya kemunculan dua hantu bocah yang hobi menjebak manusia, perempuan bergaun putih yang berlayar di tengah danau, atau ilusi sekte misterius yang setiap malam mengadakan upacara. \n Awalnya Autumn anggap, itu hanya mitos, seperti misalnya dongeng-dongeng Cinderella atau Gadis Berkerudung Merah. Sampai akhirnya, Autumn mengalami itu semua pada hari pertama kedatangannya. Sekarang, apa yang Autumn lakukan?",
    cover: "assets/fiksi/fiksi18.jpeg"
  },
  {
    id: 3019,
    title: "Reinkarnasi",
    author: "Ditta Hakha",
    genre: "Fiksi",
    priceCategory: "B",
    pages: 167,
    description: "Semua bermula dari tepi sungai itu. Ikan-ikan mungil memancingku turun, menggelitik gemasku untuk melompat dan menangkap mereka satu per satu. Dan aku terpancing. Aku masuk ke tepian sungai untuk bermain-main. Hanya  ... aku tidak tahu ... kalau aku akhirnya akan tenggelam. Jauh ... jauh ... ke dalam. Membiarkan air sungai menyesaki paru-paruku. Ketika aku bangun, langit masih biru, dedaunan masih hijau. Namun, ada satu yang berbeda. Aku bukanlah aku yang dulu. Aku tumbuh lima tahun lebih tua, tetapi aku berada 180 tahun lebih awal dibandingkan dengan  yang kukira. Namaku Sekar, kini. Terdampar di masa penjajahan Belanda. Berjuang melawan Darren van de Houston, bersama Ratih dan seorang gadis Belanda, Janet van Coullen. Namun, nasib sialku tak berhenti di sini saja. Aku juga mengemban misi rahasia. Pertanyaannya, sanggupkah aku menyelesaikan misi ini? Padahal aku terpaut ratusan tahun dari rumahku yang sebenarnya?",
    cover: "assets/fiksi/fiksi19.jpeg"
  },
  /*Goosebumps*/
  {
    id: 3020,
    title: "Bergaya Sebelum Mati",
    author: "Goosebumps",
    genre: "Fiksi",
    priceCategory: "A",
    pages: 113,
    description: "Greg merasa ada yang tidak beres dengan kamera tua yang ditemukannya. Hasil fotonya selalu terlihat . . . berbeda. \n Ketika Greg memotret mobil baru ayahnya, mobil itu tampak ringsek di dalam foto. Dan tak lama kemudian, ayahnya benar-benar mengalami kecelakaan dengan mobil itu. \n Seolah-olah kamera itu bisa meramalkan masa depan—atau lebih buruk lagi. Mungkin kamera itu yang menciptakan masa depan!",
    cover: "assets/fiksi/fiksi20.webp"
  },
  {
    id: 3021,
    title: "Boneka Hidup Beraksi",
    author: "Goosebumps",
    genre: "Fiksi",
    priceCategory: "A",
    pages: 144,
    description: "DIA BUKAN BONEKA BIASA! \n Lindy menamai boneka ventrilokuis yang ditemukannya Slappy. Boneka itu memang agak jelek, tetapi sangat menyenangkan untuk dipelajari cara menggerakkannya agar bisa berbicara. Sementara itu, saudarinya, Kris, merasa iri karena Lindy selalu mendapatkan semua keberuntungan—dan semua perhatian. Rasanya tidak adil! Jadi, Kris memutuskan untuk memiliki boneka ventrilokuisnya sendiri. \n Namun sejak saat itu, kejadian-kejadian aneh, kejam, dan jahat mulai bermunculan. Apakah sebuah boneka benar-benar bisa menjadi dalang di balik semua teror itu?",
    cover: "assets/fiksi/fiksi21.webp"
  },
  {
    id: 3022,
    title: "Darah Monster",
    author: "Goosebumps",
    genre: "Fiksi",
    priceCategory: "A",
    pages: 115,
    description: "Saat menginap di rumah bibinya yang aneh, Bibi Kathryn, Evan mengunjungi sebuah toko mainan tua yang unik dan membeli sekaleng darah monster yang sudah berdebu. \n Awalnya benda itu sangat menyenangkan untuk dimainkan. Anjing Evan, Trigger, bahkan sangat menyukainya sampai memakannya sedikit. \n Namun kemudian Evan menyadari ada sesuatu yang janggal pada cairan hijau berlendir itu—benda itu tampak terus membesar. Dan terus membesar. Dan terus membesar. Dan semua pertumbuhan itu membuat darah monster tersebut memiliki nafsu makan yang mengerikan...",
    cover: "assets/fiksi/fiksi22.webp"
  },
  {
    id: 3023,
    title: "Darah Monster 2",
    author: "Goosebumps",
    genre: "Fiksi",
    priceCategory: "A",
    pages: 132,
    description: "DIA KEMBALI... \n Evan Ross tidak bisa berhenti memikirkan Darah Monster dan apa yang terjadi pada musim panas lalu. Pengalaman itu begitu mengerikan. Sangat menakutkan. Sayangnya, guru sains Evan tidak memercayainya. Kini dia dihukum membersihkan kandang hamster di kelas karena dianggap mengarang cerita.\n Kemudian teman Evan, Andy, datang berkunjung ke kota, dan keadaan berubah dari buruk menjadi jauh lebih buruk. Karena Andy membawakan hadiah untuk Evan. Benda itu berwarna hijau, berlendir, dan mulai membesar...",
    cover: "assets/fiksi/fiksi23.webp"
  },
  {
    id: 3024,
    title: "Gadis Pecinta Monster",
    author: "Goosebumps",
    genre: "Fiksi",
    priceCategory: "A",
    pages: 147,
    description: "Ketika Lucy memergoki pustakawan musim panas sedang memakan lalat dan berubah menjadi makhluk yang menyeramkan, ia yakin bahwa pria itu adalah monster sungguhan yang hidup.",
    cover: "assets/fiksi/fiksi24.webp"
  },
  {
    id: 3025,
    title: "Gara-gara Cermin Ajaib",
    author: "Goosebumps",
    genre: "Fiksi",
    priceCategory: "A",
    pages: 160,
    description: "Pada hari ulang tahun Max, ia menemukan semacam cermin ajaib di loteng. Cermin itu bisa membuatnya tidak terlihat. Jadi Max dan teman-temannya mulai bermain 'sekarang terlihat, sekarang menghilang.' \n Sampai akhirnya Max menyadari bahwa ia mulai kehilangan kendali. Ia menghilang sedikit terlalu lama. Dan semakin sulit baginya untuk kembali terlihat. \n Menjadi tidak terlihat berubah menjadi permainan yang sangat berbahaya. Saat Max menghilang lagi berikutnya, akankah itu menjadi... selamanya?",
    cover: "assets/fiksi/fiksi25.webp"
  },
  {
    id: 3026,
    title: "Hantu Auditorium",
    author: "Goosebumps",
    genre: "Fiksi",
    priceCategory: "A",
    pages: 136,
    description: "Sahabat Brooke, Zeke, baru saja mendapatkan peran utama dalam drama sekolah, 'Sang Hantu' (The Phantom). Zeke sangat mendalami peran itu. Ia suka mengenakan kostum hantu yang mengerikan. Dan menakut-nakuti para pemeran lainnya. \n Brooke merasa Zeke sudah terlalu berlebihan mendalami perannya. Namun kemudian hal-hal yang benar-benar menakutkan mulai terjadi. Sebuah pesan muncul di bagian properti panggung: 'Sang Hantu Menyerang!' Sebuah lampu panggung jatuh menghantam ke bawah. \n Apakah ada seseorang yang berusaha mengacaukan pertunjukan drama itu? Ataukah benar-benar ada sesosok hantu yang tinggal di bawah panggung?",
    cover: "assets/fiksi/fiksi26.webp"
  },
  {
    id: 3027,
    title: "Hantu Penunggu Sekolah",
    author: "Goosebumps",
    genre: "Fiksi",
    priceCategory: "A",
    pages: 130,
    description: "Ayah Tommy baru saja menikah lagi, sehingga kini ia memiliki ibu baru dan harus bersekolah di tempat baru, Sekolah Menengah Bell Valley. Tommy sebenarnya tidak membenci sekolah, tetapi mencari teman baru di sana terasa sulit. Gedung sekolah barunya juga sangat luas sampai-sampai siapa pun mudah tersesat. \n Hal itulah yang dialaminya. Tommy tersesat di tengah labirin ruang-ruang kelas kosong. Dan di sanalah ia mulai mendengar suara-suara—suara anak-anak yang menangis meminta tolong dari balik dinding kelas...",
    cover: "assets/fiksi/fiksi27.webp"
  },
  {
    id: 3028,
    title: "Jangan Sembarang Mengucapkan Keinginan",
    author: "Goosebumps",
    genre: "Fiksi",
    priceCategory: "A",
    pages: 126,
    description: "Samantha Byrd adalah anak yang ceroboh. Kecelakaan yang tinggal menunggu waktu. Dan hal itu membuatnya menjadi anggota tim basket putri yang paling tidak populer. \n Namun semua itu akan segera berubah. Sam baru saja bertemu seseorang yang bisa mengabulkan tiga keinginannya. Sayang sekali Sam tidak lebih berhati-hati saat mengucapkan setiap keinginannya...",
    cover: "assets/fiksi/fiksi28.webp"
  },
  {
    id: 3029,
    title: "Jauhi Ruang Bawah Tanah",
    author: "Goosebumps",
    genre: "Fiksi",
    priceCategory: "A",
    pages: 107,
    description: "Dr. Brewer sedang melakukan sedikit eksperimen tanaman di ruang bawah tanahnya. Tidak ada yang perlu dikhawatirkan. Sungguh tidak berbahaya. \n Namun Margaret dan Casey Brewer merasa cemas terhadap ayah mereka. Terutama ketika mereka... bertemu... dengan beberapa tanaman yang sedang ia tanam di bawah sana. \n Lalu mereka menyadari bahwa ayah mereka mulai menunjukkan kecenderungan seperti tanaman. Bahkan, ia tampak semakin layu dan penuh benih. Apakah ini hanya bagian dari eksperimen 'tidak berbahaya' milik ayah mereka? Ataukah ruang bawah tanah itu telah berubah menjadi toko kengerian kecil yang baru?",
    cover: "assets/fiksi/fiksi29.webp"
  },
  {
    id: 3030,
    title: "Kembalinya Sang Mumi",
    author: "Goosebumps",
    genre: "Fiksi",
    priceCategory: "A",
    pages: 142,
    description: "Gabe kembali ke Mesir! Ia belum melupakan kejadian mengerikan tahun lalu, saat ia tersesat di dalam piramida dan bertemu dengan mumi-mumi yang menyeramkan. Jadi, tentu saja ia merasa sedikit gugup. \n Lalu Gabe mendengar takhayul kuno Mesir. Sebuah mantra rahasia yang konon bisa membangkitkan mumi dari kematian. Paman Gabe bilang itu hanya tipuan belaka. Lalu mengapa Gabe bisa mendengar suara-suara aneh dari dalam makam mumi? Mungkinkah...?",
    cover: "assets/fiksi/fiksi30.webp"
  },
  {
    id: 3031,
    title: "Komplotan Mahkluk Kadal",
    author: "Goosebumps",
    genre: "Fiksi",
    priceCategory: "A",
    pages: 123,
    description: "Dalam upaya membalas dendam kepada pemimpin redaksi koran sekolah yang sok berkuasa, mantan anggota redaksi Ricky Beamer melakukan keisengan yang justru menjadi bumerang dan membuatnya menerima telepon dari para perundung lokal yang ternyata adalah kadal yang sedang menyamar.",
    cover: "assets/fiksi/fiksi31.webp"
  },
  {
    id: 3032,
    title: "Kutukan Makam Mumi",
    author: "Goosebumps",
    genre: "Fiksi",
    priceCategory: "A",
    pages: 122,
    description: "Gabe sedang menjelajahi lorong-lorong di dalam sebuah piramida Mesir kuno. Sayangnya, Gabe juga tersesat! \n Dan Gabe tidak sendirian. Ada seseorang yang juga berada di dalam piramida itu. Seseorang. Atau sesuatu...",
    cover: "assets/fiksi/fiksi32.webp"
  },
  {
    id: 3033,
    title: "Manusia Serigala Rawa Demam",
    author: "Goosebumps",
    genre: "Fiksi",
    priceCategory: "A",
    pages: 124,
    description: "Ada sesuatu yang aneh terjadi di Rawa Demam. Sesuatu yang sungguh mengerikan. Semua berawal dari lolongan misterius pada malam hari. Lalu ditemukan kelinci yang terkoyak-koyak. \n Semua orang mengira anjing baru Grady pelakunya. Lagipula, anjing itu memang terlihat persis seperti serigala. Dan tingkahnya tampak agak liar. \n Namun Grady tahu anjingnya hanyalah anjing biasa. Dan kebanyakan anjing tidak melolong ke arah bulan. Atau menghilang pada tengah malam. Atau berubah menjadi makhluk mengerikan saat bulan purnama. Benarkah begitu?",
    cover: "assets/fiksi/fiksi33.webp"
  },
  {
    id: 3034,
    title: "Mesin Tik Hantu",
    author: "Goosebumps",
    genre: "Fiksi",
    priceCategory: "A",
    pages: 117,
    description: "Pengarang cerita horor terkenal. Itulah yang diinginkan Zackie Beauchamp. Ia sedang menulis cerita tentang monster gumpalan raksasa. Makhluk merah muda berlendir yang melahap seluruh kota! \n Lalu Zackie menemukan sebuah mesin tik. Di sebuah toko barang antik yang hangus terbakar. Ia membawanya pulang dan mulai mengetik. \n Namun ada sesuatu yang sangat ganjil dengan mesin tik itu. Sesuatu yang sangat berbahaya. Karena kini setiap kata menakutkan yang ditulis Zackie mulai menjadi kenyataan.",
    cover: "assets/fiksi/fiksi34.webp"
  },
  {
    id: 3035,
    title: "Pantai Hantu",
    author: "Goosebumps",
    genre: "Fiksi",
    priceCategory: "A",
    pages: 129,
    description: "Jerry sudah tidak sabar untuk menjelajahi gua tua yang gelap dan menyeramkan yang ditemukannya di tepi pantai. Lalu anak-anak lain menceritakan sebuah kisah kepadanya. Kisah tentang sesosok hantu yang berusia tiga ratus tahun. Hantu yang keluar saat bulan purnama. Hantu . . . yang tinggal jauh di dalam gua itu! \n Jerry tahu itu hanyalah cerita hantu karangan konyol lainnya . . . benarkah begitu?!",
    cover: "assets/fiksi/fiksi35.webp"
  },
  {
    id: 3036,
    title: "Pembalasan di Malam Halloween",
    author: "Goosebumps",
    genre: "Fiksi",
    priceCategory: "A",
    pages: 122,
    description: "Drew dan sahabatnya, Walker, telah merencanakan keisengan Halloween yang sempurna—pembalasan dendam pamungkas terhadap anak-anak nakal di lingkungan mereka.",
    cover: "assets/fiksi/fiksi36.webp"
  },
  {
    id: 3037,
    title: "Percuma Menakut-nakutiku!",
    author: "Goosebumps",
    genre: "Fiksi",
    priceCategory: "A",
    pages: 125,
    description: "Courtney benar-benar tukang pamer. Ia mengira dirinya sangat pemberani; dan ia selalu membuat Eddie serta teman-temannya terlihat seperti pengecut. \n Namun kini Eddie merasa sudah cukup muak. Ia bertekad menakut-nakuti Courtney sekali dan untuk selamanya. Dan ia sudah menyiapkan rencana yang sempurna untuk melakukannya. \n Eddie akan memancing Courtney turun ke Muddy Creek. Karena ia tahu Courtney benar-benar memercayai rumor konyol tentang monster-monster itu. Bahwa ada Monster Lumpur yang tinggal jauh di dalam sungai tersebut. Sayang sekali Eddie tidak ikut memercayai rumor itu. Karena rumor itu bisa saja benar-benar nyata.",
    cover: "assets/fiksi/fiksi37.webp"
  },
  {
    id: 3038,
    title: "Piano Hantu",
    author: "Goosebumps",
    genre: "Fiksi",
    priceCategory: "A",
    pages: 126,
    description: "Yakin bahwa ada sesuatu yang menyeramkan pada guru piano barunya, Jerry segera mendengar cerita-cerita mengerikan tentang sekolah musik Dr. Shreek dan para murid yang tidak pernah menyelesaikan pelajaran mereka dalam keadaan hidup.",
    cover: "assets/fiksi/fiksi38.webp"
  },
  {
    id: 3039,
    title: "Selamat Datang di Camp Nightmare",
    author: "Goosebumps",
    genre: "Fiksi",
    priceCategory: "A",
    pages: 149,
    description: "Makanannya tidak enak. Para pembinanya agak aneh. Dan direktur perkemahannya tampak tidak waras. Billy masih bisa mengatasi semua itu. \n Namun kemudian hal-hal aneh mulai terjadi setelah hari gelap, orang tuanya tidak membalas surat-suratnya, dan teman-teman sesama peserta kemah mulai menghilang. Apa yang sebenarnya terjadi? \n Camp Nightmoon sedang berubah menjadi Camp Nightmare! Dan Billy mungkin saja menjadi korban berikutnya.",
    cover: "assets/fiksi/fiksi39.webp"
  },
  {
    id: 3040,
    title: "Selamat Datang di Rumah Mati",
    author: "Goosebumps",
    genre: "Fiksi",
    priceCategory: "A",
    pages: 112,
    description: "Masuklah dengan risiko ditanggung sendiri: Buku Goosebumps pertama yang pernah terbit. \n Josh yang berusia 11 tahun dan Amanda yang berusia 12 tahun baru saja pindah ke rumah tertua dan teraneh di lingkungan itu—kedua bersaudara ini menduga rumah tersebut bahkan mungkin berhantu! Namun tentu saja, orang tua mereka tidak percaya. 'Kalian akan terbiasa,' kata mereka. 'Keluarlah dan cari teman-teman baru.' \n Akan tetapi, anak-anak menyeramkan di sana tidak seperti siapa pun yang pernah ditemui Josh dan Amanda sebelumnya. Dan ketika mereka mengambil jalan pintas melewati pemakaman pada suatu malam, Josh dan Amanda pun mengetahui alasannya.",
    cover: "assets/fiksi/fiksi40.webp"
  },
  {
    id: 3041,
    title: "Si Raja Cacing",
    author: "Goosebumps",
    genre: "Fiksi",
    priceCategory: "A",
    pages: 123,
    description: "Saat menemukan makhluk-makhluk dari peternakan cacing di ruang bawah tanahnya berada di tempat-tempat yang tidak terduga dan tidak diinginkan—seperti di tempat tidurnya, sikat giginya, dan spagetinya—Todd yang terobsesi dengan cacing justru merasa jijik oleh benda-benda yang dulu sering ia gunakan untuk menyiksa saudara perempuannya.",
    cover: "assets/fiksi/fiksi41.webp"
  },
  {
    id: 3042,
    title: "Suatu Hari di Horrorland",
    author: "Goosebumps",
    genre: "Fiksi",
    priceCategory: "A",
    pages: 131,
    description: "Desa Manusia Serigala (Werewolf Village). Seluncuran Maut (The Doom Slide). Pelayaran Peti Mati (The Coffin Cruise). Itulah beberapa wahana mengerikan yang menanti Luke dan Lizzy Morris di HorrorLand.",
    cover: "assets/fiksi/fiksi42.webp"
  },
  {
    id: 3043,
    title: "Teror Orang-orangan Sawah",
    author: "Goosebumps",
    genre: "Fiksi",
    priceCategory: "A",
    pages: 121,
    description: "Jodie sangat senang mengunjungi pertanian kakek dan neneknya. Memang, tempat itu bukan tempat paling menarik di dunia. Namun, Kakek selalu menceritakan kisah-kisah seram yang hebat. Dan kue kering keping cokelat buatan Nenek adalah yang terbaik. \n Akan tetapi, musim panas ini pertanian itu benar-benar berubah. Ladang jagungnya tampak gersang. Kakek dan Nenek terlihat sangat kelelahan. Dan satu orang-orangan sawah yang biasanya ada telah digantikan oleh dua belas orang-orangan sawah berwajah jahat. \n Lalu pada suatu malam, Jodie melihat sesuatu yang sangat ganjil. Orang-orangan sawah itu tampak bergerak. Berkedut-kedut di atas tiang pancangnya. Hidup kembali...",
    cover: "assets/fiksi/fiksi43.webp"
  },
  {
    id: 3044,
    title: "Tetangga Hantu",
    author: "Goosebumps",
    genre: "Fiksi",
    priceCategory: "A",
    pages: 137,
    description: "Lingkungan sekitar rumah Hannah menjadi agak—aneh. Sejak anak laki-laki baru itu pindah ke rumah sebelah. Namun kapan dia pindah? Bukankah rumah itu masih kosong saat Hannah pergi tidur malam sebelumnya? Mengapa rumah itu masih tampak begitu terbengkalai? \n Hannah tidak mendapatkan jawaban apa pun dari tetangga barunya itu. Dia terus saja menghilang dengan cara-cara yang paling aneh. Dan wajahnya begitu pucat... Apakah Hannah sedang dihantui oleh... tetangga hantu?",
    cover: "assets/fiksi/fiksi44.webp"
  },
  {
    id: 3045,
    title: "Topeng Hantu",
    author: "Goosebumps",
    genre: "Fiksi",
    priceCategory: "A",
    pages: 119,
    description: "Carly Beth mengira ia telah menemukan topeng Halloween terbaik yang pernah ada. Dengan kulit berwarna kuning kehijauan dan taring binatang yang panjang, topeng itu membuat takut seluruh lingkungan tempat tinggalnya. \n Tak lama kemudian, topeng itu juga memberikan dampak yang mengejutkan pada Carly Beth. \n Ia mencoba melepaskannya . . . tetapi topeng itu tidak mau bergeser sedikit pun!",
    cover: "assets/fiksi/fiksi45.webp"
  },
    {
    id: 3046,
    title: "Batu Bertuah",
    author: "J.K Rowling",
    genre: "Fiksi",
    priceCategory: "A",
    pages: 276,
    description: "Harry Potter belum pernah mendengar tentang Hogwarts ketika surat-surat mulai berjatuhan di keset Privet Drive nomor empat. Alamat ditulis dengan tinta hijau di atas perkamen kekuningan dengan segel ungu, surat-surat itu disita secara cepat oleh bibi dan pamannya yang menakutkan. Kemudian, pada hari ulang tahun Harry yang kesebelas, Rubeus Hagrid, seorang manusia raksasa bermata kumbang menyerbu masuk dengan berita mengherankan: Harry Potter adalah seorang penyihir, dan dia mendapatkan tempat di Sekolah Sihir Hogswarts. Petualangan menakjubkan segera dimulai!",
    cover: "assets/fiksi/fiksi46.jpg"
  },
  {
    id: 3047,
    title: "Kamar Rahasia",
    author: "J.K Rowling",
    genre: "Fiksi",
    priceCategory: "A",
    pages: 287,
    description: "Musim panas Harry Potter sudah termasuk ulang tahun yang paling buruk, peringatan malapetaka dari elf rumah bernama Dobby, dan penyelamatan dari keluarga Dursley oleh Ron Weasley, temannya, dalam sebuah mobil terbang tersihir! Kembali di Sekolah Sihir Hogswarts untuk tahun kedua, Harry mendengar bisikan aneh menggema melalui koridor kosong – dan kemudian serangan-serangan dimulai. Murid-murid ditemukan seakan berubah menjadi batu… Prediksi sinis Dobby sepertinya menjadi nyata.",
    cover: "assets/fiksi/fiksi47.jpg"
  },
  {
    id: 3048,
    title: "Tawanan Azkaban",
    author: "J.K Rowling",
    genre: "Fiksi",
    priceCategory: "A",
    pages: 381,
    description: "Saat Bus Ksatria menembus kegelapan dan berdecit berhenti di depannya, itulah awal dari tahun yang jauh dari kata biasa di Hogwarts bagi Harry Potter. Sirius Black, pembunuh massa yang kabur dan juga pengikut Lord Voldemort, sedang dalam pelarian – dan mereka bilang, dia datang mengejar Harry. Di kelas Ramalan, yang baru pertama kali dihadirinya, Profesor Trelawney melihat sebuah pertanda maut dalam daun teh Harry… Namun mungkin yang paling mengerikan dari semua adalah Dementor berpatroli di lingkungan sekolah, dengan kecupan mengisap jiwa…",
    cover: "assets/fiksi/fiksi48.jpg"
  },
  {
    id: 3049,
    title: "Piala Api",
    author: "J.K Rowling",
    genre: "Fiksi",
    priceCategory: "A",
    pages: 604,
    description: "Turnamen Triwizard akan diselenggarakan di Hogwarts. Hanya penyihir berusia di atas tujuh belas yang diizinkan ikut – namun itu tidak menghentikan Harry bermimpi bahwa dirinya akan memenangkan kompetisi. Lalu pada acara Hallowe’en, ketika Piala Api menjatuhkan pilihannya, Harry terpana mengetahui namanya adalah salah satu yang dipilih oleh piala sihir tersebut. Dia akan menghadapi tugas menentang maut, naga, dan penyihir Gelap, namun dengan bantuan sahabat-sahabatnya, Ron dan Hermione, dia mungkin berhasil lolos – tetap hidup!",
    cover: "assets/fiksi/fiksi49.jpg"
  },
  {
    id: 3050,
    title: "Ordo Phoenix",
    author: "J.K Rowling",
    genre: "Fiksi",
    priceCategory: "A",
    pages: 819,
    description: "Masa kegelapan telah tiba di Hogwarts. Setelah serangan Dementor pada sepupunya, Dudley, Harry Potter mengetahui bahwa Voldemort tak akan berhenti mencarinya. Ada banyak yang menyangkal kembalinya Pangeran Kegelapan, namun Harry tidak sendirian: sebuah orde rahasia berkumpul di Grimmauld Place untuk bertarung melawan kekuatan Kegelapan. Harry harus mengizinkan Profesor Snape mengajarinya cara melindungi diri dari serangan ganas Voldemort pada pikirannya. Namun serangan bertambah kuat hari demi hari dan Harry kehabisan waktu…",
    cover: "assets/fiksi/fiksi50.jpg"
  },
  {
    id: 3051,
    title: "Pangeran Berdarah Campuran",
    author: "J.K Rowling",
    genre: "Fiksi",
    priceCategory: "A",
    pages: 539,
    description: "Saat Dumbledore tiba di Privet Drive suatu malam di musim panas untuk membawa Harry Potter, tangan pemegang-tongkatnya menghitam dan berkerut, namun dia tidak bilang mengapa. Rahasia dan kecurigaan menyebar di dunia sihir, dan Hogwarts sendiri tidak aman. Harry yakin bahwa Malfoy memiliki Tanda Kegelapan: ada Pelahap Maut di antara mereka. Harry akan butuh sihir yang kuat dan teman sejati selagi ia menjelajahi rahasia tergelap Voldemort, dan Dumbledore mempersiapkannya untuk menghadapi takdir…",
    cover: "assets/fiksi/fiksi51.jpg"
  },
  {
    id: 3052,
    title: "Relikui Kematian",
    author: "J.K Rowling",
    genre: "Fiksi",
    priceCategory: "A",
    pages: 659,
    description: "Selagi menaiki sespan motor Hagrid dan menerbangkannya ke langit, meninggalkan Privet Drive untuk terakhir kalinya, Harry Potter mengetahui bahwa Lord Voldemort dan para Pelahap Maut tidak jauh di belakangnya. Mantra pelindung yang telah menjaga Harry tetap selamat sampai sekarang, kini telah patah, namun dia tidak bisa terus bersembunyi. Pangeran Kegelapan mengembuskan rasa takut ke segala sesuatu yang Harry sayangi dan untuk menghentikannya, Harry harus mencari dan menghancurkan Horcrux yang tersisa. Pertempuran terakhir harus dimulai – Harry harus berdiri dan menghadapi musuhnya…",
    cover: "assets/fiksi/fiksi52.jpg"
  },
  {
    id: 3053,
    title: "Origin",
    author: "Dan Brown",
    genre: "Fiksi",
    priceCategory: "A",
    pages: 575,
    description: "Robert Langdon diundang menghadiri acara pengungkapan penemuan Edmond Kirsch, seorang miliarder sekaligus ilmuwan komputer, di Museum Guggenheim, Spanyol. Kirsch yang ateis, sesumbar temuannya akan mengubah wajah dunia selamanya. Temuan yang diklaim akan menjawab dua pertanyaan fundamental eksistensi manusia itu digelar secara langsung melalui internet dan disiarkan ke seluruh dunia. \n Namun, terjadi kekacauan. Kirsch terbunuh, sementara Langdon malah dituduh terlibat dalam pembunuhan dan menculik tunangan calon raja Spanyol. Langdon harus berkejaran dengan waktu untuk membuktikan bahwa dia tak bersalah, sekaligus mengungkap apa sebenarnya temuan Kirsch yang membuat pria itu harus kehilangan nyawa. Menyusuri koridor-koridor gelap rahasia sejarah dan agama, Langdon harus berpikir cepat untuk mengungkapkan rahasia sekaligus menghindari musuh yang sepertinya tahu segala dan mendapat dukungan dari Istana Kerajaan Spanyol. \n Berhasilkah Langdon memecahkan teka-teki temuan Kirsch yang sepertinya menyalakan api konspirasi jahat di seluruh dunia Tokoh-tokoh agama terbunuh, kaum fanatik menebarkan ancaman, sementara musuh tersembunyi terus bisa menebak langkah mereka. Pada saat sepertinya tak ada jalan keluar, satu sosok misterius membantu Langdon di sepanjang jalan. Siapakah sosok dingin tanpa emosi ini? Akankah dia benar membantu Langdon mengungkapkan temuan Kirsch atau malah menjebak Langdon dalam kelindan konspirasi yang akan menghancurkan kemanusiaan?",
    cover: "assets/fiksi/fiksi53.jpg"
  },
  {
    id: 3054,
    title: "Inferno",
    author: "Dan Brown",
    genre: "Fiksi",
    priceCategory: "A",
    pages: 644,
    description: "Tengah malam, Robert Langdon terbangun di rumah sakit dan syok saat mendapati dirinya ada di Florence, Italia. Padahal, ingatan terakhirnya adalah berjalan pulang setelah memberi kuliah di Harvard. Belum sempat Langdon memahami keganjilan ini, dunianya meledak dalam kekacauan. Di depan mata, dokter yang merawatnya ditembak mati. Langdon berhasil lolos berkat Sienna Brooks, seorang dokter muda yang penuh rahasia. \n Dalam pelarian, Langdon menyadari bahwa dia memiliki sebuah stempel kuno berisi kode rahasia ciptaan ilmuwan fanatik yang terobsesi pada kehancuran dunia berdasarkan mahakarya terhebat yang pernah ditulis—Inferno karya Dante. Ciptaan genetis ilmuwan tersebut mengancam kelangsungan umat manusia, Langdon harus berpacu dengan waktu memecahkan teka-teki yang berkelindan dalam puisi-puisi gelap Dante Alighieri. Belum lagi, dia harus menghindari sepasukan tentara berseragam hitam yang bertekad menangkapnya.   ",
    cover: "assets/fiksi/fiksi54.jpg"
  },
    {
    id: 3055,
    title: "Digital Fortress",
    author: "Dan Brown",
    genre: "Fiksi",
    priceCategory: "A",
    pages: 258,
    description: "Lupakan tank, pesawat tempur, dan senjata-senjata mutakhir! Senjata pamungkas modern ada di server, komputer, dan web. Sebuah kode sederhana, tapi cerdik luar biasa, yang bisa melumpuhkan satu negara. NSA, biro intelijen termasyhur di dunia, mengalami dilema. Mesin pemecah kode tercanggih mereka menemukan sebuah kode misterius tak terpecahkan. Susan Fletcher, kepala kriptografer NSA, terkejut ketika menyadari bahwa NSA sedang disandera. Bukan oleh bom atau senjata, melainkan oleh kode yang sangat licik sehingga bisa melumpuhkan seluruh sistem intelijen Amerika. Dikejar waktu, Susan berusaha menyelamatkan informasi-informasi rahasia negara. Tetapi, ternyata ancaman pengkhianatan dan dusta berkelindan di NSA. Susan harus berusaha memilah di antara ribuan informasi untuk menemukan kebenaran.",
    cover: "assets/fiksi/fiksi55.jpeg"
  },
    {
    id: 3056,
    title: "Deception Point",
    author: "Dan Brown",
    genre: "Fiksi",
    priceCategory: "A",
    pages: 701,
    description: "Rachel Sexton, analis intelijen Gedung Putih, menghadapi dilema ketika Presiden Amerika Serikat memintanya menyelidiki penemuan ganjil NASA di Kutub Utara. Apalagi Senator Sexton, ayah Rachel, hendak menantang sang Presiden dalam pemilihan mendatang. Rachel curiga bahwa Presiden hanya ingin memanfaatkannya dalam sebuah intrik politik. \n Situasi semakin genting ketika Rachel bersama akademisi Michael Tolland diburu oleh pasukan misterius akibat penemuan NASA tersebut, yang berujung pada kematian ilmuwan dan upaya membongkar muslihat besar yang dirancang untuk menipu dunia.",
    cover: "assets/fiksi/fiksi56.webp"
  },
    {
    id: 3057,
    title: "Malaikat dan Iblis",
    author: "Dan Brown",
    genre: "Fiksi",
    priceCategory: "A",
    pages: 692,
    description: "MENGASAH OTAK \n MENANTANG IMAN LAGI! \n ''Petualangan aktual yang mendebarkan ... Menarik, alur cerita yang cepat, dengan tingkat IQ yang sangat tinggi.'' \n — San Francisco Chronicle \n ''Bacaan yang penuh intrik, imajinatif, dan sangat menegangkan.'' \n — Dale Brown, pengarang buku laris versi New York Times",
    cover: "assets/fiksi/fiksi57.webp"
  },
    {
    id: 3057,
    title: "The Castle in The Pyrenees",
    author: "Jostein Gaarder",
    genre: "Fiksi",
    priceCategory: "B",
    pages: 296,
    description: "Lima tahun kebahagiaan Steinn dan Solrun retak ketika perjalanan menuju pegunungan berujung pada insiden menabrak seorang nenek. Sejak saat itu mereka berpisah dan menempuh jalur hidup masing-masing—hingga tiga puluh tahun berselang, keduanya kembali berjumpa di balkon hotel yang dulu menjadi tujuan liburan mereka sebelum peristiwa tabrak lari tersebut. \n Apa yang sesungguhnya terjadi tiga dekade lalu? Benarkah mereka memicu kematian yang tak disengaja, dan mengapa insiden tertabraknya perempuan tua itu tak pernah mencuat di berita maupun dilaporkan? \n Melalui The Castle in the Pyrenees, Jostein Gaarder menyoroti jiwa dan nurani manusia lewat relasi dua insan, sekaligus menelisik letak kesadaran manusia di alam semesta: apakah sains mampu mengurai segalanya, atau ada kekuatan tak kasatmata yang turut mengendalikan hidup kita?",
    cover: "assets/fiksi/fiksi58.jpg"
  },
  {
    id: 3058,
    title: "The Magic Library",
    author: "Jostein Gaarder",
    genre: "Fiksi",
    priceCategory: "B",
    pages: 292,
    description: "Pembaca yang baik, \n Buku di tangan Anda ini benar-benar unik. Susah menggambarkan isinya. Tapi, kira-kira seperti ini:\n Dua saudara sepupu, Berit dan Nils, tinggal di kota yang berbeda. Untuk berhubungan, kedua remaja ini membuat sebuah buku-surat yang mereka tulisi dan saling kirimkan di antara mereka. Anehnya, ada seorang wanita misterius, Bibbi Bokken, yang mengincar buku-surat itu. Bersama komplotannya, tampaknya Bibbi menjalankan sebuah rencana rahasia atas diri Berit dan Nils. Rencana itu berhubungan dengan sebuah perpustakaan ajaib dan konspirasi dunia perbukuan. Berit dan Nils tidak gentar, bahkan bertekad mengungkap misteri ini dan menemukan Perpustakaan Ajaib. \n Buku ini juga berisi cerita detektif, cerita misteri, perburuan harta karun, petualangan ala Lima Sekawan, Astrid Lindgren, Ibsen, Klasifikasi Desimal Dewey, Winnie the Pooh, Anne Frank, kisah cinta, korespondensi, teori sastra, teori fiksi, teori menulis, puisi, sejarah buku, drama, film perpustakaan, penerbitan, humor, konspirasi \n ....",
    cover: "assets/fiksi/fiksi59.jpg"
  },
  {
    id: 3059,
    title: "The Orange Girl",
    author: "Jostein Gaarder",
    genre: "Fiksi",
    priceCategory: "B",
    pages: 265,
    description: "Bagaimana perasaanmu jika mendapat surat seperti di atas dari ayahmu yang meninggal sebelas tahun lalu? \n Itulah yang dialami oleh Georg Røed pada usianya yang ke-15. Dia tak habis pikir mengapa ayahnya, di kala menjelang wafat, memutuskan untuk menuliskan kisah cintanya dengan seorang gadis misterius. Si Gadis Jeruk, demikian ayahnya menyebut gadis tersebut. Siapa sebenarnya si Gadis Jeruk itu? Dan mengapa pula ayahnya menanyakan kabar Teleskop Ruang Angkasa Hubble? \n Bersama Georg, kamu akan diajak menjelajahi sebuah dunia yang di dalamnya kehidupan nyata dijalani seperti dalam dongeng. Dari sebuah kisah cinta, beralih ke perenungan tentang alam semesta, sampai pada pertanyaan filosofis tentang hidup, sebuah pertanyaan yang menentukan makna hidup.",
    cover: "assets/fiksi/fiksi60.jpg"
  },
  {
    id: 3060,
    title: "The Puppeteer",
    author: "Jostein Gaarder",
    genre: "Fiksi",
    priceCategory: "B",
    pages: 352,
    description: "Jakop Jacobsen menjalani hidup yang biasa-biasa saja, dengan teman terdekat bernama Pelle Skrindo—sosok mirip bajak laut yang datang dan pergi semaunya—serta sahabat pena kesayangan, Agnes. Ia gemar melayat ke berbagai pemakaman lalu menceritakan pengalamannya, termasuk pengamatannya tentang keluarga para mendiang, kepada Agnes. \n Hidup menyendiri membuat Jakop haus akan teman bercerita, sementara Pelle lebih sering membantahnya ketimbang menyimak. Akibatnya, ia mencari rasa kedekatan sesaat di pemakaman dengan ikut larut dalam duka keluarga, meski harus mengada-ada soal hubungannya dengan almarhum. Semuanya berubah saat ia bertemu Agnes di salah satu pemakaman dan tak bisa lagi bersandiwara; demi menjaga hubungan mereka, Jakop dihadapkan pada keharusan membuka jati diri—dan pertanyaannya, apakah ia sanggup? \n Lewat The Puppeteer, Jostein Gaarder mengajak pembaca merenungkan kesepian, persahabatan, serta pencarian makna dan arah hidup dalam kisah yang hangat sekaligus menggugah empati.",
    cover: "assets/fiksi/fiksi61.jpg"
  },
  {
    id: 3061,
    title: "Dunia Anna",
    author: "Jostein Gaarder",
    genre: "Fiksi",
    priceCategory: "B",
    pages: 256,
    description: "''Nova sayang, aku tak tahu bagaimana rupa dunia saat kau membaca surat ini ....'' \n Bumi 2082, Nova sangat terkejut saat tiba-tiba di terminal online-nya muncul surat dari nenek buyutnya, Anna. Surat yang ditulis 70 tahun lalu, tepat tanggal 12.12.12. Tepat saat nenek buyutnya berusia 16 tahun seperti Nova saat ini. \n Sungguh misterius, bagaimana mungkin 70 tahun lalu nenek buyutnya sudah tahu bahwa kelak cicitnya bernama Nova? Dan dari mana nenek buyutnya tahu tentang keresahan-keresahan Nova? Tentang bumi yang sudah tak seindah dulu lagi, tentang spesies yang punah, tanah-tanah yang tenggelam, kutub yang meleleh. Dan, benarkah cincin rubi merah dari legenda Aladin, menjadi kunci untuk mengembalikan keseimbangan bumi? Cincin yang selama ini melingkar di jari Anna, nenek buyutnya?",
    cover: "assets/fiksi/fiksi62.jpg"
  },
  {
    id: 3062,
    title: "Dunia Sophie",
    author: "Jostein Gaarder",
    genre: "Fiksi",
    priceCategory: "B",
    pages: 800,
    description: "Sophie, seorang pelajar sekolah menengah berusia empat belas tahun. Suatu hari sepulang sekolah, dia mendapat sebuah surat misterius yang hanya berisikan satu pertanyaan: “Siapa kamu?” Belum habis keheranannya, pada hari yang sama dia mendapat surat lain yang bertanya: “Dari manakah datangnya dunia?” Seakan tersentak dari rutinitas hidup sehari-hari, surat-surat itu membuat Sophie mulai mempertanyakan soal-soal mendasar yang tak pernah dipikirkannya selama ini. Dia mulai belajar filsafat.",
    cover: "assets/fiksi/fiksi63.jpg"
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