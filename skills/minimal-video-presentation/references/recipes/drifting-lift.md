# Rüzgârla taşınan alan

`drifting-lift` · Kesintisiz geçiş · **Tasarım reçetesi**

**Ne zaman:** Dar bir ayrıntıdan geniş alana geçiş.

| Evre | Koreografi |
| --- | --- |
| Giriş | Noktalar kalkarken yana ve yukarı savrulur. |
| Okuma | Alan yerleşince seyrek ve sakin durur. |
| Çıkış | Yeni düzen aynı yönden gelerek tamamlanır. |

**Uygulama:** `lib/seams.mjs` içindeki `travel('drift', …)` yolunu `pairActors` ve `handoffRadius` ile kullan; ayrıntılar [geçiş rehberinde](../seam-choreography.md).

**Çeşitlendirme:** Ters yön, daha kısa yükseliş. Komşu iki geçişte aynı yolu kullanma.

**Kaçın:** Savrulmayı metnin üzerinden geçirme.

**Kontrol:** Geçişten hemen önceki, ortadaki ve hemen sonraki kareyi yan yana al. Noktalar birden belirmemeli, kaybolmamalı veya ortada koyu bir leke oluşturmamalı. [Render kontrolünü](../render-and-review.md) uygula.
