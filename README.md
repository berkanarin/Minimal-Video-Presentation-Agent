# Minimal Video Presentation Agent

**Verilerini nokta, çizgi ve tipografiyle anlat.**

ft-motion motorunu kullanan, kurulabilir bir agent skill. Veriyi okur; film fikrini, enerji akışını ve görsel devamlılığı kurar. Uygun hareket dilini seçip düzenlenebilir bir projeden video üretir. Siyah-beyaz görsel dil; güçlü tipografi, açık veri karşılaştırmaları ve yerinde kullanılan organik hareketlerle çalışır.

![Ölçek değişti: counter, iki eksenli sıkışma ve çizgiye açılan nokta alanı](media/ai-scale.gif)

*Ölçek değişti: 33 saniye, 1080p/60 fps. Noktalar aynı kompozisyonda taşınır, iki eksende sıkışır ve karşılaştırma çizgisine açılır. Sayılar counter olarak gelir; tipografi basınca tepki verir. GIF sessizdir; [sesli MP4](media/ai-scale.mp4), [kaynak veri](skills/minimal-video-presentation/assets/project/examples/ai-scale/data.json) ve [uygulama değerlendirmesi](docs/ai-scale-review.md) incelenebilir.*

Veri, [Stanford AI Index 2025](https://hai.stanford.edu/ai-index/2025-ai-index-report/technical-performance) içindeki tarihsel karşılaştırmadır: MMLU’da %60’ı aşan en küçük modelin boyutu, 2022’de 540 milyar parametreden 2024’te 3,8 milyara iner. Filmdeki 142,1× oranı bu iki değerden hesaplanır. Bu, genel zekâ veya bütün görevlerde eşit başarı iddiası değildir.

## İçinde ne var?

| Parça | İşlevi |
| --- | --- |
| **142 sahne reçetesi** | Anlatım amacı, veri uygunluğu, giriş–okuma–çıkış koreografisi, varyasyonlar ve tasarım riskleri |
| **Yönetmenlik katmanı** | Konunun izleyici için yorumlanması, merak uyandıran açılış, zirve ve olumlu kapanış; üç konseptin değerlendirilmesi, seçilen görsel fikir, enerji akışı, görüntü–metin sırası ve açılışa cevap veren kapanış |
| **Devamlılık ve ortak zamanlama** | Aynı nesnenin pozunu taşıyan geçişler, konum/hız kontrolü ve hareketten hesaplanan ses anları |
| **Kesintisiz geçiş motoru** | Bir sahnenin noktalarını sonraki sahneye taşıyan 10 yol, farklı sayılar arasında mürekkebi koruyan devir, öncü noktanın içine dalarak zemin değiştirme, birçok yerden yanan alan ve kalabalıktan sonuca kapanış |
| **Hareket mühendisliği** | Zamanla deterministik animasyon, kimliği koruyan morph, esnek bölünme, temas, alanı koruyan birleşme, kamera ve çizgi davranışları |
| **Counter ve tepki dili** | İlk ana sayı girişinde counter, parçalarının adlarıyla büyüyen toplam, geometriyle ortak değer, kuvvete tepki veren tipografi ve veriye göre değişen hareket evreleri |
| **Veri sözleşmesi** | Birim, toplam, payda, gerçek ilişki, eksik veri ve yanıltıcı görselleştirmeler için kontroller |
| **Çalışan başlangıç projesi** | ft-motion CLI/runtime, yerel Geist fontları, JSON verisi, hareketli tipografi, nokta grupları, karşılaştırma ve kapanış |
| **Üretim araçları** | Proje oluşturma, reçete arama, veri doğrulama, önizleme, kare alma, paralel MP4 render, 720p telefon kopyası, müziği vuruşu bozmadan film süresine oturtma ve isteğe bağlı ses |

**142 reçete bir tasarım ve uygulama havuzudur.** Her biri hazır çalıştırılabilir video şablonu değildir. Agent, brief için reçeteyi seçer, sahneyi kodlar ve gerçek render üzerinden değerlendirir. Paket; 20 saniyelik başlangıç, 27 saniyelik Kesintisiz Akış, 32 saniyelik Bir Sayfa Açtın, 32 saniyelik İkinci Hayat ve 33 saniyelik Ölçek Değişti örneklerini içerir. Veri, treatment, hareket, ses ve kontrol kodları düzenlenebilir.

## Nasıl çalışır?

1. **Veri → anlatı:** Asıl mesaj, sayılar, birimler ve kaynak belirlenir.
2. **Anlatı → konsept:** Kısa alternatifler değerlendirilir; filmin taşıdığı görsel fikir ve dönüşüm seçilir.
3. **Konsept → treatment:** Enerji akışı, kanıt, sessiz görüntü anları, tam okuma aralıkları ve kapanış yazılır.
4. **Treatment → koreografi:** Anlama uygun reçeteler seçilir; yerleşim, hareket ve geçişler çeşitlendirilir.
5. **Koreografi → ft-motion:** Zaman üzerinden hesaplanan Canvas sahneleri yazılır.
6. **Render → gözden geçirme:** Veri doğruluğu, tipografi, ritim, temaslar ve son kare kontrol edilir.

Sloganlar ve açıklamalar kendi metin blokları içinde hareket eder. Harfler ayrılıp birleşebilir; sonrasında tamamlanmış metin yeterince uzun tutulur. Veri noktaları kendi kimliklerini korur. Kamera ve morph, anlatımı desteklediği yerde kullanılır; her sahneye aynı geçiş uygulanmaz.

Ana ölçümlerin ilk anlamlı görünümünde counter varsayılandır. Tarihler ve kimlikler sabit kalır; tamamlanan bir değer her sahnede yeniden sıfırdan sayılmaz. Sayı ve nicel hareket aynı değerden hesaplanır; okuma süresi son rakam yerleştikten sonra başlar. [Counter ve tepki rehberi](skills/minimal-video-presentation/references/counters-and-response.md), sıkışma dışında akış, kapasite, sınıflandırma ve belirsizlik için de seçim mantığı sunar. Her veri yeni bir konsept gerektirir; bu demodaki matris, basınç çerçevesi ve sahne sırası zorunlu değildir.

## Skill kurulumu

Önce depoyu indir:

```sh
git clone https://github.com/berkanarin/Minimal-Video-Presentation-Agent.git
cd Minimal-Video-Presentation-Agent
```

Codex için `skills/minimal-video-presentation` klasörünü kişisel skills dizinine kopyala.

**Windows / PowerShell:**

```powershell
$skillRoot = Join-Path $env:USERPROFILE '.codex/skills'
New-Item -ItemType Directory -Force -Path $skillRoot | Out-Null
Copy-Item -Recurse 'skills/minimal-video-presentation' $skillRoot
```

**macOS / Linux:**

```sh
mkdir -p ~/.codex/skills
cp -R skills/minimal-video-presentation ~/.codex/skills/
```

Skill'i yükleyen yeni bir oturumda `$minimal-video-presentation` ile çağır. Başka bir agent ortamında klasörün tamamını o ortamın `SKILL.md` destekleyen skills dizinine yerleştir; dosya yolları skill klasörüne görelidir. Doğrulanan yerel üretim ortamı Windows, Node.js 22, pnpm ve Chrome'dur; diğer platformlar için tarayıcı yolları desteklenir, ayrıca platform testi yapılmalıdır.

## Baştan sona yönetilmiş örnek

![Bir sayfa açtın: tek nokta, çevresinde beliren kalabalık, dolan ay, sayıdan çıkan kitaplar, adlarla büyüyen toplam ve bütün gelen işaret](media/shared-year.gif)

*Bir mahalle kütüphanesinin yılı: 32 saniye, kurgusal veri. Film izleyiciye seslenir, merakla açılır, ortadan hemen sonra zirve yapar ve açılıştaki söze dönerek kapanır. [Sesli MP4](media/shared-year.mp4) ve [treatment](skills/minimal-video-presentation/assets/project/examples/shared-year/treatment.md).*

```sh
pnpm build:year
pnpm sound:year
pnpm review:year
pnpm render:year
```

## Agent'a örnek istek

```text
$minimal-video-presentation

Bir atölyede 84 fikir toplandı: Araştırma 23, Tasarım 34, Yazılım 27.
Bu verinin kurgusal olduğunu belirt.
20–25 saniyelik, beyaz zeminli, Charcoal Ink nokta ve çizgiler kullanan
bir sunum hazırla. Güçlü ağırlık ve boyut karşıtlığı olan tipografi kullan.
Yazılar kendi içinde hareket etsin; tamamlandıktan sonra rahatça okunsun.
Sahnelerin yerleşimleri ve hareketleri çeşitlensin.
Morph ve kamerayı yalnız anlatıya katkı sağladıkları yerde kullan.
Minimal ses efektleri ekle. Düzenlenebilir proje ve MP4 teslim et.
```

Kendi verini JSON, tablo veya metin olarak agent'a verebilirsin. Agent önce anlamı ve birimleri doğrular. Paketin doğrudan çalışan veri girişi JSON'dur; tablo/metin girdisini uygun modele dönüştürmek agent'ın işidir.

## Başlangıç projesini hemen çalıştır

Gereksinimler: **Node.js 20+, pnpm, Chrome/Chromium/Edge, FFmpeg ve FFprobe.** Harici üretim hesabı veya ücretli medya API'si gerekmez.

Depo kökünden:

```sh
node skills/minimal-video-presentation/scripts/create-project.mjs ../my-motion
cd ../my-motion
pnpm install
pnpm build
pnpm preview
```

`examples/presentation/data.json` dosyasını düzenle, ardından yeniden `pnpm build` çalıştır. Önizleme yerel tarayıcıda açılır. Tarayıcı bulunamazsa `CHROME_PATH` ortam değişkenini tarayıcının çalıştırılabilir dosyasına ayarla.

```sh
pnpm lint
pnpm typecheck
pnpm test
pnpm smoke
pnpm stills
pnpm sound
pnpm render
```

`pnpm sound` isteğe bağlıdır. Render birkaç tarayıcıyı aynı anda çalıştırır (`--jobs N` ile değişir). Video ve telefon kopyası, `examples/presentation/out/dots-and-lines.mp4` ve `dots-and-lines-phone.mp4` yollarına yazılır. Kaynak dosyaları, fontlar ve motor üretilen proje klasöründedir; depo kurulumuna bağlı değildir. Proje oluşturucu mevcut klasörün üzerine yazmaz.

Başlangıç örneği **2–6 kategori, negatif olmayan tam sayılar ve toplam 1–600 öğeyi** destekler. İlk iki görünümde bir nokta bir öğedir. Sonraki grafikte bir uç noktası bir kategoriyi temsil eder ve kesin değer etiketlenir. Büyük gruplar okunaklı bir nokta matrisine geçer. Kesirler, negatifler, zaman serileri veya daha büyük veriler için agent model ve sahneyi birlikte uyarlamalıdır; sessiz yuvarlama yapılmaz.

## Kesintisiz akış örneği

![Kesintisiz akış: aynı noktalar halka, ses dalgası, saat, küre ve sap grafiği olur; sonunda kendi toplamlarını yazar](media/continuous-take.gif)

*Bir atölyenin yılı: 27 saniye, kurgusal veri. Kesme yok; bir sahnenin noktaları sonraki sahnenin noktaları oluyor. Altı geçişin hiçbiri tekrar etmiyor. Kapanışta alan aynı anda birçok yerden yanıyor ve 1.188 nokta kendi toplamını yazıyor. [Sesli MP4](media/continuous-take.mp4) ve [geçiş rehberi](skills/minimal-video-presentation/references/seam-choreography.md).*

```sh
pnpm build:take
pnpm sound:take
pnpm review:take
pnpm render:take
```

Kendi filminde `lib/seams.mjs` tek başına kullanılabilir:

```js
import {pairActors, travel, handoffRadius, seedOf} from './lib/seams.mjs';

const pairs = pairActors(pointsA, pointsB);          // sayıları farklı olabilir
const [x, y] = travel('horizon', k, a, b, {seed: seedOf(i)}); // k: 0..1
const r = handoffRadius(ra, rb, k, pointsA.length, pointsB.length);
```

## Yönetilmiş örneği yeniden üret

![İkinci Hayat: kırık konturdan tamamlanan şekle yönetilmiş film](media/second-life-directed.gif)

*137 eşyanın 61 / 43 / 33 dağılımını anlatan 32 saniyelik kurgusal veri filmi. [Sesli MP4](media/second-life-directed.mp4), [önceki 44 saniyelik sürüm](media/second-life-before.mp4) ve [yönetmenlik kararı](docs/review-decision.md).*

Oluşturduğun proje klasöründen:

```sh
pnpm build:directed
pnpm sound:directed
pnpm review:directed
pnpm preview:directed
pnpm render:directed
```

Veri ve sahne `examples/second-life-directed/` içindedir. Treatment, neden bu konseptin seçildiğini ve hangi görüntünün nicel kanıt, hangisinin temsili anlatım olduğunu açıklar. Çıktı `examples/second-life-directed/out/second-life-directed.mp4` olur. Bu örnek üç pozitif kategori, toplam en fazla 200 birim ve üçüncü grupta en fazla 36 birim için sahnelenmiştir; başka veri veya metinde yerleşim ve okuma yeniden değerlendirilir.

| Önceki örnek | Yönetilmiş sürüm |
| --- | --- |
| 44 saniye; altı ayrı görselleştirme | 32 saniye; kırılma, seçim, tamamlama ve cevap |
| Dağılım farklı biçimlerde tekrar gösterilir | Dağılım bir kez açıkça okunur; sonuçta özetlenir |
| Benzer giriş–bekleme–çıkış ritmi | Fiziksel birikim, veri okuması, seçici detay ve tek belirgin görsel zirve |
| Ses zamanları ayrı yazılır | Temas sesi ekrandaki parçanın varışından hesaplanır |

Bu tablo yaratıcı değerlendirmedir. Teknik kontroller okunabilirlik sınırlarını, kimlikleri, geçiş toleranslarını ve render bütünlüğünü doğrular; otomatik bir estetik puanı değildir. [Önce/sonra kareleri](media/second-life-comparison.jpg) ve iki MP4 aynı kurgusal veriyi kullanır.

## Yapay zekâ demosunu yeniden üret

Oluşturduğun proje klasöründen:

```sh
pnpm build:ai
pnpm sound:ai
pnpm review:ai
pnpm preview:ai
pnpm render:ai
```

Çıktı `examples/ai-scale/out/ai-scale.mp4` olur. `data.json` kaynak ve birimleri, `motion.js` aynı noktaların ortak pozlarını ve sayıyla alan ilişkisini, `scene.js` odometer ve kompozisyonu, `timeline.js` ses olaylarını içerir. [Tasarım ve okuma planı](skills/minimal-video-presentation/assets/project/examples/ai-scale/revision.md) uygulamanın sınırlarını açıklar.

Bu örnek iki pozitif model boyutunu, milyar parametre birimini ve ortak test eşiğini doğrular; başlangıç örneğinin tam sayı kategori sözleşmesini genişletmez. Nokta sayısı şematiktir. Sıkışma counter’ı noktaların toplam alanını izler; oran counter’ı ile karşılaştırma çizgisi aynı zamandan hesaplanır. `lib/counters.mjs` artan/azalan değerler ve pozitif oranlar için tekrar kullanılabilir hesaplama sağlar. Örnekteki odometer yerleşimi pozitif sayılar içindir; negatif ölçümler için işaret ve hücre yerleşimi ayrıca uyarlanır.

## Hareket havuzunu keşfet

[Tüm reçeteler ve kullanım alanları](skills/minimal-video-presentation/references/catalog.md)

| Aile | Seçeneklerden bazıları |
| --- | --- |
| Tipografi | Sözcük kurulumu, ağırlık karşıtlığı, satır devri, metin şeridi, sayı silueti, sonuç kilidi |
| Çizgiler | Kavisli izler, basamaklar, kısa dürtüler, köşebentler, dalgalar, nokta uçlu raylar |
| Yörüngeler | Açık yaylar, eğik elipsler, uydular, boşluğu koruyan halkalar |
| Parçacıklar | Matris, alan, mozaik, birim grupları, ayıklama ve yoğunluk |
| Ağlar | Dallanma, merkez-kol ilişkisi, kavram grupları ve gerçek bağlantılar |
| Geometri | Çerçeveler, dengeler, paneller, katmanlar, ikiye ayrılan yüzeyler |
| Veri grafikleri | Gövde karşılaştırması, gerçek zaman serisi, aralıklar, kohortlar, sıralamalar, eşik ve eksik veri |
| Fizik | Esnek bölünme, düşüş, temas, yığın, sarkaç ve alanı koruyan birleşme |
| Mekân | Genel–ayrıntı, kontrollü kamera, çizgisel hacim, katmanlar ve coğrafi gösterimler |

```sh
node skills/minimal-video-presentation/scripts/catalog.mjs --family physics
node skills/minimal-video-presentation/scripts/catalog.mjs --query belirsizlik
node skills/minimal-video-presentation/scripts/catalog.mjs --id mass-balanced-merge
```

## Görsel çalışma örnekleri

Aynı nokta ve çizgi dili içinde farklı ağırlık merkezleri, tipografi oranları ve çizgi düzenleri kullanılabilir. Aşağıdakiler proje kapsamında üretilmiş görsel denemelerdir; reçete havuzunun tamamının render edilmiş olduğu anlamına gelmez.

| Noktalardan düzene | Yaylar ve tipografik sonuç |
| --- | --- |
| ![Noktaların farklı gruplara yerleştiği özgün animasyon](media/groups.gif) | ![Açık yörüngeler ve büyük tipografik sonuç](media/orbits.gif) |

## Kalite yaklaşımı

- Gerçek değer, birim, payda ve kategori bağı korunur.
- Tam okuma anı, son harf yerleştikten ve kamera durduktan sonra başlar.
- Counter son değer, işaret ve birime yerleştikten sonra okuma payı bırakılır; ara sayımlar tarihsel veri noktası olarak sunulmaz.
- Çarpışma ve bölünme dekoratif olabilir; nicel kullanımda sayı ve alan anlamı açık kalır.
- Hareketler mutlak zamandan hesaplanır; geri-ileri arama sonucu değiştirmez.
- Her sahne aynı yerleşime, yay eğrisine veya geçişe zorlanmaz.
- Kapanış, yeni bir gösteriden önce gerçek sonucu açıkça okutmaya ayrılır.

[Skill talimatları](skills/minimal-video-presentation/SKILL.md) · [Film yönetimi](skills/minimal-video-presentation/references/film-direction.md) · [Art direction](skills/minimal-video-presentation/references/art-direction.md) · [Kesintisiz geçiş](skills/minimal-video-presentation/references/seam-choreography.md) · [Counter ve tepki](skills/minimal-video-presentation/references/counters-and-response.md) · [Veri sözleşmesi](skills/minimal-video-presentation/references/data-contract.md) · [Hareket mühendisliği](skills/minimal-video-presentation/references/motion-engineering.md) · [Render ve inceleme](skills/minimal-video-presentation/references/render-and-review.md)

## Kontroller ve katkı

```sh
pnpm --dir skills/minimal-video-presentation/assets/project install
pnpm lint
pnpm typecheck
pnpm test
pnpm --dir skills/minimal-video-presentation/assets/project smoke
pnpm --dir skills/minimal-video-presentation/assets/project build:directed
pnpm --dir skills/minimal-video-presentation/assets/project review:directed
pnpm --dir skills/minimal-video-presentation/assets/project build:ai
pnpm --dir skills/minimal-video-presentation/assets/project review:ai
pnpm --dir skills/minimal-video-presentation/assets/project build:take
pnpm --dir skills/minimal-video-presentation/assets/project review:take
pnpm --dir skills/minimal-video-presentation/assets/project build:year
pnpm --dir skills/minimal-video-presentation/assets/project review:year
```

Depo kontrolü reçete kimliklerini, dosya bağlantılarını ve JavaScript sözdizimini doğrular. Tip kontrolü veri doğrulayıcılarını, counter yardımcısını ve AI hareket modüllerini kapsar. Counter testleri işaretli değerleri, kesirleri, artış/azalışı, uç değerleri ve geçersiz girdileri içerir. AI incelemesi alan–counter ve çizgi–oran ilişkilerini, 34 karede metin sınırlarını ve 12 geri-ileri aramayı kontrol eder. Tarayıcı smoke testi altı başlangıç veri kümesinde sınır durumlarını, kare sırasından bağımsızlığı ve konumların kadrajda kalmasını denetler; inceleme için 24 kare üretir. Görsel kalite ayrıca bu karelerde ve oynatılan videoda değerlendirilmelidir.

Kesintisiz akış kontrolü 27 karede metin sınırlarını ve 14 geri-ileri aramayı denetler; testleri yolların uçlarını, nokta sayılarını ve sahne sınırlarında sıçrama olmadığını doğrular.

Yönetilmiş örneğin kontrolü 35 kare, 12 geri-ileri arama ve iki konum/hız devamlılığı kontrolü içerir. İsteğe bağlı [video inceleme aracı](skills/minimal-video-presentation/scripts/audit-video.py) Python ve `opencv-python` ile kodlanmış videoda hareketsiz aralıkları ölçer. Normal üretim için Python gerekmez; bu ölçümler yaratıcı kararın yerine geçmez.

Yeni reçete eklerken anlamını, veri sınırlarını, üç hareket evresini ve riskini yaz. `references/catalog.json` ile ilgili reçete dosyasını ve katalog dizinini birlikte güncelle. Hazır çalışan bir sahne ekliyorsan gerçek render ve doğrulama kanıtı ekle; bir tasarım fikrini test edilmiş özellik gibi adlandırma.

## Yöntem kaynağı

Konsept geliştirme, metin–görüntü sırası ve sahneler arası momentum yaklaşımında [Cinetic](https://github.com/Leonxlnx/cinetic) kaynaklarından yararlanıldı. Yönetmenlik rehberi ve ft-motion uygulaması bu proje için yazıldı; Cinetic kurulumu veya farklı bir render motoru gerekmez.

## Lisans

Projenin özgün talimatları ve kodu [MIT](LICENSE) lisanslıdır. ft-motion ve fontların lisansları korunmuştur: [third-party notices](THIRD_PARTY_NOTICES.md).
