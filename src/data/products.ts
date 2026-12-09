export interface GeosyntheticProduct {
  slug: string;
  name: string;
  shortName: string;
  category: 'Liner Kedap Air' | 'Separasi & Filtrasi' | 'Perkuatan Tanah' | 'Drainase' | 'Proteksi Erosi & Vegetasi';
  image: string;
  imageAlt: string;
  specRange: string;
  rollSize: string;
  material: string;
  summary: string;
  description: string;
  applications: string[];
  variants: Array<{ label: string; usage: string; roll: string }>;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
}

export const PRODUCTS: GeosyntheticProduct[] = [
  {
    slug: 'geomembrane-hdpe',
    name: 'Geomembrane HDPE (Smooth & Textured)',
    shortName: 'Geomembrane HDPE',
    category: 'Liner Kedap Air',
    image: '/images/produk/geomembrane-hdpe.webp',
    imageAlt: 'Roll dan pemasangan Geomembrane HDPE kedap air untuk embung dan tambak',
    specRange: '0,3 mm – 2,0 mm',
    rollSize: '5,8 m / 7 m × 50–100 m',
    material: 'High-Density Polyethylene (HDPE) + Carbon Black UV 2–3%',
    summary:
      'Lapisan kedap air (impermeable liner) tahan kimia, sinar UV, dan retak lingkungan untuk tambak, embung, kolam limbah, serta TPA.',
    description:
      'Geomembrane HDPE adalah lembaran polimer polietilena berdensitas tinggi dengan permeabilitas sangat rendah. Tersedia varian permukaan halus (Smooth) untuk kolam datar serta bertekstur (Textured) untuk lereng curam agar meningkatkan friksi tanah.',
    applications: [
      'Tambak udang vaname, kolam ikan bioflok, dan meja kristalisasi tunnel garam',
      'Embung irigasi, waduk buatan, kolam retensi, dan danau buatan',
      'Kolam IPAL industri, limbah kelapa sawit (POME), dan landfill TPA',
      'Lapisan kedap air tambang (heap leach pad & tailing pond)',
    ],
    variants: [
      { label: 'HDPE 0,3 mm – 0,5 mm', usage: 'Tambak udang, kolam ikan, meja tunnel garam', roll: '7 m × 100 m / 5,8 m × 50 m' },
      { label: 'HDPE 0,75 mm – 1,0 mm', usage: 'Embung desa, waduk, kolam retensi, IPAL ringan', roll: '7 m × 100 m' },
      { label: 'HDPE 1,5 mm – 2,0 mm', usage: 'Landfill TPA, kolam limbah B3, tambang & biogas', roll: '7 m × 100 m' },
    ],
    seoTitle: 'Jual Geomembrane HDPE 0.3–2.0 mm & Pasang - Membranusantara',
    seoDescription:
      'Jual geomembrane HDPE smooth & textured tebal 0,3 mm sampai 2,0 mm beserta jasa welding hot wedge untuk tambak, embung, dan IPAL se-Indonesia.',
    keywords: ['jual geomembrane hdpe', 'harga geomembrane per meter', 'geomembrane 0.5 mm', 'geomembrane 1 mm', 'geomembrane tambak udang', 'geomembrane tpa'],
  },
  {
    slug: 'geotextile-non-woven',
    name: 'Geotextile Non-Woven (PET / PP)',
    shortName: 'Geotextile Non-Woven',
    category: 'Separasi & Filtrasi',
    image: '/images/produk/geotextile-non-woven.webp',
    imageAlt: 'Penggelaran Geotextile Non-Woven putih untuk separasi dan filtrasi tanah proyek jalan',
    specRange: '150 – 600 gsm',
    rollSize: '4 m × 100 m (400 m²/roll)',
    material: 'Polyester (PET) / Polypropylene (PP) Needle-Punched',
    summary:
      'Lembaran serat sintetis tidak teranyam berdaya lolos air tinggi untuk filtrasi, drainase, separasi tanah, dan bantalan pelindung geomembrane.',
    description:
      'Geotextile Non-Woven diproduksi dengan teknik needle-punched sehingga memiliki struktur berpori yang meloloskan air namun menahan partikel tanah halus. Sangat ideal sebagai lapisan proteksi (cushion) di bawah atau di atas geomembrane HDPE agar tidak tertusuk batu tajam.',
    applications: [
      'Lapisan proteksi anti-tusuk di bawah & atas geomembrane HDPE',
      'Separasi lapis pondasi jalan di atas tanah lunak/gambut',
      'Sistem filtrasi sub-drain, gorong-gorong, dan tanggul sungai',
      'Curing beton (perawatan kelembapan permukaan jalan cor)',
    ],
    variants: [
      { label: '150 – 200 gsm', usage: 'Curing beton, filtrasi drainase, proteksi ringan', roll: '4 m × 100 m' },
      { label: '250 – 300 gsm', usage: 'Separasi jalan proyek, bantalan geomembrane embung', roll: '4 m × 100 m' },
      { label: '400 – 600 gsm', usage: 'Proteksi berat landfill TPA, tanggul, rel & dermaga', roll: '4 m × 100 m' },
    ],
    seoTitle: 'Jual Geotextile Non-Woven 150–600 gsm - Membranusantara',
    seoDescription:
      'Supplier geotextile non-woven PET/PP 150 gsm hingga 600 gsm roll 4x100 m untuk filtrasi, curing beton, dan proteksi geomembrane kirim se-Indonesia.',
    keywords: ['jual geotextile non woven', 'harga geotextile per roll', 'geotextile 200 gsm', 'geotextile 300 gsm', 'geotextile curing beton'],
  },
  {
    slug: 'geotextile-woven',
    name: 'Geotextile Woven (Polypropylene)',
    shortName: 'Geotextile Woven',
    category: 'Perkuatan Tanah',
    image: '/images/produk/geotextile-woven.webp',
    imageAlt: 'Geotextile Woven hitam polypropylene terpasang untuk stabilisasi tanah dasar jalan',
    specRange: '150 – 300 gsm',
    rollSize: '4 m × 150 m / 4 m × 200 m',
    material: 'Polypropylene (PP) Slit-Film Teranyam',
    summary:
      'Geotextile teranyam berwarna hitam dengan kuat tarik (tensile strength) tinggi untuk stabilisasi tanah dasar lunak, jalan akses proyek, dan timbunan.',
    description:
      'Geotextile Woven memiliki struktur anyaman rapat yang dirancang khusus menahan beban tarik dan menyebarkan beban roda kendaraan secara merata. Mencegah amblas dan percampuran agregat base course dengan tanah dasar lunak (subgrade).',
    applications: [
      'Perkuatan jalan akses tambang, perkebunan sawit, dan jalan tol',
      'Stabilisasi tanah lunak, rawa, dan lahan timbunan reklamasi',
      'Dasar konstruksi lapangan penumpukan kontainer (container yard)',
      'Alas timbunan tanggul dan dinding penahan tanah',
    ],
    variants: [
      { label: 'Woven 150 – 200 gsm', usage: 'Jalan lingkungan, jalan perkebunan, stabilisasi ringan', roll: '4 m × 200 m' },
      { label: 'Woven 250 – 300 gsm', usage: 'Jalan akses alat berat, timbunan rawa & reklamasi', roll: '4 m × 150 m' },
    ],
    seoTitle: 'Jual Geotextile Woven 150–300 gsm Per Roll - Membranusantara',
    seoDescription:
      'Distributor geotextile woven PP kuat tarik tinggi 150–300 gsm untuk stabilisasi tanah lunak, jalan tambang, dan timbunan. Kirim kargo seluruh Indonesia.',
    keywords: ['jual geotextile woven', 'harga geotextile woven per m2', 'geotextile woven 200 gsm', 'geotextile stabilisasi jalan'],
  },
  {
    slug: 'geobag',
    name: 'Geobag (Woven & Non-Woven)',
    shortName: 'Geobag',
    category: 'Perkuatan Tanah',
    image: '/images/produk/geobag.webp',
    imageAlt: 'Susunan Geobag berisi pasir sebagai penahan abrasi pantai dan tanggul sungai',
    specRange: '400 – 600 gsm',
    rollSize: 'Custom (1,0×0,7 m hingga 2,4×1,4 m)',
    material: 'Geotextile Non-Woven / Woven Jahit Ganda UV Stabilized',
    summary:
      'Karung geosintetik berisi pasir lokal sebagai pengganti bronjong batu untuk penahan abrasi pantai, tanggul sungai, dan pemecah gelombang.',
    description:
      'Geobag dibuat dari material geotextile berkekuatan tinggi dengan jahitan ganda tahan UV. Solusi ekonomis dan fleksibel untuk proyek perlindungan pantai dan tebing sungai karena memanfaatkan pasir lokal sebagai material pengisi.',
    applications: [
      'Pelindung pantai penahan abrasi dan breakwater',
      'Perkuatan tebing sungai dan tanggul pengendali banjir',
      'Dinding penahan tanah darurat di area akses terbatas',
    ],
    variants: [
      { label: 'Geobag Kecil (1,0 × 0,7 m)', usage: 'Tanggul darurat, penahan tebing saluran', roll: 'Per pcs / ikat' },
      { label: 'Geobag Besar (2,4 × 1,4 m)', usage: 'Penahan abrasi pantai, breakwater & sungai besar', roll: 'Per pcs / proyek' },
    ],
    seoTitle: 'Jual Geobag Penahan Abrasi Pantai & Sungai - Membranusantara',
    seoDescription:
      'Jual geobag non-woven dan woven jahit ganda tahan UV berbagai ukuran untuk tanggul sungai, penahan abrasi pantai, dan proyek pengendalian banjir.',
    keywords: ['jual geobag', 'harga geobag per pcs', 'geobag penahan abrasi', 'karung geobag geotextile'],
  },
  {
    slug: 'geogrid',
    name: 'Geogrid (Biaxial & Uniaxial)',
    shortName: 'Geogrid',
    category: 'Perkuatan Tanah',
    image: '/images/produk/geogrid.webp',
    imageAlt: 'Geogrid Biaxial hitam mengunci agregat batu pecah pada pondasi jalan',
    specRange: '20 – 150 kN/m',
    rollSize: '3,95 m × 50 m',
    material: 'Polypropylene (PP) / Polyester (PET) Coated',
    summary:
      'Jaring polimer kaku berkekuatan tarik tinggi yang mengunci agregat batu (interlocking) untuk perkuatan pondasi jalan dan lereng curam.',
    description:
      'Geogrid bekerja dengan mekanisme penguncian mekanis (interlocking) pada agregat kerikil atau tanah timbunan. Tersedia tipe Biaxial (kuat tarik 2 arah untuk pondasi jalan) dan Uniaxial (kuat tarik 1 arah utama untuk dinding penahan tanah / MSE wall).',
    applications: [
      'Perkuatan lapis pondasi jalan raya, jalan tambang, dan rel kereta',
      'Konstruksi dinding penahan tanah (MSE Wall) dan lereng curam',
      'Pengurangan ketebalan agregat timbunan di atas tanah lunak',
    ],
    variants: [
      { label: 'Biaxial PP 20–40 kN', usage: 'Stabilisasi base course jalan & area parkir alat berat', roll: '3,95 m × 50 m' },
      { label: 'Uniaxial PET 50–150 kN', usage: 'Perkuatan lereng terjal & dinding penahan tanah', roll: '3,95 m × 50 m' },
    ],
    seoTitle: 'Jual Geogrid Biaxial & Uniaxial Per Roll - Membranusantara',
    seoDescription:
      'Supplier geogrid biaxial PP dan uniaxial PET untuk perkuatan jalan tambang, stabilisasi tanah lunak, dan dinding penahan lereng se-Indonesia.',
    keywords: ['jual geogrid', 'geogrid biaxial', 'geogrid uniaxial', 'harga geogrid per m2'],
  },
  {
    slug: 'geocell',
    name: 'Geocell HDPE (Honeycomb 3D)',
    shortName: 'Geocell HDPE',
    category: 'Perkuatan Tanah',
    image: '/images/produk/geocell.webp',
    imageAlt: 'Struktur sarang lebah 3D Geocell HDPE terpasang pada proteksi erosi lereng',
    specRange: 'Tinggi 100 / 150 / 200 mm',
    rollSize: 'Panel modular (±20–25 m²/panel)',
    material: 'HDPE Textured & Perforated Ultrasonic Welded',
    summary:
      'Struktur sel tiga dimensi berbentuk sarang lebah (honeycomb) untuk mengunci material pengisi pada lereng curam, saluran, dan jalan akses.',
    description:
      'Geocell mengurung tanah, pasir, kerikil, atau beton secara lateral sehingga mencegah gerusan erosi di lereng miring sekaligus meningkatkan daya dukung beban pada jalan akses sementara maupun permanen.',
    applications: [
      'Proteksi erosi lereng curam (slope protection) & tebing jalan tol',
      'Pelapisan saluran air dan tanggul dengan isian beton atau batu',
      'Perkuatan jalan akses lunak di lokasi tambang dan perkebunan',
    ],
    variants: [
      { label: 'Geocell H-100 mm', usage: 'Proteksi erosi lereng dengan isian tanah & rumput', roll: 'Per panel modular' },
      { label: 'Geocell H-150 / H-200 mm', usage: 'Perkuatan jalan beban berat & saluran air deras', roll: 'Per panel modular' },
    ],
    seoTitle: 'Jual Geocell HDPE Proteksi Lereng & Jalan - Membranusantara',
    seoDescription:
      'Jual geocell HDPE tinggi 100 mm, 150 mm, dan 200 mm untuk proteksi erosi lereng curam, dinding penahan, dan stabilisasi jalan proyek.',
    keywords: ['jual geocell hdpe', 'harga geocell per m2', 'geocell proteksi lereng', 'geocell jalan'],
  },
  {
    slug: 'drainage-cell',
    name: 'Drainage Cell (Sub-Surface Drain)',
    shortName: 'Drainage Cell',
    category: 'Drainase',
    image: '/images/produk/drainage-cell.webp',
    imageAlt: 'Panel modular Drainage Cell terpasang di dak beton untuk sistem roof garden',
    specRange: 'Tebal 20 mm / 30 mm',
    rollSize: 'Panel 50 × 50 cm (4 pcs = 1 m²)',
    material: 'Recycled Polypropylene (PP) High Compressive Strength',
    summary:
      'Panel drainase modular ringan berdaya tekan tinggi untuk mengalirkan kelebihan air bawah permukaan pada roof garden, planter box, dan lapangan.',
    description:
      'Drainage Cell dipasang berpasangan dengan Geotextile Non-Woven di atasnya untuk menciptakan rongga aliran air bebas sumbatan. Menggantikan lapisan batu kerikil konvensional yang berat pada struktur dak beton.',
    applications: [
      'Roof garden, taman atap gedung, dan planter box',
      'Drainase bawah permukaan lapangan sepak bola & taman kota',
      'Dinding basement dan retaining wall untuk mengurangi tekanan air',
    ],
    variants: [
      { label: 'Drainage Cell 20 mm', usage: 'Planter box, roof garden ringan, taman residensial', roll: '50 × 50 cm (4 pcs/m²)' },
      { label: 'Drainage Cell 30 mm', usage: 'Roof garden komersial, lapangan olahraga & basement', roll: '50 × 50 cm (4 pcs/m²)' },
    ],
    seoTitle: 'Jual Drainage Cell 20mm & 30mm Roof Garden - Membranusantara',
    seoDescription:
      'Jual drainage cell 20 mm & 30 mm modular tahan beban tekan untuk roof garden, planter box, dan lapangan olahraga. Ready stok kirim nasional.',
    keywords: ['jual drainage cell', 'harga drainage cell per m2', 'drainage cell 30mm', 'drainage cell roof garden'],
  },
  {
    slug: 'vertical-drain-pvd',
    name: 'PVD (Prefabricated Vertical Drain)',
    shortName: 'Vertical Drain (PVD)',
    category: 'Drainase',
    image: '/images/produk/vertical-drain-pvd.webp',
    imageAlt: 'Roll Prefabricated Vertical Drain (PVD) di lokasi proyek perbaikan tanah lunak reklamasi',
    specRange: 'Lebar 100 mm × Tebal 3–4 mm',
    rollSize: 'Roll 200 m / 300 m',
    material: 'Core PP Bergelombang + Filter Jacket Geotextile Non-Woven',
    summary:
      'Saluran drainase vertikal untuk mempercepat konsolidasi dan pemadatan tanah lempung lunak pada proyek reklamasi, pelabuhan, dan jalan tol.',
    description:
      'PVD ditanam secara vertikal ke dalam lapisan tanah lunak bersama beban preloading untuk mengeluarkan air pori lebih cepat sehingga waktu penurunan tanah (settlement) terpangkas dari tahunan menjadi bulanan.',
    applications: [
      'Perbaikan tanah lunak proyek jalan tol, bandara, dan pelabuhan',
      'Percepatan konsolidasi lahan reklamasi pesisir',
      'Fondasi tangki penyimpanan dan kawasan industri di tanah rawa',
    ],
    variants: [
      { label: 'PVD Standard (100 mm)', usage: 'Konsolidasi tanah lempung lunak & reklamasi', roll: '200 m / 300 m per roll' },
    ],
    seoTitle: 'Jual PVD Prefabricated Vertical Drain - Membranusantara',
    seoDescription:
      'Supplier PVD (Prefabricated Vertical Drain) untuk percepatan konsolidasi tanah lunak proyek jalan tol, pelabuhan, dan reklamasi se-Indonesia.',
    keywords: ['jual pvd vertical drain', 'prefabricated vertical drain', 'perbaikan tanah lunak pvd'],
  },
  {
    slug: 'vegetasi-hydroseeding',
    name: 'Vegetasi Sistem Hydroseeding (Proteksi Erosi Lereng)',
    shortName: 'Vegetasi Hydroseeding',
    category: 'Proteksi Erosi & Vegetasi',
    image: '/images/produk/vegetasi-hydroseeding.webp',
    imageAlt: 'Penyemprotan vegetasi sistem hydroseeding untuk pengendalian erosi lereng jalan tol',
    specRange: 'Lereng 45° – 65°+ • Cover > 80%',
    rollSize: 'Paket Material & Jasa Semprot per m²',
    material: 'Media Campuran Soil Amendment + Material Pengikat + LCC Mixed Seeds',
    summary:
      'Sistem revegetasi semprot untuk pengendalian erosi lereng curam, jalan tol, kawasan perumahan, dan reklamasi tambang dengan pertumbuhan cepat serta merata.',
    description:
      'Hydroseeding adalah metode penanaman vegetasi lereng dengan menyemprotkan campuran air, benih tanaman penutup tanah (LCC Mixed Seeds), media tanam (soil amendment), dan material pengikat (tackifier) melalui tangki semprot bertekanan. Efektif menjangkau tebing curam di atas 45° hingga 65°+, menekan laju erosi permukaan, dan menghasilkan tutupan hijau seragam lebih dari 80% dalam ±3 bulan.',
    applications: [
      'Vegetasi & pengendalian erosi lereng tebing terjal (> 45° hingga > 65°)',
      'Penghijauan dan proteksi lereng jalan tol serta infrastruktur jalan raya',
      'Revegetasi lereng kawasan perumahan, saluran, dan lahan terbuka',
      'Reklamasi dan penghijauan area tambang (termasuk tanah keras/bercadas)',
    ],
    variants: [
      {
        label: 'Media Campuran (Soil Amendment)',
        usage: 'Olahan sedimen khusus yang menempel kuat di tanah keras, bercadas, berbatu, hingga lereng > 45°',
        roll: 'Paket per m² / proyek',
      },
      {
        label: 'Material Pengikat (Tackifier)',
        usage: 'Merekatkan media & benih di dinding lereng agar tidak hanyut air hujan serta menjaga kelembapan',
        roll: 'Paket per m² / proyek',
      },
      {
        label: 'LCC Mixed Seeds + Opsi Mulsa Jerami',
        usage: 'Benih campuran Legume Cover Crop; tambahan mulsa jerami & pengendali erosi untuk lereng batu cadas ekstrem',
        roll: 'Paket per m² / proyek',
      },
    ],
    seoTitle: 'Jasa Vegetasi Hydroseeding Lereng, Tol & Tambang - Membranusantara',
    seoDescription:
      'Jasa vegetasi sistem hydroseeding lengkap media soil amendment, pengikat tackifier, dan LCC mixed seeds untuk lereng, jalan tol, & tambang.',
    keywords: [
      'jasa hydroseeding',
      'vegetasi sistem hydroseeding',
      'hydroseeding lereng jalan tol',
      'hydroseeding reklamasi tambang',
      'pengendali erosi lereng',
      'lcc mixed seeds hydroseeding',
      'harga hydroseeding per m2',
    ],
  },
];

export function getProductBySlug(slug: string): GeosyntheticProduct | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}
