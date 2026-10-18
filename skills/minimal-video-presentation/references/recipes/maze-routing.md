# Labirent içindeki yollar

`maze-routing` · Ağ ve ilişki · **Tasarım reçetesi**

**Ne zaman:** Engeller, alternatif rotalar veya süreç karmaşıklığı.

| Evre | Koreografi |
| --- | --- |
| Giriş | Sabit kısa çizgiler kurulur; noktalar ayrı rotalara girer. |
| Okuma | Seçilen rota ve sonuç etiketlenir. |
| Çıkış | Çizgiler parçalar halinde çözülür. |

**Uygulama:** [Hareket mühendisliği](../motion-engineering.md) ile aktörleri kur; [tipografi ve okuma zamanını](../art-direction.md) brief için ayarla.

**Çeşitlendirme:** Azaltılmış iki rota, üstten görülen koridor. Yerleşimi komşu sahneyle karşılaştır: aynı ağırlık merkezi ve giriş yönünü gerekçesiz tekrarlama. Kamerayı veya morphu mecburi geçişe dönüştürme.

**Kaçın:** Gerçek bağlantı yoksa süreç şeması iddiası kurma.

**Kontrol:** Giriş ortası, son yerleşme, tam okuma ve çıkış karesini al. Son değerleri kaynakla karşılaştır; normal hızda mesajın okunmasını ve yarı hızda temasları değerlendir. [Render kontrolünü](../render-and-review.md) uygula. Bu reçete brief için kodlanıp görsel olarak doğrulanmalıdır.
