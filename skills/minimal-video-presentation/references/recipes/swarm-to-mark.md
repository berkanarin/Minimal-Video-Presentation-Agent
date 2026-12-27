# Kalabalıktan işarete

`swarm-to-mark` · Kesintisiz geçiş · **Tasarım reçetesi**

**Ne zaman:** Bütün parçaların tek sonuç veya logo olduğu kapanış.

| Evre | Koreografi |
| --- | --- |
| Giriş | Alanın her yerindeki noktalar farklı anlarda kalkar. |
| Okuma | Eğik bir halka gibi bir tur döner. |
| Çıkış | Soldan sağa işaretin veya toplam sayının içine yerleşir. |

**Uygulama:** `latticeFill` işaretin içini tam sayıda noktayla doldurur, `swarm` uçuşu hesaplar; ayrıntılar [geçiş rehberinde](../seam-choreography.md).

**Çeşitlendirme:** Toplam sayı, tek sözcük, logo. Komşu iki geçişte aynı yolu kullanma.

**Kaçın:** Logoyu bozma: noktalar yerleşince özgün dosyayı göster.

**Kontrol:** Geçişten hemen önceki, ortadaki ve hemen sonraki kareyi yan yana al. Noktalar birden belirmemeli, kaybolmamalı veya ortada koyu bir leke oluşturmamalı. [Render kontrolünü](../render-and-review.md) uygula.
