// src/text.ts
function trLower(s) {
  return s.replace(/I/g, "\u0131").replace(/İ/g, "i").toLowerCase();
}
function trUpper(s) {
  return s.replace(/i/g, "\u0130").replace(/ı/g, "I").toUpperCase();
}
var KUCUK_KALAN = /* @__PURE__ */ new Set(["ve", "ile", "de", "da"]);
function trTitle(s) {
  return s.split(/(\s+|-|\/|\(|\))/).map((w, i) => {
    if (!/\p{L}/u.test(w)) return w;
    const lower = trLower(w);
    if (i > 0 && KUCUK_KALAN.has(lower)) return lower;
    const first = w.search(/\p{L}/u);
    if (first > 0 && /\d/.test(w[first - 1] ?? "")) return w.slice(0, first) + lower.slice(first);
    return trUpper(lower.slice(0, first + 1)) + lower.slice(first + 1);
  }).join("");
}
var ASCII = { \u00E7: "c", \u011F: "g", \u0131: "i", \u00F6: "o", \u015F: "s", \u00FC: "u", \u00E2: "a", \u00EE: "i", \u00FB: "u" };
function fold(s) {
  return trLower(s).replace(/[çğıöşüâîû]/g, (c) => ASCII[c] ?? c);
}

// src/iller.ts
var ILLER = [
  { kod: 1, ad: "Adana", bolge: "Akdeniz" },
  { kod: 2, ad: "Ad\u0131yaman", bolge: "G\xFCneydo\u011Fu Anadolu" },
  { kod: 3, ad: "Afyonkarahisar", bolge: "Ege" },
  { kod: 4, ad: "A\u011Fr\u0131", bolge: "Do\u011Fu Anadolu" },
  { kod: 5, ad: "Amasya", bolge: "Karadeniz" },
  { kod: 6, ad: "Ankara", bolge: "\u0130\xE7 Anadolu" },
  { kod: 7, ad: "Antalya", bolge: "Akdeniz" },
  { kod: 8, ad: "Artvin", bolge: "Karadeniz" },
  { kod: 9, ad: "Ayd\u0131n", bolge: "Ege" },
  { kod: 10, ad: "Bal\u0131kesir", bolge: "Marmara" },
  { kod: 11, ad: "Bilecik", bolge: "Marmara" },
  { kod: 12, ad: "Bing\xF6l", bolge: "Do\u011Fu Anadolu" },
  { kod: 13, ad: "Bitlis", bolge: "Do\u011Fu Anadolu" },
  { kod: 14, ad: "Bolu", bolge: "Karadeniz" },
  { kod: 15, ad: "Burdur", bolge: "Akdeniz" },
  { kod: 16, ad: "Bursa", bolge: "Marmara" },
  { kod: 17, ad: "\xC7anakkale", bolge: "Marmara" },
  { kod: 18, ad: "\xC7ank\u0131r\u0131", bolge: "\u0130\xE7 Anadolu" },
  { kod: 19, ad: "\xC7orum", bolge: "Karadeniz" },
  { kod: 20, ad: "Denizli", bolge: "Ege" },
  { kod: 21, ad: "Diyarbak\u0131r", bolge: "G\xFCneydo\u011Fu Anadolu" },
  { kod: 22, ad: "Edirne", bolge: "Marmara" },
  { kod: 23, ad: "Elaz\u0131\u011F", bolge: "Do\u011Fu Anadolu" },
  { kod: 24, ad: "Erzincan", bolge: "Do\u011Fu Anadolu" },
  { kod: 25, ad: "Erzurum", bolge: "Do\u011Fu Anadolu" },
  { kod: 26, ad: "Eski\u015Fehir", bolge: "\u0130\xE7 Anadolu" },
  { kod: 27, ad: "Gaziantep", bolge: "G\xFCneydo\u011Fu Anadolu" },
  { kod: 28, ad: "Giresun", bolge: "Karadeniz" },
  { kod: 29, ad: "G\xFCm\xFC\u015Fhane", bolge: "Karadeniz" },
  { kod: 30, ad: "Hakkari", bolge: "Do\u011Fu Anadolu" },
  { kod: 31, ad: "Hatay", bolge: "Akdeniz" },
  { kod: 32, ad: "Isparta", bolge: "Akdeniz" },
  { kod: 33, ad: "Mersin", bolge: "Akdeniz" },
  { kod: 34, ad: "\u0130stanbul", bolge: "Marmara" },
  { kod: 35, ad: "\u0130zmir", bolge: "Ege" },
  { kod: 36, ad: "Kars", bolge: "Do\u011Fu Anadolu" },
  { kod: 37, ad: "Kastamonu", bolge: "Karadeniz" },
  { kod: 38, ad: "Kayseri", bolge: "\u0130\xE7 Anadolu" },
  { kod: 39, ad: "K\u0131rklareli", bolge: "Marmara" },
  { kod: 40, ad: "K\u0131r\u015Fehir", bolge: "\u0130\xE7 Anadolu" },
  { kod: 41, ad: "Kocaeli", bolge: "Marmara" },
  { kod: 42, ad: "Konya", bolge: "\u0130\xE7 Anadolu" },
  { kod: 43, ad: "K\xFCtahya", bolge: "Ege" },
  { kod: 44, ad: "Malatya", bolge: "Do\u011Fu Anadolu" },
  { kod: 45, ad: "Manisa", bolge: "Ege" },
  { kod: 46, ad: "Kahramanmara\u015F", bolge: "Akdeniz" },
  { kod: 47, ad: "Mardin", bolge: "G\xFCneydo\u011Fu Anadolu" },
  { kod: 48, ad: "Mu\u011Fla", bolge: "Ege" },
  { kod: 49, ad: "Mu\u015F", bolge: "Do\u011Fu Anadolu" },
  { kod: 50, ad: "Nev\u015Fehir", bolge: "\u0130\xE7 Anadolu" },
  { kod: 51, ad: "Ni\u011Fde", bolge: "\u0130\xE7 Anadolu" },
  { kod: 52, ad: "Ordu", bolge: "Karadeniz" },
  { kod: 53, ad: "Rize", bolge: "Karadeniz" },
  { kod: 54, ad: "Sakarya", bolge: "Marmara" },
  { kod: 55, ad: "Samsun", bolge: "Karadeniz" },
  { kod: 56, ad: "Siirt", bolge: "G\xFCneydo\u011Fu Anadolu" },
  { kod: 57, ad: "Sinop", bolge: "Karadeniz" },
  { kod: 58, ad: "Sivas", bolge: "\u0130\xE7 Anadolu" },
  { kod: 59, ad: "Tekirda\u011F", bolge: "Marmara" },
  { kod: 60, ad: "Tokat", bolge: "Karadeniz" },
  { kod: 61, ad: "Trabzon", bolge: "Karadeniz" },
  { kod: 62, ad: "Tunceli", bolge: "Do\u011Fu Anadolu" },
  { kod: 63, ad: "\u015Eanl\u0131urfa", bolge: "G\xFCneydo\u011Fu Anadolu" },
  { kod: 64, ad: "U\u015Fak", bolge: "Ege" },
  { kod: 65, ad: "Van", bolge: "Do\u011Fu Anadolu" },
  { kod: 66, ad: "Yozgat", bolge: "\u0130\xE7 Anadolu" },
  { kod: 67, ad: "Zonguldak", bolge: "Karadeniz" },
  { kod: 68, ad: "Aksaray", bolge: "\u0130\xE7 Anadolu" },
  { kod: 69, ad: "Bayburt", bolge: "Karadeniz" },
  { kod: 70, ad: "Karaman", bolge: "\u0130\xE7 Anadolu" },
  { kod: 71, ad: "K\u0131r\u0131kkale", bolge: "\u0130\xE7 Anadolu" },
  { kod: 72, ad: "Batman", bolge: "G\xFCneydo\u011Fu Anadolu" },
  { kod: 73, ad: "\u015E\u0131rnak", bolge: "G\xFCneydo\u011Fu Anadolu" },
  { kod: 74, ad: "Bart\u0131n", bolge: "Karadeniz" },
  { kod: 75, ad: "Ardahan", bolge: "Do\u011Fu Anadolu" },
  { kod: 76, ad: "I\u011Fd\u0131r", bolge: "Do\u011Fu Anadolu" },
  { kod: 77, ad: "Yalova", bolge: "Marmara" },
  { kod: 78, ad: "Karab\xFCk", bolge: "Karadeniz" },
  { kod: 79, ad: "Kilis", bolge: "G\xFCneydo\u011Fu Anadolu" },
  { kod: 80, ad: "Osmaniye", bolge: "Akdeniz" },
  { kod: 81, ad: "D\xFCzce", bolge: "Karadeniz" }
];
var TAKMA_ADLAR = {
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
  hakari: 30
};
var ADA_GORE = /* @__PURE__ */ new Map();
for (const il of ILLER) ADA_GORE.set(fold(il.ad), il);
for (const [ad, kod] of Object.entries(TAKMA_ADLAR)) ADA_GORE.set(ad, ILLER[kod - 1]);
function ilBul(ad) {
  return ADA_GORE.get(fold(ad).replace(/\s+/g, " ").trim());
}
function ilByKod(kod) {
  return Number.isInteger(kod) && kod >= 1 && kod <= 81 ? ILLER[kod - 1] : void 0;
}
function ilByPostaKodu(postaKodu) {
  return /^\d{5}$/.test(postaKodu) ? ilByKod(Number(postaKodu.slice(0, 2))) : void 0;
}

// src/sozluk.ts
var ISTANBUL = "Adalar Arnavutk\xF6y Ata\u015Fehir Avc\u0131lar Ba\u011Fc\u0131lar Bah\xE7elievler Bak\u0131rk\xF6y Ba\u015Fak\u015Fehir Bayrampa\u015Fa Be\u015Fikta\u015F Beykoz Beylikd\xFCz\xFC Beyo\u011Flu B\xFCy\xFCk\xE7ekmece \xC7atalca \xC7ekmek\xF6y Esenler Esenyurt Ey\xFCpsultan Fatih Gaziosmanpa\u015Fa G\xFCng\xF6ren Kad\u0131k\xF6y Ka\u011F\u0131thane Kartal K\xFC\xE7\xFCk\xE7ekmece Maltepe Pendik Sancaktepe Sar\u0131yer Silivri Sultanbeyli Sultangazi \u015Eile \u015Ei\u015Fli Tuzla \xDCmraniye \xDCsk\xFCdar Zeytinburnu";
var ANKARA = "Akyurt Alt\u0131nda\u011F Aya\u015F Bala Beypazar\u0131 \xC7aml\u0131dere \xC7ankaya \xC7ubuk Elmada\u011F Etimesgut Evren G\xF6lba\u015F\u0131 G\xFCd\xFCl Haymana Kahramankazan Kalecik Ke\xE7i\xF6ren K\u0131z\u0131lcahamam Mamak Nall\u0131han Polatl\u0131 Pursaklar Sincan \u015Eerefliko\xE7hisar Yenimahalle";
var IZMIR = "Alia\u011Fa Bal\xE7ova Bay\u0131nd\u0131r Bayrakl\u0131 Bergama Beyda\u011F Bornova Buca \xC7e\u015Fme \xC7i\u011Fli Dikili Fo\xE7a Gaziemir G\xFCzelbah\xE7e Karaba\u011Flar Karaburun Kar\u015F\u0131yaka Kemalpa\u015Fa K\u0131n\u0131k Kiraz Konak Menderes Menemen Narl\u0131dere \xD6demi\u015F Seferihisar Sel\xE7uk Tire Torbal\u0131 Urla";
var DIGER_ILCELER = "\u0130zmit Gebze Osmangazi Nil\xFCfer Y\u0131ld\u0131r\u0131m Sel\xE7uklu Meram Karatay Seyhan Y\xFCre\u011Fir \xC7ukurova Muratpa\u015Fa Konyaalt\u0131 Kepez Alanya Manavgat Bodrum Marmaris Fethiye Odunpazar\u0131 Tepeba\u015F\u0131 Pamukkale Merkezefendi \u015Eahinbey \u015Eehitkamil Haliliye Eyy\xFCbiye Atakum \u0130lkad\u0131m Ortahisar Melikgazi Kocasinan Talas Adapazar\u0131 Serdivan \xC7orlu S\xFCleymanpa\u015Fa";
var KELIMELER = "Atat\xFCrk Cumhuriyet \u0130stiklal H\xFCrriyet \u0130n\xF6n\xFC Gazi Mustafa Kemal Fevzi \xC7akmak Sultan Y\u0131ld\u0131z G\xFCne\u015F \xC7i\xE7ek G\xFCl Lale Menek\u015Fe Papatya K\xFClt\xFCr Merkez Yeni Yeni\u015Fehir Ye\u015Fil Ye\u015Filyurt Bah\xE7e \xC7aml\u0131k \xC7\u0131nar P\u0131nar Bar\u0131\u015F \u015Eehit \u015Eehitler K\xF6pr\xFC \xC7ar\u015F\u0131 Okul Cami \u0130stasyon \u0130skele Sanayi Organize \xDCniversite Mimar Sinan Barbaros Kaz\u0131m Karabekir \u0130smet Pa\u015Fa Fevzipa\u015Fa Orhangazi Mevlana Ihlamur Akasya Kavakl\u0131 Dumlup\u0131nar K\u0131z\u0131lay Ba\u011Fdat B\xFCy\xFCkdere \u0130stinye Moda Alsancak Kocatepe Esentepe Levent Maslak Ni\u015Fanta\u015F\u0131 Taksim Mecidiyek\xF6y G\xF6ztepe Erenk\xF6y Suadiye Bostanc\u0131 Caddebostan Fenerbah\xE7e Kalam\u0131\u015F Fener K\u0131s\u0131m Bah\xE7e\u015Fehir Halkal\u0131 K\u0131z\u0131ltoprak Ac\u0131badem Altunizade Kozyata\u011F\u0131 \u0130\xE7erenk\xF6y Kavac\u0131k Etiler Bebek Ortak\xF6y Kurtulu\u015F Ferik\xF6y Tarabya Ye\u015Filk\xF6y Florya Atak\xF6y Kocamustafapa\u015Fa \xC7i\u011Fdem S\xF6\u011F\xFCt S\xF6\u011F\xFCtl\xFC Sar\u0131 K\u0131rm\u0131z\u0131 Beyaz Do\u011Fan Do\u011Fu Bat\u0131 Kuzey G\xFCney Yukar\u0131 A\u015Fa\u011F\u0131 B\xFCy\xFCk K\xFC\xE7\xFCk Hac\u0131 Hac\u0131bey Mahallesi Caddesi Sokak Soka\u011F\u0131 Bulvar\u0131 Meydan\u0131 Sitesi Apartman\u0131 K\xF6y\xFC \xC7\u0131kmaz\u0131 Evleri Plaza Kar\u015F\u0131s\u0131 Yan\u0131 Arkas\u0131";
var SOZLUK = /* @__PURE__ */ new Map();
for (const k of [ISTANBUL, ANKARA, IZMIR, DIGER_ILCELER, KELIMELER].join(" ").split(/\s+/)) SOZLUK.set(fold(k), k);
for (const il of ILLER) SOZLUK.set(fold(il.ad), il.ad);
var ON = /* @__PURE__ */ new Set(["e", "i", "\xF6", "\xFC"]);
var ARKA = /* @__PURE__ */ new Set(["a", "\u0131", "o", "u"]);
function uyumlaCoz(kelime) {
  const harfler = [...kelime];
  return harfler.map((h, i) => {
    if (h !== "I") return h;
    const ses = (c) => trLower(c.replace(/I/g, "i"));
    for (let j = i - 1; j >= 0; j--) {
      const c = ses(harfler[j]);
      if (ON.has(c)) return "i";
      if (ARKA.has(c)) return "\u0131";
    }
    for (let j = i + 1; j < harfler.length; j++) {
      const c = ses(harfler[j]);
      if (ON.has(c)) return "i";
      if (ARKA.has(c)) return "\u0131";
    }
    return "\u0131";
  }).join("");
}
function adYaz(metin, belirsizI) {
  return metin.split(/(\s+)/).map((w) => {
    if (/^\s+$/.test(w) || !/\p{L}/u.test(w)) return w;
    const dogru = SOZLUK.get(fold(w));
    if (dogru) return dogru;
    return trTitle(belirsizI && /I/.test(w) ? uyumlaCoz(w) : w);
  }).join("");
}

// src/parse.ts
var ANAHTAR = /* @__PURE__ */ new Map();
function tanimla(alan, ek, ...kelimeler) {
  for (const k of kelimeler) ANAHTAR.set(k, { alan, ek });
}
tanimla("mahalle", "Mahallesi", "mah", "mh", "mahallesi", "mahalle", "mahalesi", "mahalles\u0131", "mhl");
tanimla("koy", "K\xF6y\xFC", "koyu", "koy");
tanimla("cadde", "Caddesi", "cad", "cd", "cadde", "caddesi", "cadesi", "cadd");
tanimla("bulvar", "Bulvar\u0131", "bul", "blv", "bulv", "bulvar", "bulvari");
tanimla("sokak", "Sokak", "sok", "sk", "sokak", "sokk", "skk");
tanimla("sokak", "Soka\u011F\u0131", "sokagi");
tanimla("sokak", "\xC7\u0131kmaz\u0131", "cikmazi", "cikmaz", "cik");
tanimla("meydan", "Meydan\u0131", "meydani", "meydan", "mey");
tanimla("site", "Sitesi", "sitesi", "sit", "site", "sts");
tanimla("site", "", "evleri", "evler", "konutlari", "konaklari");
tanimla("bina", "Apartman\u0131", "apt", "ap", "apartmani", "apartman", "aprt");
tanimla("bina", "", "plaza", "plazasi", "rezidans", "rezidansi", "residence", "residences", "kuleleri", "kulesi");
var ONCE = String.raw`(?<![\p{L}\p{N}])`;
var SONRA_HARF = String.raw`(?![\p{L}])`;
var SONRA = String.raw`(?![\p{L}\p{N}])`;
var DEGER = String.raw`(\d+(?:\s*-\s*\d+)?(?:[A-Za-zÇĞİÖŞÜçğıöşü](?![\p{L}]))?)`;
var DESEN = {
  // Not: "i" bayrağı "İ" ile "i"yi eşlemez; Türkçe i harflerini açıkça yazıyoruz.
  icKapi: new RegExp(`${ONCE}(?:[i\u0130\u0131]\xE7|[i\u0130\u0131]c)\\s*kap[\u0131iI\u0130]\\s*(?:no|numaras[\u0131iI\u0130])?\\s*[:.]?\\s*${DEGER}${SONRA}`, "giu"),
  disKapi: new RegExp(`${ONCE}(?:d[\u0131iI\u0130][\u015Fs])\\s*kap[\u0131iI\u0130]\\s*(?:no|numaras[\u0131iI\u0130])?\\s*[:.]?\\s*${DEGER}${SONRA}`, "giu"),
  no: new RegExp(
    `${ONCE}(?:no|nu|nr|numara|kap[\u0131iI\u0130]\\s*no)\\s*[:.]?\\s*${DEGER}(?:\\s*\\/\\s*(\\d+[A-Za-z]?))?${SONRA}`,
    "giu"
  ),
  daire: new RegExp(
    `${ONCE}(?:daire|da|d)\\s*[:.]\\s*${DEGER}${SONRA}|${ONCE}(?:daire|d)\\s+${DEGER}${SONRA}`,
    "giu"
  ),
  kat: new RegExp(
    `${ONCE}(?:kat|k)\\s*[:.]\\s*(-?\\d+|zemin|bodrum|\xE7at\u0131|cati)${SONRA}|${ONCE}kat\\s+(-?\\d+)${SONRA}|${ONCE}(\\d+)\\s*\\.\\s*kat${SONRA_HARF}|${ONCE}(zemin|bodrum|\xE7at\u0131|cati)\\s+kat${SONRA_HARF}`,
    "giu"
  ),
  blok: new RegExp(
    `${ONCE}([\\p{L}\\d]{1,3})\\s*-?\\s*(?:blok|blk|bl\\.)${SONRA_HARF}|${ONCE}(?:blok|blk)\\s*[:.]?\\s*([\\p{L}\\d]{1,3})${SONRA}`,
    "giu"
  ),
  postaEtiketi: new RegExp(`${ONCE}(?:p\\.\\s?k\\.?|pk|posta\\s*kodu)\\s*[:.]?`, "giu"),
  postaKodu: /(?<![\p{N}])(\d{5})(?![\p{N}])/gu,
  ulke: new RegExp(`${ONCE}(?:t\xFCrkiye|turkiye|turkey|tr)\\s*[.,]?\\s*$`, "iu")
};
var AYRAC = " , ";
function cikar(metin, desen, isle) {
  return metin.replace(desen, (...args) => {
    const m = args.slice(0, -2);
    return isle(m) === false ? args[0] : AYRAC;
  });
}
var ilk = (...xs) => xs.find((x) => x !== void 0 && x !== "");
var temiz = (s) => s.replace(/\s+/g, "").toUpperCase();
function parse(girdi) {
  const adres = { diger: [], uyarilar: [] };
  const belirsizI = /I/.test(girdi ?? "") && !/İ/.test(girdi ?? "");
  let s = ` ${String(girdi ?? "")} `.replace(/[\r\n\t]+/g, " , ").replace(/[;|]/g, ",").replace(/(\p{L})\.(\p{L})/gu, "$1. $2").replace(/\s+/g, " ");
  s = s.replace(DESEN.ulke, " ");
  s = cikar(s, DESEN.icKapi, (m) => void (adres.daire ??= temiz(m[1])));
  s = cikar(s, DESEN.disKapi, (m) => void (adres.kapiNo ??= temiz(m[1])));
  s = cikar(s, DESEN.no, (m) => {
    adres.kapiNo ??= temiz(m[1]);
    if (m[2]) adres.daire ??= temiz(m[2]);
  });
  s = cikar(s, DESEN.daire, (m) => void (adres.daire ??= temiz(ilk(m[1], m[2]))));
  s = cikar(s, DESEN.kat, (m) => void (adres.kat ??= trTitle(ilk(m[1], m[2], m[3], m[4]))));
  s = cikar(s, DESEN.blok, (m) => {
    const b = ilk(m[1], m[2]);
    if (ANAHTAR.has(fold(b).replace(/\.$/, ""))) return false;
    adres.blok ??= b.toLocaleUpperCase("tr-TR");
  });
  s = s.replace(DESEN.postaEtiketi, AYRAC);
  const postaKodlari = [];
  s = cikar(s, DESEN.postaKodu, (m) => {
    if (!ilByPostaKodu(m[1])) return false;
    postaKodlari.push(m[1]);
  });
  if (postaKodlari.length) adres.postaKodu = postaKodlari[postaKodlari.length - 1];
  const parcalar = s.replace(/\s-\s/g, " / ").replace(/,/g, " , ").replace(/\//g, " / ").split(/\s+/).filter(Boolean).map((p) => p.replace(/^[(\[]+|[)\]]+$/g, "")).filter(Boolean);
  const ayracMi = (p) => p === "," || p === "/";
  const sonAyraclariAt = () => {
    while (ayracMi(parcalar[parcalar.length - 1])) parcalar.pop();
  };
  sonAyraclariAt();
  let il;
  const son = parcalar[parcalar.length - 1];
  const sondanIki = parcalar.slice(-2).join(" ");
  if (parcalar.length >= 2 && !ayracMi(parcalar[parcalar.length - 2]) && (il = ilBul(sondanIki))) {
    parcalar.splice(-2);
  } else if (son && (il = ilBul(son))) {
    parcalar.pop();
  }
  sonAyraclariAt();
  const postaIli = adres.postaKodu ? ilByPostaKodu(adres.postaKodu) : void 0;
  const ilceAday = parcalar[parcalar.length - 1];
  const onceki = parcalar[parcalar.length - 2];
  const yalinKelime = (p) => !!p && /^[\p{L}'’]+$/u.test(p) && !ANAHTAR.has(fold(p).replace(/\.$/, ""));
  if (yalinKelime(ilceAday)) {
    const oncekiAnahtar = !!onceki && ANAHTAR.has(fold(onceki).replace(/\.$/, ""));
    if (il || postaIli && (onceki === void 0 || ayracMi(onceki) || oncekiAnahtar)) {
      adres.ilce = adYaz(ilceAday, belirsizI);
      parcalar.pop();
    }
  }
  if (il) {
    adres.il = il.ad;
    adres.ilKodu = il.kod;
    if (postaIli && postaIli.kod !== il.kod) {
      adres.uyarilar.push(`Posta kodu ${adres.postaKodu} ${postaIli.ad} iline ait, ama adreste ${il.ad} yaz\u0131yor.`);
    }
  } else if (postaIli) {
    adres.il = postaIli.ad;
    adres.ilKodu = postaIli.kod;
    adres.uyarilar.push(`\u0130l adreste yazm\u0131yor; posta kodundan ${postaIli.ad} olarak bulundu.`);
  } else {
    adres.uyarilar.push("\u0130l bulunamad\u0131.");
  }
  let bekleyen = [];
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
    const deger = anahtar.ek ? ad ? `${ad} ${anahtar.ek}` : "" : [ad, adYaz(p, belirsizI)].filter(Boolean).join(" ");
    bekleyen = [];
    if (!deger) continue;
    if (adres[anahtar.alan] === void 0) adres[anahtar.alan] = deger;
    else adres.diger.push(deger);
  }
  bosalt();
  if (!adres.kapiNo) adres.uyarilar.push("Kap\u0131 numaras\u0131 bulunamad\u0131.");
  return adres;
}

// src/format.ts
function format(adres, secenekler = {}) {
  const { bicim = "tek-satir", digerDahil = true } = secenekler;
  const yol = [adres.mahalle, adres.koy, adres.bulvar, adres.cadde, adres.sokak, adres.meydan];
  const bina = [
    adres.site,
    adres.bina,
    adres.blok && `${adres.blok} Blok`,
    adres.kapiNo && `No: ${adres.kapiNo}`,
    adres.kat && `Kat: ${adres.kat}`,
    adres.daire && `Daire: ${adres.daire}`,
    ...digerDahil ? adres.diger : []
  ];
  const yer = [adres.ilce, adres.il].filter(Boolean).join("/");
  const sehir = [adres.postaKodu, yer].filter(Boolean).join(" ");
  const satirlar = [yol, bina, [sehir]].map((ps) => ps.filter(Boolean).join(" ")).filter(Boolean);
  return satirlar.join(bicim === "cok-satir" ? "\n" : " ");
}
function normalize(girdi, secenekler) {
  return format(parse(girdi), secenekler);
}
export {
  ILLER,
  fold,
  format,
  ilBul,
  ilByKod,
  ilByPostaKodu,
  normalize,
  parse,
  trLower,
  trTitle,
  trUpper
};
