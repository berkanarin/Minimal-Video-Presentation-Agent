# Sayısal vurgu ve cümle

`counter-accent-copy` · Tipografik anlatı · **Tasarım reçetesi**

**Ne zaman:** Doğrulanmış tek ölçüm.

| Evre | Koreografi |
| --- | --- |
| Giriş | Ana cümle kurulur; değer kısa yükselişle yerine gelir. |
| Okuma | Son değer birimiyle tam ve sabit görünür. |
| Çıkış | Ara değerler solar, sonuç son karede kalır. |

**Uygulama:** Toplamı parçaları kuruyorsa `lib/counters.mjs` içindeki `accumulate` işlevini kullan; ayrıntılar [counter rehberinde](../counters-and-response.md). [Hareket mühendisliği](../motion-engineering.md) ile aktörleri kur; [tipografi ve okuma zamanını](../art-direction.md) brief için ayarla.

**Çeşitlendirme:** Adların sayıya girip onu büyütmesi, aynı konunun iki ölçüsünün sırayla gelmesi, sayım yerine doğrudan kesin değer. Yerleşimi komşu sahneyle karşılaştır: aynı ağırlık merkezi ve giriş yönünü gerekçesiz tekrarlama. Kamerayı veya morphu mecburi geçişe dönüştürme.

**Kaçın:** Sayım animasyonundaki ara değerler gözlem değildir.

**Kontrol:** Giriş ortası, son yerleşme, tam okuma ve çıkış karesini al. Son değerleri kaynakla karşılaştır; normal hızda mesajın okunmasını ve yarı hızda temasları değerlendir. [Render kontrolünü](../render-and-review.md) uygula. Bu reçete brief için kodlanıp görsel olarak doğrulanmalıdır.
