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
    description: "Lorem ipsum",
    cover: "assets/bigbook/bigbook2.jpeg"
  },
  {
    id: 2003,
    title: "Big Book CPNS",
    author: "-",
    genre: "Big Book",
    priceCategory: "B",
    pages: 765,
    description: "Lorem ipsum",
    cover: "assets/bigbook/bigbook3.jpeg"
  },
  {
    id: 2004,
    title: "Big Book Fisika",
    author: "Supadi",
    genre: "Big Book",
    priceCategory: "B",
    pages: 649,
    description: "Lorem ipsum",
    cover: "assets/bigbook/bigbook4.jpeg"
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
    description: "Lorem ipsum",
    cover: "assets/bigbook/bigbook6.jpeg"
  },
  {
    id: 2007,
    title: "Big Book Matematika",
    author: "Tim BBM",
    genre: "Big Book",
    priceCategory: "B",
    pages: 754,
    description: "Lorem ipsum",
    cover: "assets/bigbook/bigbook7.jpeg"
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
    id: 2020,
    title: "Pengantar Metode Penelitian",
    author: "Drs Rifai",
    genre: "Big Book",
    priceCategory: "A",
    pages: 161,
    description: "Lorem ipsum",
    cover: "assets/bigbook/bigbook10.jpeg"
  }
/*====================Fiksi====================*/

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