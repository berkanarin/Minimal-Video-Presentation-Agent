# İkinci Hayat — yayın kararı

**Karar: yeni sürümü yayınla.** Yaratıcı değerlendirmem, aynı veriyi anlatan önceki örneğe göre daha bütünlüklü ve hatırlanabilir bir film olduğu yönünde. Bu, yazarın tasarım kararıdır; otomatik bir estetik puanı değildir.

## Kararın dayanağı

| Başlık | Önceki film | Yeni filmdeki karşılığı |
| --- | --- | --- |
| Fikir | Altı farklı veri sahnesinin gösterimi | Açılıştaki kırık kontur, seçilen parça ile tamamlanır |
| Ritim | Benzer uzunlukta giriş, bekleme ve çıkışlar | Birikim, veri okuması, seçici detay, beklenti, temas ve cevap |
| Devamlılık | Birkaç morph, bağımsız grafik bölümleri | Aynı görsel birim ve ortak poz fonksiyonlarıyla kurulan geçişler |
| Tipografi | Her sahnede açıklamayı taşıyan başlıklar | Kısa ifadeler, sayı ruloları, görüntüye bırakılan aralar; sağ üst ve alt kadraj vurguları |
| Sonuç | Sayısal özetle bitiş | “Bitti. sandık.” açılışına “Bitmedi.” cevabı; tam kontur ve gerçek toplamlar |
| Ses | Ayrı girilen zamanlar | Parçanın gerçek pozundan hesaplanan temas karesi ve kayıtlı fizik temasları |

Yeni kurgu 32 saniye, önceki 44 saniyedir. 137 = 61 + 43 + 33 korunur. Ana dağılım 10.4–13.2 saniye arasında tam okunur. Son özet 27.25 saniyeden filmin sonuna kadar tutulur. Veri okuması ile temsili parçanın başka bir şekli tamamlaması ayrı rollerdir.

İlk incelemede ayrıntıya geçişten sonra küçük noktanın fazla uzun yalnız kaldığı görüldü; sonraki ifadenin girişi öne alındı. Kompozisyon tekrarını azaltmak için parçanın sayısı sağ üste, sonuç ifadesi alt kadraja taşındı. Kapanış aynı görsel motifi tamamlanmış halde geri getirir.

## Teknik kanıt

- Yedi Node testi: veri doğrulama, zaman aralıkları, birim seçimi, ortak pozlar ve hareketten türetilen ses varışı.
- 35 kontrol karesi; metin sınırları ve 137 benzersiz görsel kimlik kontrolü.
- Bir ve altı alt kareyle toplam 12 geri-ileri zaman araması.
- İki geçişte konum ve hız toleransı kontrolü; ayrıntılı değerler [kontrol kaydında](directed-checks.json).
- Ayrı, temiz proje klasöründe kurulum; başlangıç projesi ve yönetilmiş örneğin build, lint, tip kontrolü, test ve tarayıcı kontrolleri.
- Kodlanmış H.264 video: 1920×1080, 60 fps, 32 saniye; AAC ses: 48 kHz stereo, 32 saniye.

[Piksel hareketi ölçümü](motion-comparison.json), iki kodlanmış videoyu aynı küçültme ve eşikle inceler. Yakın-durağan aralıklar tasarım hatasıyla aynı şey değildir. Özellikle son okuma aralığı bilinçli korunmuştur. Bu rapor ritimde nerelere bakılacağını gösterir; konsept veya “wow” etkisini ölçmez.

## Kapsam

Veriler kurgusaldır. Birim kimlikleri örnek modelin görsel kimlikleridir. Simgesel onarım, 33 eşyanın kaç parçaya dönüştüğüne veya bu parçaların kaç gerçek onarımı sağladığına dair yeni bir ölçüm iddiası taşımaz. Ses özgün sentez efektlerinden oluşur; dış medya, müzik veya seslendirme kullanılmaz.

[Önceki MP4](../media/second-life-before.mp4) · [Yeni MP4](../media/second-life-directed.mp4) · [Kronolojik kare özeti](../media/second-life-comparison.jpg) · [Treatment](../skills/minimal-video-presentation/assets/project/examples/second-life-directed/treatment.md)
