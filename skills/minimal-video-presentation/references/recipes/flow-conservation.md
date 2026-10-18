# Korunan akış

`flow-conservation` · Veri odaklı sahne · **Tasarım reçetesi**

**Ne zaman:** Girdi ve çıktı toplamları doğrulanmış akış.

| Evre | Koreografi |
| --- | --- |
| Giriş | Girdi birimleri ortak alana gelir. |
| Okuma | Çıkışlara kimlik koruyarak ayrılır; toplamlar aynı anda okunur. |
| Çıkış | Akış durur, denklik görünür kalır. |

**Uygulama:** [Hareket mühendisliği](../motion-engineering.md) ile aktörleri kur; [tipografi ve okuma zamanını](../art-direction.md) brief için ayarla.

**Çeşitlendirme:** İki girdiden üç çıktıya seyrek düzen. Yerleşimi komşu sahneyle karşılaştır: aynı ağırlık merkezi ve giriş yönünü gerekçesiz tekrarlama. Kamerayı veya morphu mecburi geçişe dönüştürme.

**Kaçın:** Toplamlar uyuşmuyorsa görünür kalan veya fark düğümü ekle.

**Kontrol:** Giriş ortası, son yerleşme, tam okuma ve çıkış karesini al. Son değerleri kaynakla karşılaştır; normal hızda mesajın okunmasını ve yarı hızda temasları değerlendir. [Render kontrolünü](../render-and-review.md) uygula. Bu reçete brief için kodlanıp görsel olarak doğrulanmalıdır.
