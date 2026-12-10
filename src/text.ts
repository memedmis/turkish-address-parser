/** Türkçe kurallarla küçük harf: "I" → "ı", "İ" → "i". */
export function trLower(s: string): string {
  return s.replace(/I/g, "ı").replace(/İ/g, "i").toLowerCase();
}

/** Türkçe kurallarla büyük harf: "i" → "İ", "ı" → "I". */
export function trUpper(s: string): string {
  return s.replace(/i/g, "İ").replace(/ı/g, "I").toUpperCase();
}

const KUCUK_KALAN = new Set(["ve", "ile", "de", "da"]);

/**
 * Türkçe başlık biçimi: "ATATÜRK MAH." → "Atatürk Mah.", "istiklal" → "İstiklal".
 * Harf içermeyen parçalara (19, 2/A) dokunmaz; "A", "B" gibi tek harfli blok adları büyük kalır.
 */
export function trTitle(s: string): string {
  return s
    .split(/(\s+|-|\/|\(|\))/)
    .map((w, i) => {
      if (!/\p{L}/u.test(w)) return w;
      const lower = trLower(w);
      if (i > 0 && KUCUK_KALAN.has(lower)) return lower;
      // "1.", "19'uncu" gibi rakamla başlayanlar: rakamdan sonraki harfler küçük kalır
      const first = w.search(/\p{L}/u);
      if (first > 0 && /\d/.test(w[first - 1] ?? "")) return w.slice(0, first) + lower.slice(first);
      return trUpper(lower.slice(0, first + 1)) + lower.slice(first + 1);
    })
    .join("");
}

const ASCII: Record<string, string> = { ç: "c", ğ: "g", ı: "i", ö: "o", ş: "s", ü: "u", â: "a", î: "i", û: "u" };

/** Karşılaştırma anahtarı: Türkçe küçük harfe çevirir, Türkçe karakterleri ASCII'ye indirger. "İSTANBUL" → "istanbul". */
export function fold(s: string): string {
  return trLower(s).replace(/[çğıöşüâîû]/g, (c) => ASCII[c] ?? c);
}
