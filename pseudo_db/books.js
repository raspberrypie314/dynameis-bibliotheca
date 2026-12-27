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
  /*====================Fiksi====================*/
  {
    id: 3020,
    title: "Bergaya Sebelum Mati",
    author: "Goosebumps",
    genre: "Fiksi",
    priceCategory: "A",
    pages: 113,
    description: "Lorem",
    cover: "https://static.wikia.nocookie.net/goosebumps/images/3/38/Say_Cheese_and_Die%21_%28Cover%29.jpg/revision/latest?cb=20170205154147"
  },
  {
    id: 3021,
    title: "Boneka Hidup Beraksi",
    author: "Goosebumps",
    genre: "Fiksi",
    priceCategory: "A",
    pages: 144,
    description: "Lorem",
    cover: "https://static.wikia.nocookie.net/goosebumps/images/b/b0/Night_of_the_Living_Dummy_%28Cover%29.jpg/revision/latest/scale-to-width-down/1000?cb=20190210180258"
  },
  {
    id: 3022,
    title: "Darah Monster",
    author: "Goosebumps",
    genre: "Fiksi",
    priceCategory: "A",
    pages: 115,
    description: "Lorem",
    cover: "https://static.wikia.nocookie.net/goosebumps/images/f/fa/Monster_Blood_%28Cover%29.jpg/revision/latest/scale-to-width-down/1000?cb=20221103192239"
  },
  {
    id: 3023,
    title: "Darah Monster 2",
    author: "Goosebumps",
    genre: "Fiksi",
    priceCategory: "A",
    pages: 132,
    description: "Lorem",
    cover: "https://static.wikia.nocookie.net/goosebumps/images/8/8e/Monster_Blood_II_%28Cover%29.jpg/revision/latest/scale-to-width-down/1000?cb=20201218203509"
  },
  {
    id: 3024,
    title: "Gadis Pecinta Monster",
    author: "Goosebumps",
    genre: "Fiksi",
    priceCategory: "A",
    pages: 147,
    description: "Lorem",
    cover: "https://static.wikia.nocookie.net/goosebumps/images/a/a0/The_Girl_Who_Cried_Monster_%28Cover%29.jpg/revision/latest/scale-to-width-down/1000?cb=20170418022523"
  },
  {
    id: 3025,
    title: "Gara-gara Cermin Ajaib",
    author: "Goosebumps",
    genre: "Fiksi",
    priceCategory: "A",
    pages: 160,
    description: "Lorem",
    cover: "https://static.wikia.nocookie.net/goosebumps/images/9/91/Let%27s_Get_Invisible%21_%28Cover%29.jpg/revision/latest?cb=20161223003928"
  },
  {
    id: 3026,
    title: "Hantu Auditorium",
    author: "Goosebumps",
    genre: "Fiksi",
    priceCategory: "A",
    pages: 136,
    description: "Lorem",
    cover: "https://static.wikia.nocookie.net/goosebumps/images/0/05/Phantom_of_the_Auditorium_%28Cover%29.jpg/revision/latest?cb=20160812045157"
  },
  {
    id: 3027,
    title: "Hantu Penunggu Sekolah",
    author: "Goosebumps",
    genre: "Fiksi",
    priceCategory: "A",
    pages: 130,
    description: "Lorem",
    cover: "https://static.wikia.nocookie.net/goosebumps/images/5/5b/The_Haunted_School_%28Cover%29.jpg/revision/latest/scale-to-width-down/1000?cb=20170418032432"
  },
  {
    id: 3028,
    title: "Jangan Sembarang Mengucapkan Keinginan",
    author: "Goosebumps",
    genre: "Fiksi",
    priceCategory: "A",
    pages: 126,
    description: "Lorem",
    cover: "https://static.wikia.nocookie.net/goosebumps/images/8/80/Be_Careful_What_You_Wish_For..._%28Cover%29.jpg/revision/latest?cb=20160701230244"
  },
  {
    id: 3029,
    title: "Jauhi Ruang Bawah Tanah",
    author: "Goosebumps",
    genre: "Fiksi",
    priceCategory: "A",
    pages: 107,
    description: "Lorem",
    cover: "https://static.wikia.nocookie.net/goosebumps/images/0/0c/Stay_Out_of_the_Basement_%28Cover%29.jpg/revision/latest?cb=20160705013444"
  },
  {
    id: 3030,
    title: "Kembalinya Sang Mumi",
    author: "Goosebumps",
    genre: "Fiksi",
    priceCategory: "A",
    pages: 142,
    description: "Lorem",
    cover: "https://static.wikia.nocookie.net/goosebumps/images/f/ff/Return_of_the_Mummy_%28Cover%29.jpg/revision/latest/scale-to-width-down/1000?cb=20221104124710"
  },
  {
    id: 3031,
    title: "Komplotan Mahkluk Kadal",
    author: "Goosebumps",
    genre: "Fiksi",
    priceCategory: "A",
    pages: 123,
    description: "Lorem",
    cover: "https://static.wikia.nocookie.net/goosebumps/images/2/23/Calling_All_Creeps%21_%28Cover%29.jpg/revision/latest/scale-to-width-down/1000?cb=20170607002727"
  },
  {
    id: 3032,
    title: "Kutukan Makam Mumi",
    author: "Goosebumps",
    genre: "Fiksi",
    priceCategory: "A",
    pages: 122,
    description: "Lorem",
    cover: "https://static.wikia.nocookie.net/goosebumps/images/4/4f/The_Curse_of_the_Mummy%27s_Tomb_%28Cover%29.jpg/revision/latest?cb=20161024015635"
  },
  {
    id: 3033,
    title: "Manusia Serigala Rawa Demam",
    author: "Goosebumps",
    genre: "Fiksi",
    priceCategory: "A",
    pages: 124,
    description: "Lorem",
    cover: "https://static.wikia.nocookie.net/goosebumps/images/4/4b/The_Werewolf_of_Fever_Swamp_%28Cover%29.jpg/revision/latest?cb=20160628144040"
  },
  {
    id: 3034,
    title: "Mesin Tik Hantu",
    author: "Goosebumps",
    genre: "Fiksi",
    priceCategory: "A",
    pages: 117,
    description: "Lorem",
    cover: "https://static.wikia.nocookie.net/goosebumps/images/4/49/The_Blob_That_Ate_Everyone_%28Cover%29.jpg/revision/latest/scale-to-width-down/1000?cb=20170621002332"
  },
  {
    id: 3035,
    title: "Pantai Hantu",
    author: "Goosebumps",
    genre: "Fiksi",
    priceCategory: "A",
    pages: 129,
    description: "Lorem",
    cover: "https://static.wikia.nocookie.net/goosebumps/images/f/f6/Ghost_Beach_%28Cover%29.jpg/revision/latest?cb=20161103023556"
  },
  {
    id: 3036,
    title: "Pembalasan di Malam Halloween",
    author: "Goosebumps",
    genre: "Fiksi",
    priceCategory: "A",
    pages: 122,
    description: "Lorem",
    cover: "https://static.wikia.nocookie.net/goosebumps/images/0/01/Attack_of_the_Jack-O%27-Lanterns_%28Cover%29.jpg/revision/latest/scale-to-width-down/1000?cb=20170502132309"
  },
  {
    id: 3037,
    title: "Percuma Menakut-nakutiku!",
    author: "Goosebumps",
    genre: "Fiksi",
    priceCategory: "A",
    pages: 125,
    description: "Lorem",
    cover: "https://static.wikia.nocookie.net/goosebumps/images/d/dd/You_Can%27t_Scare_Me%21_%28Cover%29.jpg/revision/latest/scale-to-width-down/1000?cb=20221103172849"
  },
  {
    id: 3038,
    title: "Piano Hantu",
    author: "Goosebumps",
    genre: "Fiksi",
    priceCategory: "A",
    pages: 126,
    description: "Lorem",
    cover: "https://static.wikia.nocookie.net/goosebumps/images/9/96/Piano_Lessons_Can_Be_Murder_%28Cover%29.jpg/revision/latest?cb=20160604235553"
  },
  {
    id: 3039,
    title: "Selamat Datang di Camp Nightmare",
    author: "Goosebumps",
    genre: "Fiksi",
    priceCategory: "A",
    pages: 149,
    description: "Lorem",
    cover: "https://static.wikia.nocookie.net/goosebumps/images/6/65/Welcome_to_Camp_Nightmare_%28Cover%29.jpg/revision/latest/scale-to-width-down/1000?cb=20170511014832"
  },
  {
    id: 3040,
    title: "Selamat Datang di Rumah Mati",
    author: "Goosebumps",
    genre: "Fiksi",
    priceCategory: "A",
    pages: 112,
    description: "Lorem",
    cover: "https://static.wikia.nocookie.net/goosebumps/images/8/88/Welcome_to_Dead_House_%28Cover%29.jpg/revision/latest?cb=20221105210714"
  },
  {
    id: 3041,
    title: "Si Raja Cacing",
    author: "Goosebumps",
    genre: "Fiksi",
    priceCategory: "A",
    pages: 123,
    description: "Lorem",
    cover: "https://static.wikia.nocookie.net/goosebumps/images/9/94/Go_Eat_Worms%21_%28Cover%29.jpg/revision/latest/scale-to-width-down/1000?cb=20160604225237"
  },
  {
    id: 3042,
    title: "Suatu Hari di Horrorland",
    author: "Goosebumps",
    genre: "Fiksi",
    priceCategory: "A",
    pages: 131,
    description: "Lorem",
    cover: "https://static.wikia.nocookie.net/goosebumps/images/8/85/One_Day_at_HorrorLand_%28Cover%29.jpg/revision/latest?cb=20161230231358"
  },
  {
    id: 3043,
    title: "Teror Orang-orangan Sawah",
    author: "Goosebumps",
    genre: "Fiksi",
    priceCategory: "A",
    pages: 121,
    description: "Lorem",
    cover: "https://static.wikia.nocookie.net/goosebumps/images/2/2a/The_Scarecrow_Walks_at_Midnight_%28Cover%29.jpg/revision/latest/scale-to-width-down/1000?cb=20161223185118"
  },
  {
    id: 3044,
    title: "Tetangga Hantu",
    author: "Goosebumps",
    genre: "Fiksi",
    priceCategory: "A",
    pages: 137,
    description: "Lorem",
    cover: "https://static.wikia.nocookie.net/goosebumps/images/1/19/The_Ghost_Next_Door_%28Cover%29.jpg/revision/latest?cb=20170207050205"
  },
  {
    id: 3045,
    title: "Topeng Hantu",
    author: "Goosebumps",
    genre: "Fiksi",
    priceCategory: "A",
    pages: 119,
    description: "Lorem",
    cover: "https://static.wikia.nocookie.net/goosebumps/images/4/40/The_Haunted_Mask_%28Cover%29.jpg/revision/latest/scale-to-width-down/1000?cb=20170415152351"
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