/* ==========================================================================
   DATA MATERI 4 BAB (VERSI PANJANG & MENDALAM, TERHUBUNG KE KUIS & GAME)
   ========================================================================== */
const CHAPTERS = [
  {
    id: "bab1",
    number: "BAB 1",
    title: "Sejarah, Konsep Dasar & Generasi Komputer",
    subtitle: "Evolusi mesin hitung dari Tabung Vakum hingga Kecerdasan Buatan",
    localVideo: "videos/bab1.mp4",
    slides: [
      {
        icon: "🏛️",
        title: "Apa Itu Komputer?",
        text: "Berasal dari kata Latin 'Computare' yang berarti menghitung. Komputer bekerja melalui siklus IPOS: Input -> Process -> Output -> Storage.",
        narration: "Ringkasan Video Poin 1: Definisi dasar komputer dan siklus pemrosesan data IPOS."
      },
      {
        icon: "💡",
        title: "Generasi 1 (1940–1956): Tabung Vakum",
        text: "Menggunakan Vacuum Tube (Tabung Vakum) seperti ENIAC. Ukurannya sebesar ruangan, boros listrik, dan menghasilkan panas ekstrem.",
        narration: "Ringkasan Video Poin 2: Komputer generasi pertama menggunakan ribuan tabung vakum."
      },
      {
        icon: "🔌",
        title: "Generasi 2 & 3: Transistor hingga IC",
        text: "Generasi 2 mengganti tabung vakum dengan Transistor. Generasi 3 memadatkan ribuan transistor ke dalam Integrated Circuit (IC).",
        narration: "Ringkasan Video Poin 3: Penemuan Transistor dan IC mengecilkan ukuran komputer."
      },
      {
        icon: "🚀",
        title: "Generasi 4 & 5: Mikroprosesor & AI",
        text: "Generasi 4 melahirkan Mikroprosesor (VLSI) untuk PC modern. Generasi 5 berfokus pada Kecerdasan Buatan (AI) dan komputasi kuantum.",
        narration: "Ringkasan Video Poin 4: Era Mikroprosesor modern hingga Kecerdasan Buatan (AI)."
      }
    ],
    contentHTML: `
      <h3>1. Pengertian Komputer dan Hakikat Pengolahan Data</h3>
      <p>
        Secara etimologis, istilah komputer berasal dari bahasa Latin <strong>Computare</strong> dan bahasa Inggris <em>to compute</em> yang berarti menghitung. Pada awalnya, istilah ini merujuk pada manusia yang bertugas melakukan perhitungan aritmetika secara manual menggunakan alat bantu seperti sempoa, mistar hitung, atau kalkulator mekanik. Seiring kemajuan teknologi elektronika dan informatika, makna komputer berkembang menjadi perangkat elektronik digital yang dapat menerima data, memprosesnya berdasarkan urutan instruksi (program), menghasilkan informasi, serta menyimpannya untuk kebutuhan saat ini maupun masa depan.
      </p>
      <p>
        Penting untuk dibedakan antara <strong>data</strong> dan <strong>informasi</strong>. Data adalah fakta mentah yang belum diolah—seperti angka nilai ujian, catatan waktu presensi, atau klik tombol pada layar—yang sering kali belum memiliki makna langsung. Setelah diproses, disusun, dan dikontekstualisasikan oleh sistem komputer, data tersebut berubah menjadi informasi yang jelas, terstruktur, dan berguna untuk pengambilan keputusan.
      </p>

      <h3>2. Siklus Pemrosesan IPOS (Input – Process – Output – Storage)</h3>
      <p>
        Setiap perangkat komputer—mulai dari komputer meja (<em>desktop</em>), laptop, hingga ponsel pintar—menjalankan aktivitasnya melalui empat tahapan berkesinambungan yang dikenal sebagai <strong>Siklus IPOS</strong>:
      </p>
      <ul>
        <li>
          <strong>Input (Masukan):</strong> Tahap awal ketika data mentah atau perintah dimasukkan ke dalam sistem komputer. Contohnya mengetikkan teks dokumen, menggerakkan penunjuk tetikus, memindai lembar soal, atau merekam suara melalui mikrofon.
        </li>
        <li>
          <strong>Process (Pemrosesan):</strong> Tahap inti di mana sistem mengolah data masukan sesuai instruksi program yang sedang berjalan. Proses ini mencakup operasi aritmetika (penjumlahan, pengurangan, perkalian, pembagian) maupun operasi logika (perbandingan seperti lebih besar, sama dengan, atau kondisi benar/salah).
        </li>
        <li>
          <strong>Output (Keluaran):</strong> Tahap penyajian hasil pengolahan data kepada pengguna dalam format yang mudah dipahami, seperti tampilan gambar dan teks di layar monitor, suara dari speaker, atau lembaran cetakan dari printer.
        </li>
        <li>
          <strong>Storage (Penyimpanan):</strong> Tahap perekaman data, program, dan hasil keluaran agar dapat digunakan kembali. Penyimpanan dapat bersifat sementara selama sistem bekerja maupun permanen untuk jangka panjang.
        </li>
      </ul>

      <h3>3. Perjalanan Lima Generasi Evolusi Komputer</h3>
      <p>
        Perkembangan komputer berlangsung pesat dalam hitungan dekade. Para ahli umumnya mengelompokkan evolusi komputer ke dalam lima generasi utama berdasarkan komponen elektronik inti dan arsitektur yang menonjol pada masanya:
      </p>
      <ol>
        <li>
          <strong>Generasi Pertama (1940–1956) – Tabung Vakum (Vacuum Tube):</strong>
          Komputer generasi awal seperti <strong>ENIAC</strong> (<em>Electronic Numerical Integrator and Computer</em>) dan UNIVAC menggunakan ribuan <strong>Tabung Vakum</strong> untuk mengatur aliran sinyal listrik dan drum magnetik sebagai media penyimpanan. Ukurannya sangat besar hingga memenuhi satu ruangan, membutuhkan daya listrik tinggi, cepat panas, sering mengalami kerusakan komponen, serta diprogram menggunakan <em>bahasa mesin</em> berbasis kode biner (0 dan 1).
        </li>
        <li>
          <strong>Generasi Kedua (1956–1963) – Transistor:</strong>
          Ditemukannya <strong>Transistor</strong> menjadi titik balik penting karena menggantikan tabung vakum yang berukuran besar dan rapuh. Transistor jauh lebih kecil, lebih hemat energi, lebih andal, dan menghasilkan panas yang lebih rendah. Pada generasi ini pula mulai berkembang bahasa pemrograman tingkat tinggi awal seperti FORTRAN dan COBOL sehingga penulisan instruksi menjadi lebih manusiawi dibanding kode biner murni.
        </li>
        <li>
          <strong>Generasi Ketiga (1964–1971) – Integrated Circuit (IC):</strong>
          Kemajuan fabrikasi semikonduktor memungkinkan ratusan hingga ribuan transistor dirangkai menjadi satu keping silikon terpadu yang disebut <strong>Integrated Circuit (IC)</strong>. Penggunaan IC membuat komputer semakin ringkas, lebih cepat, dan lebih terjangkau bagi kalangan industri maupun pendidikan, sekaligus mulai menerapkan sistem operasi serta interaksi melalui keyboard dan monitor.
        </li>
        <li>
          <strong>Generasi Keempat (1971–Sekarang) – Mikroprosesor (VLSI):</strong>
          Melalui teknologi <em>Very Large Scale Integration (VLSI)</em>, jutaan hingga miliaran transistor dapat disatukan ke dalam satu chip tunggal bernama <strong>Mikroprosesor</strong> (diawali oleh inovasi seperti Intel 4004). Teknologi inilah yang mendorong lahirnya komputer pribadi (PC), laptop, antarmuka pengguna grafis (<em>Graphical User Interface</em> / GUI), serta jaringan komputer dan internet modern.
        </li>
        <li>
          <strong>Generasi Kelima (Masa Kini & Masa Depan) – Kecerdasan Buatan (AI):</strong>
          Generasi kelima mengarah pada sistem komputasi cerdas yang mampu memproses data dalam skala besar, mengenali pola suara dan gambar, mendukung pembelajaran mesin (<em>Machine Learning</em>) serta <strong>Kecerdasan Buatan (AI)</strong>, dan mengeksplorasi pendekatan baru seperti <strong>Komputasi Kuantum</strong> untuk menyelesaikan persoalan kompleks tertentu.
        </li>
      </ol>

      <div class="concept-box">
        <h4>🔗 Keterkaitan Bab 1 dengan Kuis & Mini Game</h4>
        <p>
          Pastikan kamu memahami alur <strong>Siklus IPOS</strong> serta ciri tiap generasi mulai dari <strong>Tabung Vakum (ENIAC)</strong>, <strong>Transistor</strong>, <strong>Integrated Circuit (IC)</strong>, <strong>Mikroprosesor</strong>, hingga <strong>Kecerdasan Buatan</strong> dan <strong>Komputasi Kuantum</strong>. Konsep-konsep ini menjadi dasar untuk <strong>Soal Kuis Nomor 1–3</strong> dan kategori <strong>Sejarah & Generasi</strong> di <strong>Mini Game</strong>.
        </p>
      </div>
    `
  },
  {
    id: "bab2",
    number: "BAB 2",
    title: "Perangkat Keras (Hardware) & Arsitektur Sistem",
    subtitle: "Komponen fisik input, pemrosesan, penyimpanan, dan output",
    localVideo: "videos/bab2.mp4",
    slides: [
      {
        icon: "⌨️",
        title: "Perangkat Input (Masukan)",
        text: "Mengubah aksi manusia menjadi sinyal digital. Contoh: Keyboard, Mouse, Scanner, dan Mikrofon.",
        narration: "Ringkasan Video Poin 1: Perangkat Input menangkap data dari pengguna ke komputer."
      },
      {
        icon: "🧠",
        title: "CPU & Motherboard (Pemrosesan)",
        text: "CPU memiliki 3 bagian utama: ALU (hitungan logika), CU (pengendali instruksi), dan Register. Semua terpasang pada Motherboard.",
        narration: "Ringkasan Video Poin 2: CPU adalah otak komputer yang terdiri dari ALU, CU, dan Register."
      },
      {
        icon: "💾",
        title: "Memori: RAM vs SSD/HDD",
        text: "RAM bersifat Volatile (data hilang saat listrik mati). SSD dan Harddisk bersifat Non-Volatile (penyimpanan permanen).",
        narration: "Ringkasan Video Poin 3: Perbedaan mendasar memori sementara (RAM) dan permanen (SSD/HDD)."
      },
      {
        icon: "🖥️",
        title: "Perangkat Output (Keluaran)",
        text: "Menampilkan hasil pemrosesan komputer ke pengguna. Contoh: Monitor, Printer, Speaker, dan Proyektor.",
        narration: "Ringkasan Video Poin 4: Perangkat Output menyajikan hasil olahan data secara visual & audio."
      }
    ],
    contentHTML: `
      <h3>1. Pengertian Perangkat Keras (Hardware)</h3>
      <p>
        <strong>Perangkat Keras (Hardware)</strong> adalah seluruh bagian fisik dari sistem komputer yang memiliki bentuk nyata, dapat dilihat secara kasatmata, dan dapat disentuh secara langsung. Hardware berperan sebagai wadah sekaligus pelaksana fisik dari instruksi yang diberikan oleh perangkat lunak dan pengguna. Dalam praktik sehari-hari, perangkat keras bekerja saling terhubung melalui jalur data dan kelistrikan di dalam sistem komputer.
      </p>

      <h3>2. Perangkat Masukan (Input Device)</h3>
      <p>
        Perangkat masukan berfungsi sebagai pintu masuk data dan perintah dari pengguna atau lingkungan luar ke dalam sistem komputer. Alat ini mengubah aktivitas fisik, tekanan tombol, gerakan tangan, cahaya, atau gelombang suara menjadi sinyal digital biner agar dapat diolah oleh prosesor.
      </p>
      <ul>
        <li><strong>Keyboard:</strong> Memasukkan karakter huruf, angka, tanda baca, dan pintasan perintah melalui susunan tombol.</li>
        <li><strong>Mouse / Touchpad:</strong> Mengarahkan kursor di layar serta melakukan aksi klik, seret (<em>drag</em>), atau gulir (<em>scroll</em>).</li>
        <li><strong>Scanner:</strong> Memindai dokumen cetak, foto, atau lembaran kertas menjadi berkas gambar digital yang dapat disimpan atau diolah di komputer.</li>
        <li><strong>Mikrofon & Webcam:</strong> Menangkap input audio (suara) dan input visual (gambar/video) secara langsung ke dalam sistem.</li>
      </ul>

      <h3>3. Unit Pemrosesan (Processing Device) & Motherboard</h3>
      <p>
        Di dalam casing komputer terdapat papan sirkuit utama bernama <strong>Motherboard</strong> yang menghubungkan berbagai komponen inti agar dapat saling berkomunikasi dan bertukar data. Komponen pemroses utama yang terpasang pada sistem ini antara lain:
      </p>
      <ul>
        <li>
          <strong>CPU (Central Processing Unit):</strong> Sering disebut sebagai pusat pemrosesan utama komputer karena mengeksekusi instruksi program. Di dalam CPU terdapat tiga bagian penting:
          <br>• <strong>ALU (Arithmetic Logic Unit):</strong> Menangani seluruh perhitungan matematika (aritmetika) dan operasi perbandingan logika.
          <br>• <strong>CU (Control Unit):</strong> Mengatur urutan eksekusi instruksi serta mengoordinasikan aliran data antarbagian komputer.
          <br>• <strong>Register:</strong> Tempat penyimpanan kecil berkecepatan sangat tinggi di dalam prosesor untuk menampung data dan instruksi yang sedang diproses saat itu juga.
        </li>
        <li>
          <strong>GPU (Graphics Processing Unit):</strong> Unit pemroses yang dirancang khusus untuk menangani perhitungan grafis, tampilan visual beresolusi tinggi, animasi, serta beban kerja paralel seperti pengolahan citra atau AI.
        </li>
      </ul>

      <h3>4. Memori Utama dan Media Penyimpanan Sekunder</h3>
      <p>
        Sistem komputer membutuhkan tempat penyimpanan untuk menahan instruksi dan data baik saat sedang dikerjakan maupun untuk disimpan dalam jangka panjang. Perbedaan paling mendasar terletak pada sifatnya terhadap aliran listrik:
      </p>
      <ul>
        <li>
          <strong>RAM (Random Access Memory):</strong> Merupakan memori utama yang bersifat <strong>Volatile</strong>, artinya data yang tersimpan di dalamnya bersifat sementara dan akan hilang apabila aliran listrik terputus atau komputer dimatikan. RAM menyimpan data aplikasi dan berkas yang sedang aktif dibuka agar dapat diakses cepat oleh prosesor.
        </li>
        <li>
          <strong>Penyimpanan Sekunder (SSD & HDD):</strong> Merupakan media penyimpanan jangka panjang yang bersifat <strong>Non-Volatile</strong>, sehingga data tetap bertahan meskipun komputer dimatikan tanpa daya listrik. <strong>HDD (Hard Disk Drive)</strong> menyimpan data pada piringan cakram magnetik yang berputar, sedangkan <strong>SSD (Solid State Drive)</strong> menggunakan memori kilat (<em>flash memory</em>) tanpa komponen mekanis bergerak sehingga umumnya lebih cepat, senyap, dan tahan guncangan.
        </li>
      </ul>

      <h3>5. Perangkat Keluaran (Output Device)</h3>
      <p>
        Setelah data diproses, perangkat keluaran bertugas menyampaikan informasi hasil olahan komputer kepada pengguna. Contohnya meliputi <strong>Monitor</strong> untuk menampilkan antarmuka dan informasi visual, <strong>Printer</strong> untuk mencetak dokumen ke media fisik seperti kertas, <strong>Speaker</strong> untuk mengeluarkan suara, serta <strong>Proyektor</strong> untuk memproyeksikan tampilan ke layar yang lebih besar.
      </p>

      <div class="concept-box">
        <h4>🔗 Keterkaitan Bab 2 dengan Kuis & Mini Game</h4>
        <p>
          Perhatikan fungsi <strong>ALU</strong> di dalam CPU, peran <strong>Motherboard</strong>, perbedaan sifat <strong>RAM (Volatile)</strong> dan penyimpanan sekunder <strong>SSD/HDD (Non-Volatile)</strong>, serta contoh perangkat input seperti <strong>Scanner</strong> dan output seperti <strong>Printer</strong>. Materi ini terhubung langsung dengan <strong>Soal Kuis Nomor 4–6</strong> dan kategori <strong>Hardware</strong> di <strong>Mini Game</strong>.
        </p>
      </div>
    `
  },
  {
    id: "bab3",
    number: "BAB 3",
    title: "Perangkat Lunak (Software) & Sistem Operasi",
    subtitle: "Jembatan antara perangkat keras dan pengguna serta lisensi software",
    localVideo: "videos/bab3.mp4",
    slides: [
      {
        icon: "💿",
        title: "Apa Itu Software?",
        text: "Kumpulan instruksi kode program tidak berwujud fisik yang memerintahkan hardware agar dapat bekerja sesuai tujuan.",
        narration: "Ringkasan Video Poin 1: Tanpa software, hardware hanyalah kumpulan komponen elektronik mati."
      },
      {
        icon: "⚙️",
        title: "Sistem Operasi (Operating System)",
        text: "Software utama pengelola sumber daya hardware. Contoh: Windows, Linux, macOS, Android, dan iOS.",
        narration: "Ringkasan Video Poin 2: Sistem Operasi menjadi fondasi utama sebelum aplikasi lain dijalankan."
      },
      {
        icon: "📊",
        title: "Software Aplikasi & Utilitas",
        text: "Aplikasi membantu tugas spesifik (MS Office, Browser). Utilitas merawat sistem (Antivirus, Disk Defragmenter).",
        narration: "Ringkasan Video Poin 3: Perbedaan fungsi software aplikasi produktivitas dan perangkat lunak utilitas."
      },
      {
        icon: "🔓",
        title: "Lisensi Open Source vs Proprietary",
        text: "Open Source (seperti Linux) kode sumbernya terbuka dan bebas dimodifikasi. Proprietary (seperti Windows) kode sumbernya tertutup dan berlisensi.",
        narration: "Ringkasan Video Poin 4: Memahami hak cipta dan jenis lisensi perangkat lunak."
      }
    ],
    contentHTML: `
      <h3>1. Pengertian dan Peran Perangkat Lunak (Software)</h3>
      <p>
        <strong>Perangkat Lunak (Software)</strong> adalah sekumpulan instruksi, aturan, dan data digital yang tersimpan di dalam media penyimpanan dan dijalankan oleh perangkat keras. Berbeda dengan hardware yang bersifat fisik, software tidak memiliki bentuk fisik yang bisa dipegang secara langsung. Perangkat lunak berfungsi sebagai penghubung antara kebutuhan pengguna dan kemampuan komputasi perangkat keras sehingga komputer dapat menjalankan tugas-tugas yang bermanfaat.
      </p>

      <h3>2. Jenis-Jenis Perangkat Lunak Berdasarkan Fungsinya</h3>
      <p>
        Dalam sistem komputer, perangkat lunak dikelompokkan ke dalam beberapa jenis utama sesuai fungsinya:
      </p>
      <ol>
        <li>
          <strong>Sistem Operasi (Operating System / OS):</strong>
          Merupakan perangkat lunak dasar yang pertama kali aktif saat komputer dinyalakan melalui proses <em>booting</em>. Sistem operasi mengatur penggunaan sumber daya perangkat keras seperti CPU, memori RAM, penyimpanan, dan perangkat I/O, sekaligus menyediakan antarmuka agar pengguna dapat berinteraksi dengan sistem. Contoh sistem operasi antara lain <strong>Microsoft Windows</strong>, <strong>Linux</strong>, dan macOS pada komputer, serta <strong>Android</strong> dan iOS pada perangkat mobile.
        </li>
        <li>
          <strong>Perangkat Lunak Aplikasi (Application Software):</strong>
          Program yang dibuat untuk membantu pengguna menyelesaikan pekerjaan atau aktivitas tertentu. Contohnya meliputi aplikasi pengolah kata dan lembar kerja (seperti Microsoft Word, Excel, atau LibreOffice), peramban web (<em>browser</em>) seperti Google Chrome atau Mozilla Firefox untuk mengakses situs web, serta aplikasi desain dan multimedia.
        </li>
        <li>
          <strong>Perangkat Lunak Utilitas (Utility Software):</strong>
          Program pendukung yang berfungsi merawat, memantau, mengoptimalkan, dan melindungi sistem komputer. Contohnya mencakup program <strong>Antivirus</strong> untuk mendeteksi dan menangkal ancaman program berbahaya, utilitas pengarsipan/kompresi berkas, serta perangkat lunak pencadangan (<em>backup</em>) data.
        </li>
        <li>
          <strong>Bahasa Pemrograman dan Penerjemah (Compiler / Interpreter):</strong>
          Perangkat lunak yang digunakan pengembang untuk menuliskan logika program dalam bahasa pemrograman (seperti Python, JavaScript, atau C++), yang kemudian diterjemahkan oleh <em>compiler</em> atau <em>interpreter</em> agar dapat dipahami dan dijalankan oleh mesin.
        </li>
      </ol>

      <h3>3. Jenis Lisensi Perangkat Lunak</h3>
      <p>
        Setiap perangkat lunak memiliki aturan penggunaan dan hak cipta yang diatur melalui lisensi. Memahami jenis lisensi penting agar pengguna mematuhi ketentuan hukum dan etika penggunaan teknologi:
      </p>
      <ul>
        <li>
          <strong>Open Source:</strong> Perangkat lunak yang menyediakan <em>source code</em> (kode sumber) secara terbuka sehingga dapat dipelajari, diperiksa, dimodifikasi, dan didistribusikan kembali sesuai ketentuan lisensi terbuka yang berlaku. Contoh yang banyak dikenal adalah sistem operasi <strong>Linux</strong> dan paket perkantoran LibreOffice.
        </li>
        <li>
          <strong>Proprietary / Komersial:</strong> Perangkat lunak yang kode sumber dan hak distribusinya dikendalikan secara tertutup oleh pemilik atau pengembangnya, sehingga pengguna memerlukan lisensi resmi atau pembelian untuk menggunakannya sesuai ketentuan, seperti <strong>Microsoft Windows</strong>.
        </li>
        <li>
          <strong>Freeware dan Shareware:</strong> <em>Freeware</em> dapat digunakan secara gratis tanpa dipungut biaya lisensi, meskipun kode sumbernya umumnya tetap tertutup. Sementara itu, <em>Shareware</em> dapat dicoba secara gratis dalam batas waktu atau fitur tertentu sebelum pengguna membeli lisensi penuh.
        </li>
      </ul>

      <div class="concept-box">
        <h4>🔗 Keterkaitan Bab 3 dengan Kuis & Mini Game</h4>
        <p>
          Pastikan kamu mengingat fungsi <strong>Sistem Operasi</strong> (seperti <strong>Linux</strong>, <strong>Windows</strong>, dan <strong>Android</strong>), peran <strong>Software Utilitas</strong> seperti <strong>Antivirus</strong>, fungsi <strong>Browser</strong>, serta perbedaan lisensi <strong>Open Source</strong> dan <strong>Proprietary</strong>. Semua ini menjadi bahan utama pada <strong>Soal Kuis Nomor 7–9</strong> dan kategori <strong>Software</strong> di <strong>Mini Game</strong>.
        </p>
      </div>
    `
  },
  {
    id: "bab4",
    number: "BAB 4",
    title: "Brainware, Etika Digital & Keamanan Siber",
    subtitle: "Peran manusia sebagai pengendali sistem dan perlindungan data digital",
    localVideo: "videos/bab4.mp4",
    slides: [
      {
        icon: "🧑‍💻",
        title: "Peran Brainware dalam Sistem",
        text: "Brainware adalah manusia yang merancang, mengoperasikan, dan memelihara komputer: Programmer, System Analyst, Administrator, dan Operator.",
        narration: "Ringkasan Video Poin 1: Hardware dan Software tidak berguna tanpa Brainware yang mengoperasikannya."
      },
      {
        icon: "🎣",
        title: "Ancaman Siber: Phishing & Malware",
        text: "Phishing menipu korban lewat tautan palsu untuk mencuri password. Ransomware mengunci data korban dan meminta tebusan.",
        narration: "Ringkasan Video Poin 2: Mengenali serangan rekayasa sosial Phishing dan perangkat lunak berbahaya."
      },
      {
        icon: "🔐",
        title: "Pertahanan Akun: 2FA & Enkripsi",
        text: "Gunakan Two-Factor Authentication (2FA) sebagai lapis keamanan kedua setelah kata sandi, serta enkripsi untuk mengacak data rahasia.",
        narration: "Ringkasan Video Poin 3: Menerapkan autentikasi dua faktor (2FA) dan enkripsi data."
      },
      {
        icon: "⚖️",
        title: "Etika Digital & Ergonomi K3",
        text: "Hindari plagiarisme digital dan jaga postur tubuh (ergonomi) saat menggunakan komputer agar terhindar dari kelelahan mata dan cedera.",
        narration: "Ringkasan Video Poin 4: Etika bermedia digital dan kesehatan keselamatan kerja (K3)."
      }
    ],
    contentHTML: `
      <h3>1. Brainware dan Berbagai Peran di Bidang Komputer</h3>
      <p>
        <strong>Brainware</strong> adalah manusia yang terlibat dalam perancangan, pengelolaan, pengoperasian, serta pemanfaatan sistem komputer. Sehebat apa pun spesifikasi perangkat keras dan selengkap apa pun perangkat lunak yang terpasang, sistem komputer tetap membutuhkan brainware untuk menentukan tujuan, memberikan arahan, menafsirkan hasil, dan mengambil keputusan yang bertanggung jawab.
      </p>
      <p>Dalam dunia teknologi informasi dan komputer, terdapat beragam peran brainware, antara lain:</p>
      <ul>
        <li><strong>System Analyst (Analis Sistem):</strong> Menganalisis permasalahan atau kebutuhan pengguna dan merancang alur maupun arsitektur sistem sebelum dikembangkan menjadi aplikasi.</li>
        <li><strong>Programmer / Developer:</strong> Menulis, menguji, memperbaiki bug, dan memelihara kode program berdasarkan rancangan sistem yang telah disusun.</li>
        <li><strong>Network / Database Administrator:</strong> Mengelola, memelihara, dan menjaga keamanan jaringan komputer, server, atau basis data agar layanan berjalan stabil.</li>
        <li><strong>Operator / Pengguna Akhir (End-User):</strong> Mengoperasikan komputer dan perangkat lunak aplikasi untuk menyelesaikan tugas harian seperti pengolahan data, administrasi, atau pembelajaran.</li>
      </ul>

      <h3>2. Ancaman Keamanan Siber (Cyber Security)</h3>
      <p>
        Penggunaan komputer dan jaringan internet membawa risiko keamanan informasi apabila data pribadi, akun, atau perangkat tidak dilindungi dengan baik. Dua contoh ancaman yang sering ditemui pengguna adalah:
      </p>
      <ul>
        <li>
          <strong>Phishing:</strong> Upaya penipuan digital yang umumnya menggunakan pesan, email, atau situs tiruan yang menyerupai layanan resmi untuk mengecoh korban agar memberikan informasi sensitif seperti kata sandi, kode verifikasi, atau data akun.
        </li>
        <li>
          <strong>Malware & Ransomware:</strong> <em>Malware</em> adalah istilah umum untuk perangkat lunak berbahaya yang bertujuan merusak, menyusup, atau menyalahgunakan sistem. Salah satu bentuknya adalah <strong>Ransomware</strong>, yaitu program berbahaya yang mengunci atau mengenkripsi berkas pada perangkat korban sehingga tidak dapat diakses dan menuntut tebusan.
        </li>
      </ul>

      <h3>3. Perlindungan Akun, Etika Digital, dan Ergonomi</h3>
      <p>
        Untuk menggunakan komputer secara aman, sehat, dan beretika, brainware perlu membiasakan praktik perlindungan diri dan tanggung jawab digital:
      </p>
      <ul>
        <li>
          <strong>Two-Factor Authentication (2FA):</strong> Metode pengamanan akun berlapis yang meminta faktor verifikasi tambahan (seperti kode sekali pakai / OTP atau aplikasi autentikator) selain kata sandi utama, sehingga akun lebih terlindungi meskipun kata sandi diketahui pihak lain.
        </li>
        <li>
          <strong>Enkripsi Data:</strong> Teknik mengubah data yang dapat dibaca menjadi format tersandi menggunakan algoritma dan kunci tertentu agar informasi rahasia tidak mudah dibaca oleh pihak yang tidak berwenang saat disimpan atau dikirimkan.
        </li>
        <li>
          <strong>Etika Digital & Ergonomi:</strong> Menggunakan teknologi secara bertanggung jawab dengan menghormati hak cipta dan privasi orang lain, tidak menyebarkan informasi palsu, serta mengatur posisi duduk, pencahayaan, dan jarak layar (ergonomi) agar terhindar dari kelelahan mata maupun gangguan otot dan tulang.
        </li>
      </ul>

      <div class="concept-box">
        <h4>🔗 Keterkaitan Bab 4 dengan Kuis & Mini Game</h4>
        <p>
          Pastikan kamu memahami peran <strong>System Analyst</strong> dan <strong>Programmer</strong>, cara kerja serangan <strong>Phishing</strong> dan ancaman <strong>Ransomware</strong>, serta fungsi pengamanan <strong>Two-Factor Authentication (2FA)</strong> dan <strong>Enkripsi</strong>. Semua ini diujikan pada <strong>Soal Kuis Nomor 10–12</strong> dan kategori <strong>Brainware & Keamanan</strong> di <strong>Mini Game</strong>.
        </p>
      </div>
    `
  }
];

/* ==========================================================================
   BANK SOAL KUIS (12 SOAL — 3 SOAL PER BAB, LANGSUNG NYAMBUNG KE MATERI)
   ========================================================================== */
const QUIZ_QUESTIONS = [
  {
    chapterRef: "Bab 1: Sejarah & Generasi Komputer",
    question: "Urutan tahapan kerja sistem komputer yang benar dalam Siklus IPOS adalah...",
    options: [
      "Input → Process → Output → Storage",
      "Input → Output → Process → System",
      "Instruction → Program → Output → Server",
      "Internet → Process → Operating → Storage"
    ],
    answer: 0,
    explanation: "Sesuai materi Bab 1, komputer bekerja mengikuti siklus IPOS: menerima masukan (Input), mengolahnya (Process), menampilkan hasil (Output), dan menyimpannya (Storage)."
  },
  {
    chapterRef: "Bab 1: Sejarah & Generasi Komputer",
    question: "Komputer generasi pertama seperti ENIAC berukuran sebesar satu ruangan dan cepat panas karena menggunakan komponen utama berupa...",
    options: [
      "Mikroprosesor VLSI",
      "Tabung Vakum (Vacuum Tube)",
      "Integrated Circuit (IC)",
      "Transistor Silikon"
    ],
    answer: 1,
    explanation: "Pada Bab 1 dijelaskan bahwa komputer generasi pertama (1940–1956) menggunakan ribuan Tabung Vakum yang boros daya dan menghasilkan panas tinggi."
  },
  {
    chapterRef: "Bab 1: Sejarah & Generasi Komputer",
    question: "Terobosan teknologi yang memadatkan ribuan transistor mini ke dalam satu keping silikon pada komputer generasi ketiga disebut...",
    options: [
      "Drum Magnetik",
      "Integrated Circuit (IC)",
      "Komputasi Kuantum",
      "Bahasa Mesin Biner"
    ],
    answer: 1,
    explanation: "Integrated Circuit (IC) menjadi ciri khas komputer generasi ketiga (1964–1971) yang membuat ukuran komputer menyusut drastis."
  },
  {
    chapterRef: "Bab 2: Perangkat Keras (Hardware)",
    question: "Bagian di dalam CPU yang bertugas khusus melakukan seluruh perhitungan matematika dan perbandingan logika adalah...",
    options: [
      "Control Unit (CU)",
      "Arithmetic Logic Unit (ALU)",
      "Motherboard",
      "Power Supply Unit"
    ],
    answer: 1,
    explanation: "Pada Bab 2 dijelaskan bahwa CPU terbagi menjadi ALU (perhitungan aritmetika & logika), CU (pengendali instruksi), dan Register."
  },
  {
    chapterRef: "Bab 2: Perangkat Keras (Hardware)",
    question: "Mengapa data yang sedang dikerjakan di dalam RAM akan hilang seketika apabila aliran listrik komputer terputus?",
    options: [
      "Karena RAM menggunakan piringan cakram berputar",
      "Karena RAM bersifat Volatile (penyimpanan sementara)",
      "Karena RAM hanya berfungsi sebagai perangkat output",
      "Karena RAM bersifat Non-Volatile"
    ],
    answer: 1,
    explanation: "RAM bersifat Volatile, artinya membutuhkan aliran listrik terus-menerus untuk mempertahankan data sementara selama komputer menyala."
  },
  {
    chapterRef: "Bab 2: Perangkat Keras (Hardware)",
    question: "Manakah pasangan perangkat keras berikut yang keduanya termasuk kategori Perangkat Masukan (Input Device)?",
    options: [
      "Monitor dan Printer",
      "Scanner dan Mikrofon",
      "Speaker dan Proyektor",
      "SSD dan Harddisk"
    ],
    answer: 1,
    explanation: "Scanner (memindai dokumen) dan Mikrofon (menangkap suara) sama-sama memasukkan data dari luar ke dalam sistem komputer."
  },
  {
    chapterRef: "Bab 3: Perangkat Lunak (Software)",
    question: "Perangkat lunak fundamental yang pertama kali dimuat saat proses booting untuk mengelola RAM, CPU, dan menyediakan antarmuka pengguna adalah...",
    options: [
      "Sistem Operasi (Operating System)",
      "Peramban Web (Browser)",
      "Software Utilitas Antivirus",
      "Compiler Bahasa C++"
    ],
    answer: 0,
    explanation: "Sistem Operasi (seperti Windows, Linux, macOS, Android) adalah fondasi utama pengelola sumber daya perangkat keras."
  },
  {
    chapterRef: "Bab 3: Perangkat Lunak (Software)",
    question: "Sistem operasi Linux dan aplikasi LibreOffice termasuk jenis lisensi Open Source, yang artinya...",
    options: [
      "Hanya boleh dipakai gratis selama 30 hari masa percobaan",
      "Kode sumbernya terbuka dan bebas dipelajari maupun dimodifikasi",
      "Kode sumbernya rahasia dan wajib membeli lisensi mahal",
      "Hanya bisa dijalankan tanpa sistem operasi"
    ],
    answer: 1,
    explanation: "Lisensi Open Source membuka kode sumber (source code) kepada publik untuk dipelajari, dikembangkan, dan didistribusikan ulang."
  },
  {
    chapterRef: "Bab 3: Perangkat Lunak (Software)",
    question: "Program pembantu seperti Antivirus, WinRAR, dan alat pencadangan sistem (Backup Tool) dikelompokkan sebagai...",
    options: [
      "Perangkat Lunak Utilitas (Utility Software)",
      "Perangkat Keras Penyimpanan",
      "Bahasa Pemrograman Tingkat Rendah",
      "Firmware BIOS"
    ],
    answer: 0,
    explanation: "Software Utilitas bertugas merawat, mengoptimalkan, dan melindungi kinerja sistem komputer."
  },
  {
    chapterRef: "Bab 4: Brainware & Keamanan Siber",
    question: "Dalam segitiga sistem komputer, peran Brainware yang bertugas menganalisis kebutuhan pengguna dan merancang arsitektur sistem sebelum dibuat adalah...",
    options: [
      "System Analyst (Analis Sistem)",
      "Operator Entri Data",
      "Teknisi Printer",
      "Perangkat Lunak Utilitas"
    ],
    answer: 0,
    explanation: "System Analyst merancang cetak biru/arsitektur sistem sebelum dieksekusi oleh Programmer menjadi kode aplikasi."
  },
  {
    chapterRef: "Bab 4: Brainware & Keamanan Siber",
    question: "Serangan siber yang menyamar sebagai email atau situs resmi bank untuk menipu korban agar memasukkan kata sandi disebut...",
    options: [
      "Phishing",
      "Ergonomi Digital",
      "Booting",
      "Defragmentasi"
    ],
    answer: 0,
    explanation: "Phishing adalah teknik manipulasi psikologis melalui tautan/pesan palsu untuk mencuri kredensial akun korban."
  },
  {
    chapterRef: "Bab 4: Brainware & Keamanan Siber",
    question: "Penerapan Two-Factor Authentication (2FA) sangat disarankan pada akun digital karena...",
    options: [
      "Mempercepat kecepatan baca tulis SSD",
      "Memberikan lapis verifikasi kedua (seperti kode OTP) selain kata sandi",
      "Mengubah software berbayar menjadi gratis",
      "Menggantikan fungsi CPU saat bermain game"
    ],
    answer: 1,
    explanation: "2FA melindungi akun meskipun kata sandi utama bocor, karena peretas tetap membutuhkan kode verifikasi kedua."
  }
];

/* ==========================================================================
   DATA MINI GAME (16 KARTU KOMPONEN DARI BAB 1 - BAB 4)
   ========================================================================== */
const GAME_ITEMS = [
  { emoji: "💡", name: "Tabung Vakum (ENIAC)", clue: "Komponen elektronik raksasa pada komputer Generasi Pertama", category: "bab1" },
  { emoji: "🔌", name: "Transistor", clue: "Pengganti tabung vakum pada komputer Generasi Kedua", category: "bab1" },
  { emoji: "🔲", name: "Integrated Circuit (IC)", clue: "Keping silikon padat transistor pada komputer Generasi Ketiga", category: "bab1" },
  { emoji: "🔄", name: "Siklus IPOS", clue: "Alur kerja Input -> Process -> Output -> Storage", category: "bab1" },
  { emoji: "🧠", name: "CPU (ALU & Control Unit)", clue: "Otak pemroses perhitungan aritmetika dan logika", category: "bab2" },
  { emoji: "⚡", name: "RAM (Memori Volatile)", clue: "Memori sementara yang datanya hilang saat listrik mati", category: "bab2" },
  { emoji: "💾", name: "SSD & Harddisk", clue: "Media penyimpanan sekunder bersifat Non-Volatile", category: "bab2" },
  { emoji: "🖨️", name: "Scanner & Printer", clue: "Perangkat keras fisik untuk memindai dan mencetak dokumen", category: "bab2" },
  { emoji: "🐧", name: "Linux (Open Source OS)", clue: "Sistem operasi dengan kode sumber terbuka untuk publik", category: "bab3" },
  { emoji: "🪟", name: "Microsoft Windows", clue: "Sistem operasi desktop populer berbasis lisensi Proprietary", category: "bab3" },
  { emoji: "🛡️", name: "Software Antivirus", clue: "Perangkat lunak utilitas untuk mendeteksi virus sistem", category: "bab3" },
  { emoji: "🌐", name: "Google Chrome (Browser)", clue: "Perangkat lunak aplikasi untuk menjelajahi halaman web", category: "bab3" },
  { emoji: "👨‍💻", name: "Programmer & System Analyst", clue: "Manusia perancang dan penulis kode sistem komputer", category: "bab4" },
  { emoji: "🎣", name: "Serangan Phishing", clue: "Penipuan tautan palsu untuk mencuri password pengguna", category: "bab4" },
  { emoji: "🔐", name: "Two-Factor Authentication (2FA)", clue: "Verifikasi lapis kedua menggunakan OTP setelah password", category: "bab4" },
  { emoji: "🔒", name: "Ransomware & Enkripsi", clue: "Ancaman penguncian file tebusan & teknik pengacakan data", category: "bab4" }
];

/* ==========================================================================
   STATE APLIKASI & INISIALISASI
   ========================================================================== */
let currentChapterIdx = 0;
let completedChapters = JSON.parse(localStorage.getItem("mpi_completed_chapters") || "[]");

let simSlideIdx = 0;
let simPlaying = true;
let simInterval = null;

let quizIdx = 0;
let quizScore = 0;
let quizTimerSec = 300;
let quizTimerInterval = null;
let quizAnswered = false;

let gameScore = 0;
let gameCombo = 0;
let gameLives = 3;
let gameTimeLeft = 60;
let gameTimerInterval = null;
let currentGameItem = null;
let gamePool = [];

let isBgmPlaying = false;
let bgmPausedByVideo = false;

/* ==========================================================================
   NAVIGASI HALAMAN & PROGRES
   ========================================================================== */
function navigateTo(pageId) {
  document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
  document.getElementById(`page-${pageId}`).classList.add("active");

  document.querySelectorAll(".nav-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.target === pageId);
  });

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function updateGlobalProgress() {
  const pct = Math.round((completedChapters.length / CHAPTERS.length) * 100);
  document.getElementById("globalProgressText").textContent = `${pct}%`;
  document.getElementById("globalProgressBar").style.width = `${pct}%`;
}

/* ==========================================================================
   LOGIKA BERANDA & 4 BAB MATERI + VIDEO
   ========================================================================== */
function renderHomeChapters() {
  const container = document.getElementById("homeChapterCards");
  container.innerHTML = CHAPTERS.map((chap, idx) => {
    const isDone = completedChapters.includes(chap.id);
    return `
      <div class="home-chap-card">
        <div>
          <span class="badge">${chap.number} ${isDone ? "• ✅ Selesai" : ""}</span>
          <h4>${chap.title}</h4>
          <p>${chap.subtitle}</p>
        </div>
        <button class="btn btn-primary btn-small" onclick="openChapterFromHome(${idx})">
          📖 Pelajari & Tonton Video
        </button>
      </div>
    `;
  }).join("");
}

function openChapterFromHome(idx) {
  navigateTo("materi");
  loadChapter(idx);
}

function renderChapterSidebar() {
  const tabList = document.getElementById("chapterTabs");
  tabList.innerHTML = CHAPTERS.map((chap, idx) => {
    const isDone = completedChapters.includes(chap.id);
    return `
      <button class="chap-tab-btn ${idx === currentChapterIdx ? "active" : ""}" onclick="loadChapter(${idx})">
        <strong>${chap.number}: ${chap.title.split("&")[0]} ${isDone ? "✅" : ""}</strong>
        <small>${chap.subtitle.slice(0, 48)}...</small>
      </button>
    `;
  }).join("");
}

function loadChapter(idx) {
  currentChapterIdx = idx;
  const chap = CHAPTERS[idx];

  document.getElementById("chapBadge").textContent = chap.number;
  document.getElementById("chapTitle").textContent = chap.title;
  document.getElementById("chapSubtitle").textContent = chap.subtitle;
  document.getElementById("chapLongContent").innerHTML = chap.contentHTML;

  const isDone = completedChapters.includes(chap.id);
  const btnComplete = document.getElementById("btnCompleteChapter");
  btnComplete.textContent = isDone ? "✅ Bab Telah Selesai" : "☑️ Tandai Bab Selesai";
  btnComplete.className = isDone ? "btn btn-success" : "btn btn-secondary";

  document.getElementById("btnPrevChap").disabled = idx === 0;
  document.getElementById("btnNextChap").disabled = idx === CHAPTERS.length - 1;

  const videoEl = document.getElementById("localVideoPlayer");
  const sourceEl = document.getElementById("localVideoSource");
  if (videoEl && sourceEl) {
    sourceEl.src = chap.localVideo;
    videoEl.load();
  }

  simSlideIdx = 0;
  simPlaying = true;
  document.getElementById("btnPlayPauseSim").textContent = "⏸️ Jeda";
  renderSimSlide();
  startSimAutoPlay();

  renderChapterSidebar();
}

function changeChapter(delta) {
  const nextIdx = currentChapterIdx + delta;
  if (nextIdx >= 0 && nextIdx < CHAPTERS.length) {
    loadChapter(nextIdx);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

function toggleChapterComplete() {
  const chapId = CHAPTERS[currentChapterIdx].id;
  if (completedChapters.includes(chapId)) {
    completedChapters = completedChapters.filter(id => id !== chapId);
  } else {
    completedChapters.push(chapId);
  }
  localStorage.setItem("mpi_completed_chapters", JSON.stringify(completedChapters));
  loadChapter(currentChapterIdx);
  renderHomeChapters();
  updateGlobalProgress();
}

/* ==========================================================================
   KONTROL PEMUTAR VIDEO (PENJELASAN SINGKAT VIDEO & VIDEO LOKAL MP4)
   ========================================================================== */
function switchVideoMode(mode) {
  const isSim = mode === "simulasi";
  document.getElementById("simVideoPlayer").style.display = isSim ? "block" : "none";
  document.getElementById("ytVideoPlayer").style.display = isSim ? "none" : "block";

  document.getElementById("btnModeSim").classList.toggle("active", isSim);
  document.getElementById("btnModeYt").classList.toggle("active", !isSim);

  if (isSim) {
    const videoEl = document.getElementById("localVideoPlayer");
    if (videoEl) videoEl.pause();
  }
}

function renderSimSlide() {
  const slides = CHAPTERS[currentChapterIdx].slides;
  const s = slides[simSlideIdx];
  document.getElementById("simSlideBadge").textContent = `Poin ${simSlideIdx + 1} / ${slides.length}`;
  document.getElementById("simIcon").textContent = s.icon;
  document.getElementById("simSlideTitle").textContent = s.title;
  document.getElementById("simSlideText").textContent = s.text;
  document.getElementById("simNarration").textContent = s.narration;

  const pct = ((simSlideIdx + 1) / slides.length) * 100;
  document.getElementById("simProgressFill").style.width = `${pct}%`;
}

function startSimAutoPlay() {
  clearInterval(simInterval);
  simInterval = setInterval(() => {
    if (simPlaying) {
      const total = CHAPTERS[currentChapterIdx].slides.length;
      simSlideIdx = (simSlideIdx + 1) % total;
      renderSimSlide();
    }
  }, 4500);
}

function toggleSimPlay() {
  simPlaying = !simPlaying;
  document.getElementById("btnPlayPauseSim").textContent = simPlaying ? "⏸️ Jeda" : "▶️ Putar";
}

function nextSimSlide() {
  const total = CHAPTERS[currentChapterIdx].slides.length;
  simSlideIdx = (simSlideIdx + 1) % total;
  renderSimSlide();
}

function prevSimSlide() {
  const total = CHAPTERS[currentChapterIdx].slides.length;
  simSlideIdx = (simSlideIdx - 1 + total) % total;
  renderSimSlide();
}

/* ==========================================================================
   LOGIKA KUIS INTERAKTIF (12 SOAL — LANGSUNG MULAI TANPA INPUT NAMA)
   ========================================================================== */
function startQuiz() {
  quizIdx = 0;
  quizScore = 0;
  quizTimerSec = 300;
  quizAnswered = false;

  document.getElementById("quizStartScreen").style.display = "none";
  document.getElementById("quizResultScreen").style.display = "none";
  document.getElementById("quizActiveScreen").style.display = "block";

  renderQuizQuestion();
  clearInterval(quizTimerInterval);
  quizTimerInterval = setInterval(() => {
    quizTimerSec--;
    const m = String(Math.floor(quizTimerSec / 60)).padStart(2, "0");
    const s = String(quizTimerSec % 60).padStart(2, "0");
    document.getElementById("quizTimer").textContent = `${m}:${s}`;

    if (quizTimerSec <= 0) {
      finishQuiz();
    }
  }, 1000);
}

function renderQuizQuestion() {
  quizAnswered = false;
  const q = QUIZ_QUESTIONS[quizIdx];

  document.getElementById("quizQuestionCounter").textContent = `Soal ${quizIdx + 1} / ${QUIZ_QUESTIONS.length}`;
  document.getElementById("quizChapterRef").textContent = `Referensi: ${q.chapterRef}`;
  document.getElementById("quizQuestionText").textContent = q.question;
  document.getElementById("quizExplanation").style.display = "none";
  document.getElementById("btnNextQuestion").style.display = "none";

  const optContainer = document.getElementById("quizOptions");
  optContainer.innerHTML = q.options.map((opt, i) => `
    <button class="option-btn" onclick="selectQuizOption(${i})">
      <strong>${String.fromCharCode(65 + i)}.</strong> ${opt}
    </button>
  `).join("");
}

function selectQuizOption(selectedIdx) {
  if (quizAnswered) return;
  quizAnswered = true;

  const q = QUIZ_QUESTIONS[quizIdx];
  const buttons = document.querySelectorAll(".option-btn");

  buttons.forEach((btn, i) => {
    btn.disabled = true;
    if (i === q.answer) btn.classList.add("correct");
    if (i === selectedIdx && i !== q.answer) btn.classList.add("wrong");
  });

  const expBox = document.getElementById("quizExplanation");
  if (selectedIdx === q.answer) {
    quizScore++;
    expBox.innerHTML = `✅ <strong>Benar!</strong> ${q.explanation}`;
  } else {
    expBox.innerHTML = `❌ <strong>Kurang Tepat.</strong> ${q.explanation}`;
  }
  expBox.style.display = "block";

  const nextBtn = document.getElementById("btnNextQuestion");
  nextBtn.textContent = quizIdx === QUIZ_QUESTIONS.length - 1 ? "🏆 Lihat Nilai Akhir" : "Soal Berikutnya ➡️";
  nextBtn.style.display = "inline-flex";
}

function nextQuestion() {
  if (quizIdx < QUIZ_QUESTIONS.length - 1) {
    quizIdx++;
    renderQuizQuestion();
  } else {
    finishQuiz();
  }
}

function finishQuiz() {
  clearInterval(quizTimerInterval);
  document.getElementById("quizActiveScreen").style.display = "none";
  document.getElementById("quizResultScreen").style.display = "block";

  const finalScore = Math.round((quizScore / QUIZ_QUESTIONS.length) * 100);
  let predicate = "Terus Berlatih! 💪";
  if (finalScore >= 85) predicate = "Sangat Memuaskan! 🌟";
  else if (finalScore >= 70) predicate = "Kompeten & Baik! 👏";

  document.getElementById("certPredicateTitle").textContent = predicate;
  document.getElementById("certFinalScore").textContent = finalScore;
  document.getElementById("certSummaryText").textContent =
    `Menjawab benar ${quizScore} dari ${QUIZ_QUESTIONS.length} soal (Mencakup Bab 1, Bab 2, Bab 3, dan Bab 4).`;
}

/* ==========================================================================
   LOGIKA MINI GAME EDUKATIF (KLASIFIKASI KOMPONEN BAB 1 - BAB 4)
   ========================================================================== */
function startGame() {
  gameScore = 0;
  gameCombo = 0;
  gameLives = 3;
  gameTimeLeft = 60;
  gamePool = [...GAME_ITEMS].sort(() => Math.random() - 0.5);

  document.getElementById("gameStartPanel").style.display = "none";
  document.getElementById("gameOverPanel").style.display = "none";
  document.getElementById("gamePlayPanel").style.display = "block";

  updateGameHUD();
  nextGameItem();

  clearInterval(gameTimerInterval);
  gameTimerInterval = setInterval(() => {
    gameTimeLeft--;
    updateGameHUD();
    if (gameTimeLeft <= 0) {
      endGame("Waktu Habis!");
    }
  }, 1000);
}

function updateGameHUD() {
  document.getElementById("gameScore").textContent = gameScore;
  document.getElementById("gameCombo").textContent = `${gameCombo}x`;
  document.getElementById("gameLives").textContent = "❤️".repeat(Math.max(0, gameLives)) || "💔";
  document.getElementById("gameTime").textContent = `${gameTimeLeft}s`;
}

function nextGameItem() {
  if (gamePool.length === 0) {
    gamePool = [...GAME_ITEMS].sort(() => Math.random() - 0.5);
  }
  currentGameItem = gamePool.pop();
  document.getElementById("gameItemEmoji").textContent = currentGameItem.emoji;
  document.getElementById("gameItemName").textContent = currentGameItem.name;
  document.getElementById("gameItemClue").textContent = currentGameItem.clue;
}

function answerGame(chosenCategory) {
  if (!currentGameItem) return;
  const feedback = document.getElementById("gameFeedback");

  if (chosenCategory === currentGameItem.category) {
    gameCombo++;
    const bonus = 10 + (gameCombo * 2);
    gameScore += bonus;
    feedback.style.color = "#059669";
    feedback.textContent = `🎉 Tepat! +${bonus} poin (${currentGameItem.name} sesuai materi).`;
  } else {
    gameCombo = 0;
    gameLives--;
    feedback.style.color = "#dc2626";
    const babLabel = currentGameItem.category.toUpperCase().replace("BAB", "BAB ");
    feedback.textContent = `❌ Salah! "${currentGameItem.name}" termasuk materi ${babLabel}.`;
  }

  updateGameHUD();

  if (gameLives <= 0) {
    endGame("Nyawa Habis! Pelajari kembali ringkasan tiap bab.");
  } else {
    nextGameItem();
  }
}

function endGame(reasonTitle) {
  clearInterval(gameTimerInterval);
  document.getElementById("gamePlayPanel").style.display = "none";
  document.getElementById("gameOverPanel").style.display = "block";
  document.getElementById("gameOverTitle").textContent = reasonTitle;
  document.getElementById("gameOverDesc").textContent =
    `Skor akhir kamu adalah ${gameScore} poin! Semua kartu yang kamu mainkan berasal dari materi Bab 1 hingga Bab 4.`;
}

/* ==========================================================================
   KONTROL BACKSOUND MILIK SENDIRI
   ========================================================================== */
function toggleBgm() {
  const audio = document.getElementById("bgmAudio");
  const btn = document.getElementById("btnToggleBgm");
  if (!audio || !btn) return;

  if (audio.paused) {
    audio.volume = parseFloat(document.getElementById("bgmVolume")?.value || "0.3");
    audio.play().then(() => {
      isBgmPlaying = true;
      bgmPausedByVideo = false;
      btn.textContent = "🔊 Backsound: On";
      btn.className = "btn btn-small btn-primary";
    }).catch((err) => {
      alert("Audio gagal diputar. Pastikan file audio/backsound.mp3 ada dan formatnya didukung. Detail: " + err.message);
    });
  } else {
    audio.pause();
    isBgmPlaying = false;
    bgmPausedByVideo = false;
    btn.textContent = "🎵 Backsound: Off";
    btn.className = "btn btn-small btn-secondary";
  }
}

function setBgmVolume(val) {
  const audio = document.getElementById("bgmAudio");
  if (audio) {
    audio.volume = parseFloat(val);
  }
}

function attachVideoBgmSync() {
  const videoEl = document.getElementById("localVideoPlayer");
  const audio = document.getElementById("bgmAudio");
  const btn = document.getElementById("btnToggleBgm");
  if (!videoEl || !audio || !btn) return;

  videoEl.addEventListener("play", () => {
    if (isBgmPlaying && !audio.paused) {
      audio.pause();
      bgmPausedByVideo = true;
      btn.textContent = "⏸️ Backsound (Video)";
    }
  });

  videoEl.addEventListener("pause", () => {
    if (isBgmPlaying && bgmPausedByVideo) {
      audio.play().catch(() => {});
      bgmPausedByVideo = false;
      btn.textContent = "🔊 Backsound: On";
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderHomeChapters();
  renderChapterSidebar();
  loadChapter(0);
  updateGlobalProgress();
  attachVideoBgmSync();
});