# Öncü noktadan geçen kalabalık

`guide-funnel` · Kesintisiz geçiş · **Tasarım reçetesi**

**Ne zaman:** Tek bir ana fikirden topluluğa veya tersine geçiş.

| Evre | Koreografi |
| --- | --- |
| Giriş | Noktalar sıra sıra öncü noktanın içine girer. |
| Okuma | Tek nokta kısa bir an yalnız kalır. |
| Çıkış | Yeni şekil aynı noktanın içinden açılır. |

**Uygulama:** `lib/seams.mjs` içindeki `travel('funnel', …)` yolunu `pairActors` ve `handoffRadius` ile kullan; ayrıntılar [geçiş rehberinde](../seam-choreography.md).

**Çeşitlendirme:** Öncü nokta geçiş boyunca hareket edebilir. Komşu iki geçişte aynı yolu kullanma.

**Kaçın:** Farklı sayılar arasında ortada siyah leke oluşturma.

**Kontrol:** Geçişten hemen önceki, ortadaki ve hemen sonraki kareyi yan yana al. Noktalar birden belirmemeli, kaybolmamalı veya ortada koyu bir leke oluşturmamalı. [Render kontrolünü](../render-and-review.md) uygula.
