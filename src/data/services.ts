export interface InstallationService {
  id: string;
  title: string;
  recommendedMaterial: string;
  weldingMethod: string;
  summary: string;
  highlights: string[];
}

export const INSTALLATION_SERVICES: InstallationService[] = [
  {
    id: 'tambak-udang-garam',
    title: 'Pemasangan Geomembrane Tambak Udang & Tunnel Garam',
    recommendedMaterial: 'HDPE Smooth 0,3 mm – 0,5 mm',
    weldingMethod: 'Hot Wedge Double-Track + Extrusion pada sudut & pipa central drain',
    summary:
      'Instalasi liner kedap air rapi untuk tambak udang vaname intensif, kolam bioflok, dan meja kristalisasi garam agar kualitas air stabil dan panen lebih higienis.',
    highlights: [
      'Penyambungan presisi di area pipa inlet, outlet, dan central drain',
      'Penguncian parit angkur (anchor trench) keliling pematang',
      'Pengerjaan cepat oleh teknisi lapangan berpengalaman',
    ],
  },
  {
    id: 'embung-waduk',
    title: 'Jasa Pasang Liner Embung, Waduk & Kolam Retensi',
    recommendedMaterial: 'HDPE Smooth / Textured 0,75 mm – 1,0 mm + Geotextile 200–300 gsm',
    weldingMethod: 'Hot Wedge Welding + Uji Tekanan Udara (Air Pressure Test)',
    summary:
      'Pemasangan lapisan kedap air penampung air irigasi pertanian, embung desa, dan kolam retensi kawasan industri agar nol kebocoran rembesan tanah.',
    highlights: [
      'Opsi lapisan cushion Geotextile Non-Woven anti-tusuk batu',
      'Sambungan overlapping terukur (10–15 cm) dengan uji tekanan udara',
      'Tahan paparan UV tropis jangka panjang',
    ],
  },
  {
    id: 'ipal-tpa-limbah',
    title: 'Instalasi Geomembrane Kolam IPAL, Limbah & TPA',
    recommendedMaterial: 'HDPE 1,5 mm – 2,0 mm + Geotextile Proteksi 400–600 gsm',
    weldingMethod: 'Hot Wedge + Extrusion Welding + Spark / Vacuum Box Test',
    summary:
      'Sistem proteksi lingkungan berstandar ketat untuk mencegah rembesan lindi TPA, limbah sawit (POME), dan kolam pengolahan limbah industri mencemari air tanah.',
    highlights: [
      'Ketahanan tinggi terhadap zat kimia asam, basa, dan lindi',
      'Pengujian sambungan (Non-Destructive Test) di titik kritis',
      'Dokumentasi progres & panduan perawatan operasional',
    ],
  },
  {
    id: 'perkuatan-jalan-lereng',
    title: 'Pemasangan Geotextile, Geogrid, Geocell & Geobag',
    recommendedMaterial: 'Geotextile Woven/Non-Woven, Geogrid, Geocell HDPE, Geobag',
    weldingMethod: 'Jahit Lapangan (Field Sewing) / Overlapping & Angkur Pasak',
    summary:
      'Suplai sekaligus pendampingan pemasangan material perkuatan tanah lunak untuk jalan akses proyek, proteksi erosi lereng, dan penahan abrasi pantai.',
    highlights: [
      'Penggelaran sesuai arah tarik desain & overlapping standar',
      'Efisiensi ketebalan agregat timbunan di tanah lunak/gambut',
      'Dukungan pengiriman kargo darat & laut ke lokasi terpencil',
    ],
  },
  {
    id: 'vegetasi-hydroseeding',
    title: 'Jasa Vegetasi Sistem Hydroseeding (Lereng, Jalan Tol & Tambang)',
    recommendedMaterial: 'Media Campuran Soil Amendment + Pengikat Tackifier + LCC Mixed Seeds (+ Mulsa Jerami / Pengendali Erosi untuk Batu Cadas)',
    weldingMethod: 'Penyemprotan Tangki Bertekanan Nozel Kipas (Cuaca Cerah, Arah Miring ke Atas)',
    summary:
      'Solusi revegetasi cepat untuk menanggulangi erosi lereng curam (> 45° hingga > 65°), lereng jalan tol, kawasan perumahan, dan reklamasi area tambang.',
    highlights: [
      'Menjangkau lereng terjal dan area luas yang sulit dijangkau penanaman manual',
      'Target tutupan vegetasi (covered area) > 80% dalam ±3 bulan dengan pertumbuhan seragam',
      'Dapat dipadukan dengan jaring pengendali erosi / geomatt & mulsa jerami untuk lereng batu cadas ekstrem',
    ],
  },
];

export const HOME_FAQS = [
  {
    question: 'Apa perbedaan utama antara Geomembrane HDPE dan Geotextile?',
    answer:
      'Geomembrane HDPE bersifat kedap air (impermeable) dan berfungsi menahan cairan agar tidak merembes ke tanah—digunakan untuk tambak, embung, kolam IPAL, dan TPA. Sedangkan Geotextile bersifat meloloskan air (permeable) dan berfungsi sebagai penyaring (filtrasi), pemisah lapisan tanah (separasi), perkuatan jalan, serta bantalan pelindung geomembrane dari benda tajam.',
  },
  {
    question: 'Ketebalan Geomembrane HDPE berapa yang cocok untuk proyek saya?',
    answer:
      'Sebagai panduan teknis lapangan: 0,3 mm – 0,5 mm cocok untuk tambak udang, kolam ikan, dan meja tunnel garam; 0,75 mm – 1,0 mm cocok untuk embung irigasi, waduk, dan kolam retensi; sedangkan 1,5 mm – 2,0 mm direkomendasikan untuk landfill TPA, kolam limbah industri/IPAL berat, biogas, dan tambang.',
  },
  {
    question: 'Bagaimana metode penyambungan (welding) Geomembrane HDPE di lapangan?',
    answer:
      'Penyambungan lembaran panjang dilakukan memakai mesin Hot Wedge Welder (double-track weld) yang menghasilkan dua jalur las paralel dengan saluran uji udara di tengahnya. Untuk area sudut, tambalan, atau sambungan pipa inlet/outlet, digunakan mesin Extrusion Welder dengan kawat las HDPE sejenis.',
  },
  {
    question: 'Apakah Geoprima Nusantara bisa jual material roll saja tanpa jasa pemasangan?',
    answer:
      'Bisa. Anda dapat membeli material roll saja (Geomembrane HDPE, Geotextile Non-Woven/Woven, Geobag, Geogrid, Geocell, Drainage Cell, PVD) maupun mengambil paket lengkap material plus jasa pemasangan dan welding terima beres oleh tim teknisi kami.',
  },
  {
    question: 'Berapa persen tambahan luas (waste & overlap) yang harus dihitung saat memesan geomembrane?',
    answer:
      'Untuk perhitungan kebutuhan material yang akurat, tambahkan sekitar 10%–15% dari luas bersih kolam/lahan guna mengompensasi sambungan overlapping (10–15 cm per sambungan), parit pengunci keliling (anchor trench), serta penyesuaian bentuk sudut kemiringan talud.',
  },
  {
    question: 'Apakah Geoprima Nusantara melayani pengiriman dan pemasangan ke luar Pulau Jawa?',
    answer:
      'Ya. Kami melayani pengiriman roll geosintetik melalui ekspedisi kargo darat maupun kapal laut serta mobilisasi tim teknisi welding ke seluruh Indonesia, termasuk Sumatera, Kalimantan, Sulawesi, Bali, NTB/NTT, Maluku, dan Papua.',
  },
  {
    question: 'Kapan proyek lereng membutuhkan Vegetasi Sistem Hydroseeding?',
    answer:
      'Hydroseeding ideal untuk lereng curam (kemiringan > 45° hingga > 65°), tebing jalan tol, kawasan perumahan, dan reklamasi area tambang yang rawan erosi serta sulit ditanami manual. Larutan air, media soil amendment, pengikat (tackifier), dan benih LCC disemprotkan memakai nozel kipas saat cuaca cerah sehingga menghasilkan tutupan hijau seragam > 80% dalam ±3 bulan.',
  },
];
