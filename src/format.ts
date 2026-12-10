import { parse, type Adres } from "./parse.js";

export interface FormatSecenekleri {
  /**
   * - `"tek-satir"` (varsayılan): "Atatürk Mahallesi Cumhuriyet Caddesi No: 5 Daire: 3 34710 Kadıköy/İstanbul"
   * - `"cok-satir"`: kargo etiketi gibi üç satır (sokak / bina-no-daire / posta kodu ilçe/il)
   */
  bicim?: "tek-satir" | "cok-satir";
  /** Tarif gibi yerleştirilemeyen parçalar eklensin mi? Varsayılan: true */
  digerDahil?: boolean;
}

/** Ayrıştırılmış adresi standart sırayla yazar: mahalle, cadde/sokak, site, bina, blok, no, kat, daire, posta kodu ilçe/il. */
export function format(adres: Adres, secenekler: FormatSecenekleri = {}): string {
  const { bicim = "tek-satir", digerDahil = true } = secenekler;
  const yol = [adres.mahalle, adres.koy, adres.bulvar, adres.cadde, adres.sokak, adres.meydan];
  const bina = [
    adres.site,
    adres.bina,
    adres.blok && `${adres.blok} Blok`,
    adres.kapiNo && `No: ${adres.kapiNo}`,
    adres.kat && `Kat: ${adres.kat}`,
    adres.daire && `Daire: ${adres.daire}`,
    ...(digerDahil ? adres.diger : []),
  ];
  const yer = [adres.ilce, adres.il].filter(Boolean).join("/");
  const sehir = [adres.postaKodu, yer].filter(Boolean).join(" ");

  const satirlar = [yol, bina, [sehir]].map((ps) => ps.filter(Boolean).join(" ")).filter(Boolean);
  return satirlar.join(bicim === "cok-satir" ? "\n" : " ");
}

/** Serbest yazılmış adresi tek adımda standart biçime getirir: `format(parse(girdi))`. */
export function normalize(girdi: string, secenekler?: FormatSecenekleri): string {
  return format(parse(girdi), secenekler);
}
