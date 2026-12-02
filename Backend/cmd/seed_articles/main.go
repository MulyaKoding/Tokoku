package main

import (
	"bytes"
	"encoding/json"
	"fmt"
	"io"
	"log"
	"net/http"
	"net/url"
	"os"
	"strings"
	"time"

	"github.com/joho/godotenv"
)

type articleSeed struct {
	Slug        string
	Title       string
	Description string
	Content     []string
	ReadTime    string
	CoverURL    string
}

var techArticles = []articleSeed{
	{
		Slug:        "mengenal-ai-agent-otonom-di-era-modern",
		Title:       "Mengenal AI Agent: Asisten Digital yang Bisa Bekerja Mandiri",
		Description: "Berbeda dengan chatbot biasa, AI agent mampu merencanakan langkah, memanggil tools, dan menyelesaikan tugas kompleks secara otomatis.",
		Content: []string{
			"Jika sebelumnya kita terbiasa memberi satu perintah lalu mendapat satu jawaban dari chatbot AI, kini tren teknologi bergeser ke AI Agent yang mampu bekerja secara otonom.",
			"AI Agent tidak hanya menghasilkan teks, tetapi juga dapat memecah tujuan besar menjadi sub-tugas, mengakses API, membaca dokumen, hingga memverifikasi hasil pekerjaannya sendiri.",
			"Di dunia kerja modern, AI agent mulai dipakai untuk otomatisasi riset pasar, pemantauan sistem server, pengelolaan jadwal, hingga membantu developer menulis dan menguji kode.",
			"Ke depannya, kolaborasi antara manusia dan AI agent akan membuat alur kerja jauh lebih cepat tanpa menghilangkan kontrol dan validasi dari pengguna.",
		},
		ReadTime: "5 menit baca",
		CoverURL: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=900&q=80",
	},
	{
		Slug:        "apa-itu-npu-di-laptop-ai-modern",
		Title:       "Apa Itu NPU di Laptop Modern dan Kenapa Penting untuk AI?",
		Description: "Laptop keluaran terbaru kini dibekali chip NPU khusus. Ketahui fungsi Neural Processing Unit untuk menjalankan AI langsung di perangkat.",
		Content: []string{
			"Selain CPU dan GPU, prosesor laptop modern kini menyertakan komponen baru bernama NPU (Neural Processing Unit) yang dirancang khusus untuk beban kerja kecerdasan buatan.",
			"Keunggulan utama NPU adalah efisiensi daya. Tugas seperti blur latar belakang video call, transkripsi suara real-time, dan ringkasan dokumen lokal bisa berjalan tanpa menguras baterai.",
			"Dengan adanya NPU, banyak fitur AI kini dapat diproses langsung di perangkat (on-device AI) tanpa harus selalu mengirim data ke server cloud.",
			"Bagi pekerja kreatif, pelajar, maupun profesional, memilih laptop dengan NPU minimal 40 TOPS menjadi investasi jangka panjang yang sangat relevan.",
		},
		ReadTime: "4 menit baca",
		CoverURL: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=900&q=80",
	},
	{
		Slug:        "edge-ai-pemrosesan-cerdas-tanpa-internet",
		Title:       "Edge AI: Saat Perangkat Pintar Berpikir Tanpa Bergantung Cloud",
		Description: "Edge AI memungkinkan kamera CCTV, smartphone, dan perangkat IoT mengambil keputusan cepat secara lokal dengan latensi nyaris nol.",
		Content: []string{
			"Edge AI adalah konsep menjalankan model kecerdasan buatan langsung di perangkat keras lokal, bukan di pusat data cloud yang jauh.",
			"Keuntungan paling terasa adalah kecepatan respons dan privasi. Kamera keamanan pintar misalnya, dapat mendeteksi gerakan mencurigakan seketika tanpa mengunggah seluruh rekaman video ke internet.",
			"Selain itu, Edge AI tetap bekerja meski koneksi internet terputus, sehingga sangat andal untuk sistem otomasi rumah, kendaraan pintar, dan perangkat medis portabel.",
			"Seiring makin kecil dan efisiennya model AI modern, teknologi Edge AI akan menjadi standar baru di hampir semua perangkat elektronik konsumen.",
		},
		ReadTime: "4 menit baca",
		CoverURL: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=900&q=80",
	},
	{
		Slug:        "multimodal-ai-teks-gambar-dan-suara",
		Title:       "Multimodal AI: Ketika Satu Model Memahami Teks, Gambar, dan Suara",
		Description: "Generasi baru AI tidak lagi terbatas pada teks. Model multimodal mampu melihat foto, mendengar audio, dan merespons secara alami.",
		Content: []string{
			"Model AI awal umumnya hanya unggul di satu jenis data: ada yang khusus teks, ada yang khusus gambar. Kini era Multimodal AI menyatukan semuanya dalam satu sistem.",
			"Dengan multimodal AI, kamu bisa memotret komponen elektronik yang rusak lalu bertanya cara memperbaikinya, atau mengunggah grafik rapat untuk dirangkum otomatis.",
			"Kemampuan memproses suara secara real-time juga membuka pengalaman asisten virtual yang jauh lebih natural, lengkap dengan pemahaman konteks dan intonasi.",
			"Teknologi ini memperluas aksesibilitas digital dan memudahkan siapa saja berinteraksi dengan komputer tanpa hambatan teknis.",
		},
		ReadTime: "4 menit baca",
		CoverURL: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=900&q=80",
	},
	{
		Slug:        "wifi-7-kecepatan-dan-stabilitas-jaringan-baru",
		Title:       "Mengenal Wi-Fi 7: Standar Nirkabel Ultra Cepat untuk Rumah & Kantor",
		Description: "Wi-Fi 7 hadir dengan kanal 320 MHz dan Multi-Link Operation. Simak perbedaannya dibanding Wi-Fi 6 dan kapan waktu tepat untuk upgrade.",
		Content: []string{
			"Wi-Fi 7 (IEEE 802.11be) membawa lompatan besar dalam kecepatan transfer data dan kestabilan koneksi nirkabel dibanding generasi sebelumnya.",
			"Fitur unggulannya adalah Multi-Link Operation (MLO), yang memungkinkan perangkat terhubung ke pita 5 GHz dan 6 GHz secara bersamaan demi latensi serendah mungkin.",
			"Teknologi ini sangat terasa manfaatnya untuk streaming video 8K, cloud gaming, transfer file berukuran besar, serta rumah yang penuh perangkat smart home.",
			"Pastikan router dan perangkat penerima (laptop atau smartphone) sama-sama mendukung Wi-Fi 7 agar performanya bisa dinikmati secara maksimal.",
		},
		ReadTime: "5 menit baca",
		CoverURL: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=900&q=80",
	},
	{
		Slug:        "standar-matter-membuat-smart-home-lebih-praktis",
		Title:       "Standar Matter: Akhir dari Ribetnya Ekosistem Smart Home yang Terpisah",
		Description: "Dulu lampu pintar merek A sulit terhubung ke aplikasi merek B. Dengan protokol Matter, semua perangkat smart home kini saling kompatibel.",
		Content: []string{
			"Salah satu masalah terbesar saat membangun smart home adalah fragmentasi ekosistem—perangkat dari satu merek sering kali tidak mau terhubung ke sistem merek lain.",
			"Matter hadir sebagai standar terbuka yang didukung Apple, Google, Amazon, dan Samsung untuk menyatukan komunikasi antarperangkat rumah pintar.",
			"Dengan label Matter, pengguna cukup memindai kode QR untuk memasangkan lampu, kunci pintu, atau sensor suhu ke ekosistem apa pun yang dipakai di rumah.",
			"Selain lebih praktis, Matter bekerja secara lokal melalui jaringan rumah sehingga responsnya lebih cepat dan tetap aman.",
		},
		ReadTime: "4 menit baca",
		CoverURL: "https://images.unsplash.com/photo-1558002038-1055907df827?w=900&q=80",
	},
	{
		Slug:        "charger-gan-teknologi-pengisian-daya-ringkas",
		Title:       "Kenapa Charger GaN Jauh Lebih Kecil Tapi Bisa Mengisi Daya Laptop?",
		Description: "Gallium Nitride (GaN) menggantikan silikon tradisional pada adaptor daya. Hasilnya charger lebih mungil, dingin, dan bertenaga tinggi.",
		Content: []string{
			"Jika kamu pernah heran melihat charger 100W modern berukuran jauh lebih kecil dari adaptor laptop lawas, jawabannya adalah material Gallium Nitride (GaN).",
			"GaN mampu menghantarkan tegangan listrik tinggi dengan hambatan dan panas yang jauh lebih rendah dibanding semikonduktor silikon konvensional.",
			"Karena panas yang dihasilkan lebih sedikit, komponen di dalam charger bisa disusun lebih rapat tanpa mengorbankan keamanan.",
			"Satu charger GaN multi-port kini cukup untuk mengisi daya laptop, tablet, dan smartphone sekaligus saat bepergian.",
		},
		ReadTime: "3 menit baca",
		CoverURL: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=900&q=80",
	},
	{
		Slug:        "passkey-menggantikan-password-konvensional",
		Title:       "Passkey: Masa Depan Keamanan Login Tanpa Password yang Mudah Diretas",
		Description: "Password sering bocor dan mudah ditebak. Kenali cara kerja Passkey berbasis biometrik yang jauh lebih aman dari serangan phishing.",
		Content: []string{
			"Mengingat puluhan password rumit sering membuat orang memakai kombinasi yang sama di banyak akun, yang sangat berisiko saat terjadi kebocoran data.",
			"Passkey mengatasi masalah ini menggunakan kriptografi kunci publik. Kunci privat tersimpan aman di perangkatmu dan hanya terbuka lewat sidik jari, Face ID, atau PIN perangkat.",
			"Karena tidak ada password yang diketik atau dikirim ke server, serangan phishing lewat situs palsu hampir tidak bisa mencuri akses akunmu.",
			"Saat ini layanan besar seperti Google, Apple, Microsoft, dan berbagai platform e-commerce sudah mendukung login menggunakan Passkey.",
		},
		ReadTime: "4 menit baca",
		CoverURL: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=900&q=80",
	},
	{
		Slug:        "thunderbolt-5-satu-kabel-untuk-semua-kebutuhan",
		Title:       "Thunderbolt 5: Transfer Data 120 Gbps dalam Satu Kabel USB-C",
		Description: "Standar konektivitas terbaru Thunderbolt 5 menggandakan bandwidth untuk monitor resolusi tinggi, SSD eksternal super cepat, dan eGPU.",
		Content: []string{
			"Meski bentuk konektornya tetap menggunakan USB-C yang familiar, Thunderbolt 5 membawa peningkatan kecepatan yang sangat masif hingga 80 Gbps dua arah dan 120 Gbps untuk tampilan layar.",
			"Bagi editor video dan kreator 3D, memindahkan footage mentah berukuran ratusan gigabyte dari SSD eksternal kini bisa selesai dalam hitungan detik.",
			"Satu kabel Thunderbolt 5 juga sanggup menyalurkan daya pengisian hingga 240W sekaligus menggerakkan beberapa monitor 4K ber-refresh rate tinggi.",
			"Kehadiran standar ini makin memantapkan masa depan meja kerja minimalis yang hanya mengandalkan satu kabel utama.",
		},
		ReadTime: "4 menit baca",
		CoverURL: "https://images.unsplash.com/photo-1591488320449-011701bb6704?w=900&q=80",
	},
	{
		Slug:        "layar-tandem-oled-lebih-terang-dan-awet",
		Title:       "Mengenal Teknologi Layar Tandem OLED pada Tablet dan Laptop Modern",
		Description: "Menumpuk dua panel OLED membuat layar jauh lebih terang, hemat daya, dan lebih tahan terhadap risiko burn-in.",
		Content: []string{
			"Layar OLED terkenal dengan warna hitam pekat dan kontras sempurna, namun dulu sering terkendala tingkat kecerahan maksimal dan risiko burn-in.",
			"Teknologi Tandem OLED memecahkan masalah itu dengan menumpuk dua lapisan emitor organik yang bekerja bersamaan menghasilkan cahaya.",
			"Hasilnya adalah layar yang tetap terbaca jelas di bawah sinar matahari langsung, namun beban kerja tiap lapisan lebih ringan sehingga umurnya jauh lebih panjang.",
			"Inovasi ini kini mulai hadir di tablet profesional dan laptop flagship untuk kebutuhan desain warna yang presisi.",
		},
		ReadTime: "4 menit baca",
		CoverURL: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=900&q=80",
	},
	{
		Slug:        "spatial-computing-dan-masa-depan-ar-vr",
		Title:       "Spatial Computing: Menggabungkan Dunia Nyata dengan Layar Digital 3D",
		Description: "Bukan sekadar headset game, spatial computing mulai mengubah cara orang bekerja, belajar, dan menonton hiburan di ruang virtual.",
		Content: []string{
			"Spatial computing memadukan realitas fisik dengan elemen digital interaktif melalui headset AR/VR beresolusi tinggi dan pelacakan tangan yang presisi.",
			"Pengguna bisa membuka beberapa layar kerja virtual raksasa di ruang tamu tanpa perlu membeli monitor fisik berukuran besar.",
			"Di bidang pendidikan dan teknik, simulasi 3D interaktif membantu pelajar memahami anatomi, arsitektur, hingga perakitan mesin secara visual.",
			"Seiring bobot perangkat yang makin ringan seperti kacamata biasa, spatial computing berpotensi menjadi perangkat komputasi generasi berikutnya.",
		},
		ReadTime: "5 menit baca",
		CoverURL: "https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?w=900&q=80",
	},
	{
		Slug:        "baterai-silicon-carbon-smartphone-tipis-tahan-lama",
		Title:       "Baterai Silicon-Carbon: Rahasia HP Tipis dengan Kapasitas 6000 mAh+",
		Description: "Teknologi anoda silikon-karbon meningkatkan kepadatan energi baterai secara drastis tanpa membuat bodi smartphone menjadi tebal.",
		Content: []string{
			"Selama bertahun-tahun kapasitas baterai smartphone rata-rata tertahan di angka 4500–5000 mAh karena keterbatasan fisik baterai lithium-ion berbasis grafit.",
			"Inovasi baterai Silicon-Carbon mengganti sebagian grafit dengan material silikon yang mampu menyimpan ion lithium jauh lebih padat.",
			"Dampaknya sangat nyata: smartphone flagship modern kini bisa mengemas baterai 6000 mAh ke atas dalam bodi yang tetap tipis dan ringan.",
			"Selain daya tahan lebih lama, baterai generasi baru ini juga lebih tangguh menghadapi suhu dingin ekstrem.",
		},
		ReadTime: "4 menit baca",
		CoverURL: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=900&q=80",
	},
	{
		Slug:        "ai-dalam-fotografi-komputasional-smartphone",
		Title:       "Peran AI di Kamera HP: Bagaimana Computational Photography Bekerja?",
		Description: "Sensor kamera smartphone kecil, tapi hasilnya bisa menyaingi kamera besar. Semua berkat pemrosesan AI di balik layar.",
		Content: []string{
			"Setiap kali kamu menekan tombol shutter di smartphone modern, kamera sebenarnya mengambil beberapa frame foto sekaligus dengan eksposur berbeda.",
			"Algoritma AI kemudian menggabungkan detail terbaik dari tiap frame, mengurangi noise di kondisi minim cahaya, dan menjaga warna kulit tetap natural.",
			"Fitur terbaru seperti penghapus objek otomatis dan peningkatan ketajaman zoom jarak jauh juga sepenuhnya ditenagai model pembelajaran mesin.",
			"Meski begitu, pemahaman komposisi dan pencahayaan tetap menjadi kunci utama agar hasil foto terlihat hidup.",
		},
		ReadTime: "4 menit baca",
		CoverURL: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=900&q=80",
	},
	{
		Slug:        "wearable-kesehatan-berbasis-ai-pantau-dini",
		Title:       "Wearable Kesehatan Berbasis AI: Deteksi Dini Pola Tidur dan Stres",
		Description: "Smartwatch dan smart ring modern tidak hanya menghitung langkah, tapi juga menganalisis tren kesehatan jangka panjang dengan AI.",
		Content: []string{
			"Perangkat wearable seperti smartwatch dan smart ring kini dilengkapi sensor detak jantung optik, SpO2, suhu kulit, hingga variabilitas detak jantung (HRV).",
			"Dengan bantuan AI, data mentah harian tersebut diolah menjadi skor kesiapan tubuh yang mudah dipahami pengguna awam.",
			"Jika terjadi pola tidak biasa seperti penurunan kualitas tidur beruntun atau detak jantung istirahat yang melonjak, perangkat dapat memberi peringatan dini.",
			"Tentu wearable bukan pengganti diagnosis dokter, namun sangat membantu membangun gaya hidup yang lebih sadar kesehatan.",
		},
		ReadTime: "4 menit baca",
		CoverURL: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=900&q=80",
	},
	{
		Slug:        "rag-teknik-ai-menjawab-dari-data-internal",
		Title:       "Apa Itu RAG? Cara AI Menjawab Akurat Berdasarkan Dokumen Perusahaan",
		Description: "Retrieval-Augmented Generation (RAG) mencegah AI mengarang jawaban dengan mengambil referensi langsung dari database terpercaya.",
		Content: []string{
			"Salah satu kelemahan model bahasa AI adalah halusinasi—memberi jawaban yang terdengar meyakinkan padahal faktanya keliru.",
			"Teknik RAG (Retrieval-Augmented Generation) mengatasi hal ini dengan mencari potongan dokumen relevan dari basis data internal sebelum AI menyusun jawaban.",
			"Pendekatan ini banyak dipakai untuk chatbot layanan pelanggan, sistem pencarian SOP kantor, hingga asisten riset hukum dan medis.",
			"Karena data diambil secara dinamis, informasi bisa selalu mutakhir tanpa perlu melatih ulang model AI dari nol.",
		},
		ReadTime: "5 menit baca",
		CoverURL: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&q=80",
	},
	{
		Slug:        "komputasi-kuantum-apa-bedanya-dengan-komputer-biasa",
		Title:       "Komputasi Kuantum: Penjelasan Sederhana untuk Pemula",
		Description: "Jika komputer biasa memakai bit 0 dan 1, komputer kuantum memakai qubit. Simak potensi revolusionernya di dunia sains dan keamanan.",
		Content: []string{
			"Komputer klasik yang kita gunakan sehari-hari memproses informasi dalam bentuk bit biner yang bernilai 0 atau 1 pada satu waktu.",
			"Sebaliknya, komputer kuantum memanfaatkan sifat fisika kuantum bernama superposisi, sehingga qubit dapat merepresentasikan kombinasi 0 dan 1 secara bersamaan.",
			"Kemampuan ini membuat komputer kuantum sangat potensial untuk memecahkan simulasi molekul obat baru, optimasi logistik kompleks, dan pemodelan iklim.",
			"Di sisi lain, perkembangan kuantum juga mendorong industri keamanan siber menyiapkan algoritma enkripsi tahan kuantum (post-quantum cryptography).",
		},
		ReadTime: "5 menit baca",
		CoverURL: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=900&q=80",
	},
	{
		Slug:        "robotika-rumah-tangga-dengan-navigasi-ai",
		Title:       "Evolusi Robot Vacuum & Robot Rumah Tangga dengan Navigasi AI Vision",
		Description: "Robot pembersih modern kini tak sekadar menabrak dinding—sensor LiDAR dan kamera AI membantunya mengenali kabel hingga mainan.",
		Content: []string{
			"Generasi awal robot vacuum sering tersangkut di kabel charger atau menabrak kaki meja karena hanya mengandalkan sensor benturan sederhana.",
			"Kini robot rumah tangga modern memadukan pemetaan laser LiDAR dengan kamera AI untuk mengenali jenis rintangan secara real-time.",
			"Stasiun dock-nya pun makin mandiri: mampu mengosongkan debu, mencuci kain pel dengan air panas, hingga mengeringkannya otomatis.",
			"Integrasi dengan perintah suara dan jadwal pintar menjadikan perawatan rumah jauh lebih efisien bagi keluarga sibuk.",
		},
		ReadTime: "4 menit baca",
		CoverURL: "https://images.unsplash.com/photo-1518314916381-77a37c2a49ae?w=900&q=80",
	},
	{
		Slug:        "tablet-e-ink-berwarna-untuk-baca-dan-catatan",
		Title:       "Tablet E-Ink Berwarna: Solusi Nyaman Membaca dan Mencatat Tanpa Silau",
		Description: "Layar E-Ink menyerupai kertas asli sehingga ramah di mata. Kini hadir versi berwarna untuk membaca komik, PDF, dan grafik.",
		Content: []string{
			"Menatap layar LCD atau OLED selama berjam-jam sering membuat mata cepat lelah akibat pancaran cahaya langsung.",
			"Layar E-Ink bekerja dengan memantulkan cahaya sekitar seperti kertas fisik, sehingga sangat nyaman untuk membaca e-book maupun dokumen panjang.",
			"Generasi terbaru tablet E-Ink berwarna memudahkan pembaca menandai highlight warna-warni pada jurnal, melihat diagram, serta menggambar sketsa ringan.",
			"Ditambah konsumsi daya yang sangat irit, satu kali pengisian baterai bisa bertahan hingga berminggu-minggu.",
		},
		ReadTime: "4 menit baca",
		CoverURL: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=900&q=80",
	},
	{
		Slug:        "voice-ai-terjemahan-real-time-lintas-bahasa",
		Title:       "Voice AI Real-Time: Komunikasi Lintas Bahasa Makin Tanpa Batas",
		Description: "Penerjemah suara berbasis AI kini mampu menerjemahkan percakapan langsung dengan jeda hitungan milidetik dan intonasi alami.",
		Content: []string{
			"Teknologi pengenalan suara dan sintesis vokal AI telah berkembang pesat hingga mampu melakukan terjemahan percakapan dua arah secara langsung.",
			"Fitur ini mulai tertanam di earbud pintar, smartphone, dan aplikasi rapat online untuk menjembatani komunikasi tim internasional.",
			"Selain menerjemahkan kata, model suara terbaru dapat mempertahankan gaya bicara dan emosi penutur agar percakapan terasa lebih manusiawi.",
			"Bagi pelancong maupun pebisnis global, Voice AI menjadi alat bantu komunikasi yang sangat praktis.",
		},
		ReadTime: "4 menit baca",
		CoverURL: "https://images.unsplash.com/photo-1589254065878-42c9da997008?w=900&q=80",
	},
	{
		Slug:        "green-tech-tren-hardware-ramah-lingkungan",
		Title:       "Green Tech: Tren Gadget Modular dan Material Daur Ulang di Industri IT",
		Description: "Produsen teknologi kini berlomba membuat laptop dan smartphone yang mudah diperbaiki, hemat energi, dan memakai bahan daur ulang.",
		Content: []string{
			"Limbah elektronik (e-waste) menjadi isu global yang mendorong produsen gadget beralih ke desain produk yang lebih berkelanjutan.",
			"Konsep desain modular memudahkan pengguna mengganti sendiri baterai, RAM, SSD, hingga port USB yang rusak tanpa harus membuang seluruh perangkat.",
			"Banyak brand besar juga mulai menggunakan aluminium, plastik laut, dan logam tanah jarang hasil daur ulang pada bodi perangkat mereka.",
			"Memilih perangkat dengan dukungan update software panjang dan suku cadang mudah ditemukan adalah langkah nyata mendukung teknologi ramah lingkungan.",
		},
		ReadTime: "4 menit baca",
		CoverURL: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=900&q=80",
	},
}

func main() {
	_ = godotenv.Load()

	strapiURL := strings.TrimRight(os.Getenv("STRAPI_URL"), "/")
	if strapiURL == "" {
		strapiURL = "https://admin-cms.up.railway.app"
	}
	apiToken := strings.TrimSpace(os.Getenv("STRAPI_API_TOKEN"))
	if apiToken == "" {
		log.Fatal("STRAPI_API_TOKEN wajib diisi (via environment variable atau Backend/.env)")
	}

	client := &http.Client{Timeout: 15 * time.Second}
	created, skipped := 0, 0

	for _, item := range techArticles {
		exists, err := articleExists(client, strapiURL, apiToken, item.Slug)
		if err != nil {
			log.Printf("[ERROR] cek slug %s: %v", item.Slug, err)
			continue
		}
		if exists {
			log.Printf("[SKIP] %s sudah ada di Strapi", item.Slug)
			skipped++
			continue
		}

		if err := createArticle(client, strapiURL, apiToken, item); err != nil {
			log.Printf("[ERROR] gagal buat %s: %v", item.Slug, err)
			continue
		}
		log.Printf("[OK] berhasil migrasi artikel: %s", item.Slug)
		created++
	}

	log.Printf("Selesai migrasi artikel: %d dibuat, %d dilewati", created, skipped)
}

func articleExists(client *http.Client, baseURL, token, slug string) (bool, error) {
	endpoint := fmt.Sprintf("%s/api/articles?filters[slug][$eq]=%s&pagination[pageSize]=1", baseURL, url.QueryEscape(slug))
	req, err := http.NewRequest(http.MethodGet, endpoint, nil)
	if err != nil {
		return false, err
	}
	req.Header.Set("Authorization", "Bearer "+token)

	resp, err := client.Do(req)
	if err != nil {
		return false, err
	}
	defer resp.Body.Close()

	if resp.StatusCode < 200 || resp.StatusCode >= 300 {
		body, _ := io.ReadAll(io.LimitReader(resp.Body, 512))
		return false, fmt.Errorf("status %d: %s", resp.StatusCode, string(body))
	}

	var parsed struct {
		Data []json.RawMessage `json:"data"`
	}
	if err := json.NewDecoder(resp.Body).Decode(&parsed); err != nil {
		return false, err
	}
	return len(parsed.Data) > 0, nil
}

func createArticle(client *http.Client, baseURL, token string, item articleSeed) error {
	payload := map[string]any{
		"data": map[string]any{
			"title":       item.Title,
			"slug":        item.Slug,
			"description": item.Description,
			"coverUrl":    item.CoverURL,
			"readTime":    item.ReadTime,
			"blocks": []map[string]any{
				{
					"__component": "shared.rich-text",
					"body":        strings.Join(item.Content, "\n\n"),
				},
			},
		},
	}

	bodyBytes, err := json.Marshal(payload)
	if err != nil {
		return err
	}

	req, err := http.NewRequest(http.MethodPost, baseURL+"/api/articles", bytes.NewReader(bodyBytes))
	if err != nil {
		return err
	}
	req.Header.Set("Content-Type", "application/json")
	req.Header.Set("Authorization", "Bearer "+token)

	resp, err := client.Do(req)
	if err != nil {
		return err
	}
	defer resp.Body.Close()

	if resp.StatusCode < 200 || resp.StatusCode >= 300 {
		respBody, _ := io.ReadAll(io.LimitReader(resp.Body, 1024))
		return fmt.Errorf("status %d: %s", resp.StatusCode, string(respBody))
	}
	return nil
}
