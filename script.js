// Data lengkap 36 halaman & fitur RRQ Arena Manado (seluruhnya format .png)
const SCREENSHOTS_DATA = [
  { num: 1, mod: "modul1", modLabel: "Sprint 1 • Publikasi", modLabelEn: "Sprint 1 • Publication", title: "Homepage (Beranda Utama)", titleEn: "Homepage (Main Landing Page)", file: "1. homepage.png", desc: "Halaman utama yang menampilkan sorotan berita terkini (Arena News), kategori divisi game (Mobile Legends, eFootball, Tekken 8), pratinjau galeri foto, serta daftar official partners.", descEn: "Main landing page showcasing latest news highlights (Arena News), game division categories (Mobile Legends, eFootball, Tekken 8), photo gallery preview, and official partners." },
  { num: 2, mod: "modul1", modLabel: "Sprint 1 • Publikasi", modLabelEn: "Sprint 1 • Publication", title: "Arena News Hub", titleEn: "Arena News Hub", file: "2. News.png", desc: "Halaman pusat informasi dan berita yang dilengkapi fitur pencarian kata kunci serta filter kategori (Semua, RRQ Manado, RRQ Global, dan Esports Umum).", descEn: "Central news and information hub equipped with keyword search and category filters (All, RRQ Manado, RRQ Global, and General Esports)." },
  { num: 3, mod: "modul1", modLabel: "Sprint 1 • Publikasi", modLabelEn: "Sprint 1 • Publication", title: "Detail Artikel Berita", titleEn: "News Article Detail", file: "3. detailnews.png", desc: "Halaman pembacaan artikel berita secara penuh, dilengkapi fitur bagikan ke media sosial (FB, X, Copy Link) dan rekomendasi berita terkait di bagian bawah.", descEn: "Full article reading page equipped with social media sharing options (FB, X, Copy Link) and related news recommendations at the bottom." },
  { num: 4, mod: "modul1", modLabel: "Sprint 1 • Publikasi", modLabelEn: "Sprint 1 • Publication", title: "Arena Media Videos", titleEn: "Arena Media Videos", file: "4. Videos.png", desc: "Halaman galeri video yang menampilkan kumpulan tayangan atau konten YouTube yang disematkan (embed) ke dalam website.", descEn: "Video gallery page displaying curated YouTube broadcasts and highlights embedded directly into the website." },
  { num: 5, mod: "modul1", modLabel: "Sprint 1 • Publikasi", modLabelEn: "Sprint 1 • Publication", title: "Arena Media Gallery", titleEn: "Arena Media Gallery", file: "5. Gallery.png", desc: "Halaman pameran koleksi foto kegiatan komunitas dan wallpaper eksklusif RRQ Arena Manado dengan fitur unduh resolusi tinggi.", descEn: "Photo showcase featuring community event photography and exclusive RRQ Arena Manado wallpapers with high-resolution download support." },
  { num: 6, mod: "modul1", modLabel: "Sprint 1 • Publikasi", modLabelEn: "Sprint 1 • Publication", title: "Tentang RRQ Arena (About)", titleEn: "About RRQ Arena", file: "6. About.png", desc: "Halaman profil yang menjelaskan visi berdirinya RRQ Arena Manado, kutipan pendiri RRQ, daftar fasilitas (22 unit PS5, Biznet 100 Mbps, 5v5 Mini Arena, Cozy Cafe), serta lokasi.", descEn: "Profile page presenting RRQ Arena Manado's vision, founder quote, facility list (22 PS5 units, Biznet 100 Mbps, 5v5 Mini Arena, Cozy Cafe), and location." },
  { num: 7, mod: "modul1", modLabel: "Sprint 1 • Publikasi", modLabelEn: "Sprint 1 • Publication", title: "Hubungi Kami (Contact)", titleEn: "Contact Us", file: "7. contact.png", desc: "Halaman kontak yang memuat alamat fisik arena, nomor WhatsApp admin, tautan media sosial, serta formulir pengiriman pesan langsung ke email manajemen.", descEn: "Contact page containing the arena's physical address, admin WhatsApp number, social media links, and direct email inquiry form." },
  { num: 8, mod: "modul1", modLabel: "Sprint 1 • Publikasi", modLabelEn: "Sprint 1 • Publication", title: "Official Partners", titleEn: "Official Partners", file: "8. partners.png", desc: "Halaman yang menampilkan daftar sponsor dan mitra kerja sama resmi beserta deskripsi singkat dan tautan menuju situs web masing-masing partner.", descEn: "Page showcasing official sponsors and partners along with brief descriptions and external links to each partner's website." },
  { num: 9, mod: "modul2", modLabel: "Sprint 2 • Autentikasi & Profil", modLabelEn: "Sprint 2 • Auth & Profile", title: "Profile Settings", titleEn: "Profile Settings", file: "9. profilesettings.png", desc: "Tab pengaturan profil pribadi pada dashboard pengguna untuk mengubah foto profil, username, nama lengkap, domisili, tanggal lahir, dan nomor WhatsApp (cooldown 7 hari).", descEn: "Personal profile settings tab in the user dashboard to update profile photo, username, full name, city, birth date, and WhatsApp number (7-day cooldown)." },
  { num: 10, mod: "modul2", modLabel: "Sprint 2 • Autentikasi & Profil", modLabelEn: "Sprint 2 • Auth & Profile", title: "Verifikasi UID Game (MLBB)", titleEn: "Game UID Verification (MLBB)", file: "10. inputUIDMLBB.png", desc: "Tab verifikasi akun game pada dashboard pengguna untuk menautkan User ID (8–9 digit), nickname, dan unggahan screenshot profil Mobile Legends agar diverifikasi admin.", descEn: "Game account verification tab in the user dashboard to link User ID (8–9 digits), nickname, and Mobile Legends profile screenshot for admin approval." },
  { num: 11, mod: "modul2", modLabel: "Sprint 2 • Autentikasi & Profil", modLabelEn: "Sprint 2 • Auth & Profile", title: "Dashboard Profil Pengguna", titleEn: "User Profile Dashboard", file: "11. bagianprofile.png", desc: "Tampilan keseluruhan dashboard profil pengguna yang mencakup panel samping statistik kemenangan/kekalahan (winrate & peringkat) per game serta navigasi tab.", descEn: "Complete user profile dashboard featuring a side panel for win/loss statistics (winrate & rank) per game and tab navigation." },
  { num: 12, mod: "modul2", modLabel: "Sprint 2 • Autentikasi & Profil", modLabelEn: "Sprint 2 • Auth & Profile", title: "Keamanan Akun & OTP Profil", titleEn: "Account Security & Profile OTP", file: "12. reset email & password minta otp di profile.png", desc: "Tab keamanan akun (Security & Account) untuk mengubah email (verifikasi OTP dua tahap ke email lama dan baru) atau mereset kata sandi melalui OTP email.", descEn: "Security & Account tab to change email (two-step OTP verification to old and new emails) or reset password via email OTP." },
  { num: 13, mod: "modul2", modLabel: "Sprint 2 • Autentikasi & Profil", modLabelEn: "Sprint 2 • Auth & Profile", title: "Login Pengguna", titleEn: "User Login", file: "13. login.png", desc: "Halaman masuk bagi pengguna terdaftar menggunakan username atau email beserta kata sandi.", descEn: "Sign-in page for registered users using their username or email address and password." },
  { num: 14, mod: "modul2", modLabel: "Sprint 2 • Autentikasi & Profil", modLabelEn: "Sprint 2 • Auth & Profile", title: "Reset Password", titleEn: "Reset Password", file: "14. resetpassword.png", desc: "Halaman pemulihan kata sandi bagi pengguna yang lupa password, diawali permintaan kode OTP ke email terdaftar lalu pembuatan sandi baru.", descEn: "Password recovery page for users who forgot their password, starting with an email OTP request followed by creating a new password." },
  { num: 15, mod: "modul2", modLabel: "Sprint 2 • Autentikasi & Profil", modLabelEn: "Sprint 2 • Auth & Profile", title: "Registrasi Akun Baru", titleEn: "New Account Registration", file: "15. register.png", desc: "Halaman pendaftaran akun baru dengan menginputkan username, alamat email aktif, dan kata sandi.", descEn: "New account sign-up page requiring username, active email address, and password." },
  { num: 16, mod: "modul2", modLabel: "Sprint 2 • Autentikasi & Profil", modLabelEn: "Sprint 2 • Auth & Profile", title: "Verifikasi Kode OTP", titleEn: "OTP Code Verification", file: "16. verifyOTP.png", desc: "Halaman verifikasi kode OTP 6 digit yang dikirimkan ke email pengguna saat proses registrasi maupun reset password, dilengkapi penghitung mundur 1 menit.", descEn: "6-digit email OTP verification page used during registration and password resets, equipped with a 1-minute countdown timer." },
  { num: 17, mod: "modul2", modLabel: "Sprint 2 • Autentikasi & Profil", modLabelEn: "Sprint 2 • Auth & Profile", title: "Setup Data Diri Awal", titleEn: "Initial Profile Setup", file: "17. setupdataawal.png", desc: "Halaman pengisian data diri awal (nama lengkap, nomor telepon, domisili, tanggal lahir) setelah verifikasi email berhasil.", descEn: "Initial personal details onboarding form (full name, phone number, city, birth date) completed after email verification." },
  { num: 18, mod: "modul3", modLabel: "Sprint 3 • Turnamen & Kompetisi", modLabelEn: "Sprint 3 • Tournaments", title: "Leaderboard Pemain", titleEn: "Player Leaderboard", file: "18. leaderboard.png", desc: "Halaman papan peringkat pemain yang menampilkan klasemen berdasarkan catatan kemenangan dan rasio winrate dari hasil pertandingan turnamen.", descEn: "Player leaderboard page displaying rankings based on match wins and winrate ratios from tournament results." },
  { num: 19, mod: "modul3", modLabel: "Sprint 3 • Turnamen & Kompetisi", modLabelEn: "Sprint 3 • Tournaments", title: "Portal Daftar Turnamen", titleEn: "Tournament Directory Portal", file: "19. daftarturnamen.png", desc: "Halaman utama portal turnamen yang menampilkan daftar kompetisi yang tersedia beserta status pendaftaran dan kategori gamenya.", descEn: "Main tournament portal listing available competitions along with registration status and game categories." },
  { num: 20, mod: "modul3", modLabel: "Sprint 3 • Turnamen & Kompetisi", modLabelEn: "Sprint 3 • Tournaments", title: "Detail Informasi Turnamen", titleEn: "Tournament Information Detail", file: "20. detail turnamen.png", desc: "Halaman rincian informasi sebuah turnamen, mencakup deskripsi, aturan, jadwal pertandingan, total hadiah (prizepool), biaya pendaftaran, serta tombol daftar.", descEn: "Detailed tournament overview page covering description, rules, match schedule, total prizepool, entry fee, and registration button." },
  { num: 21, mod: "modul3", modLabel: "Sprint 3 • Turnamen & Kompetisi", modLabelEn: "Sprint 3 • Tournaments", title: "User Bracket View", titleEn: "User Bracket View", file: "21. userbracket view.png", desc: "Tampilan bagan pertandingan (bracket) dari sisi pengguna untuk memantau jadwal tanding, lawan, dan hasil skor pertandingan secara langsung.", descEn: "User-facing match bracket view to track match schedules, opponents, and live score updates." },
  { num: 22, mod: "modul3", modLabel: "Sprint 3 • Turnamen & Kompetisi", modLabelEn: "Sprint 3 • Tournaments", title: "Registrasi Turnamen Tim", titleEn: "Team Tournament Registration", file: "22. registerteam.png", desc: "Formulir pendaftaran turnamen kategori tim (seperti Mobile Legends) yang memuat nama tim, pemilihan jadwal, daftar anggota beserta UID/nickname, dan bukti bayar.", descEn: "Team tournament registration form (e.g., Mobile Legends) capturing team name, schedule selection, roster UIDs/nicknames, and payment proof." },
  { num: 23, mod: "modul3", modLabel: "Sprint 3 • Turnamen & Kompetisi", modLabelEn: "Sprint 3 • Tournaments", title: "Registrasi Turnamen Solo", titleEn: "Solo Tournament Registration", file: "23. registersolo.png", desc: "Formulir pendaftaran turnamen kategori individu/solo (Tekken 8, eFootball, atau MLBB 1v1) beserta pemilihan jadwal dan bukti pembayaran.", descEn: "Individual/solo tournament registration form (Tekken 8, eFootball, or MLBB 1v1) including schedule selection and payment proof." },
  { num: 24, mod: "modul3", modLabel: "Sprint 3 • Turnamen & Kompetisi", modLabelEn: "Sprint 3 • Tournaments", title: "Daftar Ban List (User View)", titleEn: "Ban List Directory (User View)", file: "24. ban list dari user view.png", desc: "Tampilan daftar pemain atau mantan pro player yang terkena pembatasan (ban list) untuk menjaga keadilan kompetisi sesuai regulasi turnamen.", descEn: "Public list of restricted players or former pro players (ban list) maintained to ensure fair competition under tournament regulations." },
  { num: 25, mod: "modul4", modLabel: "Sprint 4 • Administrator", modLabelEn: "Sprint 4 • Administrator", title: "Admin Command Center", titleEn: "Admin Command Center", file: "25. admin settings public.png", desc: "Halaman Command Center (Overview) khusus admin yang menampilkan ringkasan statistik pengguna, grafik pertumbuhan registrasi, distribusi konten, dan aktivitas terbaru.", descEn: "Admin Command Center overview displaying user statistics summaries, registration growth charts, content distribution, and recent activities." },
  { num: 26, mod: "modul4", modLabel: "Sprint 4 • Administrator", modLabelEn: "Sprint 4 • Administrator", title: "Verifikasi Akun & Player", titleEn: "Account & Player Verification", file: "26. verifikasi akun.png", desc: "Panel admin untuk meninjau antrian pengguna baru maupun verifikasi akun game, dengan opsi persetujuan atau penolakan.", descEn: "Admin panel for reviewing new user queues and game UID verification requests with approval or rejection actions." },
  { num: 27, mod: "modul4", modLabel: "Sprint 4 • Administrator", modLabelEn: "Sprint 4 • Administrator", title: "Manajemen Portal Berita", titleEn: "News Portal Management", file: "27. berita settings.png", desc: "Panel manajemen konten bagi admin untuk menambah, menyunting (menggunakan editor teks), dan menghapus artikel berita utama.", descEn: "Content management panel enabling admins to create, edit (with rich text editor), and delete main news articles." },
  { num: 28, mod: "modul4", modLabel: "Sprint 4 • Administrator", modLabelEn: "Sprint 4 • Administrator", title: "Manajemen Galeri Foto", titleEn: "Photo Gallery Management", file: "28. settings galeri.png", desc: "Panel manajemen galeri bagi admin untuk mengunggah foto baru, mengubah judul foto, maupun menghapus koleksi gambar di halaman galeri.", descEn: "Gallery management panel for admins to upload new photos, edit photo titles, or remove images from the public gallery." },
  { num: 29, mod: "modul4", modLabel: "Sprint 4 • Administrator", modLabelEn: "Sprint 4 • Administrator", title: "Manajemen Video YouTube", titleEn: "YouTube Video Management", file: "29. settings yt atau video.png", desc: "Panel manajemen video bagi admin untuk menambahkan tautan YouTube (otomatis dikonversi ke format embed), mengatur durasi, dan memperbarui daftar video.", descEn: "Video management panel for admins to add YouTube URLs (automatically converted to embed format), set durations, and update video listings." },
  { num: 30, mod: "modul4", modLabel: "Sprint 4 • Administrator", modLabelEn: "Sprint 4 • Administrator", title: "Manajemen Ekosistem Partner", titleEn: "Partner Ecosystem Management", file: "30. settings partners.png", desc: "Panel manajemen sponsorship bagi admin untuk menambahkan logo, nama brand, tautan situs web, dan deskripsi mitra kerja sama.", descEn: "Sponsorship management panel allowing admins to add partner logos, brand names, website URLs, and collaboration descriptions." },
  { num: 31, mod: "modul4", modLabel: "Sprint 4 • Administrator", modLabelEn: "Sprint 4 • Administrator", title: "Master Database User", titleEn: "User Master Database", file: "31. database user.png", desc: "Panel master data pengguna bagi admin untuk mencari, melihat detail lengkap, mengedit informasi akun, mengatur role, serta memodifikasi statistik menang/kalah.", descEn: "Master user database panel enabling admins to search, inspect full profiles, edit account details, assign roles, and adjust win/loss stats." },
  { num: 32, mod: "modul4", modLabel: "Sprint 4 • Administrator", modLabelEn: "Sprint 4 • Administrator", title: "Tournament Control Center", titleEn: "Tournament Control Center", file: "32. admin settings tournament.png", desc: "Halaman Tournament Control Center bagi admin yang menyajikan analitik jumlah turnamen, total peserta, grafik distribusi game, dan daftar turnamen terbaru.", descEn: "Tournament Control Center dashboard presenting tournament counts, total participants, game distribution charts, and latest events." },
  { num: 33, mod: "modul4", modLabel: "Sprint 4 • Administrator", modLabelEn: "Sprint 4 • Administrator", title: "Daftar & Manajemen Turnamen", titleEn: "Tournament List & Management", file: "33. list tournament.png", desc: "Panel manajemen turnamen bagi admin untuk mengelola daftar kompetisi per kategori game, mengatur jadwal pertandingan (day/stage), dan memverifikasi peserta.", descEn: "Tournament management panel to organize competitions by game title, configure match schedules (day/stage), and verify participants." },
  { num: 34, mod: "modul4", modLabel: "Sprint 4 • Administrator", modLabelEn: "Sprint 4 • Administrator", title: "Live Bracket Manager (Admin)", titleEn: "Live Bracket Manager (Admin)", file: "34. adminbracketset.png", desc: "Panel pengaturan bagan pertandingan bagi admin untuk membuat struktur bracket otomatis (Single Elimination/Swiss), menempatkan peserta, dan menetapkan pemenang.", descEn: "Admin bracket management panel to auto-generate match structures (Single Elimination/Swiss), seed participants, and record match winners." },
  { num: 35, mod: "modul4", modLabel: "Sprint 4 • Administrator", modLabelEn: "Sprint 4 • Administrator", title: "Setup Turnamen Baru", titleEn: "New Tournament Setup", file: "35. setup tournament baru.png", desc: "Formulir pembuatan turnamen baru oleh admin yang mencakup pengaturan judul, kategori game, format bracket, pembagian hadiah (Rookie/Semi-Pro), dan jadwal.", descEn: "New tournament creation form covering title, game category, bracket format, prizepool tiers (Rookie/Semi-Pro), and schedule setup." },
  { num: 36, mod: "modul4", modLabel: "Sprint 4 • Administrator", modLabelEn: "Sprint 4 • Administrator", title: "Notifikasi Dalam Website", titleEn: "In-App Website Notifications", file: "36. notifikasi dalam website.png", desc: "Fitur pusat pemberitahuan di dalam sistem yang menginformasikan pengguna terkait status verifikasi pendaftaran turnamen (diterima atau ditolak) oleh admin.", descEn: "In-system notification center informing users of their tournament registration verification status (approved or rejected) by admins." }
];

document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("screenshotsGrid");
  const ssCountBar = document.getElementById("ssCountBar");
  const filterBtns = document.querySelectorAll(".filter-btn");
  const searchInput = document.getElementById("ssSearchInput");

  let currentModule = "all";
  let currentKeyword = "";
  let filteredList = [...SCREENSHOTS_DATA];
  let activeLightboxIndex = 0;
  let lang = "id";

  const translations = {
    id: {
      page_title: "Hans Christian Arief • Portofolio Profesional 2026",
      nav_about: "Tentang",
      nav_edu: "Pendidikan & Keterampilan",
      nav_exp: "Pengalaman",
      nav_proj: "Proyek RRQ Arena",
      nav_approach: "Cara Kerja",
      nav_cert: "Sertifikat",
      nav_contact: "Kontak",

      // 01. Hero
      hero_status: "PORTOFOLIO PROFESIONAL • 2026 • TERBUKA UNTUK PELUANG KERJA",
      hero_eyebrow: "01 // PERKENALAN SINGKAT",
      hero_role: "Lulusan Sistem Informasi | Business Process, Data & Operations",
      hero_desc: "Lulusan S1 Sistem Informasi Universitas Sam Ratulangi dengan IPK 3,84/4,00. Memiliki pengalaman dalam kegiatan operasional perusahaan, pengolahan data transaksi, administrasi, serta perancangan sistem informasi. Tertarik memahami proses bisnis dan memanfaatkan data serta teknologi untuk mendukung pekerjaan yang lebih terstruktur.",
      chip_1: "Business Process & Systems",
      chip_2: "Data Processing & Administration",
      chip_3: "Operations & Workflow",
      hero_thread: "<strong>Tagline:</strong> Memahami Proses, Mengolah Data, Memanfaatkan Teknologi.",
      hero_btn_proj: "Lihat Proyek RRQ Arena",
      hero_btn_exp: "Pengalaman & Contoh Pekerjaan",
      fb_1: "UNSRAT • 2022–2026",
      fb_2: "Bersedia Relokasi",
      fb_3: "IPK 3,84 / 4,00",
      polaroid_loc: "Manado, Indonesia • S1 Sistem Informasi",
      mq_1: "• S1 Sistem Informasi UNSRAT (IPK 3,84/4,00)",
      mq_2: "• Business Process & Operations",
      mq_3: "• Excel (VLOOKUP, IF, SEARCH & Macro AI)",
      mq_4: "• Rekonsiliasi BKK & Arus Kas",
      mq_5: "• PPh 22, PPh 23, PPN & Coretax",
      mq_6: "• Stock Opname & Administrasi Gudang",
      mq_7: "• BPMN • DFD • ERD",
      mq_8: "• Black Box Testing (26/26 Skenario)",
      mq_9: "• Skor SUS 76,5 (Good)",

      // 02. Tentang Saya
      about_kicker: "02 // TENTANG SAYA",
      about_title: "Mengenal Cara Saya <span class=\"serif-highlight\">Belajar &amp; Bekerja</span>",
      about_tag: "Profil Ringkas",
      about_p1: "Saya merupakan lulusan <strong>S1 Sistem Informasi Universitas Sam Ratulangi</strong> dengan <strong>IPK 3,84/4,00</strong>. Saya memiliki pengalaman dalam kegiatan operasional gudang, administrasi akuntansi, serta pengolahan data transaksi menggunakan aplikasi perusahaan dan Microsoft Excel.",
      about_p2: "Melalui pengalaman kerja tersebut, saya mengenal beberapa proses operasional secara langsung, mulai dari pencatatan persediaan, pemeriksaan dokumen transaksi, pengolahan laporan, hingga penyiapan dan penginputan data administrasi perpajakan.",
      about_p3: "Dengan latar belakang Sistem Informasi, saya tertarik memahami bagaimana proses bisnis berjalan, mengidentifikasi kebutuhan, dan melihat bagaimana data serta teknologi dapat membantu pekerjaan menjadi lebih terstruktur. Saya ingin terus mengembangkan kemampuan dalam analisis bisnis, pengelolaan operasional, dan kolaborasi proyek.",
      kw_1: "Berorientasi Proses",
      kw_2: "Teliti & Terstruktur",
      kw_3: "Adaptif & Kolaboratif",
      about_rel_title: "Tiga Fokus Utama",
      about_rel_sub: "Pengalaman kerja dan akademik saya membangun fondasi praktis di tiga area berikut:",
      pillar_1_title: "01 — Business Process & Systems",
      pillar_1_desc: "Analisis kebutuhan, pemodelan proses, perancangan sistem informasi, dan pengujian fungsional.",
      pillar_2_title: "02 — Data Processing & Reconciliation",
      pillar_2_desc: "Pengolahan data Excel, pencocokan dokumen transaksi, penyusunan rekap, dan perapian laporan.",
      pillar_3_title: "03 — Operations & Administration",
      pillar_3_desc: "Administrasi gudang, persediaan, dokumen pembelian dan penjualan, serta administrasi perpajakan.",

      // 03. Pendidikan & Keterampilan
      edu_kicker: "03 // PENDIDIKAN & KETERAMPILAN",
      edu_title: "Fondasi Akademik &amp; <span class=\"serif-highlight\">Kemampuan Praktis</span>",
      edu_sub_intro: "Kompetensi dan perangkat kerja yang pernah saya gunakan dalam pengalaman operasional maupun proyek akademik.",
      edu_period: "PENDIDIKAN TINGGI • 2022 – 2026",
      edu_degree: "Universitas Sam Ratulangi — S1 Sistem Informasi",
      edu_faculty: "Manado, Sulawesi Utara • Fakultas MIPA",
      edu_thesis: "<strong>Tugas Akhir:</strong> Perancangan Website Sistem Informasi untuk RRQ Arena Manado Menggunakan Metodologi Agile.",
      gpa_label: "IPK AKHIR",
      gpa_max: "dari 4,00",
      sk_cat_1: "Business Process & Analysis",
      sk_1_1: "Analisis kebutuhan sistem",
      sk_1_2: "Pemodelan proses (BPMN)",
      sk_cat_2: "Data Processing & Excel",
      sk_2_2: "Pengolahan data PDF ke Excel",
      sk_2_3: "Pencocokan & rekonsiliasi data transaksi",
      sk_2_4: "Rekap pembelian & penjualan",
      sk_2_5: "Macro VBA berbantuan AI untuk pekerjaan berulang",
      sk_cat_3: "Operations & Administration",
      sk_3_1: "Administrasi gudang & persediaan",
      sk_3_2: "Pencatatan barang masuk & keluar",
      sk_3_4: "Dokumen PO, BKK & transaksi",
      sk_3_5: "PPh Pasal 22, PPh Pasal 23 & PPN",
      sk_3_6: "Input data pajak ke Coretax",
      sk_cat_4: "Information Systems & Technology",
      sk_4_1: "PHP Native (Dasar)",
      sk_4_2: "MySQL (Dasar)",
      sk_4_6: "Aplikasi internal perusahaan",
      sk_cat_5: "Project & System Testing",
      sk_5_4: "Penyusunan skenario pengujian",
      tools_label: "PERANGKAT KERJA",
      tools_list: "Microsoft Excel • Microsoft Office • Coretax • Draw.io • XAMPP • VS Code • Figma • Aplikasi Internal Perusahaan",
      skills_note: "Catatan tingkat keahlian: PHP Native dan MySQL digunakan pada tingkat dasar (proyek akademik). Macro VBA digunakan dengan bantuan AI sebagai alat bantu pekerjaan berulang.",

      // 04. Pengalaman Kerja
      exp_kicker: "04 // PENGALAMAN KERJA",
      exp_title: "Pengalaman Kerja di <span class=\"serif-highlight\">PT Bintang Mandiri Bersaudara</span>",
      exp_subtitle: "Tiga periode pengalaman dengan tanggung jawab bertahap, mulai dari operasional gudang dan administrasi akuntansi hingga pengolahan data transaksi serta administrasi perpajakan melalui Coretax.",
      exp1_period: "Februari 2025 – September 2026",
      exp1_mode: "Part-time / Remote",
      exp1_desc: "Mendukung pengolahan data transaksi pembelian dan penjualan serta pekerjaan administrasi perpajakan menggunakan aplikasi internal perusahaan, Microsoft Excel, dan Coretax.",
      exp1_b1: "Mengolah laporan pembelian dan penjualan dari aplikasi internal perusahaan (KSoft) ke Microsoft Excel, termasuk merapikan data dari laporan PDF Summary (SUM) dan Detail (DET).",
      exp1_b2: "Menelusuri dan mencocokkan nomor Bukti Kas Keluar (BKK) dengan catatan arus kas untuk mengidentifikasi transaksi yang telah dibayarkan sebagai dasar penyiapan data PPh Pasal 23.",
      exp1_b3: "Menggunakan rumus Excel seperti VLOOKUP, IF, dan SEARCH untuk mencocokkan informasi mitra, mengisi referensi, menggabungkan deskripsi item, serta mengelompokkan data barang.",
      exp1_b4: "Memanfaatkan macro VBA berbantuan AI untuk membantu pekerjaan pengolahan data berulang, seperti pencarian data, pengelompokan dan penjumlahan, serta pengisian sel kosong.",
      exp1_b5: "Menyiapkan, menyesuaikan, dan menginput data administrasi perpajakan PPh Pasal 22, PPh Pasal 23, dan PPN ke Coretax berdasarkan data transaksi dan dokumen perusahaan.",
      exp2_period: "Agustus 2024 – Januari 2025",
      exp2_mode: "Magang Mandiri",
      exp2_desc: "Membantu pekerjaan administrasi akuntansi melalui pencatatan dokumen transaksi, rekapitulasi pembelian, dan pengolahan data harga barang.",
      exp2_b1: "Memindahkan data kasbon dan dokumen transaksi dari berkas fisik ke template Microsoft Excel perusahaan.",
      exp2_b2: "Menyusun rekap harga pembelian berdasarkan barang dan supplier dari dokumen transaksi.",
      exp2_b3: "Mengolah rekap kuantitas dan nominal pembelian, termasuk perbandingan harga tertinggi, terendah, dan rata-rata per item.",
      exp3_period: "Agustus 2022 – Agustus 2023",
      exp3_mode: "Full-time",
      exp3_role: "Admin Gudang",
      exp3_desc: "Mendukung kegiatan operasional gudang, khususnya administrasi persediaan, pemrosesan permintaan barang, dan pencatatan pengeluaran melalui aplikasi internal perusahaan.",
      exp3_b1: "Memproses permintaan barang dari unit terkait berdasarkan nota pengambilan dan memeriksa ketersediaan stok melalui aplikasi gudang.",
      exp3_b2: "Mencatat barang keluar melalui aplikasi internal dan menyiapkan bukti pengeluaran untuk ditandatangani penerima.",
      exp3_b3: "Membantu pemeriksaan barang masuk dan melakukan stock opname untuk mencocokkan jumlah stok fisik dengan catatan sistem.",
      exp3_b4: "Mengolah laporan pengeluaran barang harian dari format PDF ke Microsoft Excel agar data lebih terstruktur dan mudah diperiksa.",
      exp3_note: "<strong>Catatan Operasional:</strong> Ketepatan pencatatan barang membantu menjaga kesesuaian antara stok fisik dan catatan pada aplikasi, sehingga pemeriksaan persediaan dan stock opname menjadi bagian penting dalam kegiatan operasional gudang.",

      // 05. Contoh Pekerjaan & Data Simulasi
      wf_kicker: "05 // CONTOH ALUR KERJA & DATA SIMULASI",
      wf_title: "Contoh Pengolahan Data dalam Pekerjaan Administrasi",
      wf_intro: "Berikut beberapa contoh alur pekerjaan yang pernah saya lakukan dalam pengolahan data transaksi, pencocokan dokumen, administrasi perpajakan, dan pengelolaan persediaan. Data yang ditampilkan merupakan data simulasi untuk menjaga kerahasiaan informasi perusahaan.",
      wf_tab1: "1. Pencocokan BKK & Arus Kas",
      wf_tab2: "2. Pembelian & Penjualan",
      wf_tab3: "3. Rekap Harga & Kasbon",
      wf_tab4: "4. Stok & Pengeluaran Gudang",
      wf_disclaimer: "Seluruh nama, nomor referensi, nilai transaksi, dan perhitungan pada tabel merupakan data simulasi untuk menggambarkan alur pekerjaan, bukan dokumen transaksi sebenarnya. Angka dan tarif pajak hanya digunakan sebagai ilustrasi dan bukan merupakan acuan atau panduan perhitungan pajak. Penerapan tarif sebenarnya mengikuti jenis transaksi dan ketentuan perpajakan yang berlaku.",

      // Tab 1
      wf1_s1_t: "Memilah Data BKK",
      wf1_s1_d: "Mengidentifikasi transaksi pada Bukti Kas Keluar (BKK) yang berkaitan dengan potongan PPh Pasal 23.",
      wf1_s2_t: "Menelusuri Arus Kas",
      wf1_s2_d: "Menggunakan macro VBA berbantuan AI untuk mencari kata kunci potongan PPh 23 pada beberapa sheet Arus Kas harian.",
      wf1_s3_t: "Mencocokkan Nomor BKK",
      wf1_s3_d: "Membandingkan nomor referensi BKK dengan catatan Arus Kas untuk mengidentifikasi transaksi yang telah dibayarkan.",
      wf1_s4_t: "Format Input Coretax",
      wf1_s4_d: "Mencocokkan informasi NPWP dan ID TKU melalui VLOOKUP, melengkapi data transaksi, serta menyesuaikannya dengan format administrasi yang digunakan untuk input ke Coretax.",
      k1_l1: "BKK Diperiksa",
      k1_v1: "5 Transaksi",
      k1_l2: "Cocok / Siap Coretax",
      k1_v2: "4 Transaksi (Rp83.050.000 DPP)",
      k1_l3: "Belum di Arus Kas",
      k1_v3: "1 Transaksi (Ditahan)",
      wf1_file: "Ilustrasi: Rekonsiliasi_PPh23_BKK_ArusKas.xlsx (Pratinjau Data Fiktif)",
      wf1_badge: "Pencocokan BKK & Arus Kas",
      wf1_fx: "=IF(ISNA(VLOOKUP(A2; ArusKas!A:F; 1; 0)); \"Belum di Arus Kas\"; \"Siap Coretax\")  •  Macro AI: CariNamaKolomGdanSalinKeSheetBaru()",
      t1_h1: "No. BKK (Dummy)",
      t1_h2: "Dok • BKK • Arus Kas",
      t1_h3: "Mitra & Jasa (Contoh)",
      t1_h4: "Kode Objek",
      t1_h5: "NPWP / ID TKU (Dummy)",
      t1_h6: "DPP (Rp)",
      t1_h7: "PPh 23 (2%)*",
      t1_h8: "Net Bayar (Rp)",
      t1_h9: "Status Rekonsiliasi",
      t1_r1_sub: "Jasa pengelolaan",
      t1_r2_sub: "Jasa perawatan",
      t1_r3_sub: "Jasa ekspedisi",
      t1_r4_sub: "Jasa teknik",
      t1_r5_sub: "Jasa perbaikan",
      t1_ok: "✓ Siap Coretax",
      t1_wait: "◷ Belum di Arus Kas",
      t1_sub_ok: "Subtotal Siap Input Coretax (4 BKK Ditemukan di Arus Kas)",
      t1_sub_ok_tag: "Diproses",
      t1_sub_all: "Total Seluruh BKK Diperiksa (5 Transaksi)",
      t1_sub_all_tag: "Rekap Awal",
      wf1_note: "*Tarif ilustrasi. Transaksi #5 sengaja ditahan dari input Coretax karena nomor BKK-nya belum muncul pada catatan arus kas harian (belum terverifikasi bayar).",

      // Tab 2
      wf2_s1_t: "Mengolah Laporan PDF",
      wf2_s1_d: "Mengolah laporan Summary (SUM) dan Detail (DET) dari aplikasi KSoft yang diekspor dalam format PDF ke Excel.",
      wf2_s2_t: "Merapikan Data Transaksi",
      wf2_s2_d: "Menghapus baris kosong dan header halaman berulang, serta menggabungkan deskripsi item yang terpisah menjadi satu baris utuh.",
      wf2_s3_t: "Mencocokkan & Mengelompokkan",
      wf2_s3_d: "Menggunakan VLOOKUP, IF, SEARCH, serta macro VBA berbantuan AI untuk mengambil nama mitra, kode Fresh/Frozen, dan subtotal per referensi.",
      wf2_s4_t: "Rekap & Input Coretax",
      wf2_s4_d: "Mengaitkan data pembelian dengan nomor PO, menyusun rekap penjualan, dan menyiapkan serta menginput data administrasi perpajakan sesuai template dan alur kerja perusahaan.",
      wf2a_file: "Ilustrasi A: Rekap_Pembelian_dan_PPh22_PO.xlsx (Data Fiktif)",
      wf2a_badge: "Pembelian & Tautan PO",
      wf2a_fx: "=VLOOKUP(RefNota; DataPO!A:D; 2; 0)  •  Pencocokan Nomor PO ke Template PPh Pasal 22 / Coretax",
      t2a_h1: "No. PO / Nota (Dummy)",
      t2a_h2: "Tgl Dokumen",
      t2a_h3: "Nama Mitra (Contoh)",
      t2a_h4: "Kode Objek",
      t2a_h5: "DPP (Rp)",
      t2a_h6: "PPh 22 (0,25%)*",
      t2a_h7: "Total Bersih (Rp)",
      t2a_h8: "Status",
      t2a_ok: "✓ PO cocok • Siap Coretax",
      t2a_total: "Total Rekap Pembelian (3 Transaksi Simulasi)",
      t2a_total_tag: "Terkait PO",
      wf2b_file: "Ilustrasi B: Rekap_Penjualan_SUM_DET_dan_PPN.xlsx (Data Fiktif)",
      wf2b_badge: "DET → SUM & Rekonsiliasi",
      wf2b_fx: "=IF(ISNUMBER(SEARCH(\"FRESH\";E2));\"030200\";IF(ISNUMBER(SEARCH(\"FROZEN\";E2));\"030300\";\"\"))  •  Gabung 2 baris PDF: =IF(U2<>\"\";Q2&\" \"&Q3;\"\")",
      t2b_h1: "No. Invoice (Dummy)",
      t2b_h2: "Pembeli (Contoh)",
      t2b_h3: "Kode Item",
      t2b_h4: "Deskripsi Item (Gabungan DET)",
      t2b_h5: "Qty (Kg)",
      t2b_h6: "Harga (Rp)",
      t2b_h7: "Total / DPP (Rp)",
      t2b_h8: "DPP Nilai Lain (11/12)*",
      t2b_h9: "PPN 12%*",
      t2b_r1_item: "Produk Laut Fresh Grade A (1.00–1.79)",
      t2b_r2_item: "Produk Laut Fresh Grade A (1.80–Up)",
      t2b_r3_item: "Produk Laut Frozen Grade B (Pack)",
      t2b_total: "Total DET (3 Baris / 2 Invoice)",
      wf2b_note: "✓ Cek rekonsiliasi SUM vs DET: Subtotal INV-260901-IX (Rp144.000.000) + INV-260904-IX (Rp66.000.000) = Rp210.000.000 (Selisih Rp0). *Tarif hanya ilustrasi tampilan template kerja.",

      // Tab 3
      wf3_s1_t: "Berkas Kasbon & Nota",
      wf3_s1_d: "Memindahkan bukti kasbon dan dokumen transaksi fisik ke template Excel serta menyamakan satuan antarbulan dengan VLOOKUP.",
      wf3_s2_t: "Rekap Harga Multi-Supplier",
      wf3_s2_d: "Menyusun riwayat harga beli per item dari beberapa toko/supplier agar perbandingan harga terlihat jelas.",
      wf3_s3_t: "Ringkasan Rata-Rata, Min & Max",
      wf3_s3_d: "Mengolah total kuantitas, nominal pembelian, harga rata-rata, terendah, tertinggi, serta selisih harga (%).",
      k3_l1: "Rata-Rata (Perlengkapan A)",
      k3_l2: "Harga Terendah (Toko C)",
      k3_l3: "Harga Tertinggi (Toko B)",
      k3_l4: "Rentang Selisih Harga",
      wf3a_file: "Ilustrasi A: Perbandingan_Harga_Perlengkapan_A.xlsx (Data Fiktif)",
      wf3a_badge: "1 Barang • 3 Supplier",
      t3a_h1: "Barang (Contoh)",
      t3a_h2: "Supplier (Contoh)",
      t3a_h3: "Qty",
      t3a_h4: "Harga Satuan (Rp)",
      t3a_h5: "Subtotal (Rp)",
      t3a_h6: "Indikator Harga",
      t3a_mid: "Menengah",
      t3a_max: "↑ Tertinggi",
      t3a_min: "↓ Terendah",
      t3a_res: "Hasil Rekap (Rata-Rata Rp10.166,67)",
      t3a_diff: "Selisih Rp1.500",
      wf3b_file: "Ilustrasi B: Rekap_Pembelian_dan_Fluktuasi_Harga.xlsx (Data Fiktif)",
      wf3b_badge: "Rekap 4 Item Simulasi",
      t3b_h1: "Kode",
      t3b_h2: "Nama Barang (Contoh)",
      t3b_h3: "Kategori",
      t3b_h4: "Freq",
      t3b_h5: "Total Qty",
      t3b_h6: "Total Nominal (Rp)",
      t3b_h7: "Rata-Rata (Rp)",
      t3b_h8: "Min – Max (Rp)",
      t3b_h9: "Spread",
      t3b_c1: "Perlengkapan",
      t3b_c2: "Suku Cadang",
      t3b_c3: "Konsumsi",
      t3b_c4: "Kebersihan",
      t3b_total: "Total Nilai Pembelian (4 Item Simulasi)",
      t3b_total_note: "Membantu identifikasi supplier paling efisien",

      // Tab 4
      wf4_s1_t: "Nota Permintaan",
      wf4_s1_d: "Menerima dan memeriksa permintaan barang dari unit terkait berdasarkan nota pengambilan.",
      wf4_s2_t: "Pemeriksaan Stok",
      wf4_s2_d: "Memeriksa ketersediaan stok barang melalui aplikasi gudang sebelum pengeluaran diproses.",
      wf4_s3_t: "Stock Opname",
      wf4_s3_d: "Mencocokkan jumlah stok fisik di gudang dengan catatan pada sistem internal.",
      wf4_s4_t: "Rekap Pengeluaran",
      wf4_s4_d: "Merapikan laporan pengeluaran harian dari format PDF ke Microsoft Excel agar mudah diperiksa.",
      wf4_file: "Ilustrasi: Kontrol_Stok_dan_Pengeluaran_Gudang.xlsx (Data Fiktif)",
      wf4_badge: "Pencocokan Stok & Opname",
      wf4_fx: "Stok Aplikasi = Stok Awal + Masuk - Keluar  •  Selisih = Stok Fisik - Stok Aplikasi",
      t4_h1: "Kode Barang",
      t4_h2: "Nama Item (Contoh)",
      t4_h3: "Stok Awal",
      t4_h4: "Masuk",
      t4_h5: "Keluar",
      t4_h6: "Stok Aplikasi",
      t4_h7: "Stok Fisik",
      t4_h8: "Selisih",
      t4_h9: "Hasil Pemeriksaan",
      t4_ok: "✓ Sesuai",
      t4_chk: "◷ Cek nota susulan",
      wf4_note: "Selisih pada BRG-121 (-2 Psg) menggambarkan proses tindak lanjut stock opname: memeriksa ulang nota pengambilan fisik yang belum terinput sebelum dilakukan penyesuaian stok.",

      // 06. Proyek RRQ Arena
      proj_kicker: "06 // PROYEK UTAMA TUGAS AKHIR",
      proj_title: "Website Sistem Informasi <span class=\"serif-highlight\">RRQ Arena Manado</span>",
      proj_subtitle: "Perancangan website informasi dan pengelolaan turnamen RRQ Arena Manado menggunakan metodologi <strong>Agile Scrum</strong>. Proyek dikerjakan oleh tim dua orang pada periode 2025–2026, dengan pengembangan dan pengujian pada lingkungan lokal (localhost).",
      tech_php: "PHP Native (Dasar, implementasi berbantuan AI)",
      tech_mysql: "MySQL (Dasar)",
      proj_bg_title: "Latar Belakang & Peran Saya",
      proj_bg_p1: "Sebelum perancangan sistem, penyampaian informasi dan pendaftaran turnamen RRQ Arena Manado dilakukan melalui beberapa platform, seperti media sosial dan formulir daring. Proyek ini bertujuan merancang website yang mengintegrasikan informasi, data pemain, pendaftaran, dan pengelolaan turnamen dalam satu sistem.",
      proj_bg_p2: "<strong>Peran &amp; Kontribusi:</strong> Dalam tim yang terdiri dari dua orang, saya terlibat dalam identifikasi kebutuhan, diskusi dengan pihak RRQ Arena Manado, pemahaman alur penyelenggaraan turnamen, perancangan alur sistem dan database, serta penyusunan kebutuhan fitur. Saya turut mengarahkan implementasi fitur berdasarkan rancangan sistem dengan memanfaatkan AI sebagai alat bantu, serta melakukan pengujian fungsional. Rekan satu tim berfokus pada perancangan UI/UX.",
      met_1_t: "Black Box Testing",
      met_1: "Skenario pengujian berhasil",
      met_2_t: "Skor SUS",
      met_2: "15 responden • Good",
      met_3_t: "Sprint Scrum",
      met_3: "4 Sprint Pengembangan Menggunakan Agile Scrum",
      met_4_t: "Tampilan Didokumentasikan",
      met_4: "Dokumentasi antarmuka sistem",
      mod1_t: "Modul Publikasi",
      mod1_d: "Homepage, About, News & News Detail, Gallery, Video, Partners, Contact, serta navigasi Divisions Portal.",
      mod2_t: "Autentikasi & Profil",
      mod2_d: "Authentication System, Profile Management, verifikasi email OTP, verifikasi UID game, serta reset kata sandi.",
      mod3_t: "Turnamen & Kompetisi",
      mod3_d: "Registrasi tim & solo, manajemen turnamen, jadwal, sistem bracket, notifikasi, serta leaderboard.",
      mod4_t: "Administrator & Finalisasi",
      mod4_d: "Dashboard Administrator, Content & Settings Management, integrasi modul, serta penyempurnaan sistem.",
      flt_all: "Semua Halaman (36)",
      flt_m1: "Sprint 1 • Publikasi (1–8)",
      flt_m2: "Sprint 2 • Autentikasi & Profil (9–17)",
      flt_m3: "Sprint 3 • Turnamen & Kompetisi (18–24)",
      flt_m4: "Sprint 4 • Administrator (25–36)",
      search_ph: "Cari nama halaman atau fitur (misal: bracket, OTP, admin)...",
      zoom_hint: "Perbesar",

      // 07. Pendekatan Kerja
      app_kicker: "07 // CARA BERPIKIR & PENDEKATAN KERJA",
      app_title: "Pendekatan Saya <span class=\"serif-highlight\">dalam Bekerja</span>",
      app_p1: "Saya percaya bahwa setiap pekerjaan memiliki proses dan kebutuhan yang perlu dipahami. Ketika menghadapi tanggung jawab baru, saya berusaha mempelajari alur kerja, memahami informasi yang dibutuhkan, serta memastikan pekerjaan dilakukan secara terstruktur dan sesuai kebutuhan tim.",
      app_p2: "Saya terbuka terhadap arahan, masukan, dan kolaborasi. Saya senang mempelajari hal baru melalui praktik langsung, pengalaman, dan kerja sama dengan orang lain untuk terus meningkatkan kemampuan serta kualitas pekerjaan.",
      app_c1_t: "Memahami Proses Sebelum Bertindak",
      app_c1_d: "Mempelajari alur dokumen, kebutuhan, dan aturan kerja sebelum melaksanakan tugas.",
      app_c2_t: "Terbuka untuk Belajar",
      app_c2_d: "Bersedia mempelajari perangkat, sistem, dan tanggung jawab baru melalui arahan serta praktik langsung.",
      app_c3_t: "Teliti & Terstruktur",
      app_c3_d: "Membiasakan pemeriksaan ulang data dan dokumen agar hasil pekerjaan lebih akurat, rapi, dan mudah ditelusuri.",

      // 08. Sertifikat & Kontak
      cert_kicker: "08 // SERTIFIKAT & DOKUMEN PENDUKUNG",
      cert_title: "Pelatihan &amp; <span class=\"serif-highlight\">Pendidikan</span>",
      cert_toefl_badge: "TOEFL • 2026",
      cert_toefl_tag: "2026",
      cert_toefl_title: "TOEFL Prediction Test (Skor 470)",
      cert_degree_title: "S1 Sistem Informasi (IPK 3,84/4,00)",
      cnt_kicker: "08 // KONTAK & PENUTUP",
      cnt_title: "Mari Terhubung &amp; <span class=\"serif-highlight\">Berdiskusi</span>",
      cnt_sub: "Saya terbuka untuk kesempatan profesional, baik posisi penuh waktu, kontrak, maupun magang yang relevan. Saya siap belajar, beradaptasi, dan berkontribusi dalam lingkungan kerja yang memberikan kesempatan untuk berkembang.",
      cnt_relocate: "Manado, Indonesia • Bersedia Relokasi",
      cnt_email_lbl: "Email Profesional",
      cnt_wa_lbl: "WhatsApp / Telepon",
      cnt_copy_lbl: "Salin Alamat Email",
      cnt_copy_btn: "Klik untuk Salin",
      closing_quote: "Memahami proses, mengolah data secara terstruktur, dan memanfaatkan teknologi untuk memberikan kontribusi terbaik bagi tim.",
      closing_copy: "© 2026 <strong>Hans Christian Arief</strong> • Portofolio Profesional",
      back_top: "↑ Kembali ke Atas",
      lb_close: "Tutup"
    },

    en: {
      page_title: "Hans Christian Arief • Professional Portfolio 2026",
      nav_about: "About",
      nav_edu: "Education & Skills",
      nav_exp: "Experience",
      nav_proj: "RRQ Arena Project",
      nav_approach: "Work Approach",
      nav_cert: "Certificates",
      nav_contact: "Contact",

      // 01. Hero
      hero_status: "PROFESSIONAL PORTFOLIO • 2026 • OPEN TO WORK",
      hero_eyebrow: "01 // BRIEF INTRODUCTION",
      hero_role: "Information Systems Graduate | Business Process, Data & Operations",
      hero_desc: "Bachelor of Information Systems graduate from Sam Ratulangi University with a GPA of 3.84/4.00. Experienced in company operations, transaction data processing, administration, and information system design. Interested in understanding business processes and leveraging data and technology to support more structured workflows.",
      chip_1: "Business Process & Systems",
      chip_2: "Data Processing & Administration",
      chip_3: "Operations & Workflow",
      hero_thread: "<strong>Tagline:</strong> Understanding Processes, Processing Data, Leveraging Technology.",
      hero_btn_proj: "View RRQ Arena Project",
      hero_btn_exp: "Experience & Work Samples",
      fb_1: "UNSRAT • 2022–2026",
      fb_2: "Open to Relocate",
      fb_3: "GPA 3.84 / 4.00",
      polaroid_loc: "Manado, Indonesia • B.S. Information Systems",
      mq_1: "• B.S. Information Systems UNSRAT (GPA 3.84/4.00)",
      mq_2: "• Business Process & Operations",
      mq_3: "• Excel (VLOOKUP, IF, SEARCH & AI Macros)",
      mq_4: "• BKK & Cash Flow Reconciliation",
      mq_5: "• PPh 22, PPh 23, VAT & Coretax",
      mq_6: "• Stock Opname & Warehouse Admin",
      mq_7: "• BPMN • DFD • ERD",
      mq_8: "• Black Box Testing (26/26 Scenarios)",
      mq_9: "• SUS Score 76.5 (Good)",

      // 02. About
      about_kicker: "02 // ABOUT ME",
      about_title: "How I <span class=\"serif-highlight\">Learn &amp; Work</span>",
      about_tag: "Brief Profile",
      about_p1: "I am a <strong>Bachelor of Information Systems graduate from Sam Ratulangi University</strong> with a <strong>GPA of 3.84/4.00</strong>. I have hands-on experience in warehouse operations, accounting administration, and transaction data processing using internal company applications and Microsoft Excel.",
      about_p2: "Through these roles, I gained direct exposure to operational workflows—from inventory recording, transaction document verification, and report processing to preparing and entering tax administration data.",
      about_p3: "With an Information Systems background, I am interested in understanding how business processes run, identifying requirements, and exploring how data and technology can make workflows more structured. I aim to keep growing in business analysis, operations management, and project collaboration.",
      kw_1: "Process-Oriented",
      kw_2: "Detail-Oriented & Structured",
      kw_3: "Adaptable & Collaborative",
      about_rel_title: "Three Core Focus Areas",
      about_rel_sub: "My work and academic background built practical foundations across three areas:",
      pillar_1_title: "01 — Business Process & Systems",
      pillar_1_desc: "Requirements analysis, process modeling, information system design, and functional testing.",
      pillar_2_title: "02 — Data Processing & Reconciliation",
      pillar_2_desc: "Excel data processing, transaction document matching, summary compilation, and report structuring.",
      pillar_3_title: "03 — Operations & Administration",
      pillar_3_desc: "Warehouse administration, inventory control, purchasing & sales documents, and tax administration.",

      // 03. Education & Skills
      edu_kicker: "03 // EDUCATION & SKILLS",
      edu_title: "Academic Foundation &amp; <span class=\"serif-highlight\">Practical Skills</span>",
      edu_sub_intro: "Competencies and tools applied across operational roles and academic projects.",
      edu_period: "HIGHER EDUCATION • 2022 – 2026",
      edu_degree: "Sam Ratulangi University — B.S. Information Systems",
      edu_faculty: "Manado, North Sulawesi • Faculty of Mathematics and Natural Sciences (FMIPA)",
      edu_thesis: "<strong>Undergraduate Thesis:</strong> Design of an Information System Website for RRQ Arena Manado Using Agile Methodology.",
      gpa_label: "FINAL GPA",
      gpa_max: "out of 4.00",
      sk_cat_1: "Business Process & Analysis",
      sk_1_1: "System requirements analysis",
      sk_1_2: "Process modeling (BPMN)",
      sk_cat_2: "Data Processing & Excel",
      sk_2_2: "PDF-to-Excel data processing",
      sk_2_3: "Transaction data matching & reconciliation",
      sk_2_4: "Purchase & sales recaps",
      sk_2_5: "AI-assisted VBA macros for repetitive tasks",
      sk_cat_3: "Operations & Administration",
      sk_3_1: "Warehouse & inventory administration",
      sk_3_2: "Inbound & outbound goods logging",
      sk_3_4: "PO, BKK & transaction documents",
      sk_3_5: "PPh 22, PPh 23 & VAT (PPN) admin",
      sk_3_6: "Tax data entry into Coretax",
      sk_cat_4: "Information Systems & Technology",
      sk_4_1: "PHP Native (Basic)",
      sk_4_2: "MySQL (Basic)",
      sk_4_6: "Internal company applications",
      sk_cat_5: "Project & System Testing",
      sk_5_4: "Test scenario design",
      tools_label: "TOOLS & PLATFORMS",
      tools_list: "Microsoft Excel • Microsoft Office • Coretax • Draw.io • XAMPP • VS Code • Figma • Internal Company Applications",
      skills_note: "Skill level note: PHP Native and MySQL are at a foundational level (academic project). VBA macros are used with AI assistance as practical aids for repetitive data tasks.",

      // 04. Work Experience
      exp_kicker: "04 // WORK EXPERIENCE",
      exp_title: "Work Experience at <span class=\"serif-highlight\">PT Bintang Mandiri Bersaudara</span>",
      exp_subtitle: "Three progressive roles spanning warehouse operations and accounting administration to transaction data processing and Coretax tax administration.",
      exp1_period: "February 2025 – September 2026",
      exp1_mode: "Part-time / Remote",
      exp1_desc: "Supported purchase and sales transaction data processing and tax administration using internal company software, Microsoft Excel, and Coretax.",
      exp1_b1: "Processed purchase and sales reports from the internal application (KSoft) into Microsoft Excel, including cleaning Summary (SUM) and Detail (DET) PDF reports.",
      exp1_b2: "Traced and matched Cash Disbursement Voucher (BKK) numbers against cash flow logs to identify paid transactions as the basis for PPh Article 23 data preparation.",
      exp1_b3: "Applied Excel formulas such as VLOOKUP, IF, and SEARCH to match partner details, populate reference fields, merge item descriptions, and classify product records.",
      exp1_b4: "Utilized AI-assisted VBA macros to accelerate repetitive data processing tasks such as keyword lookups, grouping and subtotals, and filling blank cells.",
      exp1_b5: "Prepared, formatted, and entered tax administration data for PPh Article 22, PPh Article 23, and VAT (PPN) into Coretax based on transaction data and company records.",
      exp2_period: "August 2024 – January 2025",
      exp2_mode: "Independent Internship",
      exp2_desc: "Assisted accounting administration through transaction document entry, purchase recapitulation, and item price data processing.",
      exp2_b1: "Transferred cash advance slips (kasbon) and transaction records from physical files into standardized company Excel templates.",
      exp2_b2: "Compiled purchase price recaps organized by item and supplier from transaction documents.",
      exp2_b3: "Processed purchase quantities and total values, including highest, lowest, and average price comparisons per item.",
      exp3_period: "August 2022 – August 2023",
      exp3_mode: "Full-time",
      exp3_role: "Warehouse Admin",
      exp3_desc: "Supported warehouse operations, particularly inventory administration, material request fulfillment, and outbound goods logging via the internal application.",
      exp3_b1: "Processed material requests from related units based on picking slips and verified stock availability in the warehouse application.",
      exp3_b2: "Logged outbound items in the internal system and prepared issuance slips for recipient sign-off.",
      exp3_b3: "Assisted inbound goods checks and performed stock opname to reconcile physical inventory counts against system records.",
      exp3_b4: "Converted daily outbound goods reports from PDF to Microsoft Excel so data remained structured and easier to audit.",
      exp3_note: "<strong>Operational Note:</strong> Accurate goods logging helps maintain alignment between physical stock and application records, making inventory checks and stock opname vital in warehouse operations.",

      // 05. Workflow Samples
      wf_kicker: "05 // WORKFLOW EXAMPLES & SIMULATION DATA",
      wf_title: "Examples of Data Processing in Administrative Work",
      wf_intro: "Below are sample workflows from my experience in transaction data processing, document reconciliation, tax administration, and inventory control. All figures are simulated to protect company confidentiality.",
      wf_tab1: "1. BKK & Cash Flow Matching",
      wf_tab2: "2. Purchases & Sales",
      wf_tab3: "3. Price & Cash Advance Recap",
      wf_tab4: "4. Warehouse Stock & Outbound",
      wf_disclaimer: "All names, reference numbers, transaction values, and calculations in these tables are simulated data illustrating real workflows, not actual transaction documents. Tax rates and figures are illustrative only and not tax calculation guidelines. Actual rates depend on transaction types and applicable tax regulations.",

      // Tab 1
      wf1_s1_t: "Filter BKK Records",
      wf1_s1_d: "Identify Cash Disbursement Voucher (BKK) transactions involving PPh Article 23 withholdings.",
      wf1_s2_t: "Trace Cash Flow Logs",
      wf1_s2_d: "Use AI-assisted VBA macros to search PPh 23 withholding keywords across multiple daily Cash Flow sheets.",
      wf1_s3_t: "Match BKK Numbers",
      wf1_s3_d: "Compare BKK reference numbers against Cash Flow entries to identify paid transactions.",
      wf1_s4_t: "Coretax Input Formatting",
      wf1_s4_d: "Match NPWP and ID TKU details via VLOOKUP, complete transaction fields, and format records for Coretax data entry.",
      k1_l1: "BKK Checked",
      k1_v1: "5 Transactions",
      k1_l2: "Matched / Ready for Coretax",
      k1_v2: "4 Transactions (Rp83,050,000 Base)",
      k1_l3: "Pending in Cash Flow",
      k1_v3: "1 Transaction (Held)",
      wf1_file: "Illustration: PPh23_BKK_CashFlow_Reconciliation.xlsx (Dummy Preview)",
      wf1_badge: "BKK & Cash Flow Matching",
      wf1_fx: "=IF(ISNA(VLOOKUP(A2; CashFlow!A:F; 1; 0)); \"Not in Cash Flow\"; \"Coretax Ready\")  •  AI Macro: CariNamaKolomGdanSalinKeSheetBaru()",
      t1_h1: "BKK No. (Dummy)",
      t1_h2: "Doc • BKK • Cash Flow",
      t1_h3: "Partner & Service (Sample)",
      t1_h4: "Object Code",
      t1_h5: "NPWP / ID TKU (Dummy)",
      t1_h6: "Tax Base (Rp)",
      t1_h7: "PPh 23 (2%)*",
      t1_h8: "Net Paid (Rp)",
      t1_h9: "Match Status",
      t1_r1_sub: "Management service",
      t1_r2_sub: "Maintenance service",
      t1_r3_sub: "Freight service",
      t1_r4_sub: "Technical service",
      t1_r5_sub: "Repair service",
      t1_ok: "✓ Coretax Ready",
      t1_wait: "◷ Not in Cash Flow",
      t1_sub_ok: "Subtotal Ready for Coretax (4 BKK Matched in Cash Flow)",
      t1_sub_ok_tag: "Processed",
      t1_sub_all: "Total All BKK Reviewed (5 Transactions)",
      t1_sub_all_tag: "Initial Recap",
      wf1_note: "*Illustrative rate. Transaction #5 is intentionally held from Coretax entry because its BKK number does not yet appear in the daily cash flow log (payment unconfirmed).",

      // Tab 2
      wf2_s1_t: "Process PDF Reports",
      wf2_s1_d: "Convert Summary (SUM) and Detail (DET) reports exported as PDFs from KSoft into Excel.",
      wf2_s2_t: "Clean Transaction Data",
      wf2_s2_d: "Remove blank rows and repeating page headers, and merge split item descriptions into single clean rows.",
      wf2_s3_t: "Match & Classify",
      wf2_s3_d: "Use VLOOKUP, IF, SEARCH, and AI-assisted VBA macros to pull partner names, Fresh/Frozen codes, and reference subtotals.",
      wf2_s4_t: "Recap & Coretax Entry",
      wf2_s4_d: "Link purchases with PO numbers, compile sales summaries, and prepare and enter tax administration records into Coretax per company templates.",
      wf2a_file: "Illustration A: Purchases_and_PPh22_PO_Recap.xlsx (Dummy Data)",
      wf2a_badge: "Purchases & PO Linking",
      wf2a_fx: "=VLOOKUP(NoteRef; POData!A:D; 2; 0)  •  Linking PO Numbers to PPh Article 22 / Coretax Template",
      t2a_h1: "PO / Receipt No. (Dummy)",
      t2a_h2: "Doc Date",
      t2a_h3: "Partner Name (Sample)",
      t2a_h4: "Object Code",
      t2a_h5: "Tax Base (Rp)",
      t2a_h6: "PPh 22 (0.25%)*",
      t2a_h7: "Net Total (Rp)",
      t2a_h8: "Status",
      t2a_ok: "✓ PO matched • Coretax Ready",
      t2a_total: "Total Purchase Recap (3 Simulated Transactions)",
      t2a_total_tag: "PO Linked",
      wf2b_file: "Illustration B: Sales_SUM_DET_and_VAT_Recap.xlsx (Dummy Data)",
      wf2b_badge: "DET → SUM Reconciliation",
      wf2b_fx: "=IF(ISNUMBER(SEARCH(\"FRESH\";E2));\"030200\";IF(ISNUMBER(SEARCH(\"FROZEN\";E2));\"030300\";\"\"))  •  Merge 2 PDF rows: =IF(U2<>\"\";Q2&\" \"&Q3;\"\")",
      t2b_h1: "Invoice No. (Dummy)",
      t2b_h2: "Buyer (Sample)",
      t2b_h3: "Item Code",
      t2b_h4: "Item Description (Merged DET)",
      t2b_h5: "Qty (Kg)",
      t2b_h6: "Unit Price (Rp)",
      t2b_h7: "Total / Base (Rp)",
      t2b_h8: "Other Tax Base (11/12)*",
      t2b_h9: "VAT 12%*",
      t2b_r1_item: "Fresh Seafood Grade A (1.00–1.79)",
      t2b_r2_item: "Fresh Seafood Grade A (1.80–Up)",
      t2b_r3_item: "Frozen Seafood Grade B (Pack)",
      t2b_total: "Total DET (3 Lines / 2 Invoices)",
      wf2b_note: "✓ SUM vs DET check: INV-260901-IX (Rp144,000,000) + INV-260904-IX (Rp66,000,000) = Rp210,000,000 (Variance Rp0). *Rates are illustrative template examples only.",

      // Tab 3
      wf3_s1_t: "Cash Advances & Receipts",
      wf3_s1_d: "Transcribe cash advance slips and physical purchase receipts into Excel and standardize units across months via VLOOKUP.",
      wf3_s2_t: "Multi-Supplier Price Recap",
      wf3_s2_d: "Track purchase prices per item across multiple suppliers to highlight price variations clearly.",
      wf3_s3_t: "Avg, Min & Max Summary",
      wf3_s3_d: "Compute total quantities, purchase values, average, lowest, highest prices, and percentage spread.",
      k3_l1: "Average Price (Supply Item A)",
      k3_l2: "Lowest Price (Store C)",
      k3_l3: "Highest Price (Store B)",
      k3_l4: "Price Spread Range",
      wf3a_file: "Illustration A: Multi_Supplier_Price_Comparison.xlsx (Dummy Data)",
      wf3a_badge: "1 Item • 3 Suppliers",
      t3a_h1: "Item (Sample)",
      t3a_h2: "Supplier (Sample)",
      t3a_h3: "Qty",
      t3a_h4: "Unit Price (Rp)",
      t3a_h5: "Subtotal (Rp)",
      t3a_h6: "Price Indicator",
      t3a_mid: "Mid-range",
      t3a_max: "↑ Highest",
      t3a_min: "↓ Lowest",
      t3a_res: "Summary Result (Avg Rp10,166.67)",
      t3a_diff: "Spread Rp1,500",
      wf3b_file: "Illustration B: Monthly_Purchase_and_Price_Recap.xlsx (Dummy Data)",
      wf3b_badge: "4 Simulated Items Recap",
      t3b_h1: "Code",
      t3b_h2: "Item Name (Sample)",
      t3b_h3: "Category",
      t3b_h4: "Freq",
      t3b_h5: "Total Qty",
      t3b_h6: "Total Value (Rp)",
      t3b_h7: "Average (Rp)",
      t3b_h8: "Min – Max (Rp)",
      t3b_h9: "Spread",
      t3b_c1: "Supplies",
      t3b_c2: "Spare Parts",
      t3b_c3: "Consumables",
      t3b_c4: "Sanitation",
      t3b_total: "Total Purchase Value (4 Simulated Items)",
      t3b_total_note: "Helps pinpoint the most cost-efficient supplier",

      // Tab 4
      wf4_s1_t: "Material Request Slips",
      wf4_s1_d: "Receive and review goods requests from related units based on picking slips.",
      wf4_s2_t: "Stock Verification",
      wf4_s2_d: "Verify stock availability in the warehouse application before releasing items.",
      wf4_s3_t: "Stock Opname",
      wf4_s3_d: "Reconcile physical warehouse stock counts against internal system records.",
      wf4_s4_t: "Outbound Report Recap",
      wf4_s4_d: "Format daily outbound goods reports from PDF into structured Microsoft Excel sheets.",
      wf4_file: "Illustration: Warehouse_Stock_and_Outbound_Control.xlsx (Dummy Data)",
      wf4_badge: "Stock & Opname Check",
      wf4_fx: "System Stock = Opening + Inbound - Outbound  •  Variance = Physical - System",
      t4_h1: "Item Code",
      t4_h2: "Item Name (Sample)",
      t4_h3: "Opening",
      t4_h4: "Inbound",
      t4_h5: "Outbound",
      t4_h6: "System Stock",
      t4_h7: "Physical Stock",
      t4_h8: "Variance",
      t4_h9: "Audit Result",
      t4_ok: "✓ Matched",
      t4_chk: "◷ Check pending slip",
      wf4_note: "The -2 Pair variance on BRG-121 illustrates stock opname follow-up: re-checking unlogged physical picking slips before making any inventory adjustment.",

      // 06. RRQ Arena Project
      proj_kicker: "06 // CAPSTONE PROJECT",
      proj_title: "Information System Website for <span class=\"serif-highlight\">RRQ Arena Manado</span>",
      proj_subtitle: "Design of an information and tournament management website for RRQ Arena Manado using <strong>Agile Scrum</strong>. Developed and tested locally (localhost) by a two-person team between 2025–2026.",
      tech_php: "PHP Native (Basic, AI-assisted implementation)",
      tech_mysql: "MySQL (Basic)",
      proj_bg_title: "Background & My Role",
      proj_bg_p1: "Previously, RRQ Arena Manado shared announcements and handled tournament registrations across separate platforms such as social media and online forms. This project aimed to unify arena information, player data, registration, and tournament management within one website.",
      proj_bg_p2: "<strong>Role &amp; Contribution:</strong> In a two-person team, I handled requirements gathering, discussions with RRQ Arena Manado, understanding tournament workflows, designing system flows and databases, and planning feature specs. I also directed feature implementation based on the system design using AI as a development aid, and conducted functional testing. My teammate focused on UI/UX design.",
      met_1_t: "Black Box Testing",
      met_1: "Test scenarios passed",
      met_2_t: "SUS Score",
      met_2: "15 respondents • Good",
      met_3_t: "Scrum Sprints",
      met_3: "4 Development Sprints Using Agile Scrum",
      met_4_t: "Documented Screens",
      met_4: "System interface documentation",
      mod1_t: "Publication Module",
      mod1_d: "Homepage, About, News & News Detail, Gallery, Video, Partners, Contact, and Divisions Portal navigation.",
      mod2_t: "Authentication & Profile",
      mod2_d: "Authentication System, Profile Management, email OTP verification, game UID verification, and password reset.",
      mod3_t: "Tournaments & Competition",
      mod3_d: "Team & solo registration, tournament management, schedules, bracket system, notifications, and leaderboard.",
      mod4_t: "Administrator & Finalization",
      mod4_d: "Administrator Dashboard, Content & Settings Management, module integration, and system refinement.",
      flt_all: "All Pages (36)",
      flt_m1: "Sprint 1 • Publication (1–8)",
      flt_m2: "Sprint 2 • Auth & Profile (9–17)",
      flt_m3: "Sprint 3 • Tournaments (18–24)",
      flt_m4: "Sprint 4 • Administrator (25–36)",
      search_ph: "Search page name or feature (e.g., bracket, OTP, admin)...",
      zoom_hint: "Enlarge",

      // 07. Work Approach
      app_kicker: "07 // MINDSET & WORK APPROACH",
      app_title: "My Approach <span class=\"serif-highlight\">to Work</span>",
      app_p1: "I believe every role involves processes and needs that must be understood clearly. When taking on new responsibilities, I study the workflow, identify required information, and ensure work is carried out systematically in line with team expectations.",
      app_p2: "I welcome guidance, feedback, and collaboration. I enjoy learning new things through hands-on practice, experience, and teamwork to continually strengthen my skills and work quality.",
      app_c1_t: "Understand the Process First",
      app_c1_d: "Study document flows, requirements, and operational rules before executing tasks.",
      app_c2_t: "Openness to Learning",
      app_c2_d: "Willing to learn new tools, systems, and responsibilities through guidance and direct practice.",
      app_c3_t: "Detail-Oriented & Structured",
      app_c3_d: "Double-check data and documents consistently so outputs remain accurate, neat, and traceable.",

      // 08. Certificates & Contact
      cert_kicker: "08 // CERTIFICATES & CREDENTIALS",
      cert_title: "Training &amp; <span class=\"serif-highlight\">Education</span>",
      cert_toefl_badge: "TOEFL • 2026",
      cert_toefl_tag: "2026",
      cert_toefl_title: "TOEFL Prediction Test (Score 470)",
      cert_degree_title: "B.S. Information Systems (GPA 3.84/4.00)",
      cnt_kicker: "08 // CONTACT & CLOSING",
      cnt_title: "Let's Connect &amp; <span class=\"serif-highlight\">Discuss</span>",
      cnt_sub: "I am open to professional opportunities, whether full-time, contract, or relevant internship roles. I am ready to learn, adapt, and contribute in a work environment that supports growth.",
      cnt_relocate: "Manado, Indonesia • Open to Relocate",
      cnt_email_lbl: "Professional Email",
      cnt_wa_lbl: "WhatsApp / Phone",
      cnt_copy_lbl: "Copy Email Address",
      cnt_copy_btn: "Click to Copy",
      closing_quote: "Understanding processes, organizing data accurately, and leveraging technology to deliver meaningful support to the team.",
      closing_copy: "© 2026 <strong>Hans Christian Arief</strong> • Professional Portfolio",
      back_top: "↑ Back to Top",
      lb_close: "Close"
    }
  };

  function updateCountBar(shown) {
    if (lang === "en") {
      ssCountBar.innerHTML = `Showing <strong id="visibleCount">${shown}</strong> of <strong>36</strong> system page screenshots (<code>.png</code> format) • click any card to enlarge.`;
    } else {
      ssCountBar.innerHTML = `Menampilkan <strong id="visibleCount">${shown}</strong> dari <strong>36</strong> tangkapan layar halaman sistem (format <code>.png</code>) • klik kartu untuk melihat gambar lebih besar.`;
    }
  }

  function renderGrid() {
    filteredList = SCREENSHOTS_DATA.filter((item) => {
      const matchMod = currentModule === "all" || item.mod === currentModule;
      const q = currentKeyword.trim().toLowerCase();
      const matchSearch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.titleEn.toLowerCase().includes(q) ||
        item.desc.toLowerCase().includes(q) ||
        item.descEn.toLowerCase().includes(q) ||
        item.file.toLowerCase().includes(q);
      return matchMod && matchSearch;
    });

    updateCountBar(filteredList.length);
    const zoomLabel = translations[lang].zoom_hint;

    grid.innerHTML = filteredList
      .map((item, idx) => {
        const displayTitle = lang === "en" ? item.titleEn : item.title;
        const displayDesc = lang === "en" ? item.descEn : item.desc;
        const displayMod = lang === "en" ? item.modLabelEn : item.modLabel;
        return `
        <article class="ss-card" data-idx="${idx}" tabindex="0" role="button" aria-label="${displayTitle}">
          <div class="ss-thumb">
            <img src="assets/screenshots/${encodeURIComponent(item.file)}" alt="${displayTitle}" loading="lazy" />
            <span class="ss-num-tag">#${String(item.num).padStart(2, "0")}</span>
            <span class="ss-zoom-hint">${zoomLabel}</span>
          </div>
          <div class="ss-body">
            <span class="ss-mod-tag">${displayMod}</span>
            <h4>${displayTitle}</h4>
            <p>${displayDesc}</p>
            <code class="ss-file">${item.file}</code>
          </div>
        </article>`;
      })
      .join("");

    document.querySelectorAll(".ss-card").forEach((card) => {
      card.addEventListener("click", () => openLightbox(Number(card.dataset.idx)));
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openLightbox(Number(card.dataset.idx));
        }
      });
    });
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentModule = btn.dataset.filter;
      renderGrid();
    });
  });

  searchInput.addEventListener("input", (e) => {
    currentKeyword = e.target.value;
    renderGrid();
  });

  // Workflow Tabs
  const wfTabs = document.querySelectorAll(".wf-tab");
  const wfPanels = document.querySelectorAll(".wf-panel");
  wfTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      wfTabs.forEach((t) => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      wfPanels.forEach((p) => p.classList.remove("active"));
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");
      document.getElementById(`wf-${tab.dataset.wf}`).classList.add("active");
    });
  });

  // Lightbox Controls
  const lightbox = document.getElementById("lightbox");
  const lbBody = document.getElementById("lbBody");
  const lbImg = document.getElementById("lbImg");
  const lbIndex = document.getElementById("lbIndex");
  const lbTitle = document.getElementById("lbTitle");
  const lbFilename = document.getElementById("lbFilename");
  const lbDesc = document.getElementById("lbDesc");

  function openLightbox(idx) {
    if (!filteredList.length) return;
    activeLightboxIndex = (idx + filteredList.length) % filteredList.length;
    const item = filteredList[activeLightboxIndex];
    const displayTitle = lang === "en" ? item.titleEn : item.title;
    const displayDesc = lang === "en" ? item.descEn : item.desc;

    lbIndex.textContent = `#${String(item.num).padStart(2, "0")}`;
    lbTitle.textContent = displayTitle;
    lbFilename.textContent = item.file;
    lbDesc.textContent = displayDesc;
    lbImg.src = `assets/screenshots/${encodeURIComponent(item.file)}`;
    lbImg.alt = displayTitle;
    lbBody.classList.remove("zoomed");
    lightbox.classList.add("open");
  }

  document.getElementById("lbZoom").addEventListener("click", () => lbBody.classList.toggle("zoomed"));
  document.getElementById("lbPrev").addEventListener("click", () => openLightbox(activeLightboxIndex - 1));
  document.getElementById("lbNext").addEventListener("click", () => openLightbox(activeLightboxIndex + 1));
  document.getElementById("lbClose").addEventListener("click", () => lightbox.classList.remove("open"));
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) lightbox.classList.remove("open");
  });

  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("open")) return;
    if (e.key === "Escape") lightbox.classList.remove("open");
    if (e.key === "ArrowLeft") openLightbox(activeLightboxIndex - 1);
    if (e.key === "ArrowRight") openLightbox(activeLightboxIndex + 1);
  });

  // Copy Email Toast
  const toast = document.getElementById("toast");
  let toastTimer;

  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
  }

  document.getElementById("copyEmailBtn").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText("hanscarief@gmail.com");
      showToast(lang === "en" ? "Email address copied to clipboard!" : "Alamat email berhasil disalin!");
    } catch (error) {
      showToast(lang === "en" ? "Unable to copy email. Please copy it manually." : "Email tidak dapat disalin. Silakan salin secara manual.");
    }
  });

  // Bilingual Toggle (ID <-> EN)
  function applyLanguage(targetLang) {
    lang = targetLang;
    document.documentElement.lang = lang;
    document.title = translations[lang].page_title;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (translations[lang][key] !== undefined) el.textContent = translations[lang][key];
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.dataset.i18nHtml;
      if (translations[lang][key] !== undefined) el.innerHTML = translations[lang][key];
    });

    searchInput.placeholder = translations[lang].search_ph;
    renderGrid();

    if (lightbox.classList.contains("open")) openLightbox(activeLightboxIndex);
  }

  document.getElementById("langToggle").addEventListener("click", () => {
    const nextLang = lang === "id" ? "en" : "id";
    applyLanguage(nextLang);
    showToast(nextLang === "en" ? "Switched to English" : "Beralih ke Bahasa Indonesia");
  });

  renderGrid();

  // Marquee fallback jika reduced-motion aktif di OS
  const marqueeWrap = document.querySelector(".marquee-wrap");
  const marqueeTrack = document.querySelector(".marquee-track");
  if (marqueeWrap && marqueeTrack) {
    const computedAnim = window.getComputedStyle(marqueeTrack).animationName;
    const computedDur = parseFloat(window.getComputedStyle(marqueeTrack).animationDuration || "0");
    if (computedAnim === "none" || computedDur <= 0.1) {
      marqueeTrack.style.animation = "none";
      let offset = 0;
      let paused = false;
      marqueeWrap.addEventListener("mouseenter", () => { paused = true; });
      marqueeWrap.addEventListener("mouseleave", () => { paused = false; });
      function stepMarquee() {
        if (!paused) {
          offset += 0.75;
          const halfWidth = marqueeTrack.scrollWidth / 2;
          if (halfWidth > 0 && offset >= halfWidth) offset = 0;
          marqueeTrack.style.transform = `translateX(-${offset}px)`;
        }
        requestAnimationFrame(stepMarquee);
      }
      requestAnimationFrame(stepMarquee);
    }
  }
});
