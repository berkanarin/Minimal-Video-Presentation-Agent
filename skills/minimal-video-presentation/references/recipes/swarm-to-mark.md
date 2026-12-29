# Kalabalıktan işarete

`swarm-to-mark` · Kesintisiz geçiş · **Tasarım reçetesi**

**Ne zaman:** Bütün parçaların tek sonuç veya logo olduğu kapanış.

| Evre | Koreografi |
| --- | --- |
| Giriş | Alanın her yerindeki noktalar farklı anlarda kalkar. |
| Okuma | Eğik bir halka gibi bir tur döner. |
| Çıkış | Soldan sağa sözcüğün veya toplam sayının içine yerleşir; logoda ise ortada toplanıp bütün logonun çevresine açılır. |

**Uygulama:** `latticeFill` işaretin içini tam sayıda noktayla doldurur, `swarm` uçuşu hesaplar; ayrıntılar [geçiş rehberinde](../seam-choreography.md).

**Çeşitlendirme:** Toplam sayı, tek sözcük, bütün gelen logonun çevresinde açılan alan. Komşu iki geçişte aynı yolu kullanma.

**Kaçın:** Logoyu noktalardan veya parça parça kurma; özgün dosya tek seferde, bütün olarak gelir.

**Kontrol:** Geçişten hemen önceki, ortadaki ve hemen sonraki kareyi yan yana al. Noktalar birden belirmemeli, kaybolmamalı veya ortada koyu bir leke oluşturmamalı. [Render kontrolünü](../render-and-review.md) uygula.
