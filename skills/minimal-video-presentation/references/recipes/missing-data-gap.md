# Eksik verinin boşluğu

`missing-data-gap` · Veri odaklı sahne · **Tasarım reçetesi**

**Ne zaman:** Eksik tarih veya eksik ölçüm.

| Evre | Koreografi |
| --- | --- |
| Giriş | Mevcut noktalar gerçek konumlarında açılır; eksik yerde boşluk bırakılır. |
| Okuma | Eksik dönem kısa notla görünür kalır. |
| Çıkış | Seri boşluğu kapatmadan çözülür. |

**Uygulama:** [Hareket mühendisliği](../motion-engineering.md) ile aktörleri kur; [tipografi ve okuma zamanını](../art-direction.md) brief için ayarla.

**Çeşitlendirme:** Boş halka ve veri yok etiketi. Yerleşimi komşu sahneyle karşılaştır: aynı ağırlık merkezi ve giriş yönünü gerekçesiz tekrarlama. Kamerayı veya morphu mecburi geçişe dönüştürme.

**Kaçın:** Eksik değeri sıfır veya interpolasyon diye sessizce doldurma.

**Kontrol:** Giriş ortası, son yerleşme, tam okuma ve çıkış karesini al. Son değerleri kaynakla karşılaştır; normal hızda mesajın okunmasını ve yarı hızda temasları değerlendir. [Render kontrolünü](../render-and-review.md) uygula. Bu reçete brief için kodlanıp görsel olarak doğrulanmalıdır.
