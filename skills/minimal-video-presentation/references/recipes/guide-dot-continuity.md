# Filmi taşıyan öncü nokta

`guide-dot-continuity` · Kesintisiz geçiş · **Tasarım reçetesi**

**Ne zaman:** Çok bölümlü ve her bölümü farklı şekilli film.

| Evre | Koreografi |
| --- | --- |
| Giriş | Öncü nokta ilk karede tek başına görünür. |
| Okuma | Her sahnede şeklin bir parçası olur, metne girmez. |
| Çıkış | Sahne değişirken kesilmeden sonraki şekle uçar. |

**Uygulama:** `examples/continuous-take/motion.js` içindeki `guide` tek konum işlevidir; her şekil kendi `guide(u)` değerini verir; ayrıntılar [geçiş rehberinde](../seam-choreography.md).

**Çeşitlendirme:** Saat ibresinin ucu, dalganın tepesi, halkanın gezgini; zirvede noktanın büyüyüp yeni zemin olması (`dive`). Komşu iki geçişte aynı yolu kullanma.

**Kaçın:** Yolun ucunda ışınlanma; uçta geri dönmeli.

**Kontrol:** Geçişten hemen önceki, ortadaki ve hemen sonraki kareyi yan yana al. Noktalar birden belirmemeli, kaybolmamalı veya ortada koyu bir leke oluşturmamalı. [Render kontrolünü](../render-and-review.md) uygula.
