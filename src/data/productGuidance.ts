import type { ProductCategory, GeosyntheticProduct } from './products';

export interface CategoryGuidance {
  selectionTips: string[];
  rfqChecklist: string[];
  fieldNotes: string;
}

export const CATEGORY_GUIDANCE: Record<ProductCategory, CategoryGuidance> = {
  'Liner Kedap Air': {
    selectionTips: [
      'Sesuaikan ketebalan dan tekstur permukaan (smooth vs textured) dengan kemiringan lereng serta jenis cairan yang ditampung.',
      'Pertimbangkan lapisan pelindung geotextile non-woven di bawah atau atas liner bila tanah dasar berbatu atau tajam.',
      'Pastikan metode sambungan (hot wedge / extrusion welding) disiapkan oleh teknisi berpengalaman dengan uji sambungan lapangan.',
    ],
    rfqChecklist: [
      'Luas permukaan total dan ukuran kedalaman/kemiringan lereng (termasuk kebutuhan anchor trench).',
      'Jenis cairan atau limbah yang ditampung (air bersih, tambak, IPAL, atau B3).',
      'Apakah hanya membutuhkan pengadaan material roll atau sekaligus jasa pemasangan/welding.',
      'Kota/lokasi proyek dan kesiapan lahan untuk jadwal pengiriman truk atau kontainer.',
    ],
    fieldNotes:
      'Sebelum penggelaran liner, tanah dasar wajib rata, bersih dari batu tajam/akar, serta disiapkan parit jangkar (anchor trench) mengelilingi tepian kolam.',
  },
  'Tangki Air Industri': {
    selectionTips: [
      'Tentukan kapasitas volume (m³), fungsi penyimpanan (air baku, air bersih, fire water, atau limbah), serta keterbatasan ruang lokasi.',
      'Bandingkan ketahanan korosi material tangki terhadap kondisi iklim pesisir, kelembapan, atau pH cairan yang disimpan.',
      'Konfirmasi kebutuhan pondasi beton, nozzle/flange, tangga inspeksi, dan akses pemasangan panel modular di site.',
    ],
    rfqChecklist: [
      'Target kapasitas penyimpanan (m³ atau liter) dan tinggi/diameter ruang tersedia.',
      'Jenis fluida, suhu operasi, serta lokasi indoor atau outdoor.',
      'Lokasi proyek untuk estimasi pengapalan panel modular serta mobilisasi tim instalasi.',
      'Jadwal target commissioning atau serah terima fasilitas.',
    ],
    fieldNotes:
      'Sistem tangki modular dirancang memudahkan pengangkutan menuju site proyek terpencil dibandingkan fabrikasi tangki las penuh di pabrik.',
  },
  'Separasi & Filtrasi': {
    selectionTips: [
      'Pilih gramasi (gsm) atau kuat tarik sesuai beban lalu lintas alat berat, ketebalan timbunan, dan nilai CBR tanah dasar.',
      'Pastikan bukaan pori (filtrasi) seimbang antara kemampuan meloloskan air dan menahan butiran tanah halus.',
      'Hitung kebutuhan overlap sambungan roll (umumnya mengikuti rekomendasi teknis lapangan) agar volume tidak kurang.',
    ],
    rfqChecklist: [
      'Panjang dan lebar area kerja beserta estimasi overlap sambungan.',
      'Jenis aplikasi: jalan akses, reklamasi, proteksi geomembrane, curing beton, atau drainase.',
      'Spesifikasi gramasi/kuat tarik dari dokumen RKS/BOQ proyek bila sudah ada.',
      'Alamat lokasi proyek dan target jadwal pengiriman.',
    ],
    fieldNotes:
      'Hindari membiarkan material terbuka terlalu lama dari paparan sinar UV langsung sebelum ditutup lapisan agregat atau timbunan berikutnya.',
  },
  'Perkuatan Tanah': {
    selectionTips: [
      'Sesuaikan jenis perkuatan (uniaxial, biaxial, atau geocell) dengan arah beban utama serta bentuk struktur lereng/dinding.',
      'Kesesuaian ukuran bukaan (aperture) terhadap gradasi batu/agregat timbunan sangat menentukan performa interlock.',
      'Minta data teknis kuat tarik arah MD/CD agar tepat dengan spesifikasi perencanaan geoteknik.',
    ],
    rfqChecklist: [
      'Dokumen rencana/BOQ proyek yang menyebutkan jenis material, kuat tarik (kN/m), dan tinggi lereng/timbunan.',
      'Jenis tanah dasar dan material pengisi (sirtu, agregat, atau tanah pilihan).',
      'Luas atau panjang koridor jalan/talud yang akan diperkuat.',
      'Lokasi pengiriman dan apakah membutuhkan pendampingan teknis instalasi.',
    ],
    fieldNotes:
      'Pemadatan lapis demi lapis sesuai ketebalan rencana menjadi faktor penentu kinerja struktur perkuatan tanah di lapangan.',
  },
  Drainase: {
    selectionTips: [
      'Tentukan kebutuhan kapasitas aliran air (flow rate) dan beban tekan di atas lapisan drainase (misal rooftop taman, basement, atau lapangan).',
      'Pilih dimensi panel/ketebalan sheet sesuai kedalaman saluran bawah permukaan serta kemudahan pemotongan di site.',
      'Pastikan kombinasi lapisan geotextile filter bila aliran air berpotensi membawa sedimen halus.',
    ],
    rfqChecklist: [
      'Luas area atau volume tampungan air (khusus modular tank / drainage cell).',
      'Beban permukaan yang direncanakan (pedestrian, parkir ringan, atau area kendaraan).',
      'Lokasi pemasangan (rooftop, basement, taman kota, atau lapangan olahraga).',
      'Target waktu pengiriman ke lokasi proyek.',
    ],
    fieldNotes:
      'Sistem drainase geosintetik yang terpasang rapi membantu mengurangi tekanan hidrostatis sekaligus meminimalkan genangan permukaan.',
  },
  'Pipa & Pengendali Air': {
    selectionTips: [
      'Sesuaikan diameter nominal (DN) dan kelas kekakuan cincin (SN) terhadap debit aliran serta beban timbunan/kendaraan di atas pipa.',
      'Pastikan kelengkapan aksesoris sambungan (coupler, seal, atau flange) dihitung bersama unit utama.',
      'Untuk area pasang surut atau muara, verifikasi arah aliran balik agar penempatan katup/gate akurat.',
    ],
    rfqChecklist: [
      'Diameter pipa/unit dan total panjang jalur (meter) atau jumlah titik keluar air.',
      'Kedalaman tanam serta beban lalu lintas di atas saluran.',
      'Tipe sambungan dan aksesoris tambahan yang dibutuhkan.',
      'Kota tujuan untuk perencanaan armada angkut volume besar.',
    ],
    fieldNotes:
      'Bedding pasir atau agregat halus di dasar galian sangat membantu menjaga bentuk bundar pipa dan kestabilan elevasi saluran.',
  },
  'Proteksi Erosi & Vegetasi': {
    selectionTips: [
      'Sesuaikan kepadatan jaring atau struktur penahan dengan sudut kemiringan lereng, curah hujan lokasi, dan jenis tanah.',
      'Untuk proyek vegetasi lereng, perhatikan kombinasi antara penguatan fisik permukaan dan media tumbuh bibit.',
      'Siapkan rencana pengangkur (anchor/pasak) yang memadai di puncak lereng agar lembaran tidak bergeser saat hujan deras.',
    ],
    rfqChecklist: [
      'Luas bidang lereng/tebing serta perkiraan sudut kemiringan.',
      'Kondisi eksisting permukaan tanah (tanah terbuka, batuan lapuk, atau timbunan baru).',
      'Target proteksi sementara (erosi awal) atau permanen.',
      'Lokasi proyek dan akses pengangkutan menuju area lereng.',
    ],
    fieldNotes:
      'Pastikan pembersihan lereng dan arah penggelaran mengikuti kemiringan dari atas ke bawah agar sambungan rapi serta aliran air tidak menerobos ke bawah material.',
  },
};

export function buildProductFaqs(product: GeosyntheticProduct): Array<{ q: string; a: string }> {
  return [
    {
      q: `Apa spesifikasi dan kemasan standar ${product.shortName}?`,
      a: `${product.name} tersedia dalam rentang spesifikasi ${product.specRange} dengan ukuran roll/unit standar ${product.rollSize} berbahan ${product.material}. Varian spesifik dikonfirmasi kembali saat penawaran sesuai kebutuhan proyek.`,
    },
    {
      q: `Berapa harga dan minimum order ${product.shortName}?`,
      a: `Harga menyesuaikan varian ketebalan/spesifikasi, volume kebutuhan proyek, serta kota tujuan pengiriman. Tim kami menerbitkan penawaran tertulis setelah menerima estimasi luas/jumlah unit dan lokasi site melalui WhatsApp resmi.`,
    },
    {
      q: `Apakah tersedia pengiriman ke luar Jawa dan jasa pemasangan?`,
      a: `Ya, pengadaan material dapat dikirim lintas pulau menggunakan truk maupun kontainer laut. Untuk proyek yang membutuhkan instalasi atau pengelasan lapangan, koordinasi jasa pemasangan dapat dilihat di halaman Jasa Pemasangan.`,
    },
    {
      q: `Data apa yang sebaiknya disiapkan sebelum meminta penawaran ${product.shortName}?`,
      a: `Siapkan perkiraan luas/panjang area, peruntukan proyek (seperti yang tercantum pada bagian aplikasi utama), spesifikasi BOQ bila ada, lokasi proyek, dan target jadwal pengiriman.`,
    },
  ];
}
