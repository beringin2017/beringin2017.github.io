const questions = [
  {
    "id": 1,
    "section": "TWK",
    "prompt": "Pameran sejarah kabupaten hanya menampilkan sumbangan kelompok terbesar. Perbaikan mana yang paling efektif untuk menguatkan rasa memiliki terhadap sejarah bersama?",
    "options": [
      "Membebaskan setiap kelompok memajang klaimnya tanpa penyuntingan.",
      "Mengkurasi sumber terverifikasi dari berbagai kelompok dan mengaitkan perannya dengan sejarah daerah.",
      "Mengganti semua panel dengan slogan persatuan.",
      "Menampilkan kelompok lain hanya dalam daftar hadir.",
      "Membagi jumlah panel sama rata tanpa memeriksa kebenaran isinya."
    ],
    "topic": "Nasionalisme",
    "scores": [
      0,
      5,
      0,
      0,
      0
    ],
    "explanation": "Keragaman sumber yang diperiksa secara setara membuat lebih banyak warga terwakili dan menjaga akurasi sejarah."
  },
  {
    "id": 2,
    "section": "TWK",
    "prompt": "Setelah banjir di provinsi tetangga, relawan memiliki pasokan terbatas. Dasar pembagian bantuan mana yang paling mencerminkan solidaritas kebangsaan?",
    "options": [
      "Kesamaan asal daerah dengan penyumbang.",
      "Tingkat kebutuhan penerima berdasarkan asesmen bersama posko setempat.",
      "Jumlah pejabat yang hadir pada penyerahan.",
      "Urutan proposal, meski laporan kebutuhan darurat sudah masuk.",
      "Jumlah pengikut komunitas penerima di media sosial."
    ],
    "topic": "Nasionalisme",
    "scores": [
      0,
      5,
      0,
      0,
      0
    ],
    "explanation": "Solidaritas antardaerah berpijak pada kebutuhan warga. Koordinasi dengan posko membantu menyalurkan persediaan secara adil dan tepat sasaran."
  },
  {
    "id": 3,
    "section": "TWK",
    "prompt": "Sebuah label produk mengklaim bahwa produk lokal wajib dibeli meski belum lulus uji keamanan. Tindakan pembeli yang paling bertanggung jawab adalah ...",
    "options": [
      "Memilih berdasarkan asal produsen saja.",
      "Membeli produk itu untuk memenuhi tuntutan loyalitas.",
      "Menolak seluruh produk lokal karena satu label bermasalah.",
      "Menyebarkan tuduhan terhadap produsen sebelum memeriksa informasi.",
      "Memilih produk lokal yang memenuhi standar dan memberi masukan mengenai klaim yang menyesatkan."
    ],
    "topic": "Nasionalisme",
    "scores": [
      0,
      0,
      0,
      0,
      5
    ],
    "explanation": "Dukungan terhadap produk dalam negeri dapat berjalan bersama perlindungan konsumen dan penghargaan terhadap mutu."
  },
  {
    "id": 4,
    "section": "TWK",
    "prompt": "Dalam forum dua kabupaten, masing-masing pihak mengusulkan penamaan jembatan dengan nama daerahnya. Pendekatan mana paling membantu menjaga persatuan?",
    "options": [
      "Menentukan nama lewat jumlah penduduk terbesar.",
      "Membiarkan kabupaten yang lebih dahulu mengusulkan memilih sendiri.",
      "Menutup forum dan meminta satu pihak mengalah.",
      "Menunda tanpa menyepakati cara mengambil keputusan.",
      "Menyepakati kriteria nama bersama dan memilih melalui dialog yang melibatkan kedua daerah."
    ],
    "topic": "Nasionalisme",
    "scores": [
      0,
      0,
      0,
      0,
      5
    ],
    "explanation": "Proses bersama memberi kedua pihak kesempatan berpartisipasi dan menghasilkan keputusan yang dapat diterima lintas wilayah."
  },
  {
    "id": 5,
    "section": "TWK",
    "prompt": "Paduan suara warga ingin memasukkan lagu daerah ke acara kebangsaan. Rancangan mana yang paling mencerminkan persatuan dalam keberagaman?",
    "options": [
      "Mengundi lagu tanpa memeriksa kesesuaian lirik dan acara.",
      "Memakai satu lagu dari kelompok penyelenggara untuk seluruh acara.",
      "Memisahkan penonton menurut daerah asal lagu.",
      "Meniadakan unsur daerah agar penonton tidak melihat perbedaan.",
      "Menampilkan lagu beberapa daerah dengan pengantar maknanya dalam bahasa Indonesia."
    ],
    "topic": "Nasionalisme",
    "scores": [
      0,
      0,
      0,
      0,
      5
    ],
    "explanation": "Bahasa pengantar bersama membuat ragam budaya dapat dipahami dan diapresiasi tanpa menghilangkan identitasnya."
  },
  {
    "id": 6,
    "section": "TWK",
    "prompt": "Panitia mencatat 186 peserta hadir, tetapi draf laporan mencantumkan 210 karena memakai angka pendaftaran. Tindakan yang menjaga integritas adalah ...",
    "options": [
      "Membulatkan angka hadir menjadi 200 demi kemudahan membaca.",
      "Mengira semua pendaftar yang terlambat pasti hadir.",
      "Memisahkan jumlah pendaftar dan jumlah hadir, lalu memperbaiki draf dengan bukti presensi.",
      "Menghapus kedua angka agar selisih tidak terlihat.",
      "Memakai angka terbesar sebagai capaian kegiatan."
    ],
    "topic": "Integritas",
    "scores": [
      0,
      0,
      5,
      0,
      0
    ],
    "explanation": "Pelaporan harus membedakan dua indikator dan menggunakan bukti yang dapat diperiksa."
  },
  {
    "id": 7,
    "section": "TWK",
    "prompt": "Salah satu calon penyedia adalah perusahaan yang dikelola adik anggota tim penilai. Langkah anggota tersebut yang tepat adalah ...",
    "options": [
      "Mengungkapkan hubungan itu dan mengikuti prosedur pengunduran diri dari penilaian terkait.",
      "Meminta peserta lain menyetujui hubungannya secara lisan.",
      "Memberi nilai lebih rendah agar tidak dicurigai.",
      "Mengumumkan hubungan itu setelah hasil ditetapkan.",
      "Tetap menilai sambil berjanji bersikap objektif."
    ],
    "topic": "Integritas",
    "scores": [
      5,
      0,
      0,
      0,
      0
    ],
    "explanation": "Pengungkapan sejak awal dan penanganan sesuai prosedur melindungi objektivitas proses. Nilai yang sengaja diturunkan juga mendistorsi penilaian."
  },
  {
    "id": 8,
    "section": "TWK",
    "prompt": "Anda mengetahui bahwa perhitungan Anda membuat peserta kalah satu poin. Hasil sementara sudah dibagikan. Apa langkah yang paling akuntabel?",
    "options": [
      "Mengubah tabel publik tanpa catatan revisi.",
      "Menghubungi peserta untuk menjanjikan hasil akhir.",
      "Mengoreksi salinan pribadi tanpa memberi tahu tim.",
      "Melaporkan kesalahan, mendokumentasikan hitung ulang, dan mengikuti prosedur koreksi hasil.",
      "Menunggu peserta mengajukan keberatan dahulu."
    ],
    "topic": "Integritas",
    "scores": [
      0,
      0,
      0,
      5,
      0
    ],
    "explanation": "Jejak koreksi dan pelaporan melalui jalur resmi memberi dasar agar perubahan hasil dapat ditinjau."
  },
  {
    "id": 9,
    "section": "TWK",
    "prompt": "Seorang penanggung jawab diminta meneken rekap stok yang lampirannya belum pernah ia lihat. Respons yang paling bertanggung jawab adalah ...",
    "options": [
      "Meneken karena rekan pembuatnya sudah lama dikenal.",
      "Meminta orang lain meneken tanpa pemeriksaan.",
      "Meneken sekarang dan memeriksa bila ada audit.",
      "Meminta dokumen pendukung dan memeriksa rekap sebelum memberi pengesahan.",
      "Mengesahkan angka yang tampak wajar saja."
    ],
    "topic": "Integritas",
    "scores": [
      0,
      0,
      0,
      5,
      0
    ],
    "explanation": "Tanda tangan merupakan bentuk pertanggungjawaban. Verifikasi mendahului pengesahan."
  },
  {
    "id": 10,
    "section": "TWK",
    "prompt": "Tim memotret penyerahan peralatan pada hari Senin. Rekan mengusulkan mencatat foto itu sebagai bukti untuk serah terima kedua pada Rabu. Apa yang sebaiknya Anda lakukan?",
    "options": [
      "Mengganti nama foto tanpa mengubah isinya.",
      "Memakai foto Senin karena jenis peralatannya sama.",
      "Mencatat bukti sesuai peristiwa dan meminta dokumentasi serah terima Rabu yang benar.",
      "Memotong bagian tanggal agar foto cocok.",
      "Menghapus semua catatan serah terima."
    ],
    "topic": "Integritas",
    "scores": [
      0,
      0,
      5,
      0,
      0
    ],
    "explanation": "Bukti harus sesuai dengan kejadian yang didokumentasikan. Foto peristiwa lain tidak membuktikan serah terima kedua. UUD NRI Tahun 1945 EYD Edisi V"
  },
  {
    "id": 11,
    "section": "TWK",
    "prompt": "Di lokakarya kesiapsiagaan, peran warga mana yang sejalan dengan bela negara dalam kehidupan sipil?",
    "options": [
      "Membuat pos pemeriksaan yang membatasi warga tanpa mandat.",
      "Menyebarkan spekulasi lokasi korban agar warga bergerak cepat.",
      "Berlatih evakuasi dan melaksanakan peran relawan sesuai koordinasi saat darurat.",
      "Mengabaikan instruksi posko demi mengikuti kelompok sendiri.",
      "Mengalihkan rute evakuasi secara sepihak."
    ],
    "topic": "Bela negara",
    "scores": [
      0,
      0,
      5,
      0,
      0
    ],
    "explanation": "Kesiapsiagaan dan tindakan terkoordinasi menjaga keselamatan masyarakat serta sesuai peran warga."
  },
  {
    "id": 12,
    "section": "TWK",
    "prompt": "Pesan berantai mengabarkan jembatan perbatasan ditutup, tetapi sumbernya tidak jelas. Apa respons warga yang paling tepat?",
    "options": [
      "Memeriksa pengumuman otoritas dan membagikan informasi terverifikasi bila diperlukan.",
      "Meneruskan pesan dengan tambahan kata 'mungkin'.",
      "Menambahkan nama instansi agar pesan meyakinkan.",
      "Menyuruh orang mendatangi jembatan untuk merekam keadaan.",
      "Menyatakan berita palsu tanpa melakukan pemeriksaan."
    ],
    "topic": "Bela negara",
    "scores": [
      5,
      0,
      0,
      0,
      0
    ],
    "explanation": "Verifikasi mengurangi kepanikan dan membantu warga memperoleh petunjuk dari pihak berwenang."
  },
  {
    "id": 13,
    "section": "TWK",
    "prompt": "Pasal 27 ayat (3) UUD NRI Tahun 1945 mengatur kedudukan warga negara dalam upaya pembelaan negara. Pernyataan yang sesuai adalah ...",
    "options": [
      "Kewajiban semata dibebankan kepada warga wilayah perbatasan.",
      "Warga hanya memiliki hak, tanpa kewajiban.",
      "Partisipasi warga selalu berbentuk dinas militer.",
      "Hanya aparatur sipil negara yang dapat berperan.",
      "Warga negara memiliki hak sekaligus kewajiban untuk ikut serta."
    ],
    "topic": "Bela negara",
    "scores": [
      0,
      0,
      0,
      0,
      5
    ],
    "explanation": "Pasal 27 ayat (3) menetapkan pembelaan negara sebagai hak sekaligus kewajiban setiap warga negara."
  },
  {
    "id": 14,
    "section": "TWK",
    "prompt": "Puskesmas sedang menyiapkan kesinambungan layanan untuk beragam keadaan darurat. Sumbangan petugas administrasi yang paling sesuai perannya adalah ...",
    "options": [
      "Membeli peralatan sendiri tanpa koordinasi dengan unit.",
      "Mengambil alih keputusan medis untuk mempercepat tanggap darurat.",
      "Menyiapkan daftar kontak dan prosedur layanan alternatif yang diuji serta disepakati unit.",
      "Menunggu keadaan darurat terjadi sebelum mengatur dokumen.",
      "Mengumumkan seluruh berkas pasien agar relawan mudah membantu."
    ],
    "topic": "Bela negara",
    "scores": [
      0,
      0,
      5,
      0,
      0
    ],
    "explanation": "Menjaga kesinambungan layanan publik merupakan kontribusi konkret sesuai kompetensi, wewenang, dan perlindungan data."
  },
  {
    "id": 15,
    "section": "TWK",
    "prompt": "Setelah gangguan layanan air, tim warga ditugasi membantu informasi distribusi. Tindakan yang paling mencerminkan tanggung jawab bersama adalah ...",
    "options": [
      "Menerbitkan jadwal sendiri agar informasi cepat beredar.",
      "Menjaga informasi jadwal tetap akurat dan mengarahkan keluhan ke posko penanggung jawab.",
      "Mendahulukan rute tempat tinggal tim warga.",
      "Mengganti daftar penerima tanpa pencatatan.",
      "Mengambil alih seluruh keputusan distribusi dari posko."
    ],
    "topic": "Bela negara",
    "scores": [
      0,
      5,
      0,
      0,
      0
    ],
    "explanation": "Komunikasi akurat, rujukan yang jelas, dan koordinasi menjaga ketertiban serta akses warga pada layanan penting."
  },
  {
    "id": 16,
    "section": "TWK",
    "prompt": "Manakah pasangan istilah dan kedudukan yang seluruhnya tepat?",
    "options": [
      "Bhinneka Tunggal Ika sebagai hukum dasar dan NKRI sebagai semboyan.",
      "NKRI sebagai ideologi dan UUD NRI Tahun 1945 sebagai lambang negara.",
      "UUD NRI Tahun 1945 sebagai semboyan dan Pancasila sebagai lambang negara.",
      "Pancasila sebagai dasar negara dan Bhinneka Tunggal Ika sebagai semboyan negara.",
      "Pancasila sebagai bentuk negara dan NKRI sebagai hukum dasar tertulis."
    ],
    "topic": "Empat konsensus",
    "scores": [
      0,
      0,
      0,
      5,
      0
    ],
    "explanation": "Dalam empat konsensus, Pancasila adalah dasar dan ideologi negara, UUD adalah hukum dasar tertulis, NKRI adalah bentuk negara, dan Bhinneka Tunggal Ika adalah semboyan."
  },
  {
    "id": 17,
    "section": "TWK",
    "prompt": "Pemandu museum mengatakan bahwa alinea keempat Pembukaan UUD NRI Tahun 1945 hanya memuat daftar tujuan negara. Perbaikan penjelasan mana yang paling tepat?",
    "options": [
      "Alinea itu memuat tujuan negara dan rumusan lima sila Pancasila.",
      "Alinea itu mengatur jumlah anggota DPR dan cara pemilihannya.",
      "Alinea itu menetapkan daftar provinsi dan batas wilayahnya.",
      "Alinea itu memuat rincian lagu dan bendera negara.",
      "Alinea itu mengatur cara mengajukan perubahan UUD."
    ],
    "topic": "Empat konsensus",
    "scores": [
      5,
      0,
      0,
      0,
      0
    ],
    "explanation": "Alinea keempat antara lain memuat tujuan negara dan rumusan Pancasila. Rincian kelembagaan dan simbol negara terdapat pada bagian lain."
  },
  {
    "id": 18,
    "section": "TWK",
    "prompt": "Kabupaten dapat mengatur urusan tertentu dalam kerangka otonomi daerah. Bagaimana kedudukan otonomi terhadap bentuk negara menurut UUD NRI Tahun 1945?",
    "options": [
      "Pemerintahan daerah memiliki konstitusi negara tersendiri.",
      "Otonomi dijalankan oleh pemerintahan daerah di dalam negara kesatuan.",
      "Negara kesatuan melarang pembentukan pemerintahan daerah.",
      "Otonomi mengubah setiap provinsi menjadi negara berdaulat.",
      "Otonomi meniadakan semua urusan pemerintah pusat."
    ],
    "topic": "Empat konsensus",
    "scores": [
      0,
      5,
      0,
      0,
      0
    ],
    "explanation": "Pasal 1 ayat (1) menetapkan bentuk negara kesatuan. Pasal 18 mengatur pemerintahan daerah dan kerangka otonominya."
  },
  {
    "id": 19,
    "section": "TWK",
    "prompt": "Peserta musyawarah mengajukan tiga usul tentang penggunaan balai warga. Tindakan mana yang paling sesuai semangat sila keempat?",
    "options": [
      "Memberi kesempatan bicara yang setara dan menimbang alasan setiap usul sebelum mengambil keputusan.",
      "Mengabulkan usul kelompok terbesar sebelum pembahasan dimulai.",
      "Menerima usul pemimpin rapat tanpa mendengar peserta lain.",
      "Menghentikan rapat ketika pendapat berbeda pertama kali muncul.",
      "Meminta peserta menuliskan usul tetapi menyembunyikan hasilnya."
    ],
    "topic": "Empat konsensus",
    "scores": [
      5,
      0,
      0,
      0,
      0
    ],
    "explanation": "Musyawarah menuntut pertimbangan alasan dan keterlibatan yang wajar dalam proses pengambilan keputusan."
  },
  {
    "id": 20,
    "section": "TWK",
    "prompt": "Katalog perpustakaan menulis bahwa semua simbol negara diatur pada pasal yang sama. Pasangan mana yang memang disebut bersama dalam Pasal 36A UUD NRI Tahun 1945?",
    "options": [
      "Garuda Pancasila dan Indonesia Raya.",
      "Peta Nusantara dan Bhinneka Tunggal Ika.",
      "Sang Merah Putih dan Indonesia Raya.",
      "Garuda Pancasila dan Bhinneka Tunggal Ika.",
      "Sang Merah Putih dan Bhinneka Tunggal Ika."
    ],
    "topic": "Empat konsensus",
    "scores": [
      0,
      0,
      0,
      5,
      0
    ],
    "explanation": "Pasal 36A mengatur Garuda Pancasila dengan semboyan Bhinneka Tunggal Ika. Bendera dan lagu kebangsaan diatur pada pasal lain. UUD NRI Tahun 1945 EYD Edisi V"
  },
  {
    "id": 21,
    "section": "TWK",
    "prompt": "Dalam permohonan informasi, dua warga yang memenuhi syarat sama diberi perlakuan berbeda semata-mata karena asalnya. Prinsip konstitusional yang langsung terkait adalah ...",
    "options": [
      "Kebebasan kantor menentukan wilayah hukum sendiri.",
      "Wewenang pemerintah daerah mengatur APBD.",
      "Kewajiban mempergunakan semua bahasa daerah.",
      "Kebebasan menetapkan status kewarganegaraan orang lain.",
      "Hak atas perlakuan yang sama di hadapan hukum."
    ],
    "topic": "Empat konsensus",
    "scores": [
      0,
      0,
      0,
      0,
      5
    ],
    "explanation": "Pasal 28D ayat (1) menjamin antara lain perlakuan yang sama di hadapan hukum. Asal warga bukan dasar untuk perlakuan berbeda dalam kasus tersebut."
  },
  {
    "id": 22,
    "section": "TWK",
    "prompt": "Sebuah usul perubahan UUD ingin mengubah bentuk Negara Kesatuan Republik Indonesia. Bagaimana kedudukan usul itu menurut Pasal 37 ayat (5)?",
    "options": [
      "Bentuk negara hanya dapat diubah oleh kepala daerah.",
      "Bentuk NKRI tidak dapat diubah melalui perubahan UUD.",
      "Perubahan dapat ditetapkan dengan keputusan presiden.",
      "Perubahan bisa dilakukan jika suara setuju melebihi dua pertiga anggota.",
      "Perubahan cukup diajukan oleh satu provinsi."
    ],
    "topic": "Empat konsensus",
    "scores": [
      0,
      5,
      0,
      0,
      0
    ],
    "explanation": "Pasal 37 ayat (5) secara khusus melindungi bentuk NKRI dari perubahan melalui mekanisme amandemen UUD."
  },
  {
    "id": 23,
    "section": "TWK",
    "prompt": "Sebuah kantor mengalokasikan kursi layanan tambahan ke wilayah dengan jumlah pemohon dan waktu tunggu paling tinggi, memakai kriteria yang diumumkan. Nilai Pancasila yang paling langsung diterapkan adalah ...",
    "options": [
      "Keadilan sosial melalui pembagian layanan berdasarkan kebutuhan terukur.",
      "Ketuhanan melalui penyelenggaraan ibadah bersama.",
      "Persatuan melalui penyeragaman seluruh kebiasaan setempat.",
      "Kemanusiaan melalui penghapusan setiap perbedaan layanan.",
      "Kerakyatan melalui pemilihan langsung kepala kantor."
    ],
    "topic": "Empat konsensus",
    "scores": [
      5,
      0,
      0,
      0,
      0
    ],
    "explanation": "Sila kelima relevan karena kasus ini menyangkut pembagian sumber daya pelayanan secara adil berdasarkan indikator kebutuhan."
  },
  {
    "id": 24,
    "section": "TWK",
    "prompt": "Manakah kalimat yang penulisan kata depan dan imbuhannya tepat?",
    "options": [
      "Berkas di-periksa di ruang layanan.",
      "Berkas diperiksa diruang layanan.",
      "Berkas di periksa diruang layanan.",
      "Berkas diperiksa di ruang layanan.",
      "Berkas di periksa di ruang layanan."
    ],
    "topic": "Bahasa Indonesia",
    "scores": [
      0,
      0,
      0,
      5,
      0
    ],
    "explanation": "Kata depan di pada keterangan tempat ditulis terpisah. Awalan di- pada verba pasif diperiksa ditulis serangkai."
  },
  {
    "id": 25,
    "section": "TWK",
    "prompt": "Dokumen mana yang secara eksplisit dinyatakan sebagai syarat pada pengumuman berikut? 'Pemohon yang mewakili anggota keluarga wajib membawa surat kuasa. Salinan kartu keluarga dapat disertakan sebagai pelengkap.'",
    "options": [
      "Surat kuasa bagi pemohon yang mewakili anggota keluarga.",
      "Salinan kartu keluarga sebagai pengganti surat kuasa.",
      "Surat kuasa bagi pemohon yang mengurus sendiri.",
      "Surat kuasa dan salinan kartu keluarga bagi semua pemohon.",
      "Salinan kartu keluarga bagi semua pemohon."
    ],
    "topic": "Bahasa Indonesia",
    "scores": [
      5,
      0,
      0,
      0,
      0
    ],
    "explanation": "Kata wajib mengikat pemohon yang mewakili keluarga. Frasa dapat disertakan menunjukkan salinan kartu keluarga bersifat pelengkap."
  },
  {
    "id": 26,
    "section": "TWK",
    "prompt": "Perhatikan kalimat 'Untuk mempercepat verifikasi, petugas mencocokkan nomor berkas dengan daftar induk.' Bagian mana yang menyatakan tujuan?",
    "options": [
      "Petugas mencocokkan.",
      "Nomor berkas.",
      "Dengan daftar induk.",
      "Mencocokkan nomor berkas.",
      "Untuk mempercepat verifikasi."
    ],
    "topic": "Bahasa Indonesia",
    "scores": [
      0,
      0,
      0,
      0,
      5
    ],
    "explanation": "Frasa berpenanda untuk menyatakan tujuan. Bagian lain menyatakan pelaku, tindakan, objek, atau unsur pembanding."
  },
  {
    "id": 27,
    "section": "TWK",
    "prompt": "Pilih perbaikan yang efektif untuk 'Adapun tujuan dari kegiatan ini adalah untuk meningkatkan keterampilan bagi para petugas.'",
    "options": [
      "Kegiatan ini bertujuan adalah meningkatkan keterampilan untuk petugas.",
      "Adapun ini bertujuan agar supaya petugas lebih terampil.",
      "Tujuan kegiatan untuk meningkatkan bagi petugas adalah keterampilan.",
      "Kegiatan ini bertujuan meningkatkan keterampilan petugas.",
      "Tujuannya dari kegiatan ini untuk keterampilan para petugas."
    ],
    "topic": "Bahasa Indonesia",
    "scores": [
      0,
      0,
      0,
      5,
      0
    ],
    "explanation": "Kalimat yang tepat memakai subjek dan predikat yang jelas serta menghilangkan unsur berlebih tanpa mengubah makna."
  },
  {
    "id": 28,
    "section": "TWK",
    "prompt": "Dalam surat, manakah penulisan yang tepat saat pengirim menyapa pembaca secara langsung?",
    "options": [
      "Apakah ibu sudah menerima salinan Berita Acara?",
      "Apakah Ibu sudah menerima salinan berita acara?",
      "Apakah IBU sudah menerima salinan berita acara?",
      "Apakah ibu sudah menerima salinan berita acara?",
      "Apakah Ibu sudah menerima Salinan Berita Acara?"
    ],
    "topic": "Bahasa Indonesia",
    "scores": [
      0,
      5,
      0,
      0,
      0
    ],
    "explanation": "Kata kekerabatan yang dipakai sebagai sapaan ditulis dengan huruf kapital. Nama jenis dokumen yang bersifat umum menggunakan huruf kecil."
  },
  {
    "id": 29,
    "section": "TWK",
    "prompt": "Pilih perbaikan yang memperjelas bahwa Ari yang harus menghadiri rapat. Kalimat asal berbunyi 'Ari memberi tahu Bima bahwa ia harus menghadiri rapat.'",
    "options": [
      "Ari dan Bima memberi tahu bahwa mereka harus menghadiri rapat.",
      "Ia memberi tahu bahwa Bima harus menghadiri rapat.",
      "Ari memberi tahu Bima bahwa Ari harus menghadiri rapat.",
      "Ari memberi tahu Bima agar hadir dalam rapat.",
      "Ari menyampaikan bahwa rapat sudah dihadiri Bima."
    ],
    "topic": "Bahasa Indonesia",
    "scores": [
      0,
      0,
      5,
      0,
      0
    ],
    "explanation": "Penyebutan ulang Ari memperjelas rujukan pronomina ia dan menjaga makna yang dikehendaki."
  },
  {
    "id": 30,
    "section": "TWK",
    "prompt": "Sebuah pengumuman nasional akan dipasang juga di desa yang banyak menggunakan bahasa daerah. Mana rancangan yang paling sesuai dengan fungsi Bahasa Indonesia sebagai bahasa negara dan tetap membantu warga setempat?",
    "options": [
      "Pakai bahasa daerah mayoritas sebagai satu-satunya naskah resmi nasional.",
      "Serahkan bahasa naskah resmi pada pilihan tiap petugas.",
      "Terbitkan naskah pengumuman dalam bahasa Indonesia dan tambahkan penjelasan bahasa daerah bila dibutuhkan.",
      "Pakai bahasa asing sebagai satu-satunya naskah agar terlihat netral.",
      "Hapus naskah nasional dan sampaikan hanya melalui pesan lisan yang tidak seragam."
    ],
    "topic": "Bahasa Indonesia",
    "scores": [
      0,
      0,
      5,
      0,
      0
    ],
    "explanation": "Pasal 36 menetapkan Bahasa Indonesia sebagai bahasa negara. Naskah nasional memberi acuan yang sama dan penjelasan tambahan membantu warga memahami isinya. UUD NRI Tahun 1945 EYD Edisi V"
  },
  {
    "id": 31,
    "section": "TIU",
    "prompt": "Semua map bersegel sudah dicatat. Sebagian map yang diterima sore ini bersegel. Kesimpulan yang pasti benar adalah ...",
    "options": [
      "Sebagian map bersegel belum tercatat.",
      "Semua map yang tidak bersegel belum tercatat.",
      "Semua map tercatat diterima sore ini.",
      "Sebagian map yang diterima sore ini sudah dicatat.",
      "Semua map yang diterima sore ini bersegel."
    ],
    "topic": "Silogisme",
    "scores": [
      0,
      0,
      0,
      5,
      0
    ],
    "explanation": "Map sore yang bersegel merupakan bagian dari kelompok map yang sudah dicatat. Premis hanya menjamin keberadaan sebagian map sore yang demikian."
  },
  {
    "id": 32,
    "section": "TIU",
    "prompt": "Tidak ada arsip aktif yang dimusnahkan. Semua berkas dalam lemari P adalah arsip aktif. Apa kesimpulan yang pasti benar?",
    "options": [
      "Semua berkas yang dimusnahkan berasal dari lemari P.",
      "Sebagian berkas dalam lemari P dimusnahkan.",
      "Semua arsip aktif berada dalam lemari P.",
      "Semua berkas yang tidak dimusnahkan berada dalam lemari P.",
      "Tidak ada berkas dalam lemari P yang dimusnahkan."
    ],
    "topic": "Silogisme",
    "scores": [
      0,
      0,
      0,
      0,
      5
    ],
    "explanation": "Berkas lemari P masuk ke kelompok arsip aktif. Kelompok itu tidak beririsan dengan berkas yang dimusnahkan."
  },
  {
    "id": 33,
    "section": "TIU",
    "prompt": "Bila pintu utama terkunci, petugas memakai pintu samping. Dalam kejadian ini petugas tidak memakai pintu samping. Berdasarkan aturan itu, apa yang pasti benar?",
    "options": [
      "Petugas pasti memakai pintu utama.",
      "Kedua pintu pasti terbuka.",
      "Pintu samping terkunci.",
      "Pintu utama tidak terkunci.",
      "Petugas tidak masuk gedung."
    ],
    "topic": "Silogisme",
    "scores": [
      0,
      0,
      0,
      5,
      0
    ],
    "explanation": "Jika P mengakibatkan Q, fakta bahwa Q tidak terjadi membuat P juga tidak terjadi. Premis tidak menetapkan pintu yang benar-benar dipakai."
  },
  {
    "id": 34,
    "section": "TIU",
    "prompt": "Pada tiga hari dengan kondisi layanan serupa, median waktu tunggu pada dua loket adalah 27, 26, dan 28 menit. Pada tiga hari dengan tiga loket, mediannya 17, 18, dan 16 menit. Dugaan yang paling didukung data adalah ...",
    "options": [
      "Hari dengan dua loket tidak pernah memiliki pemohon lebih sedikit.",
      "Banyak loket merupakan satu-satunya penyebab waktu tunggu.",
      "Empat loket akan menghapus seluruh antrean.",
      "Penambahan satu loket selalu memangkas tepat 10 menit.",
      "Dalam kondisi sebanding, tiga loket cenderung berkaitan dengan waktu tunggu lebih singkat."
    ],
    "topic": "Penalaran induktif",
    "scores": [
      0,
      0,
      0,
      0,
      5
    ],
    "explanation": "Semua median pada hari dengan tiga loket lebih rendah, sehingga ada pola yang mendukung dugaan. Data ini belum menetapkan besaran tetap atau sebab tunggal."
  },
  {
    "id": 35,
    "section": "TIU",
    "prompt": "Sebuah perpustakaan menguji dua cara mengingatkan pengembalian buku pada empat kelompok sebanding. Grup pengingat satu hari memperoleh tingkat balik tepat waktu 81% dan 83%. Grup pengingat tiga hari memperoleh 70% dan 72%. Inferensi yang paling layak adalah ...",
    "options": [
      "Pengingat satu hari tampak lebih menjanjikan dalam uji ini. Uji tambahan dapat menguji konsistensinya.",
      "Semua pembaca pasti lebih suka pengingat satu hari.",
      "Jenis pengingat menjelaskan semua keterlambatan.",
      "Mengirim dua pengingat pasti menurunkan tingkat pengembalian.",
      "Selisih kedua cara selalu tepat 12 poin persentase."
    ],
    "topic": "Penalaran induktif",
    "scores": [
      5,
      0,
      0,
      0,
      0
    ],
    "explanation": "Kedua kelompok satu hari memiliki hasil lebih tinggi. Temuan pada empat kelompok mendukung kecenderungan, dengan ruang untuk pengujian lebih lanjut."
  },
  {
    "id": 36,
    "section": "TIU",
    "prompt": "Dalam empat pekan berturut-turut, kode antrian yang bermasalah diawali huruf R, meski panjang dan angka akhirnya berbeda-beda. Tiga kode berawalan R lain tercatat normal. Pemeriksaan awal mana yang paling didukung?",
    "options": [
      "Mengganti seluruh angka terakhir tanpa memeriksa data.",
      "Menganggap awalan R menjamin munculnya masalah.",
      "Menelusuri proses yang memberi awalan R sambil membandingkan kode R normal dan bermasalah.",
      "Menghapus seluruh kode berawalan R.",
      "Menyimpulkan bahwa panjang kode selalu penyebab masalah."
    ],
    "topic": "Penalaran induktif",
    "scores": [
      0,
      0,
      5,
      0,
      0
    ],
    "explanation": "Awalan R muncul berulang pada kasus bermasalah dan patut ditelusuri. Adanya kode R normal berarti awalan itu sendiri belum cukup menjelaskan masalah."
  },
  {
    "id": 37,
    "section": "TIU",
    "prompt": "Empat berkas K, L, M, dan N diproses satu per satu. M tepat setelah K, L sebelum K, dan N sesudah M. Urutan yang memenuhi semua syarat adalah ...",
    "options": [
      "N, L, K, M.",
      "K, L, M, N.",
      "L, K, M, N.",
      "L, K, N, M.",
      "K, M, N, L."
    ],
    "topic": "Analitis",
    "scores": [
      0,
      0,
      5,
      0,
      0
    ],
    "explanation": "K dan M harus bersebelahan. L wajib mendahului pasangan itu, sedangkan N wajib sesudahnya."
  },
  {
    "id": 38,
    "section": "TIU",
    "prompt": "Rina, Tio, dan Uli masing-masing memegang satu tugas berbeda: arsip, laporan, atau loket. Rina tidak di loket. Tio tidak di arsip. Uli memegang laporan. Siapa bertugas di loket?",
    "options": [
      "Uli.",
      "Rina.",
      "Tio.",
      "Rina atau Tio.",
      "Tio atau Uli."
    ],
    "topic": "Analitis",
    "scores": [
      0,
      0,
      5,
      0,
      0
    ],
    "explanation": "Setelah laporan diberikan kepada Uli, sisa tugas adalah arsip dan loket. Rina tidak di loket sehingga Rina di arsip dan Tio di loket."
  },
  {
    "id": 39,
    "section": "TIU",
    "prompt": "Audit dapat dilakukan Senin, Selasa, atau Rabu. Jika Rabu dipilih, Dewi wajib hadir. Dewi hanya tersedia Senin dan Selasa. Bimo wajib hadir dan hanya tersedia Selasa atau Rabu. Kapan audit dapat dilakukan?",
    "options": [
      "Rabu.",
      "Selasa.",
      "Senin atau Selasa.",
      "Selasa atau Rabu.",
      "Senin."
    ],
    "topic": "Analitis",
    "scores": [
      0,
      5,
      0,
      0,
      0
    ],
    "explanation": "Rabu gugur karena Dewi tidak tersedia. Senin gugur karena Bimo tidak tersedia. Selasa memenuhi kedua syarat."
  },
  {
    "id": 40,
    "section": "TIU",
    "prompt": "Lima ruang bernomor 1 sampai 5 berurutan. Unit A berada tepat di kiri B. C berada di ruang 5. D menempati ruang bernomor lebih kecil dari A. E tidak bersebelahan dengan C. Di ruang berapa A berada?",
    "options": [
      "3.",
      "5.",
      "1.",
      "2.",
      "4."
    ],
    "topic": "Analitis",
    "scores": [
      5,
      0,
      0,
      0,
      0
    ],
    "explanation": "Pasangan A-B dapat menempati ruang 2-3 atau 3-4 setelah memperhitungkan D dan C. Jika 2-3, E harus di ruang 4 dan bersebelahan dengan C. Maka A-B di 3-4."
  },
  {
    "id": 41,
    "section": "TIU",
    "prompt": "Berapa nilai (3/4 − 2/5) × 80 + 12?",
    "options": [
      "32",
      "48",
      "40",
      "36",
      "28"
    ],
    "topic": "Berhitung",
    "scores": [
      0,
      0,
      5,
      0,
      0
    ],
    "explanation": "Selisih pecahan adalah 7/20. Hasil kali 7/20 × 80 adalah 28. Ditambah 12 menghasilkan 40."
  },
  {
    "id": 42,
    "section": "TIU",
    "prompt": "Jumlah formulir turun 20% dari hari pertama ke hari kedua, lalu naik 25% dari hari kedua ke hari ketiga. Jika hari pertama ada 160 formulir, berapa jumlah pada hari ketiga?",
    "options": [
      "168",
      "160",
      "128",
      "200",
      "152"
    ],
    "topic": "Berhitung",
    "scores": [
      0,
      5,
      0,
      0,
      0
    ],
    "explanation": "Hari kedua ada 0,80 × 160 = 128. Hari ketiga ada 1,25 × 128 = 160. Persentase dihitung dari dasar yang berbeda."
  },
  {
    "id": 43,
    "section": "TIU",
    "prompt": "Rata-rata empat bilangan adalah 18. Rata-rata tiga bilangan lainnya adalah 25. Berapa rata-rata ketujuh bilangan?",
    "options": [
      "23",
      "20",
      "22",
      "21",
      "21,5"
    ],
    "topic": "Berhitung",
    "scores": [
      0,
      0,
      0,
      5,
      0
    ],
    "explanation": "Jumlah dua kelompok adalah 4 × 18 + 3 × 25 = 147. Rata-rata gabungan adalah 147 ÷ 7 = 21."
  },
  {
    "id": 44,
    "section": "TIU",
    "prompt": "Tiga bel berbunyi setiap 12, 18, dan 30 menit. Ketiganya berbunyi bersama pukul 08.10. Pukul berapa ketiganya kembali berbunyi bersama untuk pertama kali?",
    "options": [
      "09.40",
      "11.10",
      "10.10",
      "14.10",
      "09.10"
    ],
    "topic": "Berhitung",
    "scores": [
      0,
      5,
      0,
      0,
      0
    ],
    "explanation": "KPK 12, 18, dan 30 adalah 2² × 3² × 5 = 180 menit. Tiga jam sesudah 08.10 adalah 11.10."
  },
  {
    "id": 45,
    "section": "TIU",
    "prompt": "Tentukan suku berikutnya jika selisih berturut-turut membentuk pola aritmetika: 6, 10, 17, 27, 40, ...",
    "options": [
      "53",
      "55",
      "59",
      "54",
      "56"
    ],
    "topic": "Deret angka",
    "scores": [
      0,
      0,
      0,
      0,
      5
    ],
    "explanation": "Selisihnya 4, 7, 10, 13. Selisih berikutnya 16, sehingga sukunya 40 + 16 = 56."
  },
  {
    "id": 46,
    "section": "TIU",
    "prompt": "Tentukan suku berikutnya dengan meneruskan dua operasi yang berulang secara selang-seling: 14, 28, 25, 50, 47, 94, ...",
    "options": [
      "91",
      "88",
      "188",
      "97",
      "90"
    ],
    "topic": "Deret angka",
    "scores": [
      5,
      0,
      0,
      0,
      0
    ],
    "explanation": "Operasinya bergantian ×2 lalu −3. Setelah 47 × 2 = 94, langkah berikutnya 94 − 3 = 91."
  },
  {
    "id": 47,
    "section": "TIU",
    "prompt": "Suku posisi ganjil dan genap membentuk dua deret aritmetika tersendiri: 3, 20, 7, 17, 11, 14, 15, ...",
    "options": [
      "8",
      "10",
      "19",
      "12",
      "11"
    ],
    "topic": "Deret angka",
    "scores": [
      0,
      0,
      0,
      0,
      5
    ],
    "explanation": "Suku berikutnya berposisi genap. Deret genap 20, 17, 14 turun 3, sehingga suku berikutnya 11."
  },
  {
    "id": 48,
    "section": "TIU",
    "prompt": "Tentukan suku berikutnya jika setiap suku adalah jumlah dua suku sebelumnya: 4, 9, 13, 22, 35, ...",
    "options": [
      "70",
      "53",
      "44",
      "57",
      "48"
    ],
    "topic": "Deret angka",
    "scores": [
      0,
      0,
      0,
      5,
      0
    ],
    "explanation": "Dua suku terakhir adalah 22 dan 35. Jumlahnya 57."
  },
  {
    "id": 49,
    "section": "TIU",
    "prompt": "P adalah 18% dari 250, sedangkan Q adalah 3/8 dari 120. Hubungan mana yang tepat?",
    "options": [
      "Q = 2P",
      "P = Q",
      "P < Q",
      "P > Q",
      "P = 2Q"
    ],
    "topic": "Perbandingan kuantitatif",
    "scores": [
      0,
      5,
      0,
      0,
      0
    ],
    "explanation": "P = 0,18 × 250 = 45 dan Q = 3/8 × 120 = 45. Keduanya sama."
  },
  {
    "id": 50,
    "section": "TIU",
    "prompt": "Diketahui x > 0. Jika P = 5x + 4 dan Q = 4x + 4, hubungan mana yang selalu tepat?",
    "options": [
      "P = Q",
      "Nilai P lebih besar hanya jika x > 4.",
      "P < Q",
      "P = 2Q",
      "P > Q"
    ],
    "topic": "Perbandingan kuantitatif",
    "scores": [
      0,
      0,
      0,
      0,
      5
    ],
    "explanation": "Selisih P − Q = x. Karena x positif, P selalu lebih besar dari Q."
  },
  {
    "id": 51,
    "section": "TIU",
    "prompt": "Biaya paket P adalah Rp24.000 untuk 600 g. Biaya paket Q adalah Rp32.000 untuk 800 g. Bandingkan harga per 100 g keduanya.",
    "options": [
      "Q lebih murah Rp500 per 100 g.",
      "Harga per 100 g tidak dapat dibandingkan.",
      "Keduanya Rp4.000 per 100 g.",
      "Q dua kali semahal P per 100 g.",
      "P lebih murah Rp500 per 100 g."
    ],
    "topic": "Perbandingan kuantitatif",
    "scores": [
      0,
      0,
      5,
      0,
      0
    ],
    "explanation": "Rp24.000 ÷ 6 dan Rp32.000 ÷ 8 sama-sama Rp4.000 per 100 g."
  },
  {
    "id": 52,
    "section": "TIU",
    "prompt": "Ada dua nilai positif a dan b, dengan a < b. P adalah rata-rata a dan b. Q adalah 60% dari a ditambah 40% dari b. Hubungan mana yang tepat?",
    "options": [
      "P < Q",
      "Hubungan bergantung pada apakah a genap.",
      "P > Q",
      "P = 2Q",
      "P = Q"
    ],
    "topic": "Perbandingan kuantitatif",
    "scores": [
      0,
      0,
      5,
      0,
      0
    ],
    "explanation": "P − Q = (0,5a + 0,5b) − (0,6a + 0,4b) = 0,1(b − a). Nilai itu positif karena b lebih besar dari a."
  },
  {
    "id": 53,
    "section": "TIU",
    "prompt": "Sebuah pompa mengisi 3/8 tangki dalam 15 menit pada laju tetap. Ketika pompa dinyalakan tangki kosong. Berapa menit tambahan setelah 15 menit pertama agar tangki penuh?",
    "options": [
      "40 menit",
      "25 menit",
      "20 menit",
      "30 menit",
      "15 menit"
    ],
    "topic": "Soal cerita",
    "scores": [
      0,
      5,
      0,
      0,
      0
    ],
    "explanation": "Kecepatan pengisian 1/40 tangki per menit. Sisa 5/8 tangki membutuhkan (5/8) × 40 = 25 menit."
  },
  {
    "id": 54,
    "section": "TIU",
    "prompt": "Loket A memeriksa 36 berkas per jam dan loket B 24 per jam. A bekerja sendiri 30 menit, kemudian A dan B bekerja bersama hingga 78 berkas selesai. Berapa lama waktu total?",
    "options": [
      "100 menit",
      "78 menit",
      "108 menit",
      "90 menit",
      "60 menit"
    ],
    "topic": "Soal cerita",
    "scores": [
      0,
      0,
      0,
      5,
      0
    ],
    "explanation": "A menyelesaikan 18 berkas pada 30 menit pertama. Sisa 60 berkas selesai dalam satu jam dengan laju gabungan 60 berkas per jam."
  },
  {
    "id": 55,
    "section": "TIU",
    "prompt": "Rasio jumlah peserta ruang Timur terhadap Barat adalah 5 : 3. Setelah 6 orang pindah dari Timur ke Barat, kedua ruang berisi jumlah sama. Berapa jumlah peserta awal kedua ruang?",
    "options": [
      "48",
      "60",
      "42",
      "36",
      "54"
    ],
    "topic": "Soal cerita",
    "scores": [
      5,
      0,
      0,
      0,
      0
    ],
    "explanation": "Selisih awal adalah 12 karena pemindahan 6 mengurangi selisih sebanyak 12. Selisih dua bagian adalah 12, sehingga delapan bagian berjumlah 48."
  },
  {
    "id": 56,
    "section": "TIU",
    "prompt": "Sebuah toko menurunkan harga Rp240.000 sebesar 15%, lalu memberi potongan tetap Rp18.000. Pembeli memiliki anggaran Rp200.000. Berapa sisa anggarannya?",
    "options": [
      "Rp22.000",
      "Rp4.000",
      "Rp18.000",
      "Rp10.000",
      "Rp14.000"
    ],
    "topic": "Soal cerita",
    "scores": [
      0,
      0,
      0,
      0,
      5
    ],
    "explanation": "Setelah diskon persentase, harga menjadi Rp204.000. Setelah potongan tetap, harga Rp186.000. Sisa anggaran Rp14.000."
  },
  {
    "id": 57,
    "section": "TIU",
    "prompt": "Pilih panel berikutnya dalam urutan gambar.",
    "options": [],
    "topic": "Figural serial",
    "scores": [
      0,
      5,
      0,
      0,
      0
    ],
    "explanation": "Panah berputar 90° searah jarum jam. Jumlah titik bergantian 1, 2, 1, 2. Berikutnya panah ke atas dengan satu titik."
  },
  {
    "id": 58,
    "section": "TIU",
    "prompt": "Panel manakah yang melanjutkan pergeseran dua tanda?",
    "options": [],
    "topic": "Figural serial",
    "scores": [
      0,
      0,
      0,
      5,
      0
    ],
    "explanation": "Kedua tanda berpindah satu sudut searah jarum jam. Dari panel keempat, tanda hitam naik ke kiri atas dan tanda kosong bergeser ke kanan atas."
  },
  {
    "id": 59,
    "section": "TIU",
    "prompt": "Pilih panel yang melanjutkan perubahan bentuk, isi, dan jumlah titik.",
    "options": [],
    "topic": "Figural serial",
    "scores": [
      0,
      0,
      0,
      0,
      5
    ],
    "explanation": "Bentuk berulang lingkaran, persegi, segitiga. Isi bergantian penuh dan kosong. Jumlah titik naik setiap dua panel, sehingga hasilnya segitiga kosong dengan tiga titik."
  },
  {
    "id": 60,
    "section": "TIU",
    "prompt": "Terapkan perubahan dari panel pertama ke kedua pada panel ketiga.",
    "options": [],
    "topic": "Figural analogi",
    "scores": [
      5,
      0,
      0,
      0,
      0
    ],
    "explanation": "Panel dicerminkan kiri-kanan. Dua tanda penuh pada baris atas tetap menempati baris atas, sedangkan tanda kosong pindah dari kiri bawah ke kanan bawah."
  },
  {
    "id": 61,
    "section": "TIU",
    "prompt": "Pilih gambar yang melengkapi pasangan kedua dengan perubahan yang sama.",
    "options": [],
    "topic": "Figural analogi",
    "scores": [
      5,
      0,
      0,
      0,
      0
    ],
    "explanation": "Bentuk dipertahankan, isi dibalik, dan jumlah titik ditambah dua. Persegi kosong dengan dua titik menjadi persegi penuh dengan empat titik."
  },
  {
    "id": 62,
    "section": "TIU",
    "prompt": "Temukan perubahan pada pasangan pertama, lalu lengkapi pasangan kedua.",
    "options": [],
    "topic": "Figural analogi",
    "scores": [
      0,
      0,
      5,
      0,
      0
    ],
    "explanation": "Panah dibalik 180° dan satu titik dihilangkan. Panah ke kanan dengan empat titik berubah menjadi panah ke kiri dengan tiga titik."
  },
  {
    "id": 63,
    "section": "TIU",
    "prompt": "Lengkapi sel kanan bawah. Aturan baris berlaku untuk ketiga baris.",
    "options": [],
    "topic": "Penalaran matriks",
    "scores": [
      0,
      0,
      0,
      5,
      0
    ],
    "explanation": "Sel ketiga menggabungkan semua posisi tanda penuh dari dua sel pertama. Tanda ganda di kiri atas tetap satu, lalu posisi kiri bawah dan kanan bawah ikut terisi."
  },
  {
    "id": 64,
    "section": "TIU",
    "prompt": "Lengkapi sel kanan bawah. Perhatikan bagaimana tanda yang bertumpuk diperlakukan.",
    "options": [],
    "topic": "Penalaran matriks",
    "scores": [
      5,
      0,
      0,
      0,
      0
    ],
    "explanation": "Posisi yang terisi hanya pada satu dari dua sel dipertahankan. Tanda kiri atas ada pada keduanya sehingga hilang. Tanda kiri bawah dan kanan bawah tetap."
  },
  {
    "id": 65,
    "section": "TIU",
    "prompt": "Lengkapi sel kanan bawah dengan memperhatikan pola bentuk dan titik pada setiap baris dan kolom.",
    "options": [],
    "topic": "Penalaran matriks",
    "scores": [
      0,
      5,
      0,
      0,
      0
    ],
    "explanation": "Tiap baris dan kolom berisi satu lingkaran, satu persegi, dan satu segitiga, serta jumlah titik 1, 2, dan 3 masing-masing sekali. Sel yang kurang adalah persegi kosong dengan satu titik."
  },
  {
    "id": 66,
    "section": "TKP",
    "prompt": "Warga datang dari pulau lain untuk mengambil dokumen yang ternyata belum ditandatangani. Kapal terakhir berangkat dalam satu jam. Apa yang Anda lakukan?",
    "options": [
      "Serahkan draf tanpa tanda tangan seolah-olah sah.",
      "Cek status dan hubungi pejabat berwenang, lalu tawarkan pengiriman resmi bila dokumen belum bisa terbit.",
      "Cek status dan beri waktu pengambilan yang realistis beserta kontak resmi.",
      "Minta warga kembali besok tanpa mengecek statusnya.",
      "Jelaskan kendala dan serahkan nomor telepon umum kantor."
    ],
    "topic": "Pelayanan publik",
    "scores": [
      1,
      5,
      4,
      2,
      3
    ],
    "explanation": "Koordinasi mengurangi perjalanan ulang sekaligus menjaga keabsahan. Kepastian waktu membantu, kontak umum memberi bantuan terbatas, dan menyerahkan draf sebagai dokumen sah berisiko merugikan warga."
  },
  {
    "id": 67,
    "section": "TKP",
    "prompt": "Dua unit memakai definisi berbeda untuk indikator yang akan digabung dalam laporan. Batas pengiriman dua hari lagi. Apa yang Anda lakukan?",
    "options": [
      "Undang wakil kedua unit, sepakati definisi dan pemilik data, lalu catat cara merekonsiliasi angka.",
      "Pakai definisi unit Anda karena lebih cepat.",
      "Gabungkan tabel dengan catatan bahwa definisi berbeda tanpa mengupayakan rekonsiliasi.",
      "Minta masing-masing unit mengirim definisinya dan bahas pilihan dengan koordinator.",
      "Buang data unit lain tanpa memberi kabar."
    ],
    "topic": "Jejaring kerja",
    "scores": [
      5,
      2,
      3,
      4,
      1
    ],
    "explanation": "Definisi bersama dan tanggung jawab yang jelas membuat hasil dapat dipakai. Catatan perbedaan menjaga transparansi, tetapi tidak menyelesaikan inkompatibilitas."
  },
  {
    "id": 68,
    "section": "TKP",
    "prompt": "Dalam sosialisasi, warga lebih nyaman bertanya dalam bahasa daerah. Sebagian peserta dari luar wilayah tidak memahaminya. Apa yang Anda lakukan?",
    "options": [
      "Abaikan pertanyaan dalam bahasa yang belum Anda pahami.",
      "Terima pertanyaan dalam bahasa daerah dan minta pendamping merangkum pokoknya.",
      "Tampung pertanyaan tertulis dan jawab sesudah acara.",
      "Batasi semua pertanyaan hanya pada bahasa yang dipakai pemateri.",
      "Sediakan penerjemahan pertanyaan dan jawaban, lalu bacakan ringkasan dalam bahasa Indonesia."
    ],
    "topic": "Sosial budaya",
    "scores": [
      1,
      4,
      3,
      2,
      5
    ],
    "explanation": "Penerjemahan dua arah menjaga partisipasi dan memberikan informasi yang sama. Penundaan atau pembatasan mempersempit kesempatan sebagian peserta."
  },
  {
    "id": 69,
    "section": "TKP",
    "prompt": "Unit beralih dari buku fisik ke aplikasi antrean. Beberapa petugas belum lancar, sementara antrean tetap berjalan. Apa yang Anda lakukan?",
    "options": [
      "Minta semua petugas membaca panduan mandiri sebelum shift berikut.",
      "Gunakan data pemohon nyata dalam latihan terbuka.",
      "Pelajari panduan, lalu bantu rekan ketika masalah muncul di loket.",
      "Siapkan latihan memakai data uji, dampingi jam awal, dan gunakan cadangan yang disetujui bila perlu.",
      "Tetap gunakan pencatatan pribadi tanpa memberi tahu penanggung jawab."
    ],
    "topic": "Teknologi informasi",
    "scores": [
      3,
      1,
      4,
      5,
      2
    ],
    "explanation": "Latihan aman, pendampingan, dan jalur cadangan menjaga kesinambungan layanan. Panduan mandiri membantu sebagian, sedangkan data nyata dalam latihan terbuka menambah risiko privasi."
  },
  {
    "id": 70,
    "section": "TKP",
    "prompt": "Dua tugas berstatus mendesak jatuh pada waktu sama. Salah satunya memengaruhi layanan yang berjanji selesai hari ini. Apa tindakan Anda?",
    "options": [
      "Pilih tugas termudah dan diamkan tugas lain sampai ditanya.",
      "Nilai dampak dan tenggat, bahas prioritas dengan penanggung jawab, lalu beri pembaruan serta rencana pengerjaan.",
      "Kerjakan pekerjaan yang pertama masuk sambil memantau tugas berikutnya.",
      "Tandai kedua tugas selesai untuk menutup pengingat.",
      "Kerjakan tugas berdampak langsung pada layanan dan sampaikan perkiraan penyelesaian tugas lainnya."
    ],
    "topic": "Profesionalisme",
    "scores": [
      2,
      5,
      3,
      1,
      4
    ],
    "explanation": "Prioritas berdasarkan dampak dan koordinasi membantu mengelola komitmen. Urutan masuk saja mengabaikan urgensi layanan. Status palsu menghilangkan akuntabilitas."
  },
  {
    "id": 71,
    "section": "TKP",
    "prompt": "Selebaran di ruang publik mengajak pemukulan terhadap warga yang berbeda pandangan. Anda petugas gedung. Apa tindakan terbaik?",
    "options": [
      "Prioritaskan keselamatan, amankan informasi sesuai prosedur, dan segera laporkan kepada penanggung jawab serta pihak berwenang bila diperlukan.",
      "Sebarkan selebaran ke semua grup untuk memicu reaksi publik.",
      "Beri tahu petugas keamanan gedung dan jauhkan pengunjung dari lokasi bila diperlukan.",
      "Diam karena pengirim selebaran belum diketahui.",
      "Singkirkan selebaran dan beri tahu penyelia setelah situasi tenang."
    ],
    "topic": "Antiradikalisme",
    "scores": [
      5,
      1,
      4,
      2,
      3
    ],
    "explanation": "Ajakan kekerasan perlu ditangani cepat berdasarkan perilaku dan jalur yang sah. Penanganan tanpa pencatatan membatasi tindak lanjut. Penyebaran luas memperbesar jangkauannya."
  },
  {
    "id": 72,
    "section": "TKP",
    "prompt": "Pemohon dengan gangguan pendengaran tampak kesulitan mengikuti arahan lisan. Loket sedang ramai. Apa respons Anda?",
    "options": [
      "Arahkan pemohon ke papan pengumuman tanpa mendampingi.",
      "Terus panggil pemohon dengan suara lebih keras di depan antrean.",
      "Minta pemohon pulang dan datang bersama pendamping.",
      "Berikan panduan tertulis dan tunjukkan bagian yang berkaitan.",
      "Tanyakan cara komunikasi yang nyaman, lalu beri panduan tertulis dan pastikan langkah berikut dipahami."
    ],
    "topic": "Pelayanan publik",
    "scores": [
      3,
      1,
      2,
      4,
      5
    ],
    "explanation": "Penyesuaian mengikuti kebutuhan pemohon dan memastikan ia dapat melanjutkan. Panduan saja membantu sebagian, sementara kewajiban membawa pendamping menambah hambatan."
  },
  {
    "id": 73,
    "section": "TKP",
    "prompt": "Agenda layanan keliling bergantung pada kendaraan dinas dan relawan desa. Kedua pihak belum menyepakati hari yang sama. Apa langkah Anda?",
    "options": [
      "Serahkan penetapan tanggal ke salah satu pihak tanpa koordinasi.",
      "Tetapkan tanggal sementara dari jadwal kendaraan dan minta relawan menyesuaikan.",
      "Umumkan tanggal ke warga sebelum memastikan kesiapan.",
      "Petakan batas waktu kedua pihak, tawarkan dua jadwal layak, dan minta konfirmasi serta penanggung jawab.",
      "Hubungi kedua pihak dan kumpulkan semua tanggal yang memungkinkan."
    ],
    "topic": "Jejaring kerja",
    "scores": [
      2,
      3,
      1,
      5,
      4
    ],
    "explanation": "Penyelarasan jadwal dan konfirmasi mengurangi risiko pembatalan. Pengumpulan jadwal baru membuka proses, sedangkan publikasi dini menimbulkan ekspektasi yang belum pasti."
  },
  {
    "id": 74,
    "section": "TKP",
    "prompt": "Rapat warga rutin hanya memberi waktu bicara kepada tokoh yang sudah dikenal panitia. Peserta baru membawa usul penting. Apa langkah Anda?",
    "options": [
      "Tawarkan peserta baru kesempatan menyampaikan usul pada sesi itu.",
      "Buat giliran bicara yang terbuka dan sediakan saluran tertulis, lalu tanggapi usul berdasarkan substansinya.",
      "Mengabaikan usul karena pengusul belum dikenal.",
      "Mintalah peserta baru menitipkan usul kepada tokoh yang biasa bicara.",
      "Menunda semua usul baru sampai perubahan kepengurusan."
    ],
    "topic": "Sosial budaya",
    "scores": [
      4,
      5,
      1,
      3,
      2
    ],
    "explanation": "Kesempatan bicara dan kanal tertulis memberi akses berkelanjutan. Mengizinkan satu orang membantu saat itu. Perantara tetap membatasi suara peserta baru."
  },
  {
    "id": 75,
    "section": "TKP",
    "prompt": "Anda menerima pesan yang tampak berasal dari tim TI dan meminta Anda masuk melalui tautan baru. Pesan itu menyebut batas waktu lima menit. Apa langkah terbaik?",
    "options": [
      "Masuk melalui tautan agar akun tidak diblokir.",
      "Teruskan tautan ke grup agar rekan lain mencoba menilai.",
      "Jangan masukkan kredensial, verifikasi melalui kanal TI yang dikenal, dan laporkan pesan mencurigakan.",
      "Abaikan tautannya dan tanyakan ke atasan melalui kanal resmi.",
      "Hapus pesan tanpa memberitahu tim meski rekan lain mungkin menerimanya."
    ],
    "topic": "Teknologi informasi",
    "scores": [
      1,
      2,
      5,
      4,
      3
    ],
    "explanation": "Verifikasi independen dan pelaporan melindungi unit. Menghapus pesan melindungi diri, tetapi unit kehilangan kesempatan menindaklanjuti. Meneruskan tautan menambah paparan."
  },
  {
    "id": 76,
    "section": "TKP",
    "prompt": "Sebelum hasil analisis diserahkan, Anda menemukan satu asumsi yang belum diuji dan dapat mengubah simpulan. Apa yang Anda lakukan?",
    "options": [
      "Tandai asumsi sebagai terbuka dan minta peninjauan sebelum hasil digunakan.",
      "Cantumkan catatan terbatas di lampiran tanpa membahas dampaknya.",
      "Uji asumsi, dokumentasikan dampaknya, dan beri tahu penanggung jawab bila simpulan atau tenggat berubah.",
      "Hapus jejak asumsi agar hasil tampak pasti.",
      "Pastikan angka rapi lalu kirim agar memenuhi tenggat."
    ],
    "topic": "Profesionalisme",
    "scores": [
      4,
      3,
      5,
      1,
      2
    ],
    "explanation": "Uji dan komunikasi mengurangi risiko keputusan yang salah. Penandaan dan peninjauan menjaga kehati-hatian. Menghapus ketidakpastian memberi kesan kepastian palsu."
  },
  {
    "id": 77,
    "section": "TKP",
    "prompt": "Dalam diskusi warga, seseorang menyatakan pandangan yang tidak populer dengan damai. Peserta lain meminta ia dikeluarkan hanya karena pandangannya. Apa tindakan Anda sebagai moderator?",
    "options": [
      "Tegakkan aturan dialog yang sama, izinkan pendapat damai, dan hentikan ancaman atau pemaksaan bila muncul.",
      "Izinkan peserta menekan pembicara agar menarik pendapatnya.",
      "Keluarkan pembicara karena posisinya tidak populer.",
      "Ingatkan peserta bahwa perbedaan pendapat boleh disampaikan secara tertib.",
      "Tunda topik untuk menenangkan forum tanpa menjelaskan batas dialog."
    ],
    "topic": "Antiradikalisme",
    "scores": [
      5,
      1,
      2,
      4,
      3
    ],
    "explanation": "Menjaga ruang berbeda pendapat sekaligus menegakkan batas terhadap ancaman melindungi dialog yang damai. Popularitas pandangan bukan dasar untuk mengeluarkan peserta."
  },
  {
    "id": 78,
    "section": "TKP",
    "prompt": "Sistem pendaftaran lambat saat batas pengajuan mendekat. Anda bertugas di meja bantuan. Apa yang Anda lakukan?",
    "options": [
      "Laporkan gangguan dan beri tahu pemohon kapan status akan diperbarui.",
      "Catat gangguan, informasikan prosedur alternatif yang disahkan, dan beri pembaruan melalui kanal resmi.",
      "Mengumumkan perpanjangan batas waktu tanpa kewenangan.",
      "Menyarankan mencari kontak pegawai secara pribadi agar diprioritaskan.",
      "Minta pemohon mencoba lagi dan tunjukkan cara membuka ulang situs."
    ],
    "topic": "Pelayanan publik",
    "scores": [
      4,
      5,
      1,
      2,
      3
    ],
    "explanation": "Pencatatan dan prosedur resmi melindungi semua pemohon. Laporan dan pembaruan tetap membantu, sedangkan janji perubahan tenggat tanpa kewenangan dapat menyesatkan."
  },
  {
    "id": 79,
    "section": "TKP",
    "prompt": "Mitra dari dinas lain memegang data penting, tetapi petugas penghubungnya cuti. Laporan Anda harus disusun minggu ini. Apa yang Anda lakukan?",
    "options": [
      "Gunakan jalur resmi untuk mengetahui pengganti, jelaskan kebutuhan data, dan catat permintaan serta tenggat.",
      "Minta teman yang bekerja di sana mengirim data tanpa persetujuan.",
      "Kontak sekretariat mitra untuk meminta petugas pengganti.",
      "Tunggu jawaban dari petugas yang cuti sambil menyusun bagian lain.",
      "Mengisi angka dengan perkiraan dan memberi label sebagai data mitra."
    ],
    "topic": "Jejaring kerja",
    "scores": [
      5,
      2,
      4,
      3,
      1
    ],
    "explanation": "Jalur resmi memastikan kewenangan berbagi dan jejak permintaan. Menanti mengurangi waktu tindak lanjut. Data tanpa persetujuan atau angka yang disamarkan merusak kepercayaan."
  },
  {
    "id": 80,
    "section": "TKP",
    "prompt": "Dua komunitas memiliki kebiasaan waktu kegiatan berbeda, dan acara bersama perlu menetapkan jam. Apa pendekatan Anda?",
    "options": [
      "Tanyakan kebutuhan keduanya, tinjau opsi yang masuk akal, dan sepakati cara agar yang berhalangan tetap terlibat.",
      "Gunakan kebiasaan kelompok terbesar tanpa dialog.",
      "Jajaki waktu yang dapat dihadiri kedua perwakilan dan umumkan hasilnya.",
      "Batal melibatkan salah satu komunitas karena jadwalnya berbeda.",
      "Tentukan jam berdasarkan kebiasaan panitia dan sediakan ringkasan."
    ],
    "topic": "Sosial budaya",
    "scores": [
      5,
      2,
      4,
      1,
      3
    ],
    "explanation": "Memahami kebutuhan dan membuka cara partisipasi mencegah peminggiran. Ringkasan memberi akses terbatas ketika waktu ditentukan sepihak."
  },
  {
    "id": 81,
    "section": "TKP",
    "prompt": "Rekan ingin mengolah tabel warga di layanan daring gratis yang belum disetujui kantor. Isinya mencakup alamat dan nomor identitas. Apa tindakan Anda?",
    "options": [
      "Gunakan alat yang disetujui dengan akses terbatas dan minimalkan data sesuai tujuan analisis.",
      "Usulkan menunda analisis sambil mencari cara manual yang diperbolehkan.",
      "Tahan unggahan dan mintalah arahan pemilik data tentang alat yang tepat.",
      "Unggah tabel setelah menghapus nama saja, dengan alamat dan nomor identitas tetap ada.",
      "Unggah tabel lengkap karena prosesnya paling cepat."
    ],
    "topic": "Teknologi informasi",
    "scores": [
      5,
      3,
      4,
      2,
      1
    ],
    "explanation": "Pemakaian alat yang disetujui dan minimisasi data mendukung pekerjaan secara aman. Menghapus nama saja masih menyisakan pengenal pribadi."
  },
  {
    "id": 82,
    "section": "TKP",
    "prompt": "Atasan meminta Anda mengerjakan bagian teknis yang belum Anda kuasai. Hasilnya akan dipakai untuk keputusan unit. Apa respons Anda?",
    "options": [
      "Kerjakan sendiri dan serahkan tanpa pengecekan kedua.",
      "Minta tugas diganti tanpa menjelaskan bagian yang masih dapat Anda tangani.",
      "Gunakan hasil lama seolah-olah dihitung untuk kasus ini.",
      "Pelajari panduan dan minta contoh yang sudah diperiksa sebelum memulai.",
      "Jelaskan batas kemampuan, sepakati akses ahli untuk meninjau, dan ambil bagian kerja yang dapat Anda pertanggungjawabkan."
    ],
    "topic": "Profesionalisme",
    "scores": [
      2,
      3,
      1,
      4,
      5
    ],
    "explanation": "Bekerja sesuai kompetensi dengan peninjauan ahli menjaga mutu. Belajar dari contoh membantu, tetapi keputusan berisiko tetap perlu pemeriksaan yang sesuai."
  },
  {
    "id": 83,
    "section": "TKP",
    "prompt": "Di unit Anda beredar tuduhan ekstremisme terhadap rekan hanya karena pakaian dan kegiatan ibadahnya. Tidak ada laporan kekerasan. Apa langkah terbaik?",
    "options": [
      "Ingatkan beberapa rekan agar tidak meneruskan rumor tanpa bukti.",
      "Alihkan percakapan tanpa menanggapi tuduhan.",
      "Usulkan rekan itu dipindahkan sementara demi menenangkan gosip.",
      "Meneruskan rumor ke unit lain agar semua waspada.",
      "Hentikan penyebaran tuduhan, tegaskan penilaian berbasis perilaku dan bukti, serta beri akses kanal pengaduan atas diskriminasi."
    ],
    "topic": "Antiradikalisme",
    "scores": [
      4,
      3,
      2,
      1,
      5
    ],
    "explanation": "Penilaian harus bertumpu pada tindakan dan bukti. Diam tidak menghentikan stigma. Pemindahan dan penyebaran rumor merugikan orang tanpa dasar yang relevan."
  },
  {
    "id": 84,
    "section": "TKP",
    "prompt": "Seorang pemohon mengeluh karena dua petugas memberi daftar syarat berbeda. Apa tindakan paling tepat?",
    "options": [
      "Alihkan pemohon ke petugas yang ditemuinya pertama kali.",
      "Cocokkan syarat resmi dan bantu pemohon melengkapi berkasnya.",
      "Cocokkan syarat resmi, bantu menilai berkas, dan usulkan agar panduan pada kedua loket diseragamkan.",
      "Beri tautan aturan resmi dan minta ia memeriksa sendiri.",
      "Pilih salah satu daftar secara acak demi mempercepat layanan."
    ],
    "topic": "Pelayanan publik",
    "scores": [
      2,
      4,
      5,
      3,
      1
    ],
    "explanation": "Verifikasi menyelesaikan kebutuhan langsung dan pembaruan panduan mencegah pengulangan. Rujukan saja memberi bantuan terbatas. Syarat yang dipilih acak membuat proses tidak pasti."
  },
  {
    "id": 85,
    "section": "TKP",
    "prompt": "Dalam kerja sama, satu mitra merasa usulnya tidak pernah dicatat. Rapat berikutnya membahas pembagian tugas. Apa langkah terbaik?",
    "options": [
      "Tambahkan usul ke agenda dan beri mitra kesempatan memaparkan.",
      "Teruskan komentar mitra lewat pesan internal tanpa pembahasan.",
      "Konfirmasi usul dan kebutuhan mitra, bahas di rapat, lalu bagikan catatan keputusan untuk diperiksa bersama.",
      "Minta mitra langsung menerima susunan tugas sebelumnya.",
      "Keluarkan mitra dari rapat agar pembagian kerja cepat selesai."
    ],
    "topic": "Jejaring kerja",
    "scores": [
      4,
      3,
      5,
      2,
      1
    ],
    "explanation": "Mengakui masukan, membahasnya, dan memvalidasi keputusan memberi kesempatan berkontribusi serta menjaga hubungan kerja."
  },
  {
    "id": 86,
    "section": "TKP",
    "prompt": "Muncul candaan tentang logat rekan baru saat rapat. Rekan tersebut berhenti berbicara. Bagaimana Anda merespons?",
    "options": [
      "Ubah topik agar suasana cepat cair.",
      "Hentikan candaan dengan tenang, pulihkan giliran bicara rekan, dan tanyakan dukungan yang ia perlukan sesudah rapat.",
      "Ikut tertawa agar tidak menimbulkan ketegangan.",
      "Ingatkan peserta untuk menghargai semua rekan lalu lanjutkan agenda.",
      "Hubungi rekan setelah rapat tanpa menanggapi candaan saat itu."
    ],
    "topic": "Sosial budaya",
    "scores": [
      2,
      5,
      1,
      4,
      3
    ],
    "explanation": "Intervensi langsung mengurangi dampak, pemulihan giliran mengembalikan kesempatan bicara, dan dukungan pribadi menghargai kebutuhan rekan."
  },
  {
    "id": 87,
    "section": "TKP",
    "prompt": "Dua versi kuesioner disunting di banyak perangkat dan perubahan terakhir sering hilang. Solusi apa yang Anda ajukan?",
    "options": [
      "Minta setiap orang menyertakan tanggal pada salinan yang dikirim melalui pesan.",
      "Gunakan folder resmi yang memuat versi terakhir dan satu penanggung jawab.",
      "Tetapkan satu dokumen bersama, atur hak akses dan riwayat revisi, lalu migrasikan versi yang sudah diperiksa.",
      "Simpan file hanya di perangkat pribadi penyunting utama.",
      "Hapus semua versi lama sebelum memeriksa perubahan yang harus dipertahankan."
    ],
    "topic": "Teknologi informasi",
    "scores": [
      3,
      4,
      5,
      2,
      1
    ],
    "explanation": "Sumber tunggal, hak akses, dan riwayat mengurangi konflik versi. Penamaan tanggal membantu identifikasi, tetapi masih menyisakan banyak salinan."
  },
  {
    "id": 88,
    "section": "TKP",
    "prompt": "Setelah pelayanan selesai, Anda sadar prosedur yang dipakai berbeda dari instruksi tertulis. Warga belum mengajukan keluhan. Apa yang Anda lakukan?",
    "options": [
      "Laporkan penyimpangan, telaah dampak pada pemohon, dan usulkan koreksi serta pencegahan.",
      "Sesuaikan catatan lama agar prosedur tampak sudah sesuai.",
      "Tunggu keluhan sebelum bertindak.",
      "Laporkan perbedaan dan minta arahan tindakan koreksi.",
      "Catat penyimpangan pribadi dan perbaiki proses pada kesempatan berikutnya."
    ],
    "topic": "Profesionalisme",
    "scores": [
      5,
      1,
      2,
      4,
      3
    ],
    "explanation": "Pemeriksaan dampak menangani hak pemohon, dan pencegahan mengurangi pengulangan. Catatan pribadi tidak memulai perbaikan resmi. Mengubah riwayat merusak jejak audit."
  },
  {
    "id": 89,
    "section": "TKP",
    "prompt": "Sebuah grup komunitas mulai membenarkan intimidasi terhadap keluarga yang menolak ikut kegiatan. Apa respons pengurus yang paling tepat?",
    "options": [
      "Hentikan unggahan yang mengintimidasi dan beri tahu sesama pengurus.",
      "Usulkan keluarga ikut saja agar konflik mereda.",
      "Pasang pengingat umum tata tertib tanpa merespons intimidasi yang sudah terjadi.",
      "Tegaskan larangan pemaksaan, lindungi keluarga terdampak, dan rujuk intimidasi melalui jalur yang sesuai.",
      "Dorong anggota grup mendatangi keluarga dan memaksa persetujuan."
    ],
    "topic": "Antiradikalisme",
    "scores": [
      4,
      2,
      3,
      5,
      1
    ],
    "explanation": "Pemaksaan perlu dihentikan dan pihak terdampak perlu dilindungi. Pengingat umum dapat membantu pencegahan, tetapi belum menangani intimidasi yang sedang terjadi."
  },
  {
    "id": 90,
    "section": "TKP",
    "prompt": "Pemohon marah karena nomor antreannya terlewat ketika ia menolong anaknya di luar. Prosedur memungkinkan pemeriksaan ulang tiket oleh koordinator. Apa yang Anda lakukan?",
    "options": [
      "Selipkan ia di depan semua warga tanpa prosedur.",
      "Dengarkan, verifikasi tiket bersama koordinator, lalu jelaskan urutan yang berlaku kepada pemohon.",
      "Tawarkan nomor antrean baru dan jelaskan perkiraan menunggunya.",
      "Minta pemohon mengulang antrean tanpa menjelaskan pilihannya.",
      "Jelaskan cara meminta peninjauan tiket dan arahkan ke koordinator."
    ],
    "topic": "Pelayanan publik",
    "scores": [
      1,
      5,
      3,
      2,
      4
    ],
    "explanation": "Peninjauan sesuai aturan menyeimbangkan pemulihan layanan dan keadilan antrean. Nomor baru memberi kepastian, tetapi kesempatan peninjauan terlewat."
  },
  {
    "id": 91,
    "section": "TKP",
    "prompt": "Relawan luar kantor menawarkan bantuan menghubungi pemohon, tetapi daftar kontak berisi data pribadi. Tim tetap perlu bantuan. Apa tindakan Anda?",
    "options": [
      "Tunda seluruh bantuan sembari mencari petugas internal.",
      "Bagikan sebagian daftar kontak melalui chat pribadi.",
      "Rancang tugas tanpa data pribadi dan tetapkan cara rujukan resmi bagi informasi yang perlu ditangani petugas.",
      "Terima bantuan untuk tugas umum setelah meminta persetujuan koordinator.",
      "Bagikan seluruh daftar karena relawan berniat baik."
    ],
    "topic": "Jejaring kerja",
    "scores": [
      3,
      2,
      5,
      4,
      1
    ],
    "explanation": "Pembagian tugas yang aman memungkinkan kolaborasi. Menunda menjaga data tetapi membatasi bantuan. Membagikan data ke pihak yang tidak berwenang berisiko bagi pemohon."
  },
  {
    "id": 92,
    "section": "TKP",
    "prompt": "Panitia berencana menyajikan satu jenis makanan untuk acara dengan peserta yang memiliki beragam pantangan. Apa yang Anda lakukan?",
    "options": [
      "Sediakan beberapa pilihan umum dan catat permintaan khusus yang masuk.",
      "Memilih menu mayoritas lalu mengumumkannya saat hari acara.",
      "Sarankan warga membawa bekal sendiri bila tidak cocok.",
      "Meminta peserta mengabaikan pantangannya agar tidak merepotkan.",
      "Tanyakan kebutuhan makan secara wajar, sediakan pilihan yang memungkinkan, dan beri label bahan."
    ],
    "topic": "Sosial budaya",
    "scores": [
      4,
      2,
      3,
      1,
      5
    ],
    "explanation": "Informasi kebutuhan, pilihan, dan label bahan memberi ruang bagi peserta mengambil keputusan. Pilihan umum membantu sebagian, sedangkan pemberitahuan terlambat menyulitkan penyesuaian."
  },
  {
    "id": 93,
    "section": "TKP",
    "prompt": "Format aplikasi baru tidak dapat dibaca dengan perangkat bantu seorang rekan. Jadwal penggunaan wajib mendekat. Apa yang Anda lakukan?",
    "options": [
      "Mencatat ia tidak mau beradaptasi dan mengabaikan hambatan.",
      "Laporkan hambatan ke pengelola aplikasi dan minta waktu perbaikan.",
      "Sarankan rekan memakai perangkat pribadi tanpa persetujuan unit.",
      "Catat hambatan bersama rekan, laporkan untuk perbaikan aksesibilitas, dan sepakati cara kerja sementara yang sah.",
      "Bantu mengerjakan bagian tertentu untuk rekan tanpa membahas aksesnya."
    ],
    "topic": "Teknologi informasi",
    "scores": [
      1,
      4,
      2,
      5,
      3
    ],
    "explanation": "Perbaikan sistem dan akomodasi sementara menjaga akses serta kemandirian. Bantuan mengambil alih pekerjaan hanya memecahkan kebutuhan sesaat."
  },
  {
    "id": 94,
    "section": "TKP",
    "prompt": "Penyelia akan cuti tepat sebelum masa laporan rutin. Anda yang biasa menangani rekap juga akan berganti shift. Apa yang Anda lakukan?",
    "options": [
      "Simpan rekap pada folder tim dengan nama yang jelas.",
      "Beri tahu secara lisan bahwa ada laporan tanpa menyebut tenggat.",
      "Bagikan kata sandi pribadi agar pekerjaan dapat diteruskan.",
      "Siapkan serah terima berisi status, tenggat, akses resmi, dan kontak, lalu konfirmasi penerima dapat melanjutkan.",
      "Kirim ringkasan pekerjaan dan dokumen kepada petugas pengganti."
    ],
    "topic": "Profesionalisme",
    "scores": [
      3,
      2,
      1,
      5,
      4
    ],
    "explanation": "Serah terima yang dapat diuji menjaga kesinambungan dan akses sesuai peran. Folder saja tidak menyampaikan prioritas. Kata sandi pribadi tidak layak dijadikan jalan pintas."
  },
  {
    "id": 95,
    "section": "TKP",
    "prompt": "Panitia dialog publik menerima usulan sesi yang menyalahkan seluruh kelompok atas tindakan satu orang. Bagaimana Anda menyikapinya?",
    "options": [
      "Minta panitia mengubah judul dan fokus agar tidak menyasar identitas kelompok.",
      "Ajukan penghapusan sesi tanpa alternatif untuk tujuan dialognya.",
      "Gunakan usulan itu sebagai dasar melarang seluruh anggota kelompok hadir.",
      "Usulkan sesi berbasis fakta yang membahas tindakan, menolak kekerasan, dan menjaga kesempatan bicara setara.",
      "Setujui sesi selama kelompok yang disalahkan juga diundang."
    ],
    "topic": "Antiradikalisme",
    "scores": [
      4,
      3,
      1,
      5,
      2
    ],
    "explanation": "Pembahasan berbasis fakta menjaga tujuan dialog dan menghindari kesalahan generalisasi. Kehadiran pihak yang disasar tidak membuat tuduhan kolektif layak."
  },
  {
    "id": 96,
    "section": "TKP",
    "prompt": "Banyak warga lanjut usia salah memilih jenis pengajuan karena dua tombol di kios bertuliskan istilah yang mirip. Apa yang Anda lakukan?",
    "options": [
      "Bantu warga yang kesulitan lalu laporkan pola kesalahannya.",
      "Arahkan semua warga lanjut usia ke kantor lain.",
      "Pasang petunjuk teknis dari manual kios tanpa menguji keterbacaannya.",
      "Meminta mereka menebak tombol sendiri agar cepat terbiasa.",
      "Bantu warga saat itu, catat titik kesulitan, dan usulkan uji label yang lebih jelas bersama pengguna."
    ],
    "topic": "Pelayanan publik",
    "scores": [
      4,
      2,
      3,
      1,
      5
    ],
    "explanation": "Bantuan langsung dan uji keterbacaan menangani penyebab berulang. Manual bisa membantu sebagian, sedangkan memindahkan atau mengabaikan pengguna memperbesar hambatan."
  },
  {
    "id": 97,
    "section": "TKP",
    "prompt": "Seorang rekan meminta Anda menyelesaikan komponen yang sebenarnya menjadi tanggung jawab unitnya. Ia menghadapi antrean pekerjaan tinggi. Tugas Anda sendiri tetap berjalan. Apa yang Anda lakukan?",
    "options": [
      "Ambil alih seluruh komponen secara diam-diam.",
      "Bantu menyusun langkah kerja tanpa mengambil alih tanggung jawabnya.",
      "Sepakati batas bantuan, tenggat, dan pemilik tugas dengan rekan serta atasan bila prioritas berbenturan.",
      "Abaikan permintaan dan keluhkan rekan kepada tim lain.",
      "Tawarkan bantuan setelah semua tugas Anda selesai tanpa membahas tenggat."
    ],
    "topic": "Jejaring kerja",
    "scores": [
      2,
      4,
      5,
      1,
      3
    ],
    "explanation": "Batas kontribusi membuat bantuan terukur dan menjaga akuntabilitas. Bantuan panduan bermanfaat, sedangkan mengambil alih diam-diam menutupi beban dan penanggung jawab."
  },
  {
    "id": 98,
    "section": "TKP",
    "prompt": "Warga pendatang jarang hadir dalam pertemuan karena undangan hanya dibagikan lewat jaringan lama. Apa tindakan terbaik?",
    "options": [
      "Perluas kanal undangan bersama perwakilan warga lama dan baru, lalu cek apakah informasinya sampai.",
      "Gunakan saluran lama sambil berharap peserta menyampaikan sendiri.",
      "Tafsirkan absensi sebagai ketidakpedulian tanpa mencari penyebab.",
      "Tambahkan pengumuman di tempat umum dan grup yang dapat diakses.",
      "Minta beberapa tokoh lama meneruskan pesan kepada kenalannya."
    ],
    "topic": "Sosial budaya",
    "scores": [
      5,
      2,
      1,
      4,
      3
    ],
    "explanation": "Distribusi informasi yang dirancang bersama mengurangi hambatan akses. Kanal tambahan membantu, sedangkan kesimpulan tentang motivasi warga belum didukung."
  },
  {
    "id": 99,
    "section": "TKP",
    "prompt": "Anda ingin memakai alat bantu penulisan berbasis AI untuk merapikan draf keputusan internal. Draf mencantumkan nama warga dan keputusan yang belum diumumkan. Apa tindakan yang tepat?",
    "options": [
      "Rapikan draf secara manual tanpa meninjau kemungkinan alat resmi.",
      "Gunakan lingkungan yang disetujui dan data yang diminimalkan, lalu cek hasil terhadap dokumen rujukan sebelum dipakai.",
      "Unggah versi tanpa nama tetapi masih berisi keputusan rahasia ke alat publik.",
      "Unggah draf lengkap dan gunakan keluarannya tanpa verifikasi.",
      "Tahan penggunaan alat dan minta pedoman serta pilihan yang disetujui unit."
    ],
    "topic": "Teknologi informasi",
    "scores": [
      3,
      5,
      2,
      1,
      4
    ],
    "explanation": "Persetujuan alat, minimisasi, dan pemeriksaan manusia menjaga kerahasiaan serta akurasi. Menyunting manual sah, meski tidak mengevaluasi opsi resmi untuk pekerjaan serupa."
  },
  {
    "id": 100,
    "section": "TKP",
    "prompt": "Tiga sampel uji memiliki nomor label yang meragukan. Laporan teknis sudah menunggu. Apa yang Anda lakukan?",
    "options": [
      "Mengurutkan sampel berdasarkan dugaan waktu kedatangan.",
      "Memilih nomor yang membuat hasil sesuai target.",
      "Isolasi sampel yang meragukan, telusuri catatan identitas, dan sampaikan dampak pada laporan sebelum menyimpulkan.",
      "Menunda seluruh laporan tanpa menjelaskan kendala ke pihak terkait.",
      "Tandai sampel untuk diperiksa ulang dan selesaikan bagian laporan yang tidak terpengaruh."
    ],
    "topic": "Profesionalisme",
    "scores": [
      2,
      1,
      5,
      3,
      4
    ],
    "explanation": "Ketertelusuran adalah dasar laporan teknis. Menyelesaikan bagian yang aman membantu, sedangkan identitas berdasarkan dugaan mengurangi validitas hasil."
  },
  {
    "id": 101,
    "section": "TKP",
    "prompt": "Seorang peserta pelatihan menerima pesan pribadi yang mengajak menyerang orang dengan keyakinan berbeda. Ia meminta saran kepada Anda. Apa tanggapan terbaik?",
    "options": [
      "Unggah pesan lengkap beserta identitas penerima ke media sosial.",
      "Anjurkan membalas dengan ancaman agar pengirim berhenti.",
      "Sarankan memblokir pengirim tanpa meninjau peluang pelaporan.",
      "Utamakan keselamatan, anjurkan laporan melalui kanal resmi, dan jaga bukti tanpa menyebarkannya ke publik.",
      "Sarankan ia menghindari kontak dan segera memberi tahu penyelenggara."
    ],
    "topic": "Antiradikalisme",
    "scores": [
      1,
      2,
      3,
      5,
      4
    ],
    "explanation": "Pelaporan dan bukti terbatas membantu tindak lanjut sambil menjaga keselamatan. Pemblokiran membatasi kontak, tetapi kasus berbahaya tetap perlu penanganan."
  },
  {
    "id": 102,
    "section": "TKP",
    "prompt": "Loket akan tutup. Seorang pemohon datang dengan satu syarat belum lengkap dan meminta dokumen diterbitkan hari itu. Apa respons Anda?",
    "options": [
      "Serahkan daftar syarat umum tanpa menandai kekurangannya.",
      "Terbitkan dokumen meskipun syarat wajib belum dipenuhi.",
      "Jelaskan syarat yang kurang dan jam layanan berikutnya.",
      "Tutup loket tanpa memberi penjelasan setelah melihat berkas.",
      "Jelaskan alasan syarat, periksa bagian yang dapat dipersiapkan, dan beri daftar langkah serta kanal melengkapinya."
    ],
    "topic": "Pelayanan publik",
    "scores": [
      3,
      1,
      4,
      2,
      5
    ],
    "explanation": "Mempersiapkan berkas memperkecil pengulangan sekaligus menjaga syarat. Penjelasan dasar masih membantu, sedangkan menerbitkan berkas tidak lengkap mengabaikan aturan."
  },
  {
    "id": 103,
    "section": "TKP",
    "prompt": "Rapat antarinstansi berakhir dengan keputusan lisan, tetapi dua peserta menafsirkan tugas berbeda. Apa yang Anda lakukan?",
    "options": [
      "Tunggu sampai salah satu pihak terlambat mengerjakan.",
      "Tetapkan bahwa pihak lain salah tanpa meninjau catatan.",
      "Kirim catatan versi Anda kepada tim sendiri saja.",
      "Minta pimpinan rapat mengonfirmasi perbedaan dan catat hasilnya.",
      "Buat ringkasan dengan pemilik tugas dan tenggat, minta konfirmasi, lalu perbarui setelah perbedaan diselesaikan."
    ],
    "topic": "Jejaring kerja",
    "scores": [
      2,
      1,
      3,
      4,
      5
    ],
    "explanation": "Kesepakatan tertulis yang dikonfirmasi mengurangi kerja ganda dan ketidakjelasan. Klarifikasi pimpinan membantu, tetapi penyebaran hasil juga penting."
  },
  {
    "id": 104,
    "section": "TKP",
    "prompt": "Perayaan komunitas memakai balai bersama. Kelompok lain khawatir akses untuk rutinitas mereka terputus. Apa langkah terbaik?",
    "options": [
      "Tentukan jadwal sepihak berdasarkan kedekatan dengan panitia.",
      "Minta kedua kelompok menawarkan jadwal dan bantu mencari titik temu.",
      "Usulkan kelompok lain menyesuaikan sekali ini tanpa membahas kebutuhan.",
      "Sebarkan anggapan bahwa kelompok yang mengeluh menolak keberagaman.",
      "Fasilitasi kesepakatan jadwal dan akses bersama, lalu dokumentasikan cara menyampaikan keluhan."
    ],
    "topic": "Sosial budaya",
    "scores": [
      2,
      4,
      3,
      1,
      5
    ],
    "explanation": "Dialog dan kesepakatan operasional menjaga hak penggunaan kedua pihak. Memberi ruang usul memulai penyelesaian. Menempelkan label memperburuk hubungan."
  },
  {
    "id": 105,
    "section": "TKP",
    "prompt": "Peta titik layanan diperbarui, tetapi tautan lama masih beredar dan ada warga datang ke tempat yang salah. Apa respons Anda?",
    "options": [
      "Kirim tautan baru hanya kepada warga yang sudah mengeluh.",
      "Hapus peta tanpa menggantinya.",
      "Tetap sebar tautan lama agar daftar pesan seragam.",
      "Perbaiki tautan di kanal resmi, buat pemberitahuan pengalihan, dan periksa hasilnya dari sisi pengguna.",
      "Perbarui kanal resmi dan kabari petugas layanan mengenai tautan yang benar."
    ],
    "topic": "Teknologi informasi",
    "scores": [
      3,
      2,
      1,
      5,
      4
    ],
    "explanation": "Pengalihan menangani tautan yang telanjur tersebar dan uji pengguna memastikan informasi ditemukan. Respons individual tidak mencegah kesalahan berikutnya."
  },
  {
    "id": 106,
    "section": "TKP",
    "prompt": "Evaluasi menunjukkan kesalahan yang sama muncul setiap pekan pada formulir internal. Apa pendekatan terbaik?",
    "options": [
      "Perbaiki data yang salah setiap kali tanpa menelaah penyebabnya.",
      "Periksa contoh kesalahan dan sampaikan temuan kepada penanggung jawab formulir.",
      "Analisis penyebab, uji perubahan pada petunjuk atau formulir, dan ukur apakah kesalahan berkurang.",
      "Kirim pengingat yang sama ke semua petugas setiap minggu.",
      "Keluarkan formulir salah dari rekap agar angka terlihat baik."
    ],
    "topic": "Profesionalisme",
    "scores": [
      2,
      4,
      5,
      3,
      1
    ],
    "explanation": "Perbaikan berbasis bukti menangani sumber masalah dan mengukur hasil. Pengingat atau koreksi satu per satu tidak menilai apakah desainnya bermasalah."
  },
  {
    "id": 107,
    "section": "TKP",
    "prompt": "Tokoh lokal meminta panitia menolak peserta yang tidak menyatakan dukungan pada suatu keyakinan, meski acara terbuka bagi warga. Apa langkah Anda?",
    "options": [
      "Pertahankan syarat yang berlaku bagi semua, tolak pernyataan paksa, dan dokumentasikan keputusan panitia.",
      "Setujui penolakan peserta yang tidak ikut menyatakan dukungan.",
      "Tunda penetapan sampai tokoh itu pergi tanpa memberi kejelasan kepada peserta.",
      "Jelaskan kepada tokoh bahwa acara terbuka dan keputusan harus mengikuti syarat panitia.",
      "Biarkan pernyataan dukungan sebagai syarat informal di pintu masuk."
    ],
    "topic": "Antiradikalisme",
    "scores": [
      5,
      1,
      3,
      4,
      2
    ],
    "explanation": "Kriteria setara dan penolakan pemaksaan menjaga akses warga. Penjelasan membantu, sementara syarat informal tetap menekan peserta dan mengubah aturan secara sepihak."
  },
  {
    "id": 108,
    "section": "TKP",
    "prompt": "Warga melapor lampu penyeberangan padam di depan sekolah. Unit Anda menerima aduan tetapi tidak menangani perbaikan. Apa yang Anda lakukan?",
    "options": [
      "Tanyakan lokasi dan segera teruskan aduan ke unit teknis.",
      "Berikan kontak unit teknis agar warga dapat melapor sendiri.",
      "Arsipkan aduan untuk rekap akhir bulan.",
      "Catat lokasi dan urgensi, teruskan ke unit teknis, lalu beri nomor aduan serta cara memantau.",
      "Janjikan lampu menyala dalam satu jam tanpa konfirmasi."
    ],
    "topic": "Pelayanan publik",
    "scores": [
      4,
      3,
      2,
      5,
      1
    ],
    "explanation": "Penerusan cepat dan nomor pelacakan memberi respons terukur. Memberi kontak membantu sebagian, sementara menunda atau menjanjikan hasil tanpa konfirmasi memperburuk ketidakpastian."
  },
  {
    "id": 109,
    "section": "TKP",
    "prompt": "Dua lokasi layanan hendak meminta alat yang sama pada waktu bersamaan. Anda bisa mempertemukan penanggung jawabnya. Apa yang Anda lakukan?",
    "options": [
      "Anjurkan mereka memakai sistem siapa cepat dia dapat.",
      "Susun gambaran kebutuhan dan alternatif, lalu fasilitasi kesepakatan penggunaan serta mekanisme perubahan.",
      "Hubungi kedua lokasi untuk menukar informasi jadwal dan kebutuhan mendesak.",
      "Pilih lokasi yang paling sering bekerja sama dengan unit Anda.",
      "Kirim alat tanpa konfirmasi kepada lokasi yang meminta paling keras."
    ],
    "topic": "Jejaring kerja",
    "scores": [
      3,
      5,
      4,
      2,
      1
    ],
    "explanation": "Kesepakatan berdasarkan urgensi dan ketersediaan membantu dua pihak. Pertukaran data memulai penyelesaian, sementara kedekatan pribadi atau tekanan bukan dasar pembagian yang baik."
  },
  {
    "id": 110,
    "section": "TKP",
    "prompt": "Dasbor menampilkan nol aduan setelah pembaruan. Buku layanan menunjukkan aduan tetap masuk. Tindakan paling tepat adalah ...",
    "options": [
      "Masukkan taksiran ke dasbor tanpa jejak koreksi.",
      "Bandingkan dengan catatan sumber, laporkan masalah, dan tandai angka dasbor belum terverifikasi sampai pulih.",
      "Tunggu sinkronisasi berikutnya tanpa memakai angka itu.",
      "Laporkan gangguan dan gunakan rekap manual yang diperiksa untuk kebutuhan segera.",
      "Gunakan angka nol sebagai capaian unit."
    ],
    "topic": "Teknologi informasi",
    "scores": [
      2,
      5,
      3,
      4,
      1
    ],
    "explanation": "Memeriksa sumber dan menandai status melindungi pengambilan keputusan. Rekap manual membantu sementara. Menyajikan nol sebagai capaian menyesatkan."
  }
];
