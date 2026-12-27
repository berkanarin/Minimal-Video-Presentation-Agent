# Tam tur atan devir

`spiral-handoff` · Kesintisiz geçiş · **Tasarım reçetesi**

**Ne zaman:** Dairesel iki şekil arasında devamlılık.

| Evre | Koreografi |
| --- | --- |
| Giriş | Noktalar merkez çevresinde açılarına göre eşleşir. |
| Okuma | Dönüş sürerken metin bulunmaz; yeni halka durunca okunur. |
| Çıkış | Tur yeni şeklin üzerinde yavaşlayarak biter. |

**Uygulama:** `lib/seams.mjs` içindeki `travel('spiral', …)` yolunu `pairActors` ve `handoffRadius` ile kullan; ayrıntılar [geçiş rehberinde](../seam-choreography.md).

**Çeşitlendirme:** Yarım tur, içe daralan tur. Komşu iki geçişte aynı yolu kullanma.

**Kaçın:** Eşleşmeyi gerçek kişi veya kayıt yolculuğu diye sunma.

**Kontrol:** Geçişten hemen önceki, ortadaki ve hemen sonraki kareyi yan yana al. Noktalar birden belirmemeli, kaybolmamalı veya ortada koyu bir leke oluşturmamalı. [Render kontrolünü](../render-and-review.md) uygula.
