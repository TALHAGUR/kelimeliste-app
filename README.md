<p align="center">
  <img src="assets/brand/logo-horizontal.svg" alt="Kelimeliste" width="360">
</p>

<p align="center">
  Türkçe konuşanlar için İngilizce kelime öğrenme uygulaması.<br>
  “Biliyorum” dedikçe dağda zirveye tırman.
</p>

---

## Özellikler

- **Düzeyine göre kelimeler:** A1–A2, B1–B2 ve C1–C2; toplam 8.648 kelime, Türkçe karşılık ve örnek cümleyle.
- **Kaydırarak öğren:** Kelime kartını sola/sağa kaydırarak ilerle; bildiğin kelimeye “Biliyorum” de, bir daha önerilmesin.
- **Seviyeler:** Her 10 kelimede dağda bir seviye yüksel, yeni seviyenin kelimelerini aç.
- **Listem:** Unutmak istemediğin kelimeleri kaydet, tekrar modunda kendini sına.
- **Arama ve A–Z filtre:** Listende ve bildiklerinde hızlıca bul.
- **Açık / koyu tema:** İstersen telefonun ayarını takip eder.
- **Çevrimdışı:** Hesap ya da internet gerekmez; ilerlemen telefonda saklanır.

## Teknolojiler

[Expo](https://expo.dev) (SDK 58) · React Native · TypeScript · Expo Router · React Native Reanimated & Gesture Handler · react-native-svg · expo-sqlite (kv-store)

## Çalıştırma

```bash
npm install
npx expo start
```

Telefonda [Expo Go](https://expo.dev/go) ile QR kodu okut. Aynı Wi-Fi'de bağlanamazsan `npx expo start --tunnel` kullan.

## Kelime verisini yeniden üretmek

`src/data/words.json`, `scripts/data/` altındaki iki script ile üretilir:

1. `extract-wiktionary.mjs`: [kaikki.org](https://kaikki.org/dictionary/English/) İngilizce Wiktionary dökümünden (≈500 MB) listedeki kelimelerin anlam, örnek ve Türkçe çevirilerini çıkarır.
2. `build-words.mjs`: CEFR listeleriyle birleştirip uygulamanın kullandığı JSON'u oluşturur.

Ayrıntılar ve kullanım script'lerin başındaki açıklamalarda.

## Kaynaklar ve lisans

**Kod** [MIT lisansı](LICENSE) ile paylaşılmıştır.

**Kelime verisi** (`src/data/words.json` ve `data-source/`) koddan ayrı lisanslara tabidir:

| Veri | Kaynak | Lisans |
| --- | --- | --- |
| A1–B2 kelimeleri ve düzeyleri | The CEFR-J Wordlist Version 1.5. Compiled by Yukio Tono, Tokyo University of Foreign Studies ([cefr-j.org](http://www.cefr-j.org/), [Open Language Profiles](https://github.com/openlanguageprofiles/olp-en-cefrj)) | Araştırma ve ticari kullanım için ücretsiz, kaynak gösterilmesi şartıyla. © Tono Laboratory, TUFS |
| C1–C2 kelimeleri | Octanove Vocabulary Profile C1/C2 v1.0, [Octanove Labs](http://www.octanove.com/) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| Türkçe karşılıklar, tanımlar, örnek cümleler | [Wiktionary](https://en.wiktionary.org/) katkıcıları, [kaikki.org](https://kaikki.org/) aracılığıyla | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |

`src/data/words.json` bu kaynaklardan türetildiği için **CC BY-SA 4.0** lisansıyla paylaşılmıştır. Kaynaklar uygulama içinde de (Ayarlar › Kaynaklar) gösterilir.
