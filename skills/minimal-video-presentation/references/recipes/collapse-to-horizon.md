# Ufka çöküp açılan alan

`collapse-to-horizon` · Kesintisiz geçiş · **Tasarım reçetesi**

**Ne zaman:** Birbirinden bağımsız iki ölçüm arasında kısa nefes.

| Evre | Koreografi |
| --- | --- |
| Giriş | Bütün noktalar aynı yatay çizgide toplanır. |
| Okuma | Çizgi yalnız geçişte görünür; okuma bir sonraki şekil kurulunca başlar. |
| Çıkış | Çizgi açılırken yeni şekil iki yana doğru yükselir. |

**Uygulama:** `lib/seams.mjs` içindeki `travel('horizon', …)` yolunu `pairActors` ve `handoffRadius` ile kullan; ayrıntılar [geçiş rehberinde](../seam-choreography.md).

**Çeşitlendirme:** Dikey çöküş, metnin alt çizgisine çöküş. Komşu iki geçişte aynı yolu kullanma.

**Kaçın:** Çizgi bir zaman ekseni veya ortak değer sanılmamalı.

**Kontrol:** Geçişten hemen önceki, ortadaki ve hemen sonraki kareyi yan yana al. Noktalar birden belirmemeli, kaybolmamalı veya ortada koyu bir leke oluşturmamalı. [Render kontrolünü](../render-and-review.md) uygula.
