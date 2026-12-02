export type Article = {
  slug: string
  title: string
  excerpt: string
  content: string[]
  category: string
  author: string
  date: string
  readTime: string
  image: string
}

export const articles: Article[] = [
  {
    slug: "cara-memilih-kamera-instax-untuk-pemula",
    title: "Cara Memilih Kamera Instax untuk Pemula",
    excerpt:
      "Bingung mau beli kamera instan pertama? Ini panduan singkat memilih kamera yang sesuai budget dan kebutuhan kamu.",
    content: [
      "Kamera instan seperti Polaroid dan Instax kembali populer belakangan ini, terutama di kalangan anak muda yang suka mengabadikan momen secara fisik. Namun dengan banyaknya pilihan di pasaran, memilih kamera instan pertama bisa jadi membingungkan.",
      "Hal pertama yang perlu dipertimbangkan adalah jenis film yang digunakan. Beberapa kamera memakai format film kecil (mini), sementara yang lain memakai format lebar (square atau wide). Format ini mempengaruhi ukuran hasil cetak dan harga film per lembarnya.",
      "Kedua, perhatikan fitur eksposur otomatis. Kamera entry-level biasanya hanya punya kontrol dasar, sementara kamera kelas menengah ke atas menawarkan mode selfie, flash otomatis, dan pengaturan cahaya yang lebih presisi.",
      "Terakhir, sesuaikan dengan budget. Kamera instan umumnya terjangkau, tapi biaya film-nya yang perlu diperhitungkan dalam jangka panjang, karena setiap lembar cetak butuh film baru."
    ],
    category: "Kamera",
    author: "Tim TokoKu",
    date: "12 Agustus 2026",
    readTime: "4 menit baca",
    image:
      "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=900&q=80"
  },
  {
    slug: "tips-merawat-headphone-agar-awet",
    title: "5 Tips Merawat Headphone Agar Lebih Awet",
    excerpt:
      "Headphone kesayangan cepat rusak? Coba terapkan lima kebiasaan sederhana ini agar usia pakainya lebih panjang.",
    content: [
      "Headphone adalah salah satu aksesori elektronik yang paling sering dipakai sehari-hari, tapi juga rentan rusak jika tidak dirawat dengan benar. Berikut beberapa tips sederhana yang bisa kamu terapkan.",
      "Pertama, hindari menggulung kabel terlalu kencang. Kebiasaan ini bisa membuat kabel di dalam headphone putus meski bagian luarnya terlihat baik-baik saja.",
      "Kedua, simpan headphone di tempat kering dan hindari suhu ekstrem. Kelembapan berlebih bisa merusak komponen elektronik di dalamnya, sementara panas berlebih bisa merusak busa earpad.",
      "Ketiga, bersihkan earpad secara rutin menggunakan kain lembap agar tidak menumpuk kotoran dan minyak dari kulit. Keempat, jangan menyetel volume terlalu keras dalam waktu lama karena bisa merusak driver speaker.",
      "Kelima, gunakan hardcase saat bepergian untuk melindungi dari benturan. Dengan perawatan yang tepat, headphone bisa bertahan bertahun-tahun lebih lama."
    ],
    category: "Audio",
    author: "Tim TokoKu",
    date: "3 Agustus 2026",
    readTime: "3 menit baca",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900&q=80"
  },
  {
    slug: "perbedaan-smartwatch-dan-fitness-tracker",
    title: "Smartwatch vs Fitness Tracker, Mana yang Cocok untukmu?",
    excerpt:
      "Keduanya sama-sama dipakai di pergelangan tangan, tapi fungsi dan target penggunanya cukup berbeda. Ini penjelasannya.",
    content: [
      "Banyak orang masih menyamakan smartwatch dengan fitness tracker, padahal keduanya punya fokus fungsi yang berbeda meski bentuknya mirip.",
      "Fitness tracker dirancang khusus untuk memantau aktivitas fisik seperti langkah kaki, detak jantung, dan kualitas tidur. Ukurannya biasanya lebih ringkas, baterainya lebih tahan lama, dan harganya lebih terjangkau.",
      "Smartwatch, di sisi lain, menawarkan fungsi yang lebih luas — mulai dari notifikasi ponsel, panggilan telepon, hingga instalasi aplikasi pihak ketiga. Trade-off-nya adalah baterai yang lebih boros dan harga yang umumnya lebih mahal.",
      "Jika kamu fokus pada olahraga dan kesehatan dengan budget terbatas, fitness tracker sudah lebih dari cukup. Tapi jika kamu ingin perangkat yang bisa menggantikan sebagian fungsi ponsel, smartwatch adalah pilihan yang lebih tepat."
    ],
    category: "Wearable",
    author: "Tim TokoKu",
    date: "28 Juli 2026",
    readTime: "5 menit baca",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=900&q=80"
  },
  {
    slug: "kenali-tanda-laptop-butuh-upgrade",
    title: "5 Tanda Laptopmu Sudah Waktunya Diupgrade",
    excerpt:
      "Laptop terasa lemot padahal file kerja makin banyak? Kenali dulu tanda-tandanya sebelum memutuskan beli baru.",
    content: [
      "Laptop yang melambat seiring waktu adalah hal wajar, tapi ada beberapa tanda yang menunjukkan sudah saatnya kamu mempertimbangkan upgrade atau penggantian.",
      "Pertama, aplikasi dasar seperti browser atau pengolah kata sudah terasa berat dan sering not responding. Kedua, baterai tidak lagi bisa bertahan lebih dari satu jam meski sudah dikalibrasi ulang.",
      "Ketiga, penyimpanan selalu penuh meski sudah rutin dibersihkan — ini menandakan kapasitas SSD/HDD sudah tidak lagi mencukupi kebutuhan. Keempat, laptop sering overheat dan kipas berbunyi kencang meski hanya menjalankan tugas ringan.",
      "Kelima, sistem operasi atau software penting sudah tidak lagi mendapat update resmi karena spesifikasi hardware yang ketinggalan. Jika kamu mengalami tiga atau lebih tanda ini, kemungkinan besar sudah waktunya mempertimbangkan laptop baru."
    ],
    category: "Laptop",
    author: "Tim TokoKu",
    date: "15 Juli 2026",
    readTime: "4 menit baca",
    image:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=900&q=80"
  },
  {
    slug: "panduan-memilih-drone-untuk-fotografi",
    title: "Panduan Memilih Drone untuk Fotografi dan Videografi",
    excerpt:
      "Tertarik terjun ke dunia aerial photography? Ini hal-hal yang perlu kamu perhatikan sebelum membeli drone pertama.",
    content: [
      "Drone kini bukan lagi barang mewah eksklusif, tapi sudah jadi alat yang cukup terjangkau untuk hobi fotografi dan videografi. Namun memilih drone yang tepat tetap butuh pertimbangan matang.",
      "Pertama, perhatikan kualitas kamera dan stabilizer (gimbal). Drone dengan gimbal 3-axis umumnya menghasilkan footage yang jauh lebih stabil dibanding gimbal 2-axis atau tanpa stabilizer sama sekali.",
      "Kedua, cek daya tahan baterai dan jarak kendali maksimum. Drone entry-level biasanya hanya bertahan 15-20 menit per baterai dengan jarak kendali terbatas, sementara drone kelas menengah bisa mencapai 30 menit lebih.",
      "Ketiga, pahami regulasi penerbangan drone di area kamu, termasuk batas ketinggian dan zona terlarang seperti bandara. Terakhir, pertimbangkan portabilitas — drone lipat lebih mudah dibawa bepergian dibanding drone dengan rangka tetap."
    ],
    category: "Drone",
    author: "Tim TokoKu",
    date: "2 Juli 2026",
    readTime: "5 menit baca",
    image:
      "https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=900&q=80"
  },
  {
    slug: "cara-mengenali-produk-elektronik-original",
    title: "Cara Mengenali Produk Elektronik Original vs KW",
    excerpt:
      "Marak produk elektronik tiruan beredar di pasaran. Kenali ciri-cirinya agar tidak tertipu saat berbelanja.",
    content: [
      "Belanja gadget secara online memang praktis, tapi risiko mendapat produk tiruan atau KW tetap ada jika tidak berhati-hati. Berikut cara mengenali produk elektronik original.",
      "Pertama, selalu beli dari toko atau distributor resmi yang terpercaya. Produk resmi biasanya dilengkapi kartu garansi, nomor seri yang bisa diverifikasi di situs resmi brand, dan kemasan dengan segel utuh.",
      "Kedua, perhatikan kualitas material dan finishing. Produk KW umumnya memiliki finishing yang kurang rapi, material terasa lebih ringan atau murahan, dan logo brand yang kurang presisi.",
      "Ketiga, waspadai harga yang jauh di bawah pasaran — ini seringkali jadi tanda paling jelas dari produk tiruan. Terakhir, cek ulasan dan rating penjual sebelum melakukan pembelian, terutama untuk produk dengan harga tinggi."
    ],
    category: "Tips Belanja",
    author: "Tim TokoKu",
    date: "20 Juni 2026",
    readTime: "4 menit baca",
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=900&q=80"
  },
  {
    slug: "mengenal-ai-agent-otonom-di-era-modern",
    title: "Mengenal AI Agent: Asisten Digital yang Bisa Bekerja Mandiri",
    excerpt:
      "Berbeda dengan chatbot biasa, AI agent mampu merencanakan langkah, memanggil tools, dan menyelesaikan tugas kompleks secara otomatis.",
    content: [
      "Jika sebelumnya kita terbiasa memberi satu perintah lalu mendapat satu jawaban dari chatbot AI, kini tren teknologi bergeser ke AI Agent yang mampu bekerja secara otonom.",
      "AI Agent tidak hanya menghasilkan teks, tetapi juga dapat memecah tujuan besar menjadi sub-tugas, mengakses API, membaca dokumen, hingga memverifikasi hasil pekerjaannya sendiri.",
      "Di dunia kerja modern, AI agent mulai dipakai untuk otomatisasi riset pasar, pemantauan sistem server, pengelolaan jadwal, hingga membantu developer menulis dan menguji kode.",
      "Ke depannya, kolaborasi antara manusia dan AI agent akan membuat alur kerja jauh lebih cepat tanpa menghilangkan kontrol dan validasi dari pengguna."
    ],
    category: "AI",
    author: "Tim TokoKu",
    date: "1 Desember 2026",
    readTime: "5 menit baca",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=900&q=80"
  },
  {
    slug: "apa-itu-npu-di-laptop-ai-modern",
    title: "Apa Itu NPU di Laptop Modern dan Kenapa Penting untuk AI?",
    excerpt:
      "Laptop keluaran terbaru kini dibekali chip NPU khusus. Ketahui fungsi Neural Processing Unit untuk menjalankan AI langsung di perangkat.",
    content: [
      "Selain CPU dan GPU, prosesor laptop modern kini menyertakan komponen baru bernama NPU (Neural Processing Unit) yang dirancang khusus untuk beban kerja kecerdasan buatan.",
      "Keunggulan utama NPU adalah efisiensi daya. Tugas seperti blur latar belakang video call, transkripsi suara real-time, dan ringkasan dokumen lokal bisa berjalan tanpa menguras baterai.",
      "Dengan adanya NPU, banyak fitur AI kini dapat diproses langsung di perangkat (on-device AI) tanpa harus selalu mengirim data ke server cloud.",
      "Bagi pekerja kreatif, pelajar, maupun profesional, memilih laptop dengan NPU minimal 40 TOPS menjadi investasi jangka panjang yang sangat relevan."
    ],
    category: "AI",
    author: "Tim TokoKu",
    date: "30 November 2026",
    readTime: "4 menit baca",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?w=900&q=80"
  },
  {
    slug: "edge-ai-pemrosesan-cerdas-tanpa-internet",
    title: "Edge AI: Saat Perangkat Pintar Berpikir Tanpa Bergantung Cloud",
    excerpt:
      "Edge AI memungkinkan kamera CCTV, smartphone, dan perangkat IoT mengambil keputusan cepat secara lokal dengan latensi nyaris nol.",
    content: [
      "Edge AI adalah konsep menjalankan model kecerdasan buatan langsung di perangkat keras lokal, bukan di pusat data cloud yang jauh.",
      "Keuntungan paling terasa adalah kecepatan respons dan privasi. Kamera keamanan pintar misalnya, dapat mendeteksi gerakan mencurigakan seketika tanpa mengunggah seluruh rekaman video ke internet.",
      "Selain itu, Edge AI tetap bekerja meski koneksi internet terputus, sehingga sangat andal untuk sistem otomasi rumah, kendaraan pintar, dan perangkat medis portabel.",
      "Seiring makin kecil dan efisiennya model AI modern, teknologi Edge AI akan menjadi standar baru di hampir semua perangkat elektronik konsumen."
    ],
    category: "AI",
    author: "Tim TokoKu",
    date: "28 November 2026",
    readTime: "4 menit baca",
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=900&q=80"
  },
  {
    slug: "multimodal-ai-teks-gambar-dan-suara",
    title: "Multimodal AI: Ketika Satu Model Memahami Teks, Gambar, dan Suara",
    excerpt:
      "Generasi baru AI tidak lagi terbatas pada teks. Model multimodal mampu melihat foto, mendengar audio, dan merespons secara alami.",
    content: [
      "Model AI awal umumnya hanya unggul di satu jenis data: ada yang khusus teks, ada yang khusus gambar. Kini era Multimodal AI menyatukan semuanya dalam satu sistem.",
      "Dengan multimodal AI, kamu bisa memotret komponen elektronik yang rusak lalu bertanya cara memperbaikinya, atau mengunggah grafik rapat untuk dirangkum otomatis.",
      "Kemampuan memproses suara secara real-time juga membuka pengalaman asisten virtual yang jauh lebih natural, lengkap dengan pemahaman konteks dan intonasi.",
      "Teknologi ini memperluas aksesibilitas digital dan memudahkan siapa saja berinteraksi dengan komputer tanpa hambatan teknis."
    ],
    category: "AI",
    author: "Tim TokoKu",
    date: "26 November 2026",
    readTime: "4 menit baca",
    image:
      "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=900&q=80"
  },
  {
    slug: "wifi-7-kecepatan-dan-stabilitas-jaringan-baru",
    title: "Mengenal Wi-Fi 7: Standar Nirkabel Ultra Cepat untuk Rumah & Kantor",
    excerpt:
      "Wi-Fi 7 hadir dengan kanal 320 MHz dan Multi-Link Operation. Simak perbedaannya dibanding Wi-Fi 6 dan kapan waktu tepat untuk upgrade.",
    content: [
      "Wi-Fi 7 (IEEE 802.11be) membawa lompatan besar dalam kecepatan transfer data dan kestabilan koneksi nirkabel dibanding generasi sebelumnya.",
      "Fitur unggulannya adalah Multi-Link Operation (MLO), yang memungkinkan perangkat terhubung ke pita 5 GHz dan 6 GHz secara bersamaan demi latensi serendah mungkin.",
      "Teknologi ini sangat terasa manfaatnya untuk streaming video 8K, cloud gaming, transfer file berukuran besar, serta rumah yang penuh perangkat smart home.",
      "Pastikan router dan perangkat penerima (laptop atau smartphone) sama-sama mendukung Wi-Fi 7 agar performanya bisa dinikmati secara maksimal."
    ],
    category: "Teknologi",
    author: "Tim TokoKu",
    date: "24 November 2026",
    readTime: "5 menit baca",
    image:
      "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=900&q=80"
  },
  {
    slug: "standar-matter-membuat-smart-home-lebih-praktis",
    title: "Standar Matter: Akhir dari Ribetnya Ekosistem Smart Home yang Terpisah",
    excerpt:
      "Dulu lampu pintar merek A sulit terhubung ke aplikasi merek B. Dengan protokol Matter, semua perangkat smart home kini saling kompatibel.",
    content: [
      "Salah satu masalah terbesar saat membangun smart home adalah fragmentasi ekosistem—perangkat dari satu merek sering kali tidak mau terhubung ke sistem merek lain.",
      "Matter hadir sebagai standar terbuka yang didukung Apple, Google, Amazon, dan Samsung untuk menyatukan komunikasi antarperangkat rumah pintar.",
      "Dengan label Matter, pengguna cukup memindai kode QR untuk memasangkan lampu, kunci pintu, atau sensor suhu ke ekosistem apa pun yang dipakai di rumah.",
      "Selain lebih praktis, Matter bekerja secara lokal melalui jaringan rumah sehingga responsnya lebih cepat dan tetap aman."
    ],
    category: "Smart Home",
    author: "Tim TokoKu",
    date: "22 November 2026",
    readTime: "4 menit baca",
    image:
      "https://images.unsplash.com/photo-1558002038-1055907df827?w=900&q=80"
  },
  {
    slug: "charger-gan-teknologi-pengisian-daya-ringkas",
    title: "Kenapa Charger GaN Jauh Lebih Kecil Tapi Bisa Mengisi Daya Laptop?",
    excerpt:
      "Gallium Nitride (GaN) menggantikan silikon tradisional pada adaptor daya. Hasilnya charger lebih mungil, dingin, dan bertenaga tinggi.",
    content: [
      "Jika kamu pernah heran melihat charger 100W modern berukuran jauh lebih kecil dari adaptor laptop lawas, jawabannya adalah material Gallium Nitride (GaN).",
      "GaN mampu menghantarkan tegangan listrik tinggi dengan hambatan dan panas yang jauh lebih rendah dibanding semikonduktor silikon konvensional.",
      "Karena panas yang dihasilkan lebih sedikit, komponen di dalam charger bisa disusun lebih rapat tanpa mengorbankan keamanan.",
      "Satu charger GaN multi-port kini cukup untuk mengisi daya laptop, tablet, dan smartphone sekaligus saat bepergian."
    ],
    category: "Teknologi",
    author: "Tim TokoKu",
    date: "20 November 2026",
    readTime: "3 menit baca",
    image:
      "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=900&q=80"
  },
  {
    slug: "passkey-menggantikan-password-konvensional",
    title: "Passkey: Masa Depan Keamanan Login Tanpa Password yang Mudah Diretas",
    excerpt:
      "Password sering bocor dan mudah ditebak. Kenali cara kerja Passkey berbasis biometrik yang jauh lebih aman dari serangan phishing.",
    content: [
      "Mengingat puluhan password rumit sering membuat orang memakai kombinasi yang sama di banyak akun, yang sangat berisiko saat terjadi kebocoran data.",
      "Passkey mengatasi masalah ini menggunakan kriptografi kunci publik. Kunci privat tersimpan aman di perangkatmu dan hanya terbuka lewat sidik jari, Face ID, atau PIN perangkat.",
      "Karena tidak ada password yang diketik atau dikirim ke server, serangan phishing lewat situs palsu hampir tidak bisa mencuri akses akunmu.",
      "Saat ini layanan besar seperti Google, Apple, Microsoft, dan berbagai platform e-commerce sudah mendukung login menggunakan Passkey."
    ],
    category: "Keamanan",
    author: "Tim TokoKu",
    date: "18 November 2026",
    readTime: "4 menit baca",
    image:
      "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=900&q=80"
  },
  {
    slug: "thunderbolt-5-satu-kabel-untuk-semua-kebutuhan",
    title: "Thunderbolt 5: Transfer Data 120 Gbps dalam Satu Kabel USB-C",
    excerpt:
      "Standar konektivitas terbaru Thunderbolt 5 menggandakan bandwidth untuk monitor resolusi tinggi, SSD eksternal super cepat, dan eGPU.",
    content: [
      "Meski bentuk konektornya tetap menggunakan USB-C yang familiar, Thunderbolt 5 membawa peningkatan kecepatan yang sangat masif hingga 80 Gbps dua arah dan 120 Gbps untuk tampilan layar.",
      "Bagi editor video dan kreator 3D, memindahkan footage mentah berukuran ratusan gigabyte dari SSD eksternal kini bisa selesai dalam hitungan detik.",
      "Satu kabel Thunderbolt 5 juga sanggup menyalurkan daya pengisian hingga 240W sekaligus menggerakkan beberapa monitor 4K ber-refresh rate tinggi.",
      "Kehadiran standar ini makin memantapkan masa depan meja kerja minimalis yang hanya mengandalkan satu kabel utama."
    ],
    category: "Teknologi",
    author: "Tim TokoKu",
    date: "16 November 2026",
    readTime: "4 menit baca",
    image:
      "https://images.unsplash.com/photo-1591488320449-011701bb6704?w=900&q=80"
  },
  {
    slug: "layar-tandem-oled-lebih-terang-dan-awet",
    title: "Mengenal Teknologi Layar Tandem OLED pada Tablet dan Laptop Modern",
    excerpt:
      "Menumpuk dua panel OLED membuat layar jauh lebih terang, hemat daya, dan lebih tahan terhadap risiko burn-in.",
    content: [
      "Layar OLED terkenal dengan warna hitam pekat dan kontras sempurna, namun dulu sering terkendala tingkat kecerahan maksimal dan risiko burn-in.",
      "Teknologi Tandem OLED memecahkan masalah itu dengan menumpuk dua lapisan emitor organik yang bekerja bersamaan menghasilkan cahaya.",
      "Hasilnya adalah layar yang tetap terbaca jelas di bawah sinar matahari langsung, namun beban kerja tiap lapisan lebih ringan sehingga umurnya jauh lebih panjang.",
      "Inovasi ini kini mulai hadir di tablet profesional dan laptop flagship untuk kebutuhan desain warna yang presisi."
    ],
    category: "Teknologi",
    author: "Tim TokoKu",
    date: "14 November 2026",
    readTime: "4 menit baca",
    image:
      "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=900&q=80"
  },
  {
    slug: "spatial-computing-dan-masa-depan-ar-vr",
    title: "Spatial Computing: Menggabungkan Dunia Nyata dengan Layar Digital 3D",
    excerpt:
      "Bukan sekadar headset game, spatial computing mulai mengubah cara orang bekerja, belajar, dan menonton hiburan di ruang virtual.",
    content: [
      "Spatial computing memadukan realitas fisik dengan elemen digital interaktif melalui headset AR/VR beresolusi tinggi dan pelacakan tangan yang presisi.",
      "Pengguna bisa membuka beberapa layar kerja virtual raksasa di ruang tamu tanpa perlu membeli monitor fisik berukuran besar.",
      "Di bidang pendidikan dan teknik, simulasi 3D interaktif membantu pelajar memahami anatomi, arsitektur, hingga perakitan mesin secara visual.",
      "Seiring bobot perangkat yang makin ringan seperti kacamata biasa, spatial computing berpotensi menjadi perangkat komputasi generasi berikutnya."
    ],
    category: "Teknologi",
    author: "Tim TokoKu",
    date: "12 November 2026",
    readTime: "5 menit baca",
    image:
      "https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?w=900&q=80"
  },
  {
    slug: "baterai-silicon-carbon-smartphone-tipis-tahan-lama",
    title: "Baterai Silicon-Carbon: Rahasia HP Tipis dengan Kapasitas 6000 mAh+",
    excerpt:
      "Teknologi anoda silikon-karbon meningkatkan kepadatan energi baterai secara drastis tanpa membuat bodi smartphone menjadi tebal.",
    content: [
      "Selama bertahun-tahun kapasitas baterai smartphone rata-rata tertahan di angka 4500–5000 mAh karena keterbatasan fisik baterai lithium-ion berbasis grafit.",
      "Inovasi baterai Silicon-Carbon mengganti sebagian grafit dengan material silikon yang mampu menyimpan ion lithium jauh lebih padat.",
      "Dampaknya sangat nyata: smartphone flagship modern kini bisa mengemas baterai 6000 mAh ke atas dalam bodi yang tetap tipis dan ringan.",
      "Selain daya tahan lebih lama, baterai generasi baru ini juga lebih tangguh menghadapi suhu dingin ekstrem."
    ],
    category: "Teknologi",
    author: "Tim TokoKu",
    date: "10 November 2026",
    readTime: "4 menit baca",
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=900&q=80"
  },
  {
    slug: "ai-dalam-fotografi-komputasional-smartphone",
    title: "Peran AI di Kamera HP: Bagaimana Computational Photography Bekerja?",
    excerpt:
      "Sensor kamera smartphone kecil, tapi hasilnya bisa menyaingi kamera besar. Semua berkat pemrosesan AI di balik layar.",
    content: [
      "Setiap kali kamu menekan tombol shutter di smartphone modern, kamera sebenarnya mengambil beberapa frame foto sekaligus dengan eksposur berbeda.",
      "Algoritma AI kemudian menggabungkan detail terbaik dari tiap frame, mengurangi noise di kondisi minim cahaya, dan menjaga warna kulit tetap natural.",
      "Fitur terbaru seperti penghapus objek otomatis dan peningkatan ketajaman zoom jarak jauh juga sepenuhnya ditenagai model pembelajaran mesin.",
      "Meski begitu, pemahaman komposisi dan pencahayaan tetap menjadi kunci utama agar hasil foto terlihat hidup."
    ],
    category: "AI",
    author: "Tim TokoKu",
    date: "8 November 2026",
    readTime: "4 menit baca",
    image:
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=900&q=80"
  },
  {
    slug: "wearable-kesehatan-berbasis-ai-pantau-dini",
    title: "Wearable Kesehatan Berbasis AI: Deteksi Dini Pola Tidur dan Stres",
    excerpt:
      "Smartwatch dan smart ring modern tidak hanya menghitung langkah, tapi juga menganalisis tren kesehatan jangka panjang dengan AI.",
    content: [
      "Perangkat wearable seperti smartwatch dan smart ring kini dilengkapi sensor detak jantung optik, SpO2, suhu kulit, hingga variabilitas detak jantung (HRV).",
      "Dengan bantuan AI, data mentah harian tersebut diolah menjadi skor kesiapan tubuh yang mudah dipahami pengguna awam.",
      "Jika terjadi pola tidak biasa seperti penurunan kualitas tidur beruntun atau detak jantung istirahat yang melonjak, perangkat dapat memberi peringatan dini.",
      "Tentu wearable bukan pengganti diagnosis dokter, namun sangat membantu membangun gaya hidup yang lebih sadar kesehatan."
    ],
    category: "Wearable",
    author: "Tim TokoKu",
    date: "6 November 2026",
    readTime: "4 menit baca",
    image:
      "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=900&q=80"
  },
  {
    slug: "rag-teknik-ai-menjawab-dari-data-internal",
    title: "Apa Itu RAG? Cara AI Menjawab Akurat Berdasarkan Dokumen Perusahaan",
    excerpt:
      "Retrieval-Augmented Generation (RAG) mencegah AI mengarang jawaban dengan mengambil referensi langsung dari database terpercaya.",
    content: [
      "Salah satu kelemahan model bahasa AI adalah halusinasi—memberi jawaban yang terdengar meyakinkan padahal faktanya keliru.",
      "Teknik RAG (Retrieval-Augmented Generation) mengatasi hal ini dengan mencari potongan dokumen relevan dari basis data internal sebelum AI menyusun jawaban.",
      "Pendekatan ini banyak dipakai untuk chatbot layanan pelanggan, sistem pencarian SOP kantor, hingga asisten riset hukum dan medis.",
      "Karena data diambil secara dinamis, informasi bisa selalu mutakhir tanpa perlu melatih ulang model AI dari nol."
    ],
    category: "AI",
    author: "Tim TokoKu",
    date: "4 November 2026",
    readTime: "5 menit baca",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&q=80"
  },
  {
    slug: "komputasi-kuantum-apa-bedanya-dengan-komputer-biasa",
    title: "Komputasi Kuantum: Penjelasan Sederhana untuk Pemula",
    excerpt:
      "Jika komputer biasa memakai bit 0 dan 1, komputer kuantum memakai qubit. Simak potensi revolusionernya di dunia sains dan keamanan.",
    content: [
      "Komputer klasik yang kita gunakan sehari-hari memproses informasi dalam bentuk bit biner yang bernilai 0 atau 1 pada satu waktu.",
      "Sebaliknya, komputer kuantum memanfaatkan sifat fisika kuantum bernama superposisi, sehingga qubit dapat merepresentasikan kombinasi 0 dan 1 secara bersamaan.",
      "Kemampuan ini membuat komputer kuantum sangat potensial untuk memecahkan simulasi molekul obat baru, optimasi logistik kompleks, dan pemodelan iklim.",
      "Di sisi lain, perkembangan kuantum juga mendorong industri keamanan siber menyiapkan algoritma enkripsi tahan kuantum (post-quantum cryptography)."
    ],
    category: "Teknologi",
    author: "Tim TokoKu",
    date: "2 November 2026",
    readTime: "5 menit baca",
    image:
      "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=900&q=80"
  },
  {
    slug: "robotika-rumah-tangga-dengan-navigasi-ai",
    title: "Evolusi Robot Vacuum & Robot Rumah Tangga dengan Navigasi AI Vision",
    excerpt:
      "Robot pembersih modern kini tak sekadar menabrak dinding—sensor LiDAR dan kamera AI membantunya mengenali kabel hingga mainan.",
    content: [
      "Generasi awal robot vacuum sering tersangkut di kabel charger atau menabrak kaki meja karena hanya mengandalkan sensor benturan sederhana.",
      "Kini robot rumah tangga modern memadukan pemetaan laser LiDAR dengan kamera AI untuk mengenali jenis rintangan secara real-time.",
      "Stasiun dock-nya pun makin mandiri: mampu mengosongkan debu, mencuci kain pel dengan air panas, hingga mengeringkannya otomatis.",
      "Integrasi dengan perintah suara dan jadwal pintar menjadikan perawatan rumah jauh lebih efisien bagi keluarga sibuk."
    ],
    category: "Smart Home",
    author: "Tim TokoKu",
    date: "31 Oktober 2026",
    readTime: "4 menit baca",
    image:
      "https://images.unsplash.com/photo-1518314916381-77a37c2a49ae?w=900&q=80"
  },
  {
    slug: "tablet-e-ink-berwarna-untuk-baca-dan-catatan",
    title: "Tablet E-Ink Berwarna: Solusi Nyaman Membaca dan Mencatat Tanpa Silau",
    excerpt:
      "Layar E-Ink menyerupai kertas asli sehingga ramah di mata. Kini hadir versi berwarna untuk membaca komik, PDF, dan grafik.",
    content: [
      "Menatap layar LCD atau OLED selama berjam-jam sering membuat mata cepat lelah akibat pancaran cahaya langsung.",
      "Layar E-Ink bekerja dengan memantulkan cahaya sekitar seperti kertas fisik, sehingga sangat nyaman untuk membaca e-book maupun dokumen panjang.",
      "Generasi terbaru tablet E-Ink berwarna memudahkan pembaca menandai highlight warna-warni pada jurnal, melihat diagram, serta menggambar sketsa ringan.",
      "Ditambah konsumsi daya yang sangat irit, satu kali pengisian baterai bisa bertahan hingga berminggu-minggu."
    ],
    category: "Teknologi",
    author: "Tim TokoKu",
    date: "29 Oktober 2026",
    readTime: "4 menit baca",
    image:
      "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=900&q=80"
  },
  {
    slug: "voice-ai-terjemahan-real-time-lintas-bahasa",
    title: "Voice AI Real-Time: Komunikasi Lintas Bahasa Makin Tanpa Batas",
    excerpt:
      "Penerjemah suara berbasis AI kini mampu menerjemahkan percakapan langsung dengan jeda hitungan milidetik dan intonasi alami.",
    content: [
      "Teknologi pengenalan suara dan sintesis vokal AI telah berkembang pesat hingga mampu melakukan terjemahan percakapan dua arah secara langsung.",
      "Fitur ini mulai tertanam di earbud pintar, smartphone, dan aplikasi rapat online untuk menjembatani komunikasi tim internasional.",
      "Selain menerjemahkan kata, model suara terbaru dapat mempertahankan gaya bicara dan emosi penutur agar percakapan terasa lebih manusiawi.",
      "Bagi pelancong maupun pebisnis global, Voice AI menjadi alat bantu komunikasi yang sangat praktis."
    ],
    category: "AI",
    author: "Tim TokoKu",
    date: "27 Oktober 2026",
    readTime: "4 menit baca",
    image:
      "https://images.unsplash.com/photo-1589254065878-42c9da997008?w=900&q=80"
  },
  {
    slug: "green-tech-tren-hardware-ramah-lingkungan",
    title: "Green Tech: Tren Gadget Modular dan Material Daur Ulang di Industri IT",
    excerpt:
      "Produsen teknologi kini berlomba membuat laptop dan smartphone yang mudah diperbaiki, hemat energi, dan memakai bahan daur ulang.",
    content: [
      "Limbah elektronik (e-waste) menjadi isu global yang mendorong produsen gadget beralih ke desain produk yang lebih berkelanjutan.",
      "Konsep desain modular memudahkan pengguna mengganti sendiri baterai, RAM, SSD, hingga port USB yang rusak tanpa harus membuang seluruh perangkat.",
      "Banyak brand besar juga mulai menggunakan aluminium, plastik laut, dan logam tanah jarang hasil daur ulang pada bodi perangkat mereka.",
      "Memilih perangkat dengan dukungan update software panjang dan suku cadang mudah ditemukan adalah langkah nyata mendukung teknologi ramah lingkungan."
    ],
    category: "Teknologi",
    author: "Tim TokoKu",
    date: "25 Oktober 2026",
    readTime: "4 menit baca",
    image:
      "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=900&q=80"
  }
]

export function getArticleBySlug(slug: string) {
  return articles.find((a) => a.slug === slug)
}

export function getRelatedArticles(
  currentSlug: string,
  category: string,
  limit = 3
) {
  return articles
    .filter((a) => a.slug !== currentSlug && a.category === category)
    .concat(
      articles.filter((a) => a.slug !== currentSlug && a.category !== category)
    )
    .slice(0, limit)
}
