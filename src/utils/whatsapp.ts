import { SITE } from '../data/site';

export const WA_BASE = `https://wa.me/${SITE.whatsappRaw}`;

export function waGeneralUrl(ref: string = 'beranda'): string {
  const text = `Halo Geoprima Nusantara, saya ingin konsultasi kebutuhan material geomembrane / geotextile atau jasa pemasangan (Ref: ${ref}).`;
  return `${WA_BASE}?text=${encodeURIComponent(text)}`;
}

export function waProductUrl(productName: string, spec?: string): string {
  let text = `Halo Geoprima Nusantara, saya ingin menanyakan harga dan ketersediaan stok:\n• Produk: ${productName}`;
  if (spec) text += `\n• Spesifikasi: ${spec}`;
  text += `\n• Lokasi Proyek: ...\n• Estimasi Kebutuhan (m² / roll): ...\n\nMohon info penawaran harga dan pengirimannya. Terima kasih.`;
  return `${WA_BASE}?text=${encodeURIComponent(text)}`;
}

export function waServiceUrl(serviceName: string): string {
  const text =
    `Halo Geoprima Nusantara, saya membutuhkan jasa pemasangan / welding:\n` +
    `• Jenis Proyek: ${serviceName}\n` +
    `• Perkiraan Luas (m²): ...\n` +
    `• Lokasi Proyek: ...\n\n` +
    `Mohon info estimasi biaya material + jasa pasang. Terima kasih.`;
  return `${WA_BASE}?text=${encodeURIComponent(text)}`;
}
