// Önce tipimizi (interface) tanımlayalım
export interface Vehicle {
  id: string;
  marka: string;
  model: string;
  fiyat: string;
  kategori: string; // Artık her aracın bir kategorisi olduğunu biliyoruz
  kronikSorunlar: string[];
  sonKarar: string;
}

// Şimdi verimizi bu tipe göre oluşturalım
export const vehicles: Vehicle[] = [
  {
    id: "navori-gt-x",
    marka: "Navori",
    model: "GT-X",
    fiyat: "2.500.000 TL",
    kategori: "Spor",
    kronikSorunlar: ["Şanzıman ısınması", "Fren balatası çabuk biter"],
    sonKarar: "ALINIR (Pist İçin)"
  },
  {
    id: "navori-sport",
    marka: "Navori",
    model: "Sport",
    fiyat: "1.800.000 TL",
    kategori: "Spor",
    kronikSorunlar: ["Multimedya donması", "Klima fan sesi"],
    sonKarar: "BEKLE (Yeni kasa çıkacak)"
  },
  {
    id: "navori-classic",
    marka: "Navori",
    model: "Classic",
    fiyat: "950.000 TL",
    kategori: "Klasik",
    kronikSorunlar: ["Hiçbir sorunu yok, tank gibi."],
    sonKarar: "KESİNLİKLE AL"
  }
];