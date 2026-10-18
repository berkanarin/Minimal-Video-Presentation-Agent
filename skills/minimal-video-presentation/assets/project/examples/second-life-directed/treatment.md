# İkinci Hayat — yönetmenlik çalışması

Kurgusal veri korunur: 137 eşya = 61 onarım + 43 yeniden kullanım + 33 parça kaynağı. 1920×1080, 60 fps, 32 saniye, ft-motion, Charcoal Ink ve beyaz. Harfler veri parçacıkları olmaz.

## Konsept seçimi

| Yön | Görsel fikir | Karar |
| --- | --- | --- |
| Birikim ve sınıflandırma | Eşyalar düşer, üç kümeye ayrılır, sonuçlar okunur | Veriyi anlatır; tek başına önceki altı örnek hissini yeterince değiştirmez |
| Bir nesneyi izleme | Açılıştaki kırık kontur bir veri birimine dönüşür; parça kaynağı olarak seçilir | Anlatıyı gerçek birim kimliğiyle bağlar |
| Eksik şekil / tamamlanan şekil | Aynı yayın açılıştaki kopuşu, sonraki tamamlamanın hazırlığıdır | Seçilen ana omurga; bir nesneyi izleme ile birleştirildi |

Ana fikir: bitmiş görünen şeyin biçim değiştirerek değerini koruması. Görsel kural: kopuk kontur, verinin bir birimi, seçilen parça ve tamamlanan kontur aynı hikâyeyi taşır. Açılışın “Bitti. sandık.” ifadesi, kapanışta “Bitmedi.” ile cevaplanır.

Bu bir film metaforudur: 33 parça-kaynağı eşyanın kaç bileşen verdiğini veya bu bileşenlerin kaç onarım sağladığını ölçmez. Ekrandaki sayılar yalnız verilen üç kategoriyi temsil eder. Birim kimlikleri kurgusal modelin görsel kimlikleridir; gerçek bir eşya envanterinden gelmez. Birimden simgesel parçaya geçiş bir büyüklük grafiği değildir. Başka bir gerçek nesnenin ölçülmüş onarımını iddia etmez.

## Enerji ve okuma

| Aralık | Anlatı / enerji | Okuma | Resmin kendi başına yaptığı |
| --- | --- | --- | --- |
| 0–4 | Kırık şekil; erken hüküm | 1–2.5 | Parça ayrılır, kontur tek birime küçülür |
| 4–9 | Fiziksel birikim ve ölçek | 5–7.25 | 137 birim temas eder; aynı kimlikler kümelere gider |
| 9–15 | Bir kez açık veri kanıtı | 10.4–13.2 | Parça-kaynağı grubundaki gerçek birim seçilir; seçici detay açılır |
| 15–19 | Yeni kullanımın hazırlığı | 16.3–18.4 | Seçili birim temsili kavis parçasına dönüşür |
| 19–25 | Temas, tamamlama, en büyük görsel açılım | 22.7–24.65 | Eksik yay tamamlanır; içinden koyu sahne açılır |
| 25–32 | Başlangıcın cevabı ve gerçek toplamlar | 27.25–31.9 | Tam kontur yeniden konumlanır; çok küçük ölçekte devam eden açılım okunmaya eşlik eder |

## Devamlılık ve ses

İlk konturun son pozu ve fiziğin ilk seçili birimi aynı konumdadır. Kümelerin kimlikleri korunur; makro ayrıntı gerçek `parts-0` birimini taşır. Makronun son noktasıyla parça sahnesinin ilk noktası ortaktır. Tamamlanan kontur ve kapanış aynı `targetAt()` fonksiyonunu kullanır.

Temas sesi `patchAt()` konum, açı ve ölçek hatasından hesaplanan varış karesine bağlıdır. Fizik sesleri de kayıtlı taban temaslarından gelir. Açılış ve tamamlanma aynı ses ailesini farklı ağırlıkla kullanır. Okuma aralıkları boyunca yeni büyük ses veya açığa çıkış eklenmez; fizik temasları düşük seviyede arka plan dokusudur.

## Yeniden üretim

Proje kökünden: `pnpm build:directed`, `pnpm sound:directed`, `pnpm review:directed`, `pnpm render:directed`. `pnpm preview:directed` yerel önizlemedir. Fontlar ortak `examples/presentation/fonts` dizininden yüklenir. Fizik ve ses `out/` altında yeniden üretilir.

Bu örnek üç pozitif kategori, toplam en fazla 200 birim ve üçüncü grupta en fazla 36 birim için yerleşim sınırına sahiptir. Değişen metin ve veride treatment, model, yerleşim ve okuma sürelerini birlikte gözden geçir. Otomatik bir kavram veya kalite puanı ürettiğini iddia etmez.
