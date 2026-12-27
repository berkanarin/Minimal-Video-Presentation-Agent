# Yazıya yer açan zemin

`text-safe-ground` · Kesintisiz geçiş · **Tasarım reçetesi**

**Ne zaman:** Sade zeminde uzun okuma anları.

| Evre | Koreografi |
| --- | --- |
| Giriş | Soluk nokta ızgarası yavaşça kayar. |
| Okuma | Metin kutusunun içinde hiç zemin noktası kalmaz. |
| Çıkış | Izgara yeni sahnede de sürer. |

**Uygulama:** `examples/continuous-take/scene.js` içindeki `ground` ve `readingBox` çalışan örnektir; ayrıntılar [geçiş rehberinde](../seam-choreography.md).

**Çeşitlendirme:** Yalnız öncü nokta çevresinde belirginleşen ızgara. Komşu iki geçişte aynı yolu kullanma.

**Kaçın:** Harfe yakın nokta Türkçe harflerde aksan gibi okunur.

**Kontrol:** Geçişten hemen önceki, ortadaki ve hemen sonraki kareyi yan yana al. Noktalar birden belirmemeli, kaybolmamalı veya ortada koyu bir leke oluşturmamalı. [Render kontrolünü](../render-and-review.md) uygula.
