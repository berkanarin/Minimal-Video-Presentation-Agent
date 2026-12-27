# Düşüp yeniden kurulan şekil

`fall-and-rebuild` · Kesintisiz geçiş · **Tasarım reçetesi**

**Ne zaman:** Bitmiş bir fikirden büyüme veya üretim fikrine geçiş.

| Evre | Koreografi |
| --- | --- |
| Giriş | Noktalar farklı anlarda bırakılır ve tabana iner. |
| Okuma | Tabandaki kısa toplanma görülür; metin henüz gelmez. |
| Çıkış | Noktalar tabandan hafif aşarak yeni yerlerine çıkar. |

**Uygulama:** `lib/seams.mjs` içindeki `travel('fall', …)` yolunu `pairActors` ve `handoffRadius` ile kullan; ayrıntılar [geçiş rehberinde](../seam-choreography.md).

**Çeşitlendirme:** Tabanı yeni grafiğin sıfır çizgisi yapma. Komşu iki geçişte aynı yolu kullanma.

**Kaçın:** Düşüşü kayıp veya azalma verisi gibi gösterme.

**Kontrol:** Geçişten hemen önceki, ortadaki ve hemen sonraki kareyi yan yana al. Noktalar birden belirmemeli, kaybolmamalı veya ortada koyu bir leke oluşturmamalı. [Render kontrolünü](../render-and-review.md) uygula.
