import { ILLER } from "./iller.js";
import { fold, trLower, trTitle } from "./text.js";

// Adreslerde sık geçen kelimelerin doğru yazımı. Amaç, Türkçe karakter kullanılmadan ya da
// büyük harfle yazılmış adresleri düzeltmek: "KADIKOY" → "Kadıköy", "CUMHURIYET" → "Cumhuriyet".
const ISTANBUL =
  "Adalar Arnavutköy Ataşehir Avcılar Bağcılar Bahçelievler Bakırköy Başakşehir Bayrampaşa Beşiktaş Beykoz " +
  "Beylikdüzü Beyoğlu Büyükçekmece Çatalca Çekmeköy Esenler Esenyurt Eyüpsultan Fatih Gaziosmanpaşa Güngören " +
  "Kadıköy Kağıthane Kartal Küçükçekmece Maltepe Pendik Sancaktepe Sarıyer Silivri Sultanbeyli Sultangazi Şile " +
  "Şişli Tuzla Ümraniye Üsküdar Zeytinburnu";
const ANKARA =
  "Akyurt Altındağ Ayaş Bala Beypazarı Çamlıdere Çankaya Çubuk Elmadağ Etimesgut Evren Gölbaşı Güdül Haymana " +
  "Kahramankazan Kalecik Keçiören Kızılcahamam Mamak Nallıhan Polatlı Pursaklar Sincan Şereflikoçhisar Yenimahalle";
const IZMIR =
  "Aliağa Balçova Bayındır Bayraklı Bergama Beydağ Bornova Buca Çeşme Çiğli Dikili Foça Gaziemir Güzelbahçe " +
  "Karabağlar Karaburun Karşıyaka Kemalpaşa Kınık Kiraz Konak Menderes Menemen Narlıdere Ödemiş Seferihisar " +
  "Selçuk Tire Torbalı Urla";
const DIGER_ILCELER =
  "İzmit Gebze Osmangazi Nilüfer Yıldırım Selçuklu Meram Karatay Seyhan Yüreğir Çukurova Muratpaşa Konyaaltı " +
  "Kepez Alanya Manavgat Bodrum Marmaris Fethiye Odunpazarı Tepebaşı Pamukkale Merkezefendi Şahinbey Şehitkamil " +
  "Haliliye Eyyübiye Atakum İlkadım Ortahisar Melikgazi Kocasinan Talas Adapazarı Serdivan Çorlu Süleymanpaşa";
const KELIMELER =
  "Atatürk Cumhuriyet İstiklal Hürriyet İnönü Gazi Mustafa Kemal Fevzi Çakmak Sultan Yıldız Güneş Çiçek Gül " +
  "Lale Menekşe Papatya Kültür Merkez Yeni Yenişehir Yeşil Yeşilyurt Bahçe Çamlık Çınar Pınar Barış Şehit " +
  "Şehitler Köprü Çarşı Okul Cami İstasyon İskele Sanayi Organize Üniversite Mimar Sinan Barbaros Kazım " +
  "Karabekir İsmet Paşa Fevzipaşa Orhangazi Mevlana Ihlamur Akasya Kavaklı Dumlupınar Kızılay Bağdat Büyükdere " +
  "İstinye Moda Alsancak Kocatepe Esentepe Levent Maslak Nişantaşı Taksim Mecidiyeköy Göztepe Erenköy Suadiye " +
  "Bostancı Caddebostan Fenerbahçe Kalamış Fener Kısım Bahçeşehir Halkalı Kızıltoprak Acıbadem Altunizade " +
  "Kozyatağı İçerenköy Kavacık Etiler Bebek Ortaköy Kurtuluş Feriköy Tarabya Yeşilköy Florya Ataköy Kocamustafapaşa " +
  "Çiğdem Söğüt Söğütlü Sarı Kırmızı Beyaz Doğan Doğu Batı Kuzey Güney Yukarı Aşağı Büyük Küçük Hacı Hacıbey " +
  "Mahallesi Caddesi Sokak Sokağı Bulvarı Meydanı Sitesi Apartmanı Köyü Çıkmazı Evleri Plaza Karşısı Yanı Arkası";

const SOZLUK = new Map<string, string>();
for (const k of [ISTANBUL, ANKARA, IZMIR, DIGER_ILCELER, KELIMELER].join(" ").split(/\s+/)) SOZLUK.set(fold(k), k);
for (const il of ILLER) SOZLUK.set(fold(il.ad), il.ad);

const ON = new Set(["e", "i", "ö", "ü"]);
const ARKA = new Set(["a", "ı", "o", "u"]);

/**
 * Büyük "I" harfinin ı mı i mi olduğu belli olmadığında (metinde hiç "İ" yoksa) ünlü uyumuyla tahmin eder:
 * önceki ünlü kalınsa ı, inceyse i. Önceki ünlü yoksa sonrakine bakar.
 */
function uyumlaCoz(kelime: string): string {
  const harfler = [...kelime];
  return harfler
    .map((h, i) => {
      if (h !== "I") return h;
      const ses = (c: string) => trLower(c.replace(/I/g, "i"));
      for (let j = i - 1; j >= 0; j--) {
        const c = ses(harfler[j]!);
        if (ON.has(c)) return "i";
        if (ARKA.has(c)) return "ı";
      }
      for (let j = i + 1; j < harfler.length; j++) {
        const c = ses(harfler[j]!);
        if (ON.has(c)) return "i";
        if (ARKA.has(c)) return "ı";
      }
      return "ı";
    })
    .join("");
}

/**
 * Bir adın her kelimesini düzgün yazar: sözlükteki kelimeleri doğru Türkçe yazımına getirir,
 * gerisini Türkçe başlık biçimine çevirir.
 * @param belirsizI Girdide hiç "İ" yoksa true: büyük "I" ı da olabilir i de.
 */
export function adYaz(metin: string, belirsizI: boolean): string {
  return metin
    .split(/(\s+)/)
    .map((w) => {
      if (/^\s+$/.test(w) || !/\p{L}/u.test(w)) return w;
      const dogru = SOZLUK.get(fold(w));
      if (dogru) return dogru;
      return trTitle(belirsizI && /I/.test(w) ? uyumlaCoz(w) : w);
    })
    .join("");
}
