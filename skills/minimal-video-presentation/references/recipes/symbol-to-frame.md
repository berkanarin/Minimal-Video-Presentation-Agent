# Simgeden çerçeveye

`symbol-to-frame` · Kesintisiz geçiş · **Tasarım reçetesi**

**Ne zaman:** Konusu bir nesneyle anlatılabilen tek ana sayı.

| Evre | Koreografi |
| --- | --- |
| Giriş | Noktalar önce konuyu anlatan simgeyi kurar. |
| Okuma | Simge açılıp sayının çevresinde çerçeve olur. |
| Çıkış | Çerçeve bir sonraki şekle dağılır. |

**Uygulama:** `examples/continuous-take/figures.js` içindeki `workshops` çalışan örnektir; ayrıntılar [geçiş rehberinde](../seam-choreography.md).

**Çeşitlendirme:** Kapsülün ayrılması, tabağın genişlemesi, kalkanın içinin boşalması. Komşu iki geçişte aynı yolu kullanma.

**Kaçın:** Sayı simge açılmadan gelirse ikisi de okunmaz.

**Kontrol:** Geçişten hemen önceki, ortadaki ve hemen sonraki kareyi yan yana al. Noktalar birden belirmemeli, kaybolmamalı veya ortada koyu bir leke oluşturmamalı. [Render kontrolünü](../render-and-review.md) uygula.
