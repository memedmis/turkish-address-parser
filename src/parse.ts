import { ilBul, ilByPostaKodu, type Il } from "./iller.js";
import { adYaz } from "./sozluk.js";
import { fold, trTitle } from "./text.js";

export interface Adres {
  /** "Atatürk Mahallesi" */
  mahalle?: string;
  /** "Yeşilköy Köyü" */
  koy?: string;
  /** "Bağdat Caddesi" */
  cadde?: string;
  /** "Atatürk Bulvarı" */
  bulvar?: string;
  /** "123. Sokak", "Moda Sokağı" */
  sokak?: string;
  /** "Taksim Meydanı" */
  meydan?: string;
  /** "Yıldız Sitesi", "Mavi Evler" */
  site?: string;
  /** "Güneş Apartmanı", "Kanyon Plaza" */
  bina?: string;
  /** "A" (A Blok) */
  blok?: string;
  /** Dış kapı numarası: "5", "12A", "3-5" */
  kapiNo?: string;
  /** "2", "Zemin", "Bodrum" */
  kat?: string;
  /** İç kapı / daire numarası: "3" */
  daire?: string;
  /** "34710" */
  postaKodu?: string;
  /** "Kadıköy" */
  ilce?: string;
  /** "İstanbul" */
  il?: string;
  /** Plaka kodu: 34 */
  ilKodu?: number;
  /** Bir alana yerleştirilemeyen parçalar: "Migros karşısı" gibi tarifler. */
  diger: string[];
  /** Tutarsızlıklar ve eksikler: posta kodu ile il uyuşmuyor, il bulunamadı vb. */
  uyarilar: string[];
}

type Alan = "mahalle" | "koy" | "cadde" | "bulvar" | "sokak" | "meydan" | "site" | "bina";

interface AnahtarKelime {
  alan: Alan;
  /** Normalleştirilmiş ek. Boşsa kelimenin kendisi adın parçası olarak kalır ("Kanyon Plaza"). */
  ek: string;
}

const ANAHTAR = new Map<string, AnahtarKelime>();
function tanimla(alan: Alan, ek: string, ...kelimeler: string[]) {
  for (const k of kelimeler) ANAHTAR.set(k, { alan, ek });
}
// Anahtarlar fold() edilmiş ve sondaki nokta atılmış hâlde.
tanimla("mahalle", "Mahallesi", "mah", "mh", "mahallesi", "mahalle", "mahalesi", "mahallesı", "mhl");
tanimla("koy", "Köyü", "koyu", "koy");
tanimla("cadde", "Caddesi", "cad", "cd", "cadde", "caddesi", "cadesi", "cadd");
tanimla("bulvar", "Bulvarı", "bul", "blv", "bulv", "bulvar", "bulvari");
tanimla("sokak", "Sokak", "sok", "sk", "sokak", "sokk", "skk");
tanimla("sokak", "Sokağı", "sokagi");
tanimla("sokak", "Çıkmazı", "cikmazi", "cikmaz", "cik");
tanimla("meydan", "Meydanı", "meydani", "meydan", "mey");
tanimla("site", "Sitesi", "sitesi", "sit", "site", "sts");
tanimla("site", "", "evleri", "evler", "konutlari", "konaklari");
tanimla("bina", "Apartmanı", "apt", "ap", "apartmani", "apartman", "aprt");
tanimla("bina", "", "plaza", "plazasi", "rezidans", "rezidansi", "residence", "residences", "kuleleri", "kulesi");

// \b Türkçe harfleri tanımaz; kendi sınırlarımızı kullanıyoruz.
const ONCE = String.raw`(?<![\p{L}\p{N}])`;
const SONRA_HARF = String.raw`(?![\p{L}])`;
const SONRA = String.raw`(?![\p{L}\p{N}])`;
const DEGER = String.raw`(\d+(?:\s*-\s*\d+)?(?:[A-Za-zÇĞİÖŞÜçğıöşü](?![\p{L}]))?)`;

const DESEN = {
  // Not: "i" bayrağı "İ" ile "i"yi eşlemez; Türkçe i harflerini açıkça yazıyoruz.
  icKapi: new RegExp(`${ONCE}(?:[iİı]ç|[iİı]c)\\s*kap[ıiIİ]\\s*(?:no|numaras[ıiIİ])?\\s*[:.]?\\s*${DEGER}${SONRA}`, "giu"),
  disKapi: new RegExp(`${ONCE}(?:d[ıiIİ][şs])\\s*kap[ıiIİ]\\s*(?:no|numaras[ıiIİ])?\\s*[:.]?\\s*${DEGER}${SONRA}`, "giu"),
  no: new RegExp(
    `${ONCE}(?:no|nu|nr|numara|kap[ıiIİ]\\s*no)\\s*[:.]?\\s*${DEGER}(?:\\s*\\/\\s*(\\d+[A-Za-z]?))?${SONRA}`,
    "giu",
  ),
  daire: new RegExp(
    `${ONCE}(?:daire|da|d)\\s*[:.]\\s*${DEGER}${SONRA}|${ONCE}(?:daire|d)\\s+${DEGER}${SONRA}`,
    "giu",
  ),
  kat: new RegExp(
    `${ONCE}(?:kat|k)\\s*[:.]\\s*(-?\\d+|zemin|bodrum|çatı|cati)${SONRA}` +
      `|${ONCE}kat\\s+(-?\\d+)${SONRA}` +
      `|${ONCE}(\\d+)\\s*\\.\\s*kat${SONRA_HARF}` +
      `|${ONCE}(zemin|bodrum|çatı|cati)\\s+kat${SONRA_HARF}`,
    "giu",
  ),
  blok: new RegExp(
    `${ONCE}([\\p{L}\\d]{1,3})\\s*-?\\s*(?:blok|blk|bl\\.)${SONRA_HARF}` + `|${ONCE}(?:blok|blk)\\s*[:.]?\\s*([\\p{L}\\d]{1,3})${SONRA}`,
    "giu",
  ),
  postaEtiketi: new RegExp(`${ONCE}(?:p\\.\\s?k\\.?|pk|posta\\s*kodu)\\s*[:.]?`, "giu"),
  postaKodu: /(?<![\p{N}])(\d{5})(?![\p{N}])/gu,
  ulke: new RegExp(`${ONCE}(?:türkiye|turkiye|turkey|tr)\\s*[.,]?\\s*$`, "iu"),
};

const AYRAC = " , ";

function cikar(metin: string, desen: RegExp, isle: (m: RegExpExecArray) => boolean | void): string {
  return metin.replace(desen, (...args) => {
    const m = args.slice(0, -2) as unknown as RegExpExecArray;
    return isle(m) === false ? (args[0] as string) : AYRAC;
  });
}

const ilk = (...xs: (string | undefined)[]) => xs.find((x) => x !== undefined && x !== "");
const temiz = (s: string) => s.replace(/\s+/g, "").toUpperCase();

/**
 * Serbest yazılmış bir Türkçe adresi alanlarına ayırır.
 *
 * ```ts
 * parse("Atatürk Mah. Cumhuriyet Cad. No:5 D:3 34710 Kadıköy/İstanbul")
 * // { mahalle: "Atatürk Mahallesi", cadde: "Cumhuriyet Caddesi", kapiNo: "5", daire: "3",
 * //   postaKodu: "34710", ilce: "Kadıköy", il: "İstanbul", ilKodu: 34, ... }
 * ```
 */
export function parse(girdi: string): Adres {
  const adres: Adres = { diger: [], uyarilar: [] };
  // Metinde hiç "İ" yoksa büyük "I" ı da olabilir i de (Türkçe olmayan klavye).
  const belirsizI = /I/.test(girdi ?? "") && !/İ/.test(girdi ?? "");
  let s = ` ${String(girdi ?? "")} `
    .replace(/[\r\n\t]+/g, " , ")
    .replace(/[;|]/g, ",")
    .replace(/(\p{L})\.(\p{L})/gu, "$1. $2") // "Mah.Cumhuriyet" → "Mah. Cumhuriyet"
    .replace(/\s+/g, " ");

  s = s.replace(DESEN.ulke, " ");

  s = cikar(s, DESEN.icKapi, (m) => void (adres.daire ??= temiz(m[1]!)));
  s = cikar(s, DESEN.disKapi, (m) => void (adres.kapiNo ??= temiz(m[1]!)));
  s = cikar(s, DESEN.no, (m) => {
    adres.kapiNo ??= temiz(m[1]!);
    if (m[2]) adres.daire ??= temiz(m[2]);
  });
  s = cikar(s, DESEN.daire, (m) => void (adres.daire ??= temiz(ilk(m[1], m[2])!)));
  s = cikar(s, DESEN.kat, (m) => void (adres.kat ??= trTitle(ilk(m[1], m[2], m[3], m[4])!)));
  s = cikar(s, DESEN.blok, (m) => {
    const b = ilk(m[1], m[2])!;
    if (ANAHTAR.has(fold(b).replace(/\.$/, ""))) return false;
    adres.blok ??= b.toLocaleUpperCase("tr-TR");
  });
  s = s.replace(DESEN.postaEtiketi, AYRAC);

  const postaKodlari: string[] = [];
  s = cikar(s, DESEN.postaKodu, (m) => {
    if (!ilByPostaKodu(m[1]!)) return false;
    postaKodlari.push(m[1]!);
  });
  if (postaKodlari.length) adres.postaKodu = postaKodlari[postaKodlari.length - 1];

  // Kalanı parçala: kelimeler ve ayraçlar ("," ve "/" ya da " - ").
  const parcalar = s
    .replace(/\s-\s/g, " / ")
    .replace(/,/g, " , ")
    .replace(/\//g, " / ")
    .split(/\s+/)
    .filter(Boolean)
    .map((p) => p.replace(/^[(\[]+|[)\]]+$/g, ""))
    .filter(Boolean);
  const ayracMi = (p: string | undefined) => p === "," || p === "/";
  const sonAyraclariAt = () => {
    while (ayracMi(parcalar[parcalar.length - 1])) parcalar.pop();
  };

  // Sondan il ve ilçe.
  sonAyraclariAt();
  let il: Il | undefined;
  const son = parcalar[parcalar.length - 1];
  const sondanIki = parcalar.slice(-2).join(" ");
  if (parcalar.length >= 2 && !ayracMi(parcalar[parcalar.length - 2]) && (il = ilBul(sondanIki))) {
    parcalar.splice(-2);
  } else if (son && (il = ilBul(son))) {
    parcalar.pop();
  }
  sonAyraclariAt();

  const postaIli = adres.postaKodu ? ilByPostaKodu(adres.postaKodu) : undefined;
  const ilceAday = parcalar[parcalar.length - 1];
  const onceki = parcalar[parcalar.length - 2];
  const yalinKelime = (p: string | undefined) => !!p && /^[\p{L}'’]+$/u.test(p) && !ANAHTAR.has(fold(p).replace(/\.$/, ""));
  if (yalinKelime(ilceAday)) {
    const oncekiAnahtar = !!onceki && ANAHTAR.has(fold(onceki).replace(/\.$/, ""));
    // İl yazılmışsa ondan önceki yalın kelime ilçedir. İl yoksa yalnızca ayraçla ayrılmış tek kelimeyi
    // ve il posta kodundan biliniyorsa ilçe sayarız.
    if (il || (postaIli && (onceki === undefined || ayracMi(onceki) || oncekiAnahtar))) {
      adres.ilce = adYaz(ilceAday!, belirsizI);
      parcalar.pop();
    }
  }

  if (il) {
    adres.il = il.ad;
    adres.ilKodu = il.kod;
    if (postaIli && postaIli.kod !== il.kod) {
      adres.uyarilar.push(`Posta kodu ${adres.postaKodu} ${postaIli.ad} iline ait, ama adreste ${il.ad} yazıyor.`);
    }
  } else if (postaIli) {
    adres.il = postaIli.ad;
    adres.ilKodu = postaIli.kod;
    adres.uyarilar.push(`İl adreste yazmıyor; posta kodundan ${postaIli.ad} olarak bulundu.`);
  } else {
    adres.uyarilar.push("İl bulunamadı.");
  }

  // Baştan sona yürü: anahtar kelimeden önceki kelimeler o alanın adıdır.
  let bekleyen: string[] = [];
  const bosalt = () => {
    if (bekleyen.length) adres.diger.push(adYaz(bekleyen.join(" "), belirsizI));
    bekleyen = [];
  };
  for (const p of parcalar) {
    if (ayracMi(p)) {
      bosalt();
      continue;
    }
    const anahtar = ANAHTAR.get(fold(p).replace(/\.$/, ""));
    if (!anahtar) {
      bekleyen.push(p);
      continue;
    }
    const ad = bekleyen.length ? adYaz(bekleyen.join(" "), belirsizI) : "";
    const deger = anahtar.ek ? (ad ? `${ad} ${anahtar.ek}` : "") : [ad, adYaz(p, belirsizI)].filter(Boolean).join(" ");
    bekleyen = [];
    if (!deger) continue;
    if (adres[anahtar.alan] === undefined) adres[anahtar.alan] = deger;
    else adres.diger.push(deger);
  }
  bosalt();

  if (!adres.kapiNo) adres.uyarilar.push("Kapı numarası bulunamadı.");
  return adres;
}
