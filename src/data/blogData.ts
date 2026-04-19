export interface BlogPost {
  slug: string;
  baslik: string;
  ozet: string;
  icerik: string;
  tarih: string;
}

export const blogPosts: BlogPost[] = [
  {
    slug: "2026-otomobil-vergi-zammi",
    baslik: "2026 Otomobil Vergileri Belli Oldu",
    ozet: "Yeni yılda araç sahiplerini bekleyen vergi düzenlemeleri.",
    icerik: "Vergiler arttı, detaylar burada...",
    tarih: "19 Nisan 2026"
  }
];