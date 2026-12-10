import { fold } from "./text.js";

export type Bolge =
  | "Marmara"
  | "Ege"
  | "Akdeniz"
  | "İç Anadolu"
  | "Karadeniz"
  | "Doğu Anadolu"
  | "Güneydoğu Anadolu";

export interface Il {
  /** Plaka kodu, aynı zamanda posta kodunun ilk iki hanesi. */
  kod: number;
  ad: string;
  bolge: Bolge;
}

/** Türkiye'nin 81 ili, plaka koduna göre sıralı. */
export const ILLER: readonly Il[] = [
  { kod: 1, ad: "Adana", bolge: "Akdeniz" },
  { kod: 2, ad: "Adıyaman", bolge: "Güneydoğu Anadolu" },
  { kod: 3, ad: "Afyonkarahisar", bolge: "Ege" },
  { kod: 4, ad: "Ağrı", bolge: "Doğu Anadolu" },
  { kod: 5, ad: "Amasya", bolge: "Karadeniz" },
  { kod: 6, ad: "Ankara", bolge: "İç Anadolu" },
  { kod: 7, ad: "Antalya", bolge: "Akdeniz" },
  { kod: 8, ad: "Artvin", bolge: "Karadeniz" },
  { kod: 9, ad: "Aydın", bolge: "Ege" },
  { kod: 10, ad: "Balıkesir", bolge: "Marmara" },
  { kod: 11, ad: "Bilecik", bolge: "Marmara" },
  { kod: 12, ad: "Bingöl", bolge: "Doğu Anadolu" },
  { kod: 13, ad: "Bitlis", bolge: "Doğu Anadolu" },
  { kod: 14, ad: "Bolu", bolge: "Karadeniz" },
  { kod: 15, ad: "Burdur", bolge: "Akdeniz" },
  { kod: 16, ad: "Bursa", bolge: "Marmara" },
  { kod: 17, ad: "Çanakkale", bolge: "Marmara" },
  { kod: 18, ad: "Çankırı", bolge: "İç Anadolu" },
  { kod: 19, ad: "Çorum", bolge: "Karadeniz" },
  { kod: 20, ad: "Denizli", bolge: "Ege" },
  { kod: 21, ad: "Diyarbakır", bolge: "Güneydoğu Anadolu" },
  { kod: 22, ad: "Edirne", bolge: "Marmara" },
  { kod: 23, ad: "Elazığ", bolge: "Doğu Anadolu" },
  { kod: 24, ad: "Erzincan", bolge: "Doğu Anadolu" },
  { kod: 25, ad: "Erzurum", bolge: "Doğu Anadolu" },
  { kod: 26, ad: "Eskişehir", bolge: "İç Anadolu" },
  { kod: 27, ad: "Gaziantep", bolge: "Güneydoğu Anadolu" },
  { kod: 28, ad: "Giresun", bolge: "Karadeniz" },
  { kod: 29, ad: "Gümüşhane", bolge: "Karadeniz" },
  { kod: 30, ad: "Hakkari", bolge: "Doğu Anadolu" },
  { kod: 31, ad: "Hatay", bolge: "Akdeniz" },
  { kod: 32, ad: "Isparta", bolge: "Akdeniz" },
  { kod: 33, ad: "Mersin", bolge: "Akdeniz" },
  { kod: 34, ad: "İstanbul", bolge: "Marmara" },
  { kod: 35, ad: "İzmir", bolge: "Ege" },
  { kod: 36, ad: "Kars", bolge: "Doğu Anadolu" },
  { kod: 37, ad: "Kastamonu", bolge: "Karadeniz" },
  { kod: 38, ad: "Kayseri", bolge: "İç Anadolu" },
  { kod: 39, ad: "Kırklareli", bolge: "Marmara" },
  { kod: 40, ad: "Kırşehir", bolge: "İç Anadolu" },
  { kod: 41, ad: "Kocaeli", bolge: "Marmara" },
  { kod: 42, ad: "Konya", bolge: "İç Anadolu" },
  { kod: 43, ad: "Kütahya", bolge: "Ege" },
  { kod: 44, ad: "Malatya", bolge: "Doğu Anadolu" },
  { kod: 45, ad: "Manisa", bolge: "Ege" },
  { kod: 46, ad: "Kahramanmaraş", bolge: "Akdeniz" },
  { kod: 47, ad: "Mardin", bolge: "Güneydoğu Anadolu" },
  { kod: 48, ad: "Muğla", bolge: "Ege" },
  { kod: 49, ad: "Muş", bolge: "Doğu Anadolu" },
  { kod: 50, ad: "Nevşehir", bolge: "İç Anadolu" },
  { kod: 51, ad: "Niğde", bolge: "İç Anadolu" },
  { kod: 52, ad: "Ordu", bolge: "Karadeniz" },
  { kod: 53, ad: "Rize", bolge: "Karadeniz" },
  { kod: 54, ad: "Sakarya", bolge: "Marmara" },
  { kod: 55, ad: "Samsun", bolge: "Karadeniz" },
  { kod: 56, ad: "Siirt", bolge: "Güneydoğu Anadolu" },
  { kod: 57, ad: "Sinop", bolge: "Karadeniz" },
  { kod: 58, ad: "Sivas", bolge: "İç Anadolu" },
  { kod: 59, ad: "Tekirdağ", bolge: "Marmara" },
  { kod: 60, ad: "Tokat", bolge: "Karadeniz" },
  { kod: 61, ad: "Trabzon", bolge: "Karadeniz" },
  { kod: 62, ad: "Tunceli", bolge: "Doğu Anadolu" },
  { kod: 63, ad: "Şanlıurfa", bolge: "Güneydoğu Anadolu" },
  { kod: 64, ad: "Uşak", bolge: "Ege" },
  { kod: 65, ad: "Van", bolge: "Doğu Anadolu" },
  { kod: 66, ad: "Yozgat", bolge: "İç Anadolu" },
  { kod: 67, ad: "Zonguldak", bolge: "Karadeniz" },
  { kod: 68, ad: "Aksaray", bolge: "İç Anadolu" },
  { kod: 69, ad: "Bayburt", bolge: "Karadeniz" },
  { kod: 70, ad: "Karaman", bolge: "İç Anadolu" },
  { kod: 71, ad: "Kırıkkale", bolge: "İç Anadolu" },
  { kod: 72, ad: "Batman", bolge: "Güneydoğu Anadolu" },
  { kod: 73, ad: "Şırnak", bolge: "Güneydoğu Anadolu" },
  { kod: 74, ad: "Bartın", bolge: "Karadeniz" },
  { kod: 75, ad: "Ardahan", bolge: "Doğu Anadolu" },
  { kod: 76, ad: "Iğdır", bolge: "Doğu Anadolu" },
  { kod: 77, ad: "Yalova", bolge: "Marmara" },
  { kod: 78, ad: "Karabük", bolge: "Karadeniz" },
  { kod: 79, ad: "Kilis", bolge: "Güneydoğu Anadolu" },
  { kod: 80, ad: "Osmaniye", bolge: "Akdeniz" },
  { kod: 81, ad: "Düzce", bolge: "Karadeniz" },
];

/** Halk arasında kullanılan eski/alternatif adlar. */
const TAKMA_ADLAR: Record<string, number> = {
  afyon: 3,
  icel: 33,
  "k.maras": 46,
  "k. maras": 46,
  maras: 46,
  urfa: 63,
  "s.urfa": 63,
  "s. urfa": 63,
  antep: 27,
  "g.antep": 27,
  "g. antep": 27,
  izmit: 41,
  adapazari: 54,
  hakkari: 30,
  hakari: 30,
};

const ADA_GORE = new Map<string, Il>();
for (const il of ILLER) ADA_GORE.set(fold(il.ad), il);
for (const [ad, kod] of Object.entries(TAKMA_ADLAR)) ADA_GORE.set(ad, ILLER[kod - 1]!);

/** İl adını bulur. Büyük/küçük harf ve Türkçe karakter farkını yok sayar: "ISTANBUL", "istanbul", "İstanbul". */
export function ilBul(ad: string): Il | undefined {
  return ADA_GORE.get(fold(ad).replace(/\s+/g, " ").trim());
}

/** Plaka koduyla il bulur: 34 → İstanbul. */
export function ilByKod(kod: number): Il | undefined {
  return Number.isInteger(kod) && kod >= 1 && kod <= 81 ? ILLER[kod - 1] : undefined;
}

/** Posta kodundan il bulur: ilk iki hane plaka kodudur. "34710" → İstanbul. */
export function ilByPostaKodu(postaKodu: string): Il | undefined {
  return /^\d{5}$/.test(postaKodu) ? ilByKod(Number(postaKodu.slice(0, 2))) : undefined;
}
