# Toplamı uzlaştırma

`ledger-reconcile` · Veri odaklı sahne · **Tasarım reçetesi**

**Ne zaman:** Alt kalemler, toplam ve varsa fark.

| Evre | Koreografi |
| --- | --- |
| Giriş | Alt gruplar karşılıklı konumlanır. |
| Okuma | Toplam ve fark ayrı etiketlerle aynı anda okunur. |
| Çıkış | Fark varsa görünür bir bölmede tutulur. |

**Uygulama:** [Hareket mühendisliği](../motion-engineering.md) ile aktörleri kur; [tipografi ve okuma zamanını](../art-direction.md) brief için ayarla.

**Çeşitlendirme:** Kalan birimler için açık rezerv alanı. Yerleşimi komşu sahneyle karşılaştır: aynı ağırlık merkezi ve giriş yönünü gerekçesiz tekrarlama. Kamerayı veya morphu mecburi geçişe dönüştürme.

**Kaçın:** Uyumsuz toplamı animasyonla örtme.

**Kontrol:** Giriş ortası, son yerleşme, tam okuma ve çıkış karesini al. Son değerleri kaynakla karşılaştır; normal hızda mesajın okunmasını ve yarı hızda temasları değerlendir. [Render kontrolünü](../render-and-review.md) uygula. Bu reçete brief için kodlanıp görsel olarak doğrulanmalıdır.
