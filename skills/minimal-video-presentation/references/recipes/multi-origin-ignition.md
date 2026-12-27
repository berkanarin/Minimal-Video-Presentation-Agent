# Birçok yerden yanan alan

`multi-origin-ignition` · Kesintisiz geçiş · **Tasarım reçetesi**

**Ne zaman:** Merkezi olmayan yaygınlık veya ortak katılım.

| Evre | Koreografi |
| --- | --- |
| Giriş | Alan sönük kurulur; uzak birkaç nokta aynı anda yanar. |
| Okuma | Yanan bölgeler büyüyüp birbirine değerek alanı doldurur. |
| Çıkış | Tam dolan alan tek nabız verir ve kalkar. |

**Uygulama:** `lib/seams.mjs` içindeki `litAt` ve `ripple` işlevlerini birden çok başlangıç yeriyle kullan; ayrıntılar [geçiş rehberinde](../seam-choreography.md).

**Çeşitlendirme:** Harita, ızgara, topluluk; her vuruşta farklı köşeler. Komşu iki geçişte aynı yolu kullanma.

**Kaçın:** Tek kaynak veya merkez izlenimi verme; seçilen yerler veri değilse söyle.

**Kontrol:** Geçişten hemen önceki, ortadaki ve hemen sonraki kareyi yan yana al. Noktalar birden belirmemeli, kaybolmamalı veya ortada koyu bir leke oluşturmamalı. [Render kontrolünü](../render-and-review.md) uygula.
