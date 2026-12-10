import { describe, expect, it } from "vitest";
import { format, normalize, parse } from "../src/index";

const alanlar = (girdi: string) => {
  const { diger, uyarilar, ...rest } = parse(girdi);
  return rest;
};

describe("parse: yaygın biçimler", () => {
  it("kısaltmalı tek satır, ilçe/il", () => {
    expect(alanlar("Atatürk Mah. Cumhuriyet Cad. No:5 D:3 34710 Kadıköy/İstanbul")).toEqual({
      mahalle: "Atatürk Mahallesi",
      cadde: "Cumhuriyet Caddesi",
      kapiNo: "5",
      daire: "3",
      postaKodu: "34710",
      ilce: "Kadıköy",
      il: "İstanbul",
      ilKodu: 34,
    });
  });

  it("tamamı büyük harf, No: 12/4 kapı/daire", () => {
    expect(alanlar("ATATÜRK MH. 123. SK. NO: 12/4 KADIKÖY / İSTANBUL")).toEqual({
      mahalle: "Atatürk Mahallesi",
      sokak: "123. Sokak",
      kapiNo: "12",
      daire: "4",
      ilce: "Kadıköy",
      il: "İstanbul",
      ilKodu: 34,
    });
  });

  it("virgüllü, bulvar, kat ve daire, başında sıfır olan posta kodu", () => {
    expect(alanlar("Kızılay Mahallesi, Atatürk Bulvarı No:45 Kat:3 Daire:7, 06420 Çankaya, Ankara")).toEqual({
      mahalle: "Kızılay Mahallesi",
      bulvar: "Atatürk Bulvarı",
      kapiNo: "45",
      kat: "3",
      daire: "7",
      postaKodu: "06420",
      ilce: "Çankaya",
      il: "Ankara",
      ilKodu: 6,
    });
  });

  it("tamamı küçük harf, noktasız etiketler, İzmir tipi numaralı sokak", () => {
    expect(alanlar("alsancak mah 1453 sokak no 5 d 2 konak izmir")).toEqual({
      mahalle: "Alsancak Mahallesi",
      sokak: "1453 Sokak",
      kapiNo: "5",
      daire: "2",
      ilce: "Konak",
      il: "İzmir",
      ilKodu: 35,
    });
  });

  it("site, blok, kat ve daire; mahalle sonra yazılmış", () => {
    expect(alanlar("Yıldız Sitesi B Blok Kat 2 Daire 8 Bahçeşehir 2. Kısım Mah. 34488 Başakşehir İstanbul")).toEqual({
      site: "Yıldız Sitesi",
      blok: "B",
      kat: "2",
      daire: "8",
      mahalle: "Bahçeşehir 2. Kısım Mahallesi",
      postaKodu: "34488",
      ilce: "Başakşehir",
      il: "İstanbul",
      ilKodu: 34,
    });
  });

  it("plaza adı korunur, K: kat demektir, il büyük harf", () => {
    expect(alanlar("Esentepe Mah. Büyükdere Cad. Kanyon Plaza No:185 K:5 Şişli/İSTANBUL")).toMatchObject({
      mahalle: "Esentepe Mahallesi",
      cadde: "Büyükdere Caddesi",
      bina: "Kanyon Plaza",
      kapiNo: "185",
      kat: "5",
      ilce: "Şişli",
      il: "İstanbul",
    });
  });

  it("UAVT biçimi: Dış Kapı No / İç Kapı No", () => {
    expect(alanlar("Merkez Mah. Dış Kapı No: 15 İç Kapı No: 4 41000 İzmit/Kocaeli")).toMatchObject({
      mahalle: "Merkez Mahallesi",
      kapiNo: "15",
      daire: "4",
      postaKodu: "41000",
      ilce: "İzmit",
      il: "Kocaeli",
    });
  });

  it("ülke adı atılır", () => {
    expect(parse("Fenerbahçe Mh. Kalamış Fener Cd. No:12 Kadıköy İstanbul Türkiye")).toMatchObject({
      cadde: "Kalamış Fener Caddesi",
      ilce: "Kadıköy",
      il: "İstanbul",
      diger: [],
    });
  });

  it("satır sonlarıyla yazılmış adres", () => {
    expect(alanlar("Cumhuriyet Mah.\nGül Sok. No:7\n34000 Fatih\nİstanbul")).toMatchObject({
      mahalle: "Cumhuriyet Mahallesi",
      sokak: "Gül Sokak",
      kapiNo: "7",
      ilce: "Fatih",
      il: "İstanbul",
    });
  });

  it("boşluksuz kısaltmalar: Mah.Cumhuriyet", () => {
    expect(alanlar("Atatürk Mah.Cumhuriyet Cad.No:5 Kadıköy/İstanbul")).toMatchObject({
      mahalle: "Atatürk Mahallesi",
      cadde: "Cumhuriyet Caddesi",
      kapiNo: "5",
    });
  });
});

describe("parse: ayrıntılar", () => {
  it("harfli kapı numarası", () => {
    expect(parse("Gül Sok. No:12A Fatih/İstanbul").kapiNo).toBe("12A");
  });

  it("zemin ve bodrum kat", () => {
    expect(parse("Gül Sok. No:3 Zemin Kat Fatih/İstanbul").kat).toBe("Zemin");
    expect(parse("Gül Sok. No:3 Kat: bodrum Fatih/İstanbul").kat).toBe("Bodrum");
    expect(parse("Gül Sok. No:3 2. Kat Fatih/İstanbul").kat).toBe("2");
  });

  it("blok yazımları", () => {
    expect(parse("Mavi Sitesi A Blok No:1 Ataşehir/İstanbul").blok).toBe("A");
    expect(parse("Mavi Sitesi Blok: C2 No:1 Ataşehir/İstanbul").blok).toBe("C2");
    expect(parse("Mavi Sitesi b blk No:1 Ataşehir/İstanbul").blok).toBe("B");
  });

  it("Katip, Kadıköy gibi kelimeler kat/daire sanılmaz", () => {
    const a = parse("Katip Çelebi Sok. No:4 Kadıköy/İstanbul");
    expect(a.sokak).toBe("Katip Çelebi Sokak");
    expect(a.kat).toBeUndefined();
    expect(a.daire).toBeUndefined();
  });

  it("Türkçe karaktersiz yazılmış il bulunur", () => {
    expect(parse("Ataturk Mah. No:1 Kadikoy/ISTANBUL")).toMatchObject({ il: "İstanbul", ilce: "Kadıköy" });
    expect(parse("Merkez Mah. No:1 Haliliye Sanliurfa").il).toBe("Şanlıurfa");
  });

  it("eski/kısa il adları", () => {
    expect(parse("Merkez Mah. No:1 Onikişubat K.Maraş").il).toBe("Kahramanmaraş");
    expect(parse("Merkez Mah. No:1 Haliliye Urfa").il).toBe("Şanlıurfa");
    expect(parse("Merkez Mah. No:1 Mezitli İçel").il).toBe("Mersin");
  });

  it("il yoksa posta kodundan bulunur ve uyarı verilir", () => {
    const a = parse("Cumhuriyet Mah. Gül Sok. Güneş Apt. No:3/5 Migros karşısı 35000");
    expect(a).toMatchObject({ il: "İzmir", ilKodu: 35, bina: "Güneş Apartmanı", kapiNo: "3", daire: "5" });
    expect(a.diger).toEqual(["Migros Karşısı"]);
    expect(a.uyarilar[0]).toMatch(/posta kodundan İzmir/);
  });

  it("posta kodu ile il çelişirse uyarır", () => {
    const a = parse("Moda Cad. No:5 06000 Kadıköy/İstanbul");
    expect(a.il).toBe("İstanbul");
    expect(a.uyarilar.join(" ")).toMatch(/06000 Ankara/);
  });

  it("geçersiz il önekli 5 haneli sayı posta kodu sayılmaz", () => {
    expect(parse("Gül Sok. No:3 99999 Fatih/İstanbul").postaKodu).toBeUndefined();
  });

  it("eksikleri uyarır, boş girdide patlamaz", () => {
    expect(parse("").uyarilar).toEqual(["İl bulunamadı.", "Kapı numarası bulunamadı."]);
    expect(parse("Gül Sokak").uyarilar).toContain("Kapı numarası bulunamadı.");
  });

  it("anlaşılamayan parçalar diger'e gider", () => {
    expect(parse("Gül Sok. No:3, cami yanı, Fatih/İstanbul").diger).toEqual(["Cami Yanı"]);
  });
});

describe("format ve normalize", () => {
  it("tek satır", () => {
    expect(normalize("atatürk mh. cumhuriyet cd no:5 d:3 34710 kadıköy/istanbul")).toBe(
      "Atatürk Mahallesi Cumhuriyet Caddesi No: 5 Daire: 3 34710 Kadıköy/İstanbul",
    );
  });

  it("çok satır (kargo etiketi)", () => {
    expect(
      normalize("Yıldız Sitesi B Blok Kat 2 Daire 8 Bahçeşehir 2. Kısım Mah. 34488 Başakşehir İstanbul", {
        bicim: "cok-satir",
      }),
    ).toBe("Bahçeşehir 2. Kısım Mahallesi\nYıldız Sitesi B Blok Kat: 2 Daire: 8\n34488 Başakşehir/İstanbul");
  });

  it("diger isteğe bağlı", () => {
    const a = parse("Gül Sok. No:3, cami yanı, Fatih/İstanbul");
    expect(format(a, { digerDahil: false })).toBe("Gül Sokak No: 3 Fatih/İstanbul");
  });

  it("normalize sabit noktadır: iki kez uygulamak sonucu değiştirmez", () => {
    const girdiler = [
      "Atatürk Mah. Cumhuriyet Cad. No:5 D:3 34710 Kadıköy/İstanbul",
      "Kızılay Mahallesi, Atatürk Bulvarı No:45 Kat:3 Daire:7, 06420 Çankaya, Ankara",
      "Esentepe Mah. Büyükdere Cad. Kanyon Plaza No:185 K:5 Şişli/İSTANBUL",
    ];
    for (const g of girdiler) expect(normalize(normalize(g))).toBe(normalize(g));
  });
});

describe("Türkçe karakter ve büyük I sorunu", () => {
  it("Türkçe olmayan klavyeyle büyük harf: CUMHURIYET → Cumhuriyet, KADIKÖY korunur", () => {
    expect(parse("ATATÜRK MH. CUMHURIYET CD NO:5 D:3 34710 KADIKÖY/ISTANBUL")).toMatchObject({
      cadde: "Cumhuriyet Caddesi",
      ilce: "Kadıköy",
      il: "İstanbul",
    });
  });

  it("Türkçe karaktersiz yazımda bilinen kelimeler düzelir", () => {
    expect(parse("ataturk mah. istiklal cad. no:5 kadikoy/istanbul")).toMatchObject({
      mahalle: "Atatürk Mahallesi",
      cadde: "İstiklal Caddesi",
      ilce: "Kadıköy",
    });
    expect(parse("BAHCELIEVLER MAH. NO:1 CANKAYA ANKARA")).toMatchObject({
      mahalle: "Bahçelievler Mahallesi",
      ilce: "Çankaya",
    });
  });

  it("sözlükte olmayan kelimede ünlü uyumu: KIRAÇ → Kıraç, SELIMIYE → Selimiye", () => {
    expect(parse("KIRAÇ MAH. NO:1 ESENYURT/ISTANBUL").mahalle).toBe("Kıraç Mahallesi");
    expect(parse("SELIMIYE MAH. NO:1 USKUDAR ISTANBUL")).toMatchObject({ mahalle: "Selimiye Mahallesi", ilce: "Üsküdar" });
  });

  it("metinde İ varsa I her zaman ı'dır", () => {
    expect(parse("ILGAZ SOK. NO:1 KADIKÖY/İSTANBUL").sokak).toBe("Ilgaz Sokak");
  });
});
