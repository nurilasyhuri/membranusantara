export type ProductCategory =
  | 'Liner Kedap Air'
  | 'Tangki Air Industri'
  | 'Separasi & Filtrasi'
  | 'Perkuatan Tanah'
  | 'Drainase'
  | 'Pipa & Pengendali Air'
  | 'Proteksi Erosi & Vegetasi';

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  'Liner Kedap Air',
  'Tangki Air Industri',
  'Separasi & Filtrasi',
  'Perkuatan Tanah',
  'Drainase',
  'Pipa & Pengendali Air',
  'Proteksi Erosi & Vegetasi',
];

export interface GeosyntheticProduct {
  slug: string;
  name: string;
  shortName: string;
  category: ProductCategory;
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
    specRange: '0,3 mm – 3,0 mm',
    rollSize: '5,8 m / 7 m × 50–100 m',
    material: 'High-Density Polyethylene (HDPE) Murni + Carbon Black UV 2–3%',
    summary:
      'Lapisan kedap air (impermeable liner) tahan kimia, sinar UV, dan retak lingkungan untuk tambak, embung, kolam limbah B3, serta TPA.',
    description:
      'Geomembrane HDPE adalah lembaran polimer polietilena berdensitas tinggi dengan permeabilitas sangat rendah untuk menahan air maupun cairan limbah agar tidak merembes mencemari tanah. Tersedia ketebalan 0,3 mm hingga 3,0 mm dalam varian halus (Smooth) dan bertekstur (Textured) yang langsung siap diisi tanpa jeda waktu setting seperti beton.',
    applications: [
      'Tambak udang vaname, kolam ikan bioflok, dan meja kristalisasi tunnel garam',
      'Embung irigasi, waduk buatan, reservoir air bersih, dan kolam retensi',
      'TPA / Landfill (pelapis bawah dan penutup), kolam limbah B3, serta penangkap biogas',
      'Proyek PLTU (coal/ash yard), Oil & Gas (mud pit), dan tambang (heap leach pad & tailing pond)',
    ],
    variants: [
      { label: 'HDPE 0,3 mm – 0,5 mm', usage: 'Tambak udang, kolam ikan, meja tunnel garam', roll: '7 m × 100 m / 5,8 m × 50 m' },
      { label: 'HDPE 0,75 mm – 1,0 mm', usage: 'Embung desa, waduk, kolam retensi, IPAL ringan', roll: '7 m × 100 m' },
      { label: 'HDPE 1,5 mm – 3,0 mm', usage: 'Landfill TPA, kolam limbah B3, tambang, PLTU & biogas', roll: '7 m × 100 m' },
    ],
    seoTitle: 'Jual Geomembrane HDPE 0.3–3.0 mm & Pasang - Geoprima Nusantara',
    seoDescription:
      'Jual geomembrane HDPE smooth & textured tebal 0,3 mm sampai 3,0 mm beserta jasa welding hot wedge untuk tambak, embung, dan IPAL se-Indonesia.',
    keywords: ['jual geomembrane hdpe', 'harga geomembrane per meter', 'geomembrane 0.5 mm', 'geomembrane 1 mm', 'geomembrane tambak udang', 'geomembrane tpa'],
  },
  {
    slug: 'geotextile-non-woven',
    name: 'Geotextile Non-Woven (PET / PP)',
    shortName: 'Geotextile Non-Woven',
    category: 'Separasi & Filtrasi',
    image: '/images/produk/geotextile-non-woven.webp',
    imageAlt: 'Penggelaran Geotextile Non-Woven putih untuk separasi dan filtrasi tanah proyek jalan',
    specRange: '150 – 2.200 gsm',
    rollSize: '4 m × 100 m (400 m²/roll)',
    material: 'Polyester (PET) / Polypropylene (PP) Needle-Punched',
    summary:
      'Lembaran serat sintetis tidak teranyam berdaya lolos air tinggi dan kuat tusuk untuk separasi tanah, filtrasi, curing beton, serta bantalan pelindung geomembrane.',
    description:
      'Geotextile Non-Woven diproduksi dengan teknik needle-punched dari serat PET/PP sehingga memiliki permeabilitas tinggi untuk meloloskan air namun menahan butiran tanah halus. Sangat ekonomis untuk separasi timbunan di atas tanah lunak serta proteksi anti-tusuk di bawah atau di atas geomembrane HDPE.',
    applications: [
      'Lapisan proteksi anti-tusuk di bawah & atas geomembrane HDPE',
      'Separasi tanah dasar lunak dengan tanah timbunan pada jalan raya & rel kereta api',
      'Selimut beton (curing beton) serta filter drainase lapangan bola & golf',
      'Timbunan reklamasi, pelabuhan, jalan akses, dan penahan erosi di belakang bronjong',
    ],
    variants: [
      { label: '150 – 200 gsm', usage: 'Curing beton, filtrasi drainase, proteksi ringan', roll: '4 m × 100 m' },
      { label: '250 – 400 gsm', usage: 'Separasi jalan proyek, bantalan geomembrane embung & tambak', roll: '4 m × 100 m' },
      { label: '500 – 2.200 gsm', usage: 'Proteksi berat landfill TPA, tanggul, rel kereta & dermaga', roll: '4 m × 50–100 m' },
    ],
    seoTitle: 'Jual Geotextile Non-Woven 150–2200 gsm - Geoprima Nusantara',
    seoDescription:
      'Supplier geotextile non-woven PET/PP 150 gsm hingga 2.200 gsm untuk filtrasi, curing beton, dan proteksi geomembrane kirim se-Indonesia.',
    keywords: ['jual geotextile non woven', 'harga geotextile per roll', 'geotextile 200 gsm', 'geotextile 300 gsm', 'geotextile curing beton'],
  },
  {
    slug: 'geotextile-woven',
    name: 'Geotextile Woven (PP / PET)',
    shortName: 'Geotextile Woven',
    category: 'Perkuatan Tanah',
    image: '/images/produk/geotextile-woven.webp',
    imageAlt: 'Geotextile Woven hitam polypropylene terpasang untuk stabilisasi tanah dasar jalan',
    specRange: '150–300 gsm • 30–1.000 kN/m',
    rollSize: '4 m × 150 m / 4 m × 200 m',
    material: 'Polypropylene (PP) Slit-Film / Polyester (PET) Teranyam UV Stabilized',
    summary:
      'Geotextile teranyam berkekuatan tarik tinggi untuk stabilisasi tanah dasar lunak, perkuatan jalan proyek, timbunan, dan pencegahan penurunan tidak merata.',
    description:
      'Geotextile Woven dianyam dari bahan polypropylene (PP) slit-film atau benang polyester (PET) berkekuatan tarik tinggi (30 kN/m hingga 1.000 kN/m). Dirancang untuk mengatasi kelemahan tanah terhadap gaya tarik sekaligus memberikan fungsi sekunder separasi dan filtrasi.',
    applications: [
      'Konstruksi jalan aspal/non-aspal, jalan tambang, jalan perkebunan, dan rel kereta api',
      'Timbunan di atas tanah lunak, rawa, reklamasi pantai, dan pelabuhan laut/udara',
      'Dinding penahan tanah, perkuatan lereng, dan penanganan longsoran',
      'Dasar konstruksi lapangan penumpukan kontainer (container yard)',
    ],
    variants: [
      { label: 'Woven PP 150 – 200 gsm', usage: 'Jalan lingkungan, perkebunan, stabilisasi subgrade ringan', roll: '4 m × 200 m' },
      { label: 'Woven PP 250 – 300 gsm', usage: 'Jalan akses alat berat, timbunan rawa & reklamasi', roll: '4 m × 150 m' },
      { label: 'High-Strength Woven PET (50–1.000 kN/m)', usage: 'Timbunan ekstrem, tanggul berat, pelabuhan & rel kereta', roll: 'Custom / per roll' },
    ],
    seoTitle: 'Jual Geotextile Woven PP & PET Per Roll - Geoprima Nusantara',
    seoDescription:
      'Distributor geotextile woven PP & PET kuat tarik tinggi untuk stabilisasi tanah lunak, jalan tambang, dan timbunan. Kirim kargo seluruh Indonesia.',
    keywords: ['jual geotextile woven', 'harga geotextile woven per m2', 'geotextile woven 200 gsm', 'geotextile stabilisasi jalan'],
  },
  {
    slug: 'geogrid',
    name: 'Geogrid (Biaxial & Uniaxial)',
    shortName: 'Geogrid',
    category: 'Perkuatan Tanah',
    image: '/images/produk/geogrid.webp',
    imageAlt: 'Geogrid Biaxial hitam mengunci agregat batu pecah pada pondasi jalan',
    specRange: '20 – 150+ kN/m (PET / PP / HDPE)',
    rollSize: '3,95 m × 50 m',
    material: 'Polyester (PET) PVC-Coated / Polypropylene (PP) / HDPE',
    summary:
      'Jaring polimer kaku dengan kemuluran rendah (low creep) yang mengunci agregat batu (interlocking) untuk perkuatan jalan raya, rel, dan lereng curam.',
    description:
      'Geogrid adalah geosintetik berbentuk jaring dengan bukaan terukur yang memungkinkan mekanisme penguncian (interlocking) optimal pada material timbunan granular. Tersedia tipe Biaxial (kuat tarik 2 arah) dan Uniaxial (kuat tarik 1 arah) dalam bahan PET PVC-coated, PP, dan HDPE.',
    applications: [
      'Konstruksi jalan raya, jalan tambang, rel kereta api, runway bandara, dan container yard',
      'Perkuatan tanah pada lereng curam, dinding penahan tanah, dan abutment jembatan',
      'Konstruksi landfill, bendungan, berm, dan earth dam',
      'Pengurangan ketebalan agregat timbunan di atas tanah dasar lunak',
    ],
    variants: [
      { label: 'Biaxial PP 20 – 40 kN/m', usage: 'Stabilisasi base course jalan, runway & container yard', roll: '3,95 m × 50 m' },
      { label: 'Uniaxial PET / HDPE 50 – 150+ kN/m', usage: 'Perkuatan lereng terjal, MSE wall & abutment jembatan', roll: '3,95 m × 50 m' },
    ],
    seoTitle: 'Jual Geogrid Biaxial & Uniaxial PET/PP/HDPE - Geoprima Nusantara',
    seoDescription:
      'Supplier geogrid biaxial PP dan uniaxial PET/HDPE untuk perkuatan jalan tambang, rel kereta, dan dinding penahan lereng se-Indonesia.',
    keywords: ['jual geogrid', 'geogrid biaxial', 'geogrid uniaxial', 'harga geogrid per m2'],
  },
  {
    slug: 'geocomposite',
    name: 'Geocomposite (Non-Woven + PET Yarn)',
    shortName: 'Geocomposite',
    category: 'Separasi & Filtrasi',
    image: '/images/produk/geocomposite.webp',
    imageAlt: 'Penggelaran Geocomposite perkuatan timbunan jalan di atas tanah lunak',
    specRange: '50 – 200+ kN/m (2 Arah)',
    rollSize: '4 m / 5 m × 100 m',
    material: 'Polypropylene (PP) Needle-Punched + Jahitan Benang Polyester (PET) Mutu Tinggi',
    summary:
      'Gabungan Non-Woven Geotextile dan benang PET berkekuatan tarik tinggi dalam satu material untuk perkuatan, separasi, drainase, dan filtrasi sekaligus.',
    description:
      'Geocomposite adalah hasil rekayasa Non-Woven Geotextile berbahan PP needle-punched yang diperkuat jahitan benang Polyester (PET) mutu tinggi dua arah. Menggabungkan fungsi perkuatan tarik tinggi dengan permeabilitas drainase/filtrasi dalam satu lapis sehingga menghemat waktu dan biaya pemasangan.',
    applications: [
      'Konstruksi jalan raya, jalan rel kereta api, runway bandara, dan container yard',
      'Timbunan embankment di atas tanah lunak serta reklamasi pelabuhan laut',
      'Perkuatan tanggul, perkuatan landfill, breakwater, dan revetment/riprap pantai',
    ],
    variants: [
      { label: 'Geocomposite 50/50 – 100/100 kN/m', usage: 'Stabilisasi jalan, container yard, timbunan embankment', roll: '4 m / 5 m × 100 m' },
      { label: 'Geocomposite 150/150 – 200/200 kN/m', usage: 'Rel kereta api, reklamasi pantai, tanggul & pelabuhan', roll: '4 m / 5 m × 100 m' },
    ],
    seoTitle: 'Jual Geocomposite Perkuatan & Drainase Tanah - Geoprima Nusantara',
    seoDescription:
      'Supplier geocomposite PP non-woven dengan jahitan benang PET kuat tarik tinggi untuk jalan, rel kereta, reklamasi, dan tanggul se-Indonesia.',
    keywords: ['jual geocomposite', 'harga geocomposite per m2', 'geocomposite perkuatan tanah', 'geocomposite jalan'],
  },
  {
    slug: 'geocell',
    name: 'Geocell HDPE (Honeycomb 3D)',
    shortName: 'Geocell HDPE',
    category: 'Perkuatan Tanah',
    image: '/images/produk/geocell.webp',
    imageAlt: 'Struktur sarang lebah 3D Geocell HDPE terpasang pada proteksi erosi lereng',
    specRange: 'Tinggi 75 / 100 / 150 / 200 mm',
    rollSize: 'Panel modular (±20–25 m²/panel)',
    material: 'HDPE Smooth / Textured Strip Ultrasonic Welded',
    summary:
      'Panel sel tiga dimensi berbentuk sarang lebah (honeycomb) yang mengunci tanah, pasir, kerikil, atau beton untuk proteksi erosi lereng dan stabilisasi jalan.',
    description:
      'Geocell adalah panel tiga dimensi ringan dan fleksibel berbahan HDPE strip yang diikat secara ultrasonik. Tersedia permukaan halus (Smooth) dan bertekstur (Textured) dengan tinggi sel 7,5 cm hingga 20 cm untuk meningkatkan daya dukung beban sekaligus menahan gerusan erosi lereng.',
    applications: [
      'Proteksi erosi lereng curam (slope protection & erosion control)',
      'Konstruksi dinding penahan tanah (retaining wall)',
      'Stabilisasi jalan akses di atas tanah lunak pada proyek tambang dan perkebunan',
      'Pelapisan dan proteksi saluran air dengan isian agregat atau beton',
    ],
    variants: [
      { label: 'Geocell H-75 / H-100 mm', usage: 'Proteksi erosi lereng dengan isian tanah & vegetasi', roll: 'Per panel modular' },
      { label: 'Geocell H-150 / H-200 mm', usage: 'Stabilisasi jalan beban berat, retaining wall & saluran air', roll: 'Per panel modular' },
    ],
    seoTitle: 'Jual Geocell HDPE 75–200 mm Proteksi Lereng & Jalan - Geoprima Nusantara',
    seoDescription:
      'Jual geocell HDPE smooth & textured tinggi 75 mm sampai 200 mm untuk proteksi erosi lereng curam, retaining wall, dan stabilisasi jalan.',
    keywords: ['jual geocell hdpe', 'harga geocell per m2', 'geocell proteksi lereng', 'geocell jalan'],
  },
  {
    slug: 'geotextile-tube',
    name: 'Geotextile Tube (Geotube Pemecah Gelombang)',
    shortName: 'Geotextile Tube',
    category: 'Perkuatan Tanah',
    image: '/images/produk/geotextile-tube.webp',
    imageAlt: 'Deretan Geotextile Tube berisi pasir sebagai pemecah gelombang dan pelindung abrasi pantai',
    specRange: 'Panjang 15 – 25 m • Diameter Custom',
    rollSize: 'Custom per unit / segmen proyek',
    material: 'High-Strength Woven / Non-Woven Geotextile UV Stabilized',
    summary:
      'Tabung geosintetik berukuran besar yang diisi slurry lumpur-pasir setempat untuk pemecah gelombang (breakwater), pelindung abrasi pantai, dan tanggul.',
    description:
      'Geotextile Tube adalah struktur tabung besar berbahan Woven atau Non-Woven Geotextile berkekuatan tinggi dengan panjang 15 m hingga 25 m dan diameter sesuai desain. Saat diisi campuran air dan pasir (slurry), air keluar melalui pori-pori kain sementara material padat tertinggal membentuk struktur tanggul masif yang ekonomis.',
    applications: [
      'Pelindung abrasi pantai dan pemecah gelombang (breakwater & jetty)',
      'Tanggul penahan material urugan pada reklamasi pesisir',
      'Konstruksi di area lahan basah dan pengerukan sedimentasi (dewatering)',
      'Perlindungan tebing sungai dan muara dari gerusan arus',
    ],
    variants: [
      { label: 'Geotextile Tube Panjang 15 – 20 m', usage: 'Pelindung pantai, tanggul sungai & dewatering proyek', roll: 'Custom per unit' },
      { label: 'Geotextile Tube Panjang 25 m+', usage: 'Breakwater laut lepas, jetty & reklamasi pesisir skala besar', roll: 'Custom per unit' },
    ],
    seoTitle: 'Jual Geotextile Tube (Geotube) Pemecah Gelombang - Geoprima Nusantara',
    seoDescription:
      'Jual geotextile tube (geotube) panjang 15–25 m untuk pemecah gelombang breakwater, pelindung abrasi pantai, dan reklamasi se-Indonesia.',
    keywords: ['jual geotextile tube', 'jual geotube', 'harga geotextile tube', 'geotube pemecah gelombang pantai'],
  },
  {
    slug: 'geobag',
    name: 'Geobag / Geocontainer',
    shortName: 'Geobag / Geocontainer',
    category: 'Perkuatan Tanah',
    image: '/images/produk/geobag.webp',
    imageAlt: 'Susunan Geobag berisi pasir sebagai penahan abrasi pantai dan tanggul sungai',
    specRange: '400 – 600+ gsm',
    rollSize: 'Custom (1,0×0,7 m hingga 2,4×1,4 m+)',
    material: 'Geotextile Non-Woven / Woven Jahit Ganda UV Stabilized',
    summary:
      'Kantong geosintetik berisi pasir atau tanah setempat sebagai pengganti batuan bronjong untuk penahan abrasi pantai, breakwater, dan tanggul sungai.',
    description:
      'Geobag / Geocontainer adalah kantong berbahan geotextile berkekuatan tinggi dengan jahitan ganda tahan UV. Menjadi solusi praktis dan ekonomis di daerah yang sulit atau mahal mendapatkan batu alam, sekaligus mampu mengakomodasi penurunan tanah tidak merata (differential settlement).',
    applications: [
      'Pelindung abrasi pantai dan pemecah gelombang (jetty & breakwater)',
      'Perkuatan tebing sungai, bendungan, dan tanggul pengendali banjir',
      'Tanggul penahan material urugan dan konstruksi lahan basah',
    ],
    variants: [
      { label: 'Geobag Standar (1,0 × 0,7 m – 1,5 × 1,0 m)', usage: 'Tanggul darurat, penahan tebing saluran & sungai', roll: 'Per pcs / ikat' },
      { label: 'Geobag / Geocontainer Besar (2,4 × 1,4 m+)', usage: 'Penahan abrasi pantai, breakwater & tanggul besar', roll: 'Per pcs / proyek' },
    ],
    seoTitle: 'Jual Geobag & Geocontainer Penahan Abrasi Pantai - Geoprima Nusantara',
    seoDescription:
      'Jual geobag & geocontainer non-woven/woven jahit ganda tahan UV untuk tanggul sungai, penahan abrasi pantai, dan breakwater.',
    keywords: ['jual geobag', 'jual geocontainer', 'harga geobag per pcs', 'geobag penahan abrasi'],
  },
  {
    slug: 'geonet',
    name: 'Geonet (HDPE Drainage Mesh 2 & 3 Layer)',
    shortName: 'Geonet',
    category: 'Drainase',
    image: '/images/produk/geonet.webp',
    imageAlt: 'Lapisan drainase Geonet HDPE berlaminasi geotextile non-woven di lereng TPA',
    specRange: '2 Layer / 3 Layer • Tahan Beban 500 kPa',
    rollSize: '2 m / 4 m × 50 m',
    material: 'HDPE Drainage Mesh Core + Opsi Laminasi 1–2 Lapis Geotextile Non-Woven',
    summary:
      'Lapisan drainase jaring HDPE berkekuatan tekan tinggi pengganti kerikil dan pasir untuk drainase landfill TPA, lapangan olahraga, dan roof garden.',
    description:
      'Geonet adalah lapisan drainase berbahan HDPE berbentuk jaring (mesh) yang mampu menahan beban timbunan tinggi hingga 500 kPa tanpa tersumbat. Tersedia tipe 2 layer hingga 3 layer yang dapat dikombinasikan dengan 1 atau 2 lapis Non-Woven Geotextile sebagai filter, menggantikan lapisan gravel konvensional agar kapasitas timbunan lebih besar.',
    applications: [
      'Lapisan drainase lindi (leachate) dan capping pada TPA / landfill limbah B3',
      'Lapisan drainase bawah permukaan lapangan sepak bola dan lapangan golf',
      'Sistem drainase roof garden dan konstruksi terowongan (tunnel)',
    ],
    variants: [
      { label: 'Geonet 2 Layer (Biaxial Mesh)', usage: 'Drainase roof garden, lapangan olahraga & dinding penahan', roll: '2 m / 4 m × 50 m' },
      { label: 'Geonet 3 Layer + Laminasi Non-Woven (Geocomposite Drain)', usage: 'Landfill TPA, limbah B3 & timbunan beban tinggi', roll: '2 m / 4 m × 50 m' },
    ],
    seoTitle: 'Jual Geonet HDPE Drainase Landfill & Lapangan - Geoprima Nusantara',
    seoDescription:
      'Supplier geonet HDPE 2 layer & 3 layer tahan beban 500 kPa dengan opsi laminasi geotextile untuk landfill TPA, lapangan bola, dan roof garden.',
    keywords: ['jual geonet', 'geonet hdpe', 'harga geonet per m2', 'geonet drainase landfill'],
  },
  {
    slug: 'gcl-geosynthetic-clay-liner',
    name: 'GCL (Geosynthetic Clay Liner)',
    shortName: 'GCL (Clay Liner)',
    category: 'Liner Kedap Air',
    image: '/images/produk/gcl-geosynthetic-clay-liner.webp',
    imageAlt: 'Penggelaran Geosynthetic Clay Liner (GCL) bentonite untuk pelapis kedap air TPA',
    specRange: '3.500 – 5.000 gsm Bentonite',
    rollSize: '5 m × 40 m (200 m²/roll)',
    material: 'Sodium Bentonite + Non-Woven & Woven Geotextile Needle-Punched (Opsi PE Coating)',
    summary:
      'Lapisan kedap air berbasis bentonite yang diapit geotextile non-woven dan woven sebagai pengganti lapisan lempung padat (compacted clay) pada TPA dan kolam limbah.',
    description:
      'GCL (Geosynthetic Clay Liner) menyatukan sodium bentonite di antara lapisan Non-Woven Geotextile dan Woven Geotextile melalui proses needle-punch. Menghasilkan kualitas kedap air yang homogen, pemasangan jauh lebih cepat dari tanah lempung konvensional, serta tersedia versi dengan atau tanpa lapisan PE coating.',
    applications: [
      'Dasar dan penutup (cover) landfill TPA serta kolam penampungan limbah',
      'Kolam penampung air, embung, dan danau buatan',
      'Secondary containment / tank lining dan waterproofing struktur sipil',
    ],
    variants: [
      { label: 'GCL Standard (Tanpa PE Coating)', usage: 'Pelapis kedap air TPA, kolam penampung air & danau', roll: '5 m × 40 m' },
      { label: 'GCL dengan PE Coating', usage: 'Proteksi ekstra kolam limbah kimia, B3 & secondary tank lining', roll: '5 m × 40 m' },
    ],
    seoTitle: 'Jual GCL Geosynthetic Clay Liner Bentonite - Geoprima Nusantara',
    seoDescription:
      'Jual GCL (Geosynthetic Clay Liner) dengan & tanpa PE coating untuk pelapis kedap air landfill TPA, kolam limbah, dan waterproofing se-Indonesia.',
    keywords: ['jual gcl', 'geosynthetic clay liner', 'harga gcl per m2', 'gcl bentonite landfill'],
  },
  {
    slug: 'drainage-cell',
    name: 'Drainage Cell (Sub-Surface Drain)',
    shortName: 'Drainage Cell',
    category: 'Drainase',
    image: '/images/produk/drainage-cell.webp',
    imageAlt: 'Panel modular Drainage Cell terpasang di dak beton untuk sistem roof garden',
    specRange: 'Tebal 20 mm / 30 mm / 50 mm',
    rollSize: 'Panel 50 × 50 cm (4 pcs = 1 m²)',
    material: 'Polypropylene (PP) High Compressive Strength Interlocking',
    summary:
      'Blok drainase modular ringan yang saling mengunci (interlocking) untuk drainase bawah permukaan roof garden, planter box, lapangan, dan retaining wall.',
    description:
      'Drainage Cell adalah panel polypropylene ringan berkekuatan tekan tinggi yang dirakit secara interlocking bersama Geotextile Non-Woven di atasnya. Memberikan laju pengaliran air tinggi, tahan kimia dan bakteri, serta menggantikan lapisan kerikil berat pada struktur dak beton.',
    applications: [
      'Drainase horizontal roof garden, taman atap gedung, dan planter box',
      'Drainase bawah permukaan lapangan sepak bola, lapangan golf, dan jalur kereta api',
      'Drainase vertikal di belakang retaining wall & dinding basement',
      'Biofilter untuk gas atau saluran air bawah tanah',
    ],
    variants: [
      { label: 'Drainage Cell 20 mm', usage: 'Planter box, roof garden ringan, taman residensial', roll: '50 × 50 cm (4 pcs/m²)' },
      { label: 'Drainage Cell 30 mm – 50 mm', usage: 'Roof garden komersial, lapangan olahraga, jalur lintasan & basement', roll: '50 × 50 cm (4 pcs/m²)' },
    ],
    seoTitle: 'Jual Drainage Cell 20mm & 30mm Roof Garden - Geoprima Nusantara',
    seoDescription:
      'Jual drainage cell 20 mm & 30 mm modular tahan beban tekan untuk roof garden, planter box, dan lapangan olahraga. Ready stok kirim nasional.',
    keywords: ['jual drainage cell', 'harga drainage cell per m2', 'drainage cell 30mm', 'drainage cell roof garden'],
  },
  {
    slug: 'modular-tank',
    name: 'Modular Tank (Sumur & Tangki Resapan Bawah Tanah)',
    shortName: 'Modular Tank',
    category: 'Drainase',
    image: '/images/produk/modular-tank.webp',
    imageAlt: 'Rangkaian Modular Tank polypropylene untuk sumur resapan dan penampungan air hujan bawah tanah',
    specRange: 'Void Ratio > 95% • Tahan Beban Kendaraan',
    rollSize: 'Blok modular PP rakitan per m³',
    material: 'Polypropylene (PP) High-Strength Modular Crates',
    summary:
      'Blok polypropylene modular berbentuk kubus untuk membangun tangki penampungan air hujan, sumur resapan bawah tanah, dan sub-drainase tanpa mengorbankan ruang permukaan.',
    description:
      'Modular Tank adalah sistem blok polypropylene ringan yang dirakit manual membentuk kubus penampung air bawah tanah. Bila dibungkus Geotextile Non-Woven berfungsi sebagai sumur resapan (infiltration), sedangkan bila dikombinasikan dengan Geomembrane HDPE berfungsi sebagai tangki penyimpanan air bersih/hujan maupun tampungan limbah yang permukaannya tetap dapat dilalui kendaraan.',
    applications: [
      'Tangki penampungan air bersih / air hujan bawah tanah (kombinasi Geomembrane)',
      'Sumur resapan dan pengendali banjir perkotaan (kombinasi Geotextile Non-Woven)',
      'Sub-drainase lapangan sepak bola, jalan raya, area parkir, dan jalur kereta api',
      'Tampungan limbah terintegrasi di kawasan komersial dan industri',
    ],
    variants: [
      { label: 'Modular Tank Standard Duty', usage: 'Taman, area pedestrian, sumur resapan perumahan & masjid', roll: 'Paket per m³' },
      { label: 'Modular Tank Heavy Duty (Trafficable)', usage: 'Bawah lahan parkir, jalan akses & kawasan industri', roll: 'Paket per m³' },
    ],
    seoTitle: 'Jual Modular Tank Sumur Resapan & Tangki Bawah Tanah - Geoprima Nusantara',
    seoDescription:
      'Jual modular tank polypropylene untuk sumur resapan, penampungan air hujan bawah tanah, dan sub-drainase lahan parkir kirim se-Indonesia.',
    keywords: ['jual modular tank', 'modular tank sumur resapan', 'harga modular tank per m3', 'tangki resapan air hujan'],
  },
  {
    slug: 'geomat-jaring-kawat',
    name: 'Geomat & Jaring Kawat (Erosion Protection)',
    shortName: 'Geomat & Jaring Kawat',
    category: 'Proteksi Erosi & Vegetasi',
    image: '/images/produk/geomat-jaring-kawat.webp',
    imageAlt: 'Geomat hijau dan jaring kawat galvanis terpasang untuk proteksi erosi lereng curam',
    specRange: 'Geomat 3D (EM2–EM5) + Jaring Kawat Galvanis',
    rollSize: '2 m × 30 m / 2 m × 50 m',
    material: 'Polimer HDPE/PP 3D Geomat + Opsi Hexagonal Galvanized Wire Mesh',
    summary:
      'Material pelindung erosi permukaan lereng curam yang menahan tanah dan melindungi benih vegetasi dari hujan deras, angin, serta burung hingga akar tumbuh kuat.',
    description:
      'Geomat adalah matras polimer tiga dimensi yang dipasang pada permukaan lereng untuk mencegah erosi awal saat proses seeding dan mempercepat pertumbuhan akar tanaman penutup. Untuk lereng sangat terjal atau rawan rontokan batuan, geomat dikombinasikan dengan jaring kawat galvanis agar perlindungan mekanis maksimal.',
    applications: [
      'Proteksi erosi lereng curam jalan tol, tebing sungai (river & waterway)',
      'Perlindungan permukaan lereng penutup landfill TPA',
      'Lapisan pelindung depan pada struktur perkuatan tanah (Reinforcement Earth Structure)',
    ],
    variants: [
      { label: 'Geomat 3D (EM3 / EM4 / EM5)', usage: 'Proteksi erosi lereng sedang hingga curam + hydroseeding', roll: '2 m × 30–50 m' },
      { label: 'Geomat + Jaring Kawat Galvanis', usage: 'Lereng sangat terjal, tebing berbatu & waterway berarus', roll: 'Paket per m² / roll' },
    ],
    seoTitle: 'Jual Geomat 3D & Jaring Kawat Proteksi Erosi Lereng - Geoprima Nusantara',
    seoDescription:
      'Supplier geomat 3D dan jaring kawat galvanis untuk proteksi erosi lereng curam, tebing sungai, jalan tol, dan landfill kirim se-Indonesia.',
    keywords: ['jual geomat', 'geomat 3d', 'geomat jaring kawat', 'harga geomat per m2', 'erosion control mat'],
  },
  {
    slug: 'cocomesh-jutenet',
    name: 'Cocomesh & Jutenet (Jaring Sabut Kelapa & Serat Alami)',
    shortName: 'Cocomesh & Jutenet',
    category: 'Proteksi Erosi & Vegetasi',
    image: '/images/produk/cocomesh-jutenet.webp',
    imageAlt: 'Jaring sabut kelapa Cocomesh terpasang di lereng tanah untuk pengendalian erosi ramah lingkungan',
    specRange: '400 – 900 gsm • Mesh 2×2 / 3×3 cm',
    rollSize: '2 m × 20 m / 2 m × 25 m',
    material: '100% Serat Sabut Kelapa (Coir) / Serat Rami Alami (Jute) Biodegradable',
    summary:
      'Jaring pengendali erosi berbahan serat alami ramah lingkungan (biodegradable) yang memperlambat aliran air hujan dan menjaga media serta benih vegetasi di lereng.',
    description:
      'Cocomesh (jaring serat sabut kelapa) dan Jutenet (jaring serat rami alami) adalah material proteksi erosi ramah lingkungan yang terurai secara alami menjadi humus setelah vegetasi tumbuh mapan. Sangat efektif menahan gerusan permukaan lereng > 30° sekaligus meningkatkan keberhasilan hydroseeding dan rehabilitasi lahan marjinal.',
    applications: [
      'Penanaman cover crop dan rumput pada lereng miring dengan kemiringan > 30°',
      'Rehabilitasi lahan marjinal, bekas tambang, dan lereng jalan tol',
      'Mulsa dan penguat permukaan untuk meningkatkan keberhasilan hydroseeding',
    ],
    variants: [
      { label: 'Cocomesh 400 – 700 gsm', usage: 'Lereng standar > 30°, reklamasi tambang & mulsa hydroseeding', roll: '2 m × 20–25 m' },
      { label: 'Jutenet Biodegradable', usage: 'Penahan media tanam & erosi permukaan lereng hijau', roll: '1,22 m × 50 m' },
    ],
    seoTitle: 'Jual Cocomesh Sabut Kelapa & Jutenet Lereng - Geoprima Nusantara',
    seoDescription:
      'Jual cocomesh sabut kelapa dan jutenet ramah lingkungan untuk pengendalian erosi lereng >30°, reklamasi tambang, dan mulsa hydroseeding.',
    keywords: ['jual cocomesh', 'jual jutenet', 'harga cocomesh per roll', 'jaring sabut kelapa lereng'],
  },
  {
    slug: 'vegetasi-hydroseeding',
    name: 'Vegetasi Sistem Templok & Hydroseeding',
    shortName: 'Vegetasi Hydroseeding',
    category: 'Proteksi Erosi & Vegetasi',
    image: '/images/produk/vegetasi-hydroseeding.webp',
    imageAlt: 'Penyemprotan vegetasi sistem hydroseeding untuk pengendalian erosi lereng jalan tol',
    specRange: 'Lereng 45° – 65°+ • Cover > 80%',
    rollSize: 'Paket Material & Jasa Aplikasi per m²',
    material: 'Media Soil Amendment + Tackifier Pengikat + LCC Mixed Seeds',
    summary:
      'Sistem revegetasi lereng metode semprot (hydroseeding) dan metode templok untuk penghijauan cepat serta pengendalian erosi pada tebing jalan tol, perumahan, dan tambang.',
    description:
      'Sistem vegetasi pelindung erosi tersedia dalam dua metode: Hydroseeding (penyemprotan campuran air, benih Legume Cover Crop, media tanam soil amendment, dan tackifier melalui tangki bertekanan yang menjangkau area luas dan tebing curam 45°–65°+) serta Metode Templok (penutupan lereng dengan adonan media tanam dan benih secara langsung untuk area spesifik).',
    applications: [
      'Vegetasi & pengendalian erosi lereng tebing terjal (> 45° hingga > 65°)',
      'Penghijauan dan proteksi lereng jalan tol serta infrastruktur jalan raya',
      'Revegetasi lereng kawasan perumahan, saluran, dan lahan terbuka',
      'Reklamasi dan penghijauan area tambang termasuk tanah keras/bercadas',
    ],
    variants: [
      {
        label: 'Metode Hydroseeding (Semprot Bertekanan)',
        usage: 'Area lereng luas, tebing tinggi tak terjangkau tenaga manual, jalan tol & tambang',
        roll: 'Paket per m² / proyek',
      },
      {
        label: 'Metode Templok (Media Tempel + Benih)',
        usage: 'Alternatif hydroseeding pada lereng terbatas, tanah keras/bercadas & landscape',
        roll: 'Paket per m² / proyek',
      },
      {
        label: 'Kombinasi Hydroseeding + Geomat / Cocomesh',
        usage: 'Lereng ekstrem curah hujan tinggi agar benih dan media tidak hanyut',
        roll: 'Paket per m² / proyek',
      },
    ],
    seoTitle: 'Jasa Vegetasi Hydroseeding & Templok Lereng - Geoprima Nusantara',
    seoDescription:
      'Jasa vegetasi sistem hydroseeding dan metode templok lengkap soil amendment, tackifier, dan LCC mixed seeds untuk lereng jalan tol & tambang.',
    keywords: [
      'jasa hydroseeding',
      'vegetasi sistem hydroseeding',
      'vegetasi metode templok',
      'hydroseeding lereng jalan tol',
      'hydroseeding reklamasi tambang',
      'harga hydroseeding per m2',
    ],
  },
  {
    slug: 'hdpe-corrugated-pipe',
    name: 'HDPE Corrugated Pipe (Pipa Bergelombang Dinding Ganda)',
    shortName: 'HDPE Corrugated Pipe',
    category: 'Pipa & Pengendali Air',
    image: '/images/produk/hdpe-corrugated-pipe.webp',
    imageAlt: 'Tumpukan pipa HDPE Corrugated dinding ganda berwarna hitam dan biru untuk drainase',
    specRange: 'Diameter 24 mm – 600 mm (SN4 / SN8)',
    rollSize: 'Batang 6 m / Roll (diameter kecil)',
    material: 'High-Density Polyethylene (HDPE) Double-Wall Corrugated',
    summary:
      'Pipa drainase HDPE berdinding ganda—dinding luar bergelombang penahan beban tekan dan dinding dalam halus—tahan kimia, abrasi, serta retak.',
    description:
      'HDPE Corrugated Pipe dirancang dengan struktur dinding berlapis ganda: permukaan dalam halus untuk memaksimalkan debit aliran tanpa endapan, sementara dinding luar bergelombang memberikan kekakuan cincin (ring stiffness) tinggi terhadap beban timbunan dan lalu lintas. Tersedia diameter 24 mm hingga 600 mm (tipe perforated maupun non-perforated).',
    applications: [
      'Saluran drainase bawah tanah jalan raya, lapangan bola, dan kawasan industri',
      'Saluran pembuangan air hujan (stormwater) dan limbah industri',
      'Saluran pipa bawah air laut/sungai serta sistem sub-drainage lereng',
    ],
    variants: [
      { label: 'Diameter 24 mm – 200 mm', usage: 'Sub-drain lapangan olahraga, drainase taman & pelindung kabel', roll: 'Roll / Batang 6 m' },
      { label: 'Diameter 250 mm – 600 mm', usage: 'Drainase jalan raya, kawasan industri & saluran limbah', roll: 'Batang 6 m' },
    ],
    seoTitle: 'Jual HDPE Corrugated Pipe 24–600 mm - Geoprima Nusantara',
    seoDescription:
      'Jual pipa HDPE corrugated dinding ganda diameter 24 mm sampai 600 mm tahan beban tekan dan kimia untuk drainase jalan & industri se-Indonesia.',
    keywords: ['jual hdpe corrugated pipe', 'pipa hdpe bergelombang', 'harga pipa corrugated hdpe', 'pipa subdrain hdpe'],
  },
  {
    slug: 'hdpe-spiral-pipe',
    name: 'HDPE Spiral Pipe (Pipa Berprofil Spiral Diameter Besar)',
    shortName: 'HDPE Spiral Pipe',
    category: 'Pipa & Pengendali Air',
    image: '/images/produk/hdpe-spiral-pipe.webp',
    imageAlt: 'Pipa HDPE Spiral diameter besar untuk gorong-gorong dan saluran drainase infrastruktur',
    specRange: 'Diameter 296 mm – 3.000 mm',
    rollSize: 'Batang 6 m (Electrofusion Joint)',
    material: 'HDPE + Profil Spiral Polypropylene (PP) dengan Kawat Fusi Listrik',
    summary:
      'Pipa HDPE berprofil spiral diameter besar hingga 3.000 mm dengan sambungan electrofusion kedap 0% kebocoran untuk gorong-gorong, drainase beban berat, dan daerah rawan gempa.',
    description:
      'HDPE Spiral Pipe memadukan dinding dalam HDPE halus dengan profil spiral luar berbahan PP bermodulus elastisitas tinggi sehingga sangat kaku menahan tekanan tanah eksternal. Dilengkapi kawat fusi listrik untuk penyambungan electrofusion yang homogen, anti-korosi, ringan dipasang, dan minim risiko kebocoran.',
    applications: [
      'Gorong-gorong dan jaringan pipa di bawah konstruksi jalan beban berat',
      'Pipa saluran drainase kota, pembuangan air hujan, dan jaringan pipa limbah',
      'Pipa ventilasi, pipa pressure, dan saluran infrastruktur di area rawan gempa',
    ],
    variants: [
      { label: 'Diameter 300 mm – 1.000 mm', usage: 'Drainase kawasan, saluran air hujan & jaringan limbah', roll: 'Batang 6 m' },
      { label: 'Diameter 1.200 mm – 3.000 mm', usage: 'Gorong-gorong jalan tol, saluran banjir & infrastruktur besar', roll: 'Batang 6 m' },
    ],
    seoTitle: 'Jual HDPE Spiral Pipe Diameter 300–3000 mm - Geoprima Nusantara',
    seoDescription:
      'Supplier pipa HDPE spiral diameter 296 mm hingga 3.000 mm dengan sambungan electrofusion anti-bocor untuk drainase dan gorong-gorong jalan.',
    keywords: ['jual hdpe spiral pipe', 'pipa hdpe spiral', 'harga pipa spiral hdpe', 'gorong gorong hdpe'],
  },
  {
    slug: 'silt-protector-curtain',
    name: 'Silt Protector / Silt Curtain (Tirai Pembatas Lumpur)',
    shortName: 'Silt Protector / Curtain',
    category: 'Separasi & Filtrasi',
    image: '/images/produk/silt-protector-curtain.webp',
    imageAlt: 'Silt Curtain pelampung kuning membentang di perairan untuk menahan sebaran lumpur dredging',
    specRange: 'Efektivitas 45% – 95% • Panjang Custom',
    rollSize: 'Segmen 10–25 m × Kedalaman 1–10 m+',
    material: 'Woven Geotextile + PP Strap + Pelampung Polistirena Lapis PVC',
    summary:
      'Tirai pembatas lumpur mengapung di perairan untuk mencegah penyebaran sedimen dan pencemaran saat pekerjaan reklamasi, pengerukan (dredging), dan pembangunan pelabuhan.',
    description:
      'Silt Protector / Silt Curtain terbuat dari Woven Geotextile berkekuatan tarik tinggi yang diperkuat PP strap, dilengkapi pelampung polistirena berlapis woven polyester PVC serta pemberat rantai di bagian bawah. Terbukti menahan penyebaran butiran lumpur dan kontaminan 45% hingga 95% di laut, sungai, maupun danau.',
    applications: [
      'Pengendalian kekeruhan pada proyek reklamasi pantai dan urugan laut',
      'Pekerjaan pengerukan (dredging) alur pelabuhan, sungai, dan dermaga',
      'Proteksi area budidaya perikanan, mangrove, dan zona wisata pantai sekitar proyek',
    ],
    variants: [
      { label: 'Silt Curtain Tipe Tenang (Sungai / Danau)', usage: 'Perairan arus tenang, saluran & proyek konstruksi tepi air', roll: 'Custom panjang & kedalaman' },
      { label: 'Silt Curtain Heavy Duty (Laut / Pelabuhan)', usage: 'Dredging laut lepas, reklamasi & pembangunan pelabuhan', roll: 'Custom panjang & kedalaman' },
    ],
    seoTitle: 'Jual Silt Protector / Silt Curtain Pembatas Lumpur - Geoprima Nusantara',
    seoDescription:
      'Jual silt protector / silt curtain untuk mencegah penyebaran lumpur saat dredging, reklamasi, dan konstruksi pelabuhan se-Indonesia.',
    keywords: ['jual silt curtain', 'silt protector', 'tirai pembatas lumpur', 'turbidity curtain indonesia'],
  },
  {
    slug: 'vertical-drain-pvd',
    name: 'PVD & PHD (Prefabricated Vertical & Horizontal Drain)',
    shortName: 'PVD & PHD',
    category: 'Drainase',
    image: '/images/produk/vertical-drain-pvd.webp',
    imageAlt: 'Roll Prefabricated Vertical Drain (PVD) di lokasi proyek perbaikan tanah lunak reklamasi',
    specRange: 'PVD Lebar 100 mm • PHD Lebar 100–200 mm',
    rollSize: 'Roll 200 m / 300 m',
    material: 'Core PP Bergelombang + Filter Jacket Geotextile Non-Woven',
    summary:
      'Pita drainase vertikal (PVD) dan horizontal (PHD) untuk mempercepat pengeluaran air pori dan konsolidasi tanah lempung lunak pada jalan tol, reklamasi, dan pelabuhan.',
    description:
      'PVD (Prefabricated Vertical Drain) selebar 10 cm ditanam vertikal ke dalam lapisan tanah lunak bersama preloading untuk memangkas waktu konsolidasi dari tahunan menjadi bulanan. PHD (Prefabricated Horizontal Drain) selebar 10–20 cm menyalurkan air tanah secara horizontal pada terowongan, lereng, dan dasar timbunan.',
    applications: [
      'Perbaikan tanah lunak proyek jalan tol, konstruksi rel kereta api, bandara, dan pelabuhan',
      'Percepatan konsolidasi lahan reklamasi pesisir dan container yard',
      'Fondasi area pembangkit listrik, tank farm, perumahan, dan kawasan industri',
    ],
    variants: [
      { label: 'PVD (Prefabricated Vertical Drain 100 mm)', usage: 'Percepatan konsolidasi tanah lempung lunak & reklamasi', roll: '200 m / 300 m per roll' },
      { label: 'PHD (Prefabricated Horizontal Drain 100–200 mm)', usage: 'Penyalur air horizontal timbunan, lereng & terowongan', roll: 'Per roll standar' },
    ],
    seoTitle: 'Jual PVD & PHD Prefabricated Vertical Horizontal Drain - Geoprima Nusantara',
    seoDescription:
      'Supplier PVD (Prefabricated Vertical Drain) dan PHD untuk percepatan konsolidasi tanah lunak proyek jalan tol, pelabuhan, dan reklamasi.',
    keywords: ['jual pvd vertical drain', 'jual phd horizontal drain', 'prefabricated vertical drain', 'perbaikan tanah lunak pvd'],
  },
  {
    slug: 'hdpe-flap-gate',
    name: 'HDPE Flap Gate (Pintu Air Otomatis Anti-Banjir)',
    shortName: 'HDPE Flap Gate',
    category: 'Pipa & Pengendali Air',
    image: '/images/produk/hdpe-flap-gate.webp',
    imageAlt: 'Pintu air otomatis HDPE Flap Gate terpasang pada ujung pipa saluran pengendali banjir',
    specRange: 'Diameter 300 mm – 2.000+ mm',
    rollSize: 'Unit siap pasang (Flange / Wall Mount / Pipe End)',
    material: 'High-Density Polyethylene (HDPE) UV Stabilized & Anti-Korosi',
    summary:
      'Pintu air drainase otomatis berbahan HDPE anti-karat yang bekerja dengan tenaga hidro untuk mencegah aliran balik banjir dan pasang air laut tanpa operator manual.',
    description:
      'HDPE Flap Gate dipasang pada ujung struktur pembuangan air menuju sungai, muara, atau laut. Pintu membuka otomatis saat tekanan aliran buangan dari dalam lebih tinggi, dan menutup rapat otomatis saat terjadi pasang atau banjir di sisi luar sehingga mencegah air balik (backflow) masuk ke daratan rendah.',
    applications: [
      'Pengendalian banjir dan pencegahan arus balik air pasang sungai, muara, dan laut',
      'Outlet saluran drainase perkotaan, kawasan industri, dan polder',
      'Aplikasi saluran air bersih maupun saluran air limbah korosif',
    ],
    variants: [
      { label: 'HDPE Flap Gate 300 – 800 mm', usage: 'Outlet drainase lingkungan, saluran kawasan & kolam retensi', roll: 'Per unit' },
      { label: 'HDPE Flap Gate 1.000 – 2.000+ mm', usage: 'Muara sungai, polder banjir kota & outlet pipa spiral besar', roll: 'Per unit' },
    ],
    seoTitle: 'Jual HDPE Flap Gate Pintu Air Otomatis Anti Banjir - Geoprima Nusantara',
    seoDescription:
      'Jual HDPE flap gate pintu air otomatis anti-korosi untuk mencegah aliran balik banjir dan pasang sungai/laut pada saluran drainase.',
    keywords: ['jual hdpe flap gate', 'pintu air otomatis hdpe', 'flap gate anti banjir', 'harga hdpe flap gate'],
  },
  {
    slug: 'drainage-sheet',
    name: 'Drainage Sheet (Dimpled HDPE Membrane)',
    shortName: 'Drainage Sheet',
    category: 'Drainase',
    image: '/images/produk/drainage-sheet.webp',
    imageAlt: 'Lembaran HDPE Drainage Sheet berprofil dimple terpasang pada dinding basement',
    specRange: 'Tinggi Dimple 8 mm / 10 mm / 20 mm',
    rollSize: '2 m × 20 m (40 m²/roll)',
    material: 'High-Strength HDPE Profil 3D Dimpled (Opsi Laminasi Non-Woven)',
    summary:
      'Lembaran pelapis HDPE berprofil tonjolan 3D untuk mengalirkan air secara horizontal maupun vertikal sekaligus melindungi dinding basement dan retaining wall dari tekanan hidrostatik.',
    description:
      'Drainage Sheet adalah membran pelapis 3D berbahan HDPE yang membentuk rongga udara dan aliran air bebas tekanan di sepanjang dinding struktur bawah tanah. Tahan UV, bahan kimia, serta tusukan akar tanaman, dan dapat dikombinasikan dengan Geotextile Non-Woven untuk mencegah penyumbatan partikel tanah halus.',
    applications: [
      'Proteksi dan drainase dinding basement bangunan bertingkat',
      'Dinding penahan tanah (retaining wall) untuk mengurangi tekanan hidrostatik',
      'Roof garden, area bawah lapangan terbuka, dan sistem drainase lanskap',
    ],
    variants: [
      { label: 'Drainage Sheet Dimple 8 – 10 mm', usage: 'Proteksi waterproofing dinding basement & retaining wall', roll: '2 m × 20 m' },
      { label: 'Drainage Sheet Dimple 20 mm + Filter', usage: 'Drainase kapasitas tinggi roof garden & lanskap luas', roll: '2 m × 20 m' },
    ],
    seoTitle: 'Jual Drainage Sheet HDPE Dimple Membrane Basement - Geoprima Nusantara',
    seoDescription:
      'Supplier drainage sheet HDPE profil 3D untuk proteksi waterproofing dan drainase dinding basement, retaining wall, dan roof garden.',
    keywords: ['jual drainage sheet', 'dimple sheet hdpe', 'drainage board basement', 'harga drainage sheet per m2'],
  },
  {
    slug: 'geofoam-eps',
    name: 'Geofoam (EPS Lightweight Fill Block)',
    shortName: 'Geofoam (EPS)',
    category: 'Perkuatan Tanah',
    image: '/images/produk/geofoam-eps.webp',
    imageAlt: 'Balok ringan EPS Geofoam tersusun rapi sebagai timbunan ringan konstruksi jalan di atas tanah lunak',
    specRange: 'Density 10 – 45 kg/m³',
    rollSize: 'Balok modular EPS (Custom dimensi)',
    material: 'High-Density Expanded Polystyrene (EPS) Geofoam',
    summary:
      'Balok timbunan ultra-ringan berbahan EPS pengganti tanah urugan di atas tanah lunak untuk meminimalkan penurunan (settlement), mempercepat kerja, dan meringankan beban struktur.',
    description:
      'Geofoam adalah balok besar berbahan High-Density Expanded Polystyrene (EPS) dengan densitas 10 hingga 45 kg/m³—jauh lebih ringan dibanding tanah timbunan konvensional namun kuat menahan beban tekan. Mempersingkat waktu konstruksi jalan dan jembatan di tanah lunak, stabil permanen, serta mampu meredam panas dan suara.',
    applications: [
      'Pembuatan dan pelebaran jalan raya serta oprit jembatan di atas tanah lunak',
      'Pengisian ringan di belakang dinding penahan longsor untuk mengurangi tekanan lateral',
      'Peninggian atau leveling lantai bangunan bertingkat, apartemen, dan stadion',
      'Pembuatan lanskap area terbuka hijau dan perbaikan jalan landai',
    ],
    variants: [
      { label: 'Geofoam EPS 15 – 22 kg/m³', usage: 'Leveling lantai gedung, lanskap & pengisian beban ringan', roll: 'Balok per m³' },
      { label: 'Geofoam EPS 29 – 45 kg/m³', usage: 'Timbunan jalan raya, oprit jembatan & dinding penahan longsor', roll: 'Balok per m³' },
    ],
    seoTitle: 'Jual Geofoam EPS Timbunan Ringan Jalan & Gedung - Geoprima Nusantara',
    seoDescription:
      'Supplier geofoam EPS density 10–45 kg/m³ untuk timbunan ringan jalan di tanah lunak, oprit jembatan, dan leveling lantai bangunan se-Indonesia.',
    keywords: ['jual geofoam', 'eps geofoam indonesia', 'harga geofoam per m3', 'timbunan ringan geofoam'],
  },
  {
    slug: 'segmental-retaining-wall',
    name: 'Segmental Retaining Wall (MSE Wall Modular Block)',
    shortName: 'Segmental Retaining Wall',
    category: 'Perkuatan Tanah',
    image: '/images/produk/segmental-retaining-wall.webp',
    imageAlt: 'Dinding penahan tanah Segmental Retaining Wall dari blok beton modular berestetika batu alam',
    specRange: 'Modular Concrete Block + Geogrid MSE',
    rollSize: 'Paket blok beton modular + Geogrid per m²',
    material: 'Concrete Modular Block Interlocking + Perkuatan Uniaxial Geogrid',
    summary:
      'Sistem dinding penahan tanah permanen (MSE Wall) dari blok beton modular yang terintegrasi dengan perkuatan geogrid, estetis seperti batu alam, dan cepat dipasang.',
    description:
      'Segmental Retaining Wall menggabungkan Concrete Modular Block yang dipasang vertikal tanpa alat berat bersama perkuatan geogrid, isian gravel, dan tanah timbunan yang dipadatkan (Mechanically Stabilized Earth Wall). Menghasilkan struktur penahan tanah permanen yang kokoh, fleksibel, efisien lahan, dan berestetika rapi.',
    applications: [
      'Abutment jembatan, perkuatan lereng jalan raya, rel kereta api, dan bandara',
      'Penanganan longsoran, stabilisasi tanggul, dan bendungan',
      'Dinding penahan tanah permanen pada kawasan properti, perumahan, dan landfill',
    ],
    variants: [
      { label: 'Sistem Penguncian Secure Lug', usage: 'Dinding penahan tanah modular tanpa konektor tambahan', roll: 'Paket per m² dinding' },
      { label: 'Sistem Positive Connection Bar', usage: 'Dinding tinggi beban berat & abutment jembatan', roll: 'Paket per m² dinding' },
    ],
    seoTitle: 'Jual Segmental Retaining Wall (MSE Wall) Modular - Geoprima Nusantara',
    seoDescription:
      'Pengadaan & paket pemasangan Segmental Retaining Wall (MSE Wall) blok beton modular + geogrid untuk lereng, jembatan, dan jalan se-Indonesia.',
    keywords: ['segmental retaining wall', 'mse wall indonesia', 'dinding penahan tanah modular', 'harga segmental retaining wall'],
  },
  {
    slug: 'reinforced-slopes-wall',
    name: 'Reinforced Slopes Wall (Perkuatan Lereng Curam s/d 80°)',
    shortName: 'Reinforced Slopes Wall',
    category: 'Perkuatan Tanah',
    image: '/images/produk/reinforced-slopes-wall.webp',
    imageAlt: 'Struktur Reinforced Slopes Wall dengan frame wiremesh galvanis dan lapisan geosintetik pada lereng curam',
    specRange: 'Kemiringan hingga 80° • Frame Galvanized',
    rollSize: 'Paket material per m² permukaan lereng',
    material: 'Geocomposite / Geogrid + Frame Galvanized Wiremesh + Facing Geotextile',
    summary:
      'Sistem perkuatan timbunan lereng curam hingga 80° berbahan Geogrid/Geocomposite dan rangka wiremesh galvanis yang fleksibel, ramah gempa, serta dapat ditanami vegetasi.',
    description:
      'Reinforced Slopes Wall memadukan geosintetik perkuatan (Geocomposite atau Geogrid) dengan rangka galvanized wiremesh sebagai satu kesatuan. Stabilitas lereng dicapai melalui gesekan dan penguncian tanah timbunan yang dipadatkan, menghasilkan struktur fleksibel yang sangat ideal untuk daerah rawan gempa dan mudah dibentuk mengikuti kontur.',
    applications: [
      'Perkuatan tanah pada lereng curam dan penanganan longsoran',
      'Infrastruktur jalan raya, jalan tol, bandar udara, dan stabilitas tanggul',
      'Perkuatan timbunan landfill dan area berkontur rawan gempa bumi',
    ],
    variants: [
      { label: 'Tipe Vegetated Face (Bisa Dihijaukan)', usage: 'Lereng jalan tol, perumahan & kawasan hijau', roll: 'Paket per m²' },
      { label: 'Tipe Stone / Bag Filled Facing', usage: 'Penanganan longsoran cepat, tanggul & area akses sulit', roll: 'Paket per m²' },
    ],
    seoTitle: 'Jual Sistem Reinforced Slopes Wall Lereng Curam - Geoprima Nusantara',
    seoDescription:
      'Solusi perkuatan lereng Reinforced Slopes Wall hingga 80° dengan geogrid/geocomposite dan wiremesh galvanis untuk longsoran & infrastruktur.',
    keywords: ['reinforced slopes wall', 'perkuatan lereng curam', 'penanganan longsoran geogrid', 'wiremesh geogrid lereng'],
  },
  {
    slug: 'grass-gravel-paver',
    name: 'Grass and Gravel Paver (Modul Perkuatan Rumput & Kerikil)',
    shortName: 'Grass & Gravel Paver',
    category: 'Perkuatan Tanah',
    image: '/images/produk/grass-gravel-paver.webp',
    imageAlt: 'Modul plastik berpori Grass and Gravel Paver terisi batu koral dan rumput untuk jalur taman',
    specRange: 'Tebal 40 – 50 mm • Permeable Interlocking',
    rollSize: 'Modul panel PP interlocking per m²',
    material: 'Polypropylene (PP) Berpori dengan Snap-On Connectors',
    summary:
      'Modul plastik berpori pengganti aspal dan beton yang mendistribusikan beban kendaraan secara merata sekaligus tetap menyerap air hujan dan dapat ditanami rumput atau diisi batu koral.',
    description:
      'Grass and Gravel Paver adalah modul berbahan polypropylene (PP) dengan sistem Snap-On Connectors yang mudah dirakit. Menciptakan permukaan resapan air (permeable) yang estetis, tidak menghalangi pertumbuhan akar rumput, serta kuat menopang beban parkir maupun jalur akses kendaraan darurat.',
    applications: [
      'Perkuatan lahan parkir hijau dan jalur akses kendaraan darurat (fire lane)',
      'Taman, lanskap perumahan, kafe outdoor, dan jalur pedestrian',
      'Area lapangan golf, lintasan pacuan kuda, dan area resapan air hujan',
    ],
    variants: [
      { label: 'Grass Paver (Isian Tanah & Rumput)', usage: 'Lahan parkir hijau, taman & jalur akses darurat', roll: 'Per m² (panel interlocking)' },
      { label: 'Gravel Paver (Isian Batu Koral / Kerikil)', usage: 'Jalur pedestrian, driveway & lanskap modern bebas genangan', roll: 'Per m² (panel interlocking)' },
    ],
    seoTitle: 'Jual Grass and Gravel Paver Modul Parkir & Taman - Geoprima Nusantara',
    seoDescription:
      'Jual grass and gravel paver polypropylene interlocking untuk perkuatan rumput, jalur kerikil, parkir hijau, dan taman resapan air se-Indonesia.',
    keywords: ['jual grass paver', 'jual gravel paver', 'grass block plastik', 'harga grass paver per m2'],
  },
  {
    slug: 'tangki-baja-zam',
    name: 'Tangki Air Baja ZAM (Bolted Steel Tank + PVC Liner)',
    shortName: 'Tangki Air Baja ZAM',
    category: 'Tangki Air Industri',
    image: '/images/produk/tangki-baja-zam.webp',
    imageAlt: 'Tangki Air Baja ZAM gelombang modular dengan baut dan PVC liner untuk penampungan air industri',
    specRange: '10 m³ – 5.000+ m³ • Baja ZAM + PVC Liner Food-Grade',
    rollSize: 'Paket panel baja modular + PVC liner + instalasi',
    material: 'Baja ZAM (Zinc-Aluminium-Magnesium) Tahan Korosi + PVC Liner Food-Grade',
    summary:
      'Tangki air baja tahan karat berbahan ZAM (Zinc-Aluminium-Magnesium) dilengkapi PVC Liner food-grade. Desain modular ringan dengan sistem baut untuk instalasi cepat dan minim perawatan.',
    description:
      'Tangki Air Baja ZAM dirancang dari pelat baja gelombang berlapis paduan Zinc-Aluminium-Magnesium yang sangat tahan korosi dan dilengkapi lapisan dalam PVC Liner food-grade yang aman untuk air minum. Struktur modular dengan pemasangan baut memudahkan pengiriman ke lokasi terpencil, perakitan cepat tanpa pengelasan berat, serta fleksibel disesuaikan kapasitasnya.',
    applications: [
      'Penampungan air operasional tambang, perkebunan, dan kawasan industri',
      'Pasokan air minum (WTP/PDAM), penampungan air hujan, dan irigasi pertanian',
      'Tangki proteksi kebakaran (fire fighting / hydrant tank) gedung dan pabrik',
      'Proyek reservoir modular di lokasi terpencil yang sulit dijangkau beton cor',
    ],
    variants: [
      { label: 'Kapasitas Kecil – Menengah (10 – 150 m³)', usage: 'Pertanian, irigasi, penampungan air hujan & perumahan', roll: 'Paket panel + liner + baut' },
      { label: 'Kapasitas Industri (200 – 1.500 m³)', usage: 'Pabrik, perkebunan, air bersih & proteksi kebakaran', roll: 'Paket panel + liner + instalasi' },
      { label: 'Kapasitas Besar (2.000 – 5.000+ m³)', usage: 'Reservoir pertambangan, PDAM & kawasan industri', roll: 'Paket turnkey + supervisi' },
    ],
    seoTitle: 'Jual Tangki Air Baja ZAM Modular + PVC Liner - Geoprima Nusantara',
    seoDescription:
      'Jual tangki air baja ZAM (Zinc-Aluminium-Magnesium) modular dengan PVC liner food-grade untuk tambang, irigasi, air minum, dan fire fighting.',
    keywords: ['tangki air baja zam', 'bolted steel water tank', 'tangki air zincalume liner', 'harga tangki air baja industri', 'tangki air pvc liner'],
  },
  {
    slug: 'tangki-air-gfs',
    name: 'Tangki Air GFS (Glass-Fused-to-Steel Tank)',
    shortName: 'Tangki Air GFS',
    category: 'Tangki Air Industri',
    image: '/images/produk/tangki-air-gfs.webp',
    imageAlt: 'Tangki Air GFS Glass-Fused-to-Steel biru kapasitas besar untuk air minum dan pengolahan limbah industri',
    specRange: '200 m³ – 10.000 m³ • Lapisan Kaca Enamel Anti-Korosi',
    rollSize: 'Paket panel baja GFS bolted + atap dome + instalasi',
    material: 'Baja Karbon Tinggi Berlapis Kaca (Glass-Fused-to-Steel) + Sealant Industri',
    summary:
      'Tangki Glass-Fused-to-Steel (GFS) yang menggabungkan kekuatan baja dan ketahanan korosi lapisan kaca untuk air minum, air limbah, serta cairan industri berkapasitas 200 hingga 10.000 m³.',
    description:
      'Tangki Air GFS memadukan kekuatan struktural pelat baja dengan lapisan kaca (glass enamel) yang dilebur pada suhu tinggi sehingga menghasilkan permukaan halus, higienis, sangat tahan korosi, dan berumur pakai panjang. Ideal untuk penampungan air minum, instalasi pengolahan air limbah (IPAL/WWTP), reaktor biogas, maupun cairan industri dengan biaya perawatan minimal.',
    applications: [
      'Reservoir air minum kapasitas besar (PDAM, WTP, dan kawasan industri)',
      'Tangki pengolahan air limbah (IPAL/WWTP) dan penampungan lindi (leachate) TPA',
      'Reaktor anaerobik biogas untuk pabrik kelapa sawit (PKS) dan agroindustri',
      'Penyimpanan cairan proses industri, pertambangan, dan infrastruktur pelabuhan',
    ],
    variants: [
      { label: 'GFS Air Bersih (200 – 1.500 m³)', usage: 'WTP, pasokan air minum & reservoir pabrik', roll: 'Paket panel GFS + instalasi' },
      { label: 'GFS Limbah & Industri (1.500 – 5.000 m³)', usage: 'IPAL/WWTP, air proses & leachate landfill', roll: 'Paket panel GFS + atap + instalasi' },
      { label: 'GFS Mega & Biogas (5.000 – 10.000 m³)', usage: 'Reaktor biogas, tambang & reservoir skala kota', roll: 'Paket desain, fabrikasi & supervisi' },
    ],
    seoTitle: 'Jual Tangki Air GFS (Glass-Fused-to-Steel) - Geoprima Nusantara',
    seoDescription:
      'Jual tangki air GFS (Glass-Fused-to-Steel) kapasitas 200 m³ hingga 10.000 m³ tahan korosi untuk air minum, IPAL, biogas, dan industri.',
    keywords: ['tangki air gfs', 'glass fused to steel tank indonesia', 'harga tangki gfs', 'tangki ipal gfs', 'tangki air industri kapasitas besar'],
  },
  {
    slug: 'tangki-baja-fbe',
    name: 'Tangki Air Baja FBE (Fusion Bonded Epoxy Tank)',
    shortName: 'Tangki Baja FBE',
    category: 'Tangki Air Industri',
    image: '/images/produk/tangki-baja-fbe.webp',
    imageAlt: 'Tangki Air Baja FBE berlapis Fusion Bonded Epoxy untuk penyimpanan cairan kimia dan limbah industri',
    specRange: '50 m³ – 5.000+ m³ • Coating Fusion Bonded Epoxy',
    rollSize: 'Paket tangki baja FBE fabrikasi + instalasi & supervisi',
    material: 'Baja Industri Berlapis Fusion Bonded Epoxy (FBE) Anti-Kimia',
    summary:
      'Tangki baja berlapis Fusion Bonded Epoxy (FBE) dengan konstruksi tahan bocor untuk menyimpan cairan kimia berkonsentrasi tinggi, limbah industri, dan air proses pabrik.',
    description:
      'Tangki Air Baja FBE dirancang untuk aplikasi industri berat yang membutuhkan ketahanan kimia tinggi dan keamanan maksimal. Menggunakan baja berkualitas dengan lapisan pelindung Fusion Bonded Epoxy serta opsi konstruksi las minim sambungan maupun bolted modular, tangki ini sangat tahan bocor dan cocok bagi pabrik yang mengelola cairan proses maupun limbah kimia.',
    applications: [
      'Penyimpanan cairan kimia berkonsentrasi tinggi dan bahan baku proses pabrik',
      'Penampungan air limbah industri kimia dan fasilitas pengolahan limbah B3',
      'Tangki raw water dan fire water bertekanan di kawasan manufaktur & migas',
      'Fasilitas pertambangan, smelter, dan pengolahan mineral industri',
    ],
    variants: [
      { label: 'FBE Bolted Modular (50 – 1.000 m³)', usage: 'Air proses industri, fire water & cairan kimia ringan', roll: 'Paket panel FBE + instalasi' },
      { label: 'FBE Welded Minim Sambungan (100 – 2.500 m³)', usage: 'Cairan kimia agresif & limbah kimia berbahaya', roll: 'Paket fabrikasi + instalasi lapangan' },
      { label: 'FBE Kapasitas Besar (2.500 – 5.000+ m³)', usage: 'Reservoir pabrik kimia, migas & pertambangan', roll: 'Paket desain, kalkulasi & supervisi' },
    ],
    seoTitle: 'Jual Tangki Baja FBE (Fusion Bonded Epoxy) - Geoprima Nusantara',
    seoDescription:
      'Jual tangki air baja FBE (Fusion Bonded Epoxy) tahan kimia dan anti-bocor untuk penyimpanan cairan industri, limbah kimia, dan fire water.',
    keywords: ['tangki baja fbe', 'fusion bonded epoxy tank', 'tangki penyimpanan kimia baja', 'tangki limbah kimia industri', 'harga tangki baja epoxy'],
  },
];

export function getProductBySlug(slug: string): GeosyntheticProduct | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}
