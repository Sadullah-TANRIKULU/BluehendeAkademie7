const texte = {
  de: {
    titel: "Blühende Akademie",
    erstefrage:
      "Was bedeutet Perspektive?",
    zweitefrage: "Was sagen dir diese Bilder?",
    drittefrage:
      "Was ist Buchhaltung?",
    simplenote:
      "Nachdenken ist sehr nützlich! Lasst uns zusammen lesen den Text zum Nachdenken!",
    zurbuecher:
      "Sag ein Stichwort und finde es in deinem Telefon, wähl eine Abschnitt und lies!",
    zumtranskript:
      "Lasst uns ein paar Sätze zu diesem Thema ins Deutsche übersetzen!",
    kahoot: "Kahoot Zeit!",
    suchefaehigkeit:
      "Wer ist der Sahabi, von dem unser Herr, Friede sei mit ihm, sagte: „Er ist mein Jünger“? Lasst uns recherchieren!",
    gebetuebung: "Namaz Übung! Rezitier laut!",
    gebetauswendiglernen:
      "Zeit, ein Gebet auswendig zu lernen! Zusammen und 7 Mal in der Reihe laut vorlesen!",
    fazit:
      "Lass uns heute, was wir gefühlen haben, was wir verstanden haben, was wir edachten haben, was wir gelernt haben als einen kurzen Text im Blog auf Deutsch oder auf Türkisch schreiben!",
  },
  tr: {
    titel: "Medresetü'z Zehra",
    erstefrage: "Perspektif ne demektir?",
    zweitefrage: "Bu resimler sana ne anlatıyor?",
    drittefrage:
      "Muhasebe nedir?",
    simplenote:
      "Düşünmek çok yararlıdır! Tefekkür için metni birlikte okuyalım!",
    zurbuecher: "Anahtar kelime söyle, bölüm seç ve oku!",
    zumtranskript:
      "Haydi konu ile ilgili bir kaç cümleyi Almanca'ya tercüme edelim!",
    kahoot: "Kahoot Zamanı!",
    suchefaehigkeit:
      "Efendimiz'in aleyhissalatu vesselam Bu benim havarimdir dediği Sahabe Efendimiz kimdir? Araştıralım!",
    gebetuebung: "Namaz alıştırması! Yüksek sesle ezberden Kur'an tilaveti!",
    gebetauswendiglernen:
      "Ezberleme zamanı! Birlikte ve sırayla 7 kez yüksek sesle okuyalım!",
    fazit:
      "Bugün hissettiklerimizi, anladıklarımızı, düşündüklerimizi, öğrendiklerimizi Almanca veya Türkçe olarak blogda kısa bir metin halinde yazalım!",
  },
};

function wechselSprache(sprache) {
  for (let elID in texte[sprache]) {
    const el = document.getElementById(elID);

    if (el) {
      el.innerText = texte[sprache][elID];
    }
  }
}

wechselSprache("de");

document.getElementById("sprache").addEventListener("change", function () {
  const sprache = this.value;
  wechselSprache(sprache);
  document.documentElement.lang = sprache; // 'de' oder 'tr'
});
