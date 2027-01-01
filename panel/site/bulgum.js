bulgu(async () => {
  const gunler = (await yukle("sehir")).gunler;
  const hatGunluk = (await yukle("istasyon_gunluk")).M1;
  const ad = Object.keys(hatGunluk).find(k => k.includes("Fuar"));
  const gecis = hatGunluk[ad];
  const istasyon = (await yukle("istasyonlar")).M1.find(x => x.a === ad);

  const olagan = toplam(istasyon.s[0]);
  const secili = ["2024-02-07", "2024-02-08", "2024-02-09"];
  const fuarGunu = gunler.map(g => secili.includes(g.gun));
  const degerler = gecis.filter((n, i) => fuarGunu[i]);
  const enAz = Math.min(...degerler);
  const enCok = Math.max(...degerler);
  const tatilDisi = gunler.filter((g, i) => fuarGunu[i]).every(g => !g.ozel);

  const ikinci = [];
  if (tatilDisi) ikinci.push("Bu günler yarıyıl tatiline ya da Ramazan'a denk gelmiyor.");
  ikinci.push("O günlerde istasyonun bulunduğu fuar alanında büyük bir hazır giyim fuarı vardı.");

  return {
    baslik: "Fuar günlerinde istasyon kalabalıklaştı",
    metin: [
      `M1 metrosunun ${ad} istasyonunda olağan bir hafta içi gününde ${okunur(olagan)} geçiş yapılıyor. ${tarih(secili[0])} ile ${tarih(secili[secili.length - 1])} arasında bu sayı ${okunur(enAz)} ile ${okunur(enCok)} arasına çıktı. En kalabalık gün olağanın ${sayi(enCok / olagan, 1)} katı.`,
      ikinci.join(" "),
    ],
    cubuk: {
      etiketler: gunler.map(g => tarih(g.gun)),
      veri: gecis,
      birim: "geçiş",
      renk: gecis.map((n, i) => (fuarGunu[i] ? RENK.karayolu : "#c3cbe0")),
      aciklama: [["Fuar günleri", RENK.karayolu], ["Diğer günler", "#c3cbe0"]],
    },
    not: "Ocak-Mart 2024, turnike geçişleri. Fuar tarihi: İstanbul Fuar Merkezi, IFCO 2024 fuar sayfası (ifm.com.tr).",
  };
});