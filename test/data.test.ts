import { describe, expect, it } from "vitest";
import { ILLER, fold, ilBul, ilByKod, ilByPostaKodu, trLower, trTitle, trUpper } from "../src/index";

describe("iller", () => {
  it("81 il, kodlar 1..81 sıralı ve benzersiz", () => {
    expect(ILLER).toHaveLength(81);
    ILLER.forEach((il, i) => expect(il.kod).toBe(i + 1));
    expect(new Set(ILLER.map((i) => i.ad)).size).toBe(81);
  });

  it("7 bölge kullanılır", () => {
    expect(new Set(ILLER.map((i) => i.bolge)).size).toBe(7);
  });

  it("bilinen plaka kodları", () => {
    expect(ilByKod(1)?.ad).toBe("Adana");
    expect(ilByKod(6)?.ad).toBe("Ankara");
    expect(ilByKod(34)?.ad).toBe("İstanbul");
    expect(ilByKod(35)?.ad).toBe("İzmir");
    expect(ilByKod(81)?.ad).toBe("Düzce");
    expect(ilByKod(0)).toBeUndefined();
    expect(ilByKod(82)).toBeUndefined();
  });

  it("ada göre bulma harf ve Türkçe karakter farkını yok sayar", () => {
    expect(ilBul("İSTANBUL")?.kod).toBe(34);
    expect(ilBul("istanbul")?.kod).toBe(34);
    expect(ilBul("Istanbul")?.kod).toBe(34);
    expect(ilBul("IĞDIR")?.kod).toBe(76);
    expect(ilBul("igdir")?.kod).toBe(76);
    expect(ilBul("çanakkale")?.kod).toBe(17);
    expect(ilBul("Afyon")?.kod).toBe(3);
    expect(ilBul("Mars")).toBeUndefined();
  });

  it("posta kodundan il", () => {
    expect(ilByPostaKodu("34710")?.ad).toBe("İstanbul");
    expect(ilByPostaKodu("06420")?.ad).toBe("Ankara");
    expect(ilByPostaKodu("99000")).toBeUndefined();
    expect(ilByPostaKodu("3471")).toBeUndefined();
  });
});

describe("Türkçe metin", () => {
  it("büyük/küçük harf", () => {
    expect(trUpper("istanbul ılıca")).toBe("İSTANBUL ILICA");
    expect(trLower("İSTANBUL ILICA")).toBe("istanbul ılıca");
  });

  it("başlık biçimi", () => {
    expect(trTitle("İSTİKLAL CADDESİ")).toBe("İstiklal Caddesi");
    expect(trTitle("ıhlamur sokak")).toBe("Ihlamur Sokak");
    expect(trTitle("19 MAYIS")).toBe("19 Mayıs");
    expect(trTitle("KARŞIYAKA VE BORNOVA")).toBe("Karşıyaka ve Bornova");
  });

  it("fold", () => {
    expect(fold("Çığ Öğüş İ")).toBe("cig ogus i");
  });
});
