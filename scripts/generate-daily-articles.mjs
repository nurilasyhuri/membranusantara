import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

// --- Buying Keyword Enrichment (auto-injected) ---
const __BUYING_KW_MARKER = '<!-- buying-kw-v1 -->';
const __BUYING_KW_RULES = [
  {
    "pattern": "geomembrane|hdpe|liner",
    "tags": [
      "jual geomembrane hdpe",
      "jasa pemasangan geomembrane",
      "harga geomembrane per m2",
      "distributor geomembrane proyek"
    ],
    "h2": "Jual Geomembrane HDPE, Jasa Pemasangan & Harga per m²",
    "intro": "Membutuhkan **distributor jual geomembrane HDPE** atau **jasa pemasangan geomembrane profesional** untuk tambak, kolam limbah, TPA, atau embung? **Geoprima Nusantara** menyediakan geomembrane ketebalan 0.5 mm – 2.0 mm lengkap dengan teknisi welding berpengalaman.",
    "bullets": [
      "**Jual Geomembrane HDPE Virgin Resin SNI/GRI-GM13**: Tahan UV, tahan zat kimia korosif, dan kedap air 100%.",
      "**Jasa Pemasangan & Welding Geomembrane**: Menggunakan mesin wedge welder dan extrusion welder dengan uji kualitas sambungan.",
      "**Harga Geomembrane per Roll & per m² Kompetitif**: Pengiriman cepat ke seluruh proyek di Indonesia."
    ],
    "faqQ1": "Berapa harga jual geomembrane HDPE per m² atau per roll?",
    "faqA1": "Harga geomembrane ditentukan oleh ketebalan (0.5 mm, 0.75 mm, 1.0 mm, 1.5 mm, 2.0 mm), volume kebutuhan proyek, dan opsi paket jasa pasang. Hubungi Geoprima Nusantara untuk penawaran terbaru.",
    "faqQ2": "Apakah Geoprima Nusantara menyediakan jasa pemasangan geomembrane ke luar Jawa?",
    "faqA2": "Ya, tim aplikator kami siap dimobilisasi ke proyek tambak, pertambangan, dan infrastruktur di seluruh wilayah Indonesia."
  },
  {
    "pattern": "geotextile",
    "tags": [
      "jual geotextile woven non woven",
      "distributor geotextile proyek",
      "harga geotextile per m2",
      "supplier geosintetik jalan"
    ],
    "h2": "Jual Geotextile Woven & Non-Woven, Distributor & Harga per m²",
    "intro": "Mencari **distributor jual geotextile woven & non-woven** untuk proyek jalan, timbunan tanah lunak, drainase, atau curing beton? **Geoprima Nusantara** menyuplai geotextile berbagai gramasi (150 – 600 gsm) siap kirim cepat dengan dokumen spesifikasi teknis lengkap.",
    "bullets": [
      "**Jual Geotextile Woven PP/PET & Non-Woven Continuous Filament**: Kuat tarik tinggi, stabilisasi tanah optimal, dan filtrasi presisi.",
      "**Stok Ready & Pengiriman Skala Proyek**: Melayani kebutuhan kontraktor jalan tol, tambang, perkebunan, dan pelabuhan.",
      "**Harga Geotextile per Roll & per m² Terbaik**: Tersedia dukungan konsultasi spesifikasi teknis sesuai dokumen tender."
    ],
    "faqQ1": "Berapa harga geotextile woven dan non-woven per m²?",
    "faqA1": "Harga geotextile tergantung jenis (woven atau non-woven), gramasi (gsm), kuat tarik (kN/m), serta volume pemesanan. Konsultasikan spesifikasi proyek Anda untuk mendapatkan penawaran harga terbaik.",
    "faqQ2": "Apakah tersedia sertifikat uji material untuk kebutuhan proyek tender?",
    "faqA2": "Ya, setiap pengiriman material geosintetik dari Geoprima Nusantara dapat disertai data sheet spesifikasi teknis dan laporan uji laboratorium."
  },
  {
    "pattern": "geogrid|geocell|geobag|drainage|gcl|cocomesh|pvd|tangki",
    "tags": [
      "supplier geosintetik indonesia",
      "jual geogrid geocell geobag",
      "harga material geosintetik",
      "jasa pemasangan geosintetik"
    ],
    "h2": "Supplier Jual Material Geosintetik, Jasa Aplikasi & Harga Proyek",
    "intro": "Sedang mencari **supplier material geosintetik** (Geogrid, Geocell, Geobag, Drainage Cell, GCL, Cocomesh, PVD) dengan stok terjamin? **Geoprima Nusantara** melayani pengadaan material sekaligus **jasa pemasangan geosintetik** untuk proyek sipil, tambang, dan proteksi pantai.",
    "bullets": [
      "**Distributor Resmi Material Geosintetik Lengkap**: Produk teruji untuk perkuatan lereng, drainase bawah permukaan, dan proteksi abrasi.",
      "**Dukungan Teknis & Jasa Pemasangan Lapangan**: Membantu pemilihan tipe material paling efisien sesuai kondisi tanah proyek.",
      "**Harga Supplier Langsung & Pengiriman Nasional**: Siap mendukung jadwal proyek kontraktor BUMN maupun swasta."
    ],
    "faqQ1": "Bagaimana cara memesan material geosintetik dan cek harga proyek?",
    "faqA1": "Kirimkan jenis material, spesifikasi teknis, dan perkiraan volume (m²/roll/unit) kepada tim Geoprima Nusantara untuk mendapatkan penawaran harga dan estimasi pengiriman.",
    "faqQ2": "Apakah bisa konsultasi pemilihan jenis geosintetik sebelum membeli?",
    "faqA2": "Tentu. Tim teknik kami siap membantu membandingkan opsi material agar sesuai beban rencana dan anggaran proyek Anda."
  },
  {
    "pattern": ".*",
    "tags": [
      "supplier geosintetik proyek",
      "jual geotextile & geomembrane",
      "harga geosintetik per m2",
      "distributor geosintetik indonesia"
    ],
    "h2": "Distributor Geosintetik, Jasa Pemasangan & Penawaran Harga Proyek",
    "intro": "Percayakan kebutuhan **pengadaan material geosintetik** dan **jasa pemasangan lapangan** kepada **Geoprima Nusantara**. Kami menyediakan solusi lengkap untuk proyek jalan, tambak, landfill, drainase, dan perkuatan lereng di seluruh Indonesia.",
    "bullets": [
      "**Stok Material Geosintetik Berkualitas Tinggi**: Memenuhi standar teknis proyek konstruksi sipil dan lingkungan.",
      "**Layanan Pengiriman Cepat & Aplikator Berpengalaman**: Menjamin kelancaran progres pekerjaan di lapangan.",
      "**Harga Kompetitif untuk Pembelian Roll maupun Proyek Besar**: Konsultasi teknis gratis sebelum pemesanan."
    ],
    "faqQ1": "Apakah Geoprima Nusantara melayani pengadaan untuk proyek luar pulau?",
    "faqA1": "Ya, kami melayani pengiriman material geosintetik ke seluruh wilayah Sumatera, Jawa, Kalimantan, Sulawesi, Bali, hingga Papua.",
    "faqQ2": "Apakah tersedia jasa pemasangan selain pembelian material?",
    "faqA2": "Ya, kami menyediakan opsi pembelian material saja maupun paket lengkap termasuk jasa instalasi dan pengujian sambungan."
  }
];

function __enrichBuyingKeywordsMd(raw, slug) {
  if (!raw || raw.includes(__BUYING_KW_MARKER)) return raw;
  const fmMatch = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!fmMatch) return raw;
  let fm = fmMatch[1];
  const body = raw.slice(fmMatch[0].length);
  const combined = `${slug} ${fm}`;
  const rule = __BUYING_KW_RULES.find((r) => new RegExp(r.pattern, 'i').test(combined)) || __BUYING_KW_RULES[__BUYING_KW_RULES.length - 1];

  const inlineMatch = fm.match(/^(tags:\s*)\[(.*?)\](\s*)$/m);
  if (inlineMatch) {
    const prefix = inlineMatch[1];
    const inner = inlineMatch[2];
    const quoteChar = inner.includes('"') ? '"' : "'";
    const existing = [];
    const itemRegex = /["']([^"']+)["']|([^,\s][^,]*)/g;
    let m;
    while ((m = itemRegex.exec(inner)) !== null) {
      const val = (m[1] || m[2] || '').trim();
      if (val) existing.push(val);
    }
    const lowerSet = new Set(existing.map((t) => t.toLowerCase()));
    const toAdd = rule.tags.filter((t) => !lowerSet.has(t.toLowerCase()));
    if (toAdd.length > 0) {
      const merged = [...existing, ...toAdd].map((t) => `${quoteChar}${t.replace(new RegExp(quoteChar, 'g'), '')}${quoteChar}`);
      fm = fm.replace(inlineMatch[0], `${prefix}[${merged.join(', ')}]${inlineMatch[3]}`);
    }
  } else {
    const blockMatch = fm.match(/^tags:\s*\n((?:[ \t]*-[ \t]+.+\n?)+)/m);
    if (blockMatch) {
      const blockLines = blockMatch[1].split('\n').filter((l) => l.trim().startsWith('-'));
      const existing = blockLines.map((l) => l.replace(/^[ \t]*-[ \t]+/, '').replace(/^["']|["']$/g, '').trim());
      const lowerSet = new Set(existing.map((t) => t.toLowerCase()));
      const toAdd = rule.tags.filter((t) => !lowerSet.has(t.toLowerCase()));
      if (toAdd.length > 0) {
        const firstLine = blockLines[0] || "  - 'x'";
        const indentMatch = firstLine.match(/^([ \t]*-[ \t]+)/);
        const indent = indentMatch ? indentMatch[1] : '  - ';
        const trimmedVal = firstLine.replace(/^[ \t]*-[ \t]+/, '').trim();
        const quote = trimmedVal.startsWith("'") ? "'" : trimmedVal.startsWith('"') ? '"' : '';
        const extraLines = toAdd.map((t) => `${indent}${quote}${t}${quote}`).join('\n');
        const originalBlock = blockMatch[0].replace(/\n$/, '');
        const trailingNl = blockMatch[0].endsWith('\n') ? '\n' : '';
        fm = fm.replace(blockMatch[0], `${originalBlock}\n${extraLines}${trailingNl}`);
      }
    }
  }

  const section = `\n\n${__BUYING_KW_MARKER}\n---\n\n## ${rule.h2}\n\n${rule.intro}\n\n${rule.bullets.map((b) => `- ${b}`).join('\n')}\n\n### Pertanyaan Umum Seputar Layanan & Harga\n\n**${rule.faqQ1}**\n${rule.faqA1}\n\n**${rule.faqQ2}**\n${rule.faqA2}\n`;
  return `---\n${fm}\n---${body.trimEnd()}${section}`;
}


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');
const articlesDir = path.join(projectRoot, 'src', 'content', 'artikel');

const productsModuleUrl = pathToFileURL(path.join(projectRoot, 'src', 'data', 'products.ts')).href;
const { PRODUCTS } = await import(productsModuleUrl);

function getWibDateString(date = new Date()) {
  const utc = date.getTime() + date.getTimezoneOffset() * 60000;
  const wib = new Date(utc + 3600000 * 7);
  const year = wib.getFullYear();
  const month = String(wib.getMonth() + 1).padStart(2, '0');
  const day = String(wib.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function slugify(input) {
  return String(input)
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .replace(/-{2,}/g, '-');
}

function yamlStr(str) {
  return JSON.stringify(String(str ?? '').replace(/\s+/g, ' ').trim());
}

const REGIONS = [
  {
    slug: 'jawa-timur',
    name: 'Jawa Timur & Surabaya',
    corridor: 'Surabaya, Gresik, Sidoarjo, Malang, Pasuruan, hingga koridor industri dan pesisir Pantura',
    terrain: 'tanah aluvial pesisir, kawasan industri padat, tambak intensif, serta jalur logistik berat',
  },
  {
    slug: 'jabodetabek-banten',
    name: 'Jabodetabek & Banten',
    corridor: 'Jakarta, Tangerang, Bekasi, Karawang, Cikarang, Bogor, hingga Cilegon',
    terrain: 'kawasan industri manufaktur, proyek drainase perkotaan, basement gedung bertingkat, dan jalan tol',
  },
  {
    slug: 'jawa-barat',
    name: 'Jawa Barat & Bandung',
    corridor: 'Bandung, Subang, Purwakarta, Cirebon, Sukabumi, dan jalur selatan berkontur curam',
    terrain: 'lereng perbukitan curah hujan tinggi, infrastruktur jalan tol, serta embung pertanian',
  },
  {
    slug: 'jawa-tengah-diy',
    name: 'Jawa Tengah & DIY',
    corridor: 'Semarang, Kendal, Batang, Solo, Yogyakarta, hingga kawasan pesisir utara',
    terrain: 'tanah lunak pesisir rawan rob, kawasan industri baru, dan proteksi tebing sungai',
  },
  {
    slug: 'kalimantan-timur-ikn',
    name: 'Kalimantan Timur & IKN',
    corridor: 'Balikpapan, Samarinda, Penajam Paser Utara (IKN), Bontang, hingga area tambang',
    terrain: 'tanah berbukit ekspansif, jalan hauling tambang, kolam limbah, dan infrastruktur baru',
  },
  {
    slug: 'sumatera-utara-medan',
    name: 'Sumatera Utara & Medan',
    corridor: 'Medan, Deli Serdang, Belawan, Kuala Tanjung, dan koridor perkebunan sawit',
    terrain: 'tanah gambut dan lempung lunak, akses perkebunan, kolam limbah POME, serta pelabuhan',
  },
  {
    slug: 'sulawesi-selatan-makassar',
    name: 'Sulawesi Selatan & Makassar',
    corridor: 'Makassar, Maros, Gowa, Parepare, hingga hub logistik Sulawesi dan pertambangan',
    terrain: 'kawasan reklamasi pesisir, tambak budidaya, jalan akses industri, dan bendungan',
  },
  {
    slug: 'bali-nusa-tenggara',
    name: 'Bali & Nusa Tenggara',
    corridor: 'Denpasar, Badung, Buleleng, Lombok, Sumbawa, hingga Kupang dan Labuan Bajo',
    terrain: 'proyek lanskap resort, pengamanan abrasi pantai, embung tadah hujan, dan tambak pesisir',
  },
  {
    slug: 'sumatera-selatan-lampung',
    name: 'Sumatera Selatan & Lampung',
    corridor: 'Palembang, Muara Enim, Bandar Lampung, hingga koridor Jalan Tol Trans Sumatera',
    terrain: 'lahan rawa pasang surut, timbunan jalan tol di atas tanah lunak, dan kawasan pertambangan',
  },
  {
    slug: 'riau-kepri',
    name: 'Riau & Kepulauan Riau',
    corridor: 'Pekanbaru, Dumai, Siak, Batam, dan Bintan',
    terrain: 'tanah gambut dalam, kolam limbah sawit, galangan kapal, dan proyek reklamasi pesisir',
  },
  {
    slug: 'kalimantan-selatan-tengah',
    name: 'Kalimantan Selatan & Tengah',
    corridor: 'Banjarmasin, Banjarbaru, Batulicin, Palangka Raya, dan Sampit',
    terrain: 'lahan basah rawa, jalan hauling batu bara, tanggul pengendali banjir, dan dermaga sungai',
  },
  {
    slug: 'papua-maluku',
    name: 'Papua & Maluku',
    corridor: 'Jayapura, Sorong, Timika, Merauke, Ambon, hingga Ternate',
    terrain: 'akses proyek jarak jauh dengan kebutuhan material tahan lama, ringan diangkut, dan minim perawatan',
  },
];

function buildAngles(product) {
  const mainApp = product.applications[0] || 'konstruksi sipil dan infrastruktur';
  const secondApp = product.applications[1] || 'proyek perkuatan dan proteksi lahan';

  return [
    {
      key: 'panduan-lengkap',
      regional: false,
      title: `Panduan Lengkap ${product.shortName}: Spesifikasi, Fungsi & Aplikasi Proyek`,
      seoTitle: `Panduan ${product.shortName}: Spesifikasi & Aplikasi - Geoprima Nusantara`,
      description: `Pelajari spesifikasi teknis ${product.name} (${product.specRange}), keunggulan material ${product.material}, pilihan varian, serta panduan pemakaian lapangan.`,
      quickAnswer: `${product.name} (${product.specRange}) adalah solusi geosintetik kategori ${product.category} berbahan ${product.material}. Material ini digunakan luas untuk ${mainApp.toLowerCase()} maupun ${secondApp.toLowerCase()} dengan kemasan standar ${product.rollSize}.`,
      sectionHeading: `Mengapa Memilih ${product.shortName} untuk Proyek Anda?`,
      paragraphs: [
        `${product.description}`,
        `Pemilihan spesifikasi yang akurat sejak tahap perencanaan mencegah pembengkakan biaya perbaikan dan memperpanjang umur layanan struktur. Dengan rentang spesifikasi ${product.specRange}, tim teknik dapat menyesuaikan tipe material terhadap beban rencana, kondisi tanah dasar, serta paparan lingkungan di lapangan.`,
      ],
      checklistTitle: `Checklist Penentuan Spesifikasi ${product.shortName}`,
      checklist: [
        `Cocokkan rentang spesifikasi (${product.specRange}) dengan beban struktur dan kondisi tanah di lokasi proyek.`,
        `Pastikan bahan baku (${product.material}) sesuai dengan tingkat paparan UV, kelembapan, atau zat kimia di lapangan.`,
        `Hitung luas bersih ditambah toleransi sambungan overlapping dan angkur (umumnya 10%–15%) sebelum memesan roll/unit.`,
        `Koordinasikan ketersediaan stok dan jadwal pengiriman kargo dari awal agar tidak menghambat progres lapangan.`,
      ],
      faqs: [
        {
          q: `Berapa rentang spesifikasi ${product.shortName} yang tersedia di Geoprima Nusantara?`,
          a: `Geoprima Nusantara menyediakan ${product.name} dalam rentang ${product.specRange} dengan kemasan standar ${product.rollSize}.`,
        },
        {
          q: `Apakah bisa memesan material ${product.shortName} saja atau berikut jasa pemasangan?`,
          a: `Keduanya tersedia. Anda dapat memesan pengadaan material saja (pengiriman kargo seluruh Indonesia) maupun paket lengkap beserta tim instalasi lapangan.`,
        },
      ],
    },
    {
      key: 'estimasi-kebutuhan-volume',
      regional: true,
      title: (r) => `Cara Menghitung Kebutuhan & Estimasi Volume ${product.shortName} di ${r.name}`,
      seoTitle: (r) => `Hitung Kebutuhan ${product.shortName} ${r.name} - Geoprima Nusantara`,
      description: (r) => `Panduan praktis menghitung luas, jumlah roll/unit, dan toleransi overlap ${product.shortName} (${product.rollSize}) untuk proyek di ${r.name}.`,
      quickAnswer: (r) => `Untuk proyek di wilayah ${r.name}, perhitungan kebutuhan ${product.shortName} harus memasukkan luas area aktual ditambah faktor overlap sambungan dan penguncian tepi sebesar 10%–15% berdasarkan dimensi standar ${product.rollSize}.`,
      sectionHeading: (r) => `Faktor Koreksi Perhitungan ${product.shortName} pada Proyek ${r.name}`,
      paragraphs: (r) => [
        `Pada koridor proyek ${r.corridor}, karakteristik lapangan berupa ${r.terrain} menuntut perhitungan volume material yang presisi agar tidak terjadi kekurangan stok di tengah pekerjaan.`,
        `Karena ${product.shortName} dipasok dalam satuan ${product.rollSize}, kontraktor disarankan memetakan arah penggelaran sejak awal untuk meminimalkan potongan sisa (waste) sekaligus menjaga kontinuitas sambungan.`,
      ],
      checklistTitle: `Langkah Praktis Estimasi Order ${product.shortName}`,
      checklist: [
        `Ukur panjang, lebar, serta kemiringan aktual area kerja (bukan hanya proyeksi datar pada gambar denah).`,
        `Tambahkan toleransi overlap sambungan antar-lembar/panel dan kebutuhan parit angkur keliling sebesar 10%–15%.`,
        `Konversikan total luas bruto terhadap dimensi kemasan (${product.rollSize}) lalu bulatkan ke atas pada unit penuh.`,
        `Sertakan lokasi bongkar proyek agar tim logistik dapat menghitung efisiensi muatan truk atau kontainer.`,
      ],
      faqs: [
        {
          q: (r) => `Berapa lama pengiriman ${product.shortName} ke proyek area ${r.name}?`,
          a: (r) => `Pengiriman ke area ${r.name} dilakukan menggunakan armada truk/kargo ekspedisi proyek segera setelah konfirmasi spesifikasi dan kesiapan stok gudang.`,
        },
        {
          q: `Apakah tim Geoprima Nusantara membantu menghitung kebutuhan material dari gambar kerja?`,
          a: `Ya. Kirimkan ukuran lahan atau gambar kerja (BoQ/sketsa dimensi) via WhatsApp agar tim teknik kami membantu estimasi jumlah roll atau unit yang optimal.`,
        },
      ],
    },
    {
      key: 'metode-pemasangan-qc',
      regional: true,
      title: (r) => `SOP Pemasangan & Kontrol Kualitas ${product.shortName} untuk Proyek ${r.name}`,
      seoTitle: (r) => `SOP Pasang ${product.shortName} ${r.name} - Geoprima Nusantara`,
      description: (r) => `Tahapan persiapan lahan, metode instalasi, dan inspeksi QC lapangan ${product.shortName} (${product.specRange}) untuk proyek infrastruktur di ${r.name}.`,
      quickAnswer: (r) => `Kualitas performa ${product.shortName} di lapangan sangat ditentukan oleh persiapan permukaan dasar (subgrade), konsistensi sambungan, dan inspeksi QC sebelum penimbunan atau pengisian—khususnya pada kondisi ${r.terrain} di ${r.name}.`,
      sectionHeading: (r) => `Tahapan Instalasi ${product.shortName} yang Terukur di Lapangan`,
      paragraphs: (r) => [
        `Di area ${r.corridor}, tantangan seperti ${r.terrain} sering memicu kerusakan dini bila material geosintetik digelar di atas permukaan yang masih mengandung batu tajam, akar, atau genangan tak terkendali.`,
        `Dengan bahan ${product.material}, pemasangan ${product.shortName} yang mengikuti urutan kerja standar memastikan seluruh fungsi ${product.category.toLowerCase()} bekerja optimal sesuai umur rencana.`,
      ],
      checklistTitle: `Urutan Kerja & QC Lapangan ${product.shortName}`,
      checklist: [
        `Pembersihan dan perataan subgrade dari benda tajam, akar kayu, dan material lepas yang berisiko merusak lapisan.`,
        `Penggelaran ${product.shortName} mengikuti arah kemiringan atau arah beban rencana tanpa lipatan berlebih.`,
        `Penyambungan atau penguncian antar-segmen sesuai metode standar (overlap, jahit, interlocking, atau welding sesuai jenis material).`,
        `Dokumentasi pemeriksaan visual dan uji kualitas sambungan sebelum pekerjaan lanjutan atau penimbunan dilaksanakan.`,
      ],
      faqs: [
        {
          q: `Apakah Geoprima Nusantara menyediakan jasa pemasangan ${product.shortName}?`,
          a: `Ya, tersedia layanan pengadaan material sekaligus tim aplikator lapangan untuk berbagai skala proyek sipil, industri, dan lingkungan di seluruh Indonesia.`,
        },
        {
          q: `Apa kesalahan paling umum saat memasang ${product.shortName}?`,
          a: `Kesalahan terbanyak adalah persiapan tanah dasar yang kurang rata, lebar overlap kurang memadai, serta pengoperasian alat berat langsung di atas material tanpa lapisan pelindung.`,
        },
      ],
    },
    {
      key: 'spesifikasi-pengadaan-rfq',
      regional: true,
      title: (r) => `Panduan Spesifikasi Tender & Pengadaan ${product.shortName} di ${r.name}`,
      seoTitle: (r) => `Pengadaan & Tender ${product.shortName} ${r.name} - Geoprima Nusantara`,
      description: (r) => `Checklist data teknis, spesifikasi ${product.specRange}, dan dokumen RFQ pengadaan ${product.shortName} untuk kontraktor proyek di ${r.name}.`,
      quickAnswer: (r) => `Agar penawaran harga ${product.shortName} untuk proyek di ${r.name} cepat dan akurat, dokumen RFQ idealnya mencantumkan tipe/spesifikasi (${product.specRange}), total volume (m²/m³/unit), jadwal kirim, dan opsi material-only atau terpasang.`,
      sectionHeading: (r) => `Menyiapkan RFQ ${product.shortName} yang Cepat Diproses`,
      paragraphs: (r) => [
        `Proyek konstruksi di ${r.corridor} umumnya memiliki jadwal pengadaan ketat dengan kebutuhan penyesuaian terhadap ${r.terrain}. Spesifikasi yang jelas sejak awal menghindari revisi penawaran berulang.`,
        `${product.description} Memilih varian yang tepat sejak tahap BoQ membantu kontraktor menjaga margin biaya tanpa menurunkan standar keamanan struktur.`,
      ],
      checklistTitle: `Data Wajib Saat Meminta Penawaran ${product.shortName}`,
      checklist: [
        `Cantumkan jenis produk dan rentang spesifikasi target (${product.specRange}) sesuai RKS atau gambar konsultan.`,
        `Sertakan total kebutuhan area/volume serta apakah pembelian dalam bentuk satuan standar (${product.rollSize}).`,
        `Informasikan lokasi pengiriman lengkap dan kondisi akses jalan menuju site proyek untuk penentuan armada.`,
        `Tentukan ruang lingkup kerja: pengadaan material saja atau paket pengadaan berikut pemasangan.`,
      ],
      faqs: [
        {
          q: `Apakah tersedia dukungan rekomendasi tipe ${product.shortName} bila RKS belum rinci?`,
          a: `Ya. Informasikan fungsi proyek (misalnya ${mainApp.toLowerCase()}) dan kondisi tanah, tim kami akan merekomendasikan varian yang paling proporsional.`,
        },
        {
          q: `Bagaimana skema pemesanan untuk kebutuhan proyek skala besar?`,
          a: `Pemesanan dapat dijadwalkan bertahap mengikuti termin progres lapangan agar area penyimpanan di site tetap efisien.`,
        },
      ],
    },
    {
      key: 'efisiensi-biaya-konstruksi',
      regional: true,
      title: (r) => `Efisiensi Biaya Proyek dengan ${product.shortName} pada Kondisi ${r.name}`,
      seoTitle: (r) => `Efisiensi Biaya ${product.shortName} ${r.name} - Geoprima Nusantara`,
      description: (r) => `Analisis penghematan waktu, tenaga kerja, dan material konvensional menggunakan ${product.shortName} (${product.category}) untuk proyek di ${r.name}.`,
      quickAnswer: (r) => `Penggunaan ${product.shortName} di wilayah ${r.name} menekan biaya konstruksi secara signifikan dibandingkan metode konvensional (seperti beton masif, batu alam, atau timbunan kerikil tebal) sekaligus mempercepat durasi pengerjaan di lapangan.`,
      sectionHeading: (r) => `Dampak Ekonomi Penggunaan ${product.shortName} di Proyek Modern`,
      paragraphs: (r) => [
        `Pada proyek di ${r.corridor} yang menghadapi ${r.terrain}, biaya pengadaan material alam seperti batu belah, pasir, atau tanah urugan berkualitas sering melonjak akibat jarak angkut dan keterbatasan pasokan.`,
        `${product.shortName} berbahan ${product.material} menawarkan performa ${product.category.toLowerCase()} yang terukur, bobot kirim lebih ringan, serta kecepatan instalasi jauh lebih tinggi.`,
      ],
      checklistTitle: `Sumber Penghematan Utama Menggunakan ${product.shortName}`,
      checklist: [
        `Mengurangi volume galian, urugan agregat tebal, atau ketergantungan pada material batu/kerikil alam.`,
        `Mempercepat waktu pemasangan sehingga biaya sewa alat berat dan overhead lapangan lebih terkendali.`,
        `Menekan biaya pemeliharaan jangka panjang karena material (${product.material}) dirancang tahan korosi dan cuaca.`,
        `Kualitas material pabrikan seragam sehingga meminimalkan risiko pekerjaan ulang (rework).`,
      ],
      faqs: [
        {
          q: `Apa faktor utama yang memengaruhi harga ${product.shortName}?`,
          a: `Harga ditentukan oleh varian spesifikasi (${product.specRange}), total volume pemesanan, serta jarak pengiriman ke lokasi proyek.`,
        },
        {
          q: `Bagaimana cara mendapatkan estimasi harga terbaik untuk proyek?`,
          a: `Hubungi tim Geoprima Nusantara melalui WhatsApp dengan menyertakan jenis varian, volume estimasi, dan kota tujuan proyek.`,
        },
      ],
    },
    {
      key: 'aplikasi-lapangan-proyek',
      regional: true,
      title: (r) => `Penerapan ${product.shortName} untuk Infrastruktur & Proyek di ${r.name}`,
      seoTitle: (r) => `Aplikasi ${product.shortName} di ${r.name} - Geoprima Nusantara`,
      description: (r) => `Studi penerapan ${product.name} untuk ${mainApp.toLowerCase()} dan infrastruktur sipil di koridor proyek ${r.name}.`,
      quickAnswer: (r) => `Di koridor ${r.name}, ${product.shortName} (${product.specRange}) banyak diaplikasikan untuk ${mainApp.toLowerCase()} guna menjawab tantangan ${r.terrain}.`,
      sectionHeading: (r) => `Peran ${product.shortName} Menjawab Tantangan Geoteknik ${r.name}`,
      paragraphs: (r) => [
        `Pembangunan kawasan industri, jalan akses, fasilitas pengolahan air, dan proteksi lahan di ${r.corridor} memerlukan solusi geosintetik yang andal terhadap ${r.terrain}.`,
        `${product.summary} Dengan kemasan ${product.rollSize}, mobilisasi ke lokasi proyek dapat dirancang secara efisien baik melalui jalur darat maupun kargo antarpulau.`,
      ],
      checklistTitle: `Tips Optimasi Aplikasi ${product.shortName} di Lokasi`,
      checklist: [
        `Verifikasi data kondisi tanah dasar, muka air tanah, atau beban lalu lintas rencana sebelum finalisasi varian.`,
        `Kombinasikan ${product.shortName} dengan lapisan pendukung yang relevan (seperti Geotextile Non-Woven untuk filtrasi/proteksi) bila disyaratkan desain.`,
        `Pastikan titik penyimpanan sementara di lokasi proyek terlindung dari benda tajam dan paparan ekstrem sebelum pemasangan.`,
        `Lakukan koordinasi jadwal kedatangan material dengan kesiapan lahan agar pemasangan langsung berjalan lancar.`,
      ],
      faqs: [
        {
          q: (r) => `Apakah Geoprima Nusantara melayani pengiriman ${product.shortName} ke seluruh ${r.name}?`,
          a: (r) => `Ya, kami melayani pengiriman material proyek ke seluruh kota dan kabupaten di wilayah ${r.name} maupun daerah lain se-Indonesia.`,
        },
        {
          q: `Material pendukung apa yang sering dipadukan dengan ${product.shortName}?`,
          a: `Tergantung desain proyek, ${product.shortName} kerap dipadukan dengan Geotextile Non-Woven, Geogrid, atau sistem drainase pendukung dari katalog Geoprima Nusantara.`,
        },
      ],
    },
  ];
}

function renderMarkdown({ product, angle, region, publishDate, slug, featured }) {
  const resolve = (val) => (typeof val === 'function' ? val(region) : val);

  const title = resolve(angle.title);
  const seoTitle = resolve(angle.seoTitle);
  const description = resolve(angle.description);
  const quickAnswer = resolve(angle.quickAnswer);
  const sectionHeading = resolve(angle.sectionHeading);
  const paragraphs = resolve(angle.paragraphs);
  const checklistTitle = resolve(angle.checklistTitle);
  const checklist = resolve(angle.checklist);
  const faqs = angle.faqs.map((f) => ({ q: resolve(f.q), a: resolve(f.a) }));

  const tags = Array.from(
    new Set([
      slugify(product.shortName),
      slugify(product.category),
      ...(region ? [region.slug] : ['panduan-teknis']),
      'geosintetik',
      'geoprima-nusantara',
    ])
  );

  const variantRows = product.variants
    .map((v) => `| **${v.label}** | ${v.usage} | ${v.roll} |`)
    .join('\n');

  const appBullets = product.applications.map((a) => `- ${a}`).join('\n');
  const checkBullets = checklist.map((c) => `- ${c}`).join('\n');
  const faqBlocks = faqs.map((f) => `### ${f.q}\n\n${f.a}`).join('\n\n');

  return `---
title: ${yamlStr(title)}
seoTitle: ${yamlStr(seoTitle)}
description: ${yamlStr(description)}
publishDate: ${yamlStr(publishDate)}
author: "Tim Teknik Geoprima Nusantara"
category: ${yamlStr(product.category)}
productSlug: ${yamlStr(product.slug)}
productName: ${yamlStr(product.shortName)}
tags: [${tags.map(yamlStr).join(', ')}]
heroImage: ${yamlStr(product.image)}
featured: ${featured ? 'true' : 'false'}
---

> **Ringkasan Cepat:** ${quickAnswer}

## ${sectionHeading}

${paragraphs.join('\n\n')}

## Spesifikasi & Pilihan Varian ${product.shortName}

Berikut ringkasan varian standar **${product.name}** yang tersedia melalui Geoprima Nusantara (bahan baku: *${product.material}*):

| Varian / Spesifikasi | Peruntukan Proyek | Kemasan Standar |
| --- | --- | --- |
${variantRows}

## ${checklistTitle}

${checkBullets}

## Aplikasi Utama di Lapangan

${appBullets}

## Pertanyaan Umum (FAQ)

${faqBlocks}

---

Butuh spesifikasi lengkap atau estimasi harga proyek untuk **${product.shortName}**? Lihat detail lengkap di halaman [Spesifikasi ${product.shortName}](/produk/${product.slug}/) atau pelajari layanan [Jasa Pemasangan Geosintetik](/jasa-pemasangan/) dari Geoprima Nusantara.
`;
}

function parseArgs(argv) {
  const args = {
    perProduct: 1,
    maxTotal: Infinity,
    product: null,
    dryRun: false,
  };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--per-product' && argv[i + 1]) {
      args.perProduct = Math.max(1, Number(argv[++i]) || 1);
    } else if (a === '--max-total' && argv[i + 1]) {
      args.maxTotal = Math.max(1, Number(argv[++i]) || 1);
    } else if (a === '--product' && argv[i + 1]) {
      args.product = argv[++i];
    } else if (a === '--dry-run') {
      args.dryRun = true;
    }
  }
  return args;
}

function buildCandidatesForProduct(product) {
  const angles = buildAngles(product);
  const candidates = [];

  // 1. Evergreen foundational guide first (always Day 1 seed per product)
  const baseAngle = angles[0];
  candidates.push({
    slug: `${baseAngle.key}-${product.slug}`,
    angle: baseAngle,
    region: null,
    featured: true,
  });

  // 2. Deterministic rotation across regional angles & Indonesian project corridors
  const regionalAngles = angles.slice(1);
  for (let rIdx = 0; rIdx < REGIONS.length; rIdx++) {
    for (let aIdx = 0; aIdx < regionalAngles.length; aIdx++) {
      // Offset region index by angle index so consecutive days vary both topic and region
      const region = REGIONS[(rIdx + aIdx * 3) % REGIONS.length];
      const angle = regionalAngles[aIdx];
      candidates.push({
        slug: `${angle.key}-${product.slug}-${region.slug}`,
        angle,
        region,
        featured: false,
      });
    }
  }

  return candidates;
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  fs.mkdirSync(articlesDir, { recursive: true });

  const existingFiles = new Set(
    fs
      .readdirSync(articlesDir)
      .filter((f) => f.endsWith('.md'))
      .map((f) => f.replace(/\.md$/, ''))
  );

  const targetProducts = args.product
    ? PRODUCTS.filter((p) => p.slug === args.product)
    : PRODUCTS;

  if (targetProducts.length === 0) {
    console.error(`No matching product found for --product=${args.product}`);
    process.exit(1);
  }

  // Fair rotation: prioritize products with the fewest existing articles first
  const orderedProducts = [...targetProducts]
    .map((product, index) => {
      const candidates = buildCandidatesForProduct(product);
      const existingCount = candidates.filter((c) => existingFiles.has(c.slug)).length;
      return { product, candidates, existingCount, index };
    })
    .sort((a, b) => a.existingCount - b.existingCount || a.index - b.index);

  const publishDate = getWibDateString();
  const created = [];

  for (const { product, candidates } of orderedProducts) {
    if (created.length >= args.maxTotal) break;
    let generatedForProduct = 0;

    for (const candidate of candidates) {
      if (generatedForProduct >= args.perProduct || created.length >= args.maxTotal) break;
      if (existingFiles.has(candidate.slug)) continue;

      const md = renderMarkdown({
        product,
        angle: candidate.angle,
        region: candidate.region,
        publishDate,
        slug: candidate.slug,
        featured: candidate.featured,
      });

      const outPath = path.join(articlesDir, `${candidate.slug}.md`);
      if (!args.dryRun) {
        fs.writeFileSync(outPath, __enrichBuyingKeywordsMd(md, candidate.slug), 'utf8');
      }
      existingFiles.add(candidate.slug);
      created.push({ product: product.slug, slug: candidate.slug });
      generatedForProduct++;
    }
  }

  console.log(
    `${args.dryRun ? '[DRY RUN] ' : ''}Generated ${created.length} article(s) (${args.perProduct}/product across ${targetProducts.length} product(s)) on ${publishDate}:`
  );
  for (const item of created) {
    console.log(`  + [${item.product}] src/content/artikel/${item.slug}.md`);
  }
}

main();
