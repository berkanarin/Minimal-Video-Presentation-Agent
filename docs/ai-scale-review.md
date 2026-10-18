# Ölçek değişti — counter ve hareket revizyonu

[Sesli film](../media/ai-scale.mp4) · [GIF](../media/ai-scale.gif) · [Kaynak veri](../skills/minimal-video-presentation/assets/project/examples/ai-scale/data.json) · [Düzenlenebilir sahne](../skills/minimal-video-presentation/assets/project/examples/ai-scale/scene.js)

İlk sürümde veriler doğruydu; ancak nokta alanının silinip yeni bir yerleşimde tekrar belirmesi ve sabit sayılar, ayrı slayt hissi yaratıyordu. Revizyonda aynı şematik nokta aktörleri ölçümden sıkışmaya, ardından karşılaştırma çizgisine taşınır. Yatay ve dikey kuvvetler farklı zamanlarda uygulanır; gecikmeli satırlar ve kısa esneme, tekdüze ölçek küçültmenin yerini alır. Harfler kendi metin bloklarında tepki verir. Sahne sayacı kaldırılmıştır.

540, %60, 3,8 ve 142,1× değerlerinin ilk ana gösterimleri counter ile kurulur. Sıkışma sayısı nokta alanlarından, oran sayısı karşılaştırma çizgisinin ortak değerinden hesaplanır. Tarihler ve kapanış özeti tekrar saydırılmaz. Tam değerlerin ardından okuma payı bırakılır; [plan](../skills/minimal-video-presentation/assets/project/examples/ai-scale/revision.md) süreleri açıklar.

Veri, Stanford HAI AI Index 2025’in 2022–2024 dönemine ait MMLU >%60 eşiği karşılaştırmasıdır. Genel zekâ veya bütün görevlerde eşit performans anlamına gelmez. Nokta sayısı şematiktir; 540 aktör, gerçek parametrelerin tek tek sayımı değildir. Sıkışma yazılmış bir koreografidir, parçacık çarpışma simülasyonu değildir.

Yaratıcı karar: bu sürüm, aynı nesnenin devamlılığı ve aşamalı kuvvet/tepki sayesinde önceki sürümden daha akıcı ve vurucudur. Counter’ların ardından gelen sakin aralıklar okunabilirliği korur. Bu bir tasarım değerlendirmesidir; otomatik kalite puanı veya izleyici araştırması değildir.

Yeniden kullanım kuralı: farklı veri için matris ve basınç çerçevesini kopyalamak yerine verinin fiilini seç. Akışta kapı ve varış, sıralamada ayıklama, kapasitede sınır tepkisi, belirsizlikte aralık daha uygun olabilir. Rehber ve counter yardımcısı bu seçimi destekler; altı sahnelik kurgu zorunlu değildir.

Doğrulama: skill yapısı, depo lint ve tip kontrolü geçti. 18 test; geçersiz veri, counter uçları, artan/azalan ve işaretli değerler, farklı büyüklüklerde alan ilişkisi ve ortak aktör devamlılığını kapsar. [Tarayıcı kontrol kaydı](ai-scale-checks.json) 34 kare, 12 geri-ileri arama, tamamlanan counter değerleri ve metin sınırlarını içerir.

Paket yeni bir klasörde frozen lockfile ile kuruldu; veri ve ses yeniden üretildi, tarayıcı kontrolleri çalıştırıldı ve MP4 yeniden render edildi. Kodlanmış dosyanın tamamı hatasız çözüldü; 33 saniye, 1920×1080, 60 fps H.264 ve 48 kHz stereo AAC doğrulandı. GIF 800×450, 396 kare ve 33 saniyedir. Yeniden üretilen MP4, bu revizyonun önceki teslimiyle aynı SHA-256 değerini verdi: `c9f03c615ffd02f936fd2665ef82984ddbfdd701ca10d38c387dbfed74ede666`.
