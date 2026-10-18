# Minimal Video Presentation Agent

**Verilerini nokta, çizgi ve tipografiyle anlat.**

ft-motion motorunu kullanan, kurulabilir bir agent skill. Veriyi okur, görsel anlatıyı planlar, uygun hareket dilini seçer ve düzenlenebilir bir projeden video üretir. Siyah-beyaz görsel dil; güçlü tipografi, açık veri karşılaştırmaları ve yerinde kullanılan organik hareketlerle çalışır.

![ft-motion ile üretilen 20 saniyelik veri sunumu](media/starter.gif)

*Başlangıç projesinden gerçek çıktı. 84 fikir ve üç çalışma alanı içeren kurgusal veri. GIF sessizdir; [MP4 örneğinde](media/demo.mp4) minimal ses vurguları bulunur.*

## İçinde ne var?

| Parça | İşlevi |
| --- | --- |
| **132 sahne reçetesi** | Anlatım amacı, veri uygunluğu, giriş–okuma–çıkış koreografisi, varyasyonlar ve tasarım riskleri |
| **Motion direction rehberi** | Ölçek, kompozisyon, tipografik hiyerarşi, ritim, geçiş ve kapanış kararları |
| **Hareket mühendisliği** | Zamanla deterministik animasyon, kimliği koruyan morph, esnek bölünme, temas, alanı koruyan birleşme, kamera ve çizgi davranışları |
| **Veri sözleşmesi** | Birim, toplam, payda, gerçek ilişki, eksik veri ve yanıltıcı görselleştirmeler için kontroller |
| **Çalışan başlangıç projesi** | ft-motion CLI/runtime, yerel Geist fontları, JSON verisi, hareketli tipografi, nokta grupları, karşılaştırma ve kapanış |
| **Üretim araçları** | Proje oluşturma, reçete arama, veri doğrulama, önizleme, kare alma, MP4 render ve isteğe bağlı ses |

**132 reçete bir tasarım ve uygulama havuzudur.** Her biri hazır çalıştırılabilir video şablonu değildir. Agent, brief için reçeteyi seçer, sahneyi kodlar ve gerçek render üzerinden değerlendirir. Paketle birlikte verilen çalışan örnek dört bölümlü, 20 saniyelik bir başlangıçtır.

## Nasıl çalışır?

1. **Veri → anlatı:** Asıl mesaj, sayılar, birimler ve kaynak belirlenir.
2. **Anlatı → storyboard:** Her sahnenin görsel kodlaması ve tam okunacağı aralık tasarlanır.
3. **Storyboard → koreografi:** Anlama uygun reçeteler seçilir; yerleşim, hareket ve geçişler çeşitlendirilir.
4. **Koreografi → ft-motion:** Zaman üzerinden hesaplanan Canvas sahneleri yazılır.
5. **Render → gözden geçirme:** Veri doğruluğu, tipografi, ritim, temaslar ve son kare kontrol edilir.

Sloganlar ve açıklamalar kendi metin blokları içinde hareket eder. Harfler ayrılıp birleşebilir; sonrasında tamamlanmış metin yeterince uzun tutulur. Veri noktaları kendi kimliklerini korur. Kamera ve morph, anlatımı desteklediği yerde kullanılır; her sahneye aynı geçiş uygulanmaz.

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

`pnpm sound` isteğe bağlıdır. Video, `examples/presentation/out/dots-and-lines.mp4` yoluna yazılır. Kaynak dosyaları, fontlar ve motor üretilen proje klasöründedir; depo kurulumuna bağlı değildir. Proje oluşturucu mevcut klasörün üzerine yazmaz.

Başlangıç örneği **2–6 kategori, negatif olmayan tam sayılar ve toplam 1–600 öğeyi** destekler. İlk iki görünümde bir nokta bir öğedir. Sonraki grafikte bir uç noktası bir kategoriyi temsil eder ve kesin değer etiketlenir. Büyük gruplar okunaklı bir nokta matrisine geçer. Kesirler, negatifler, zaman serileri veya daha büyük veriler için agent model ve sahneyi birlikte uyarlamalıdır; sessiz yuvarlama yapılmaz.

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
- Çarpışma ve bölünme dekoratif olabilir; nicel kullanımda sayı ve alan anlamı açık kalır.
- Hareketler mutlak zamandan hesaplanır; geri-ileri arama sonucu değiştirmez.
- Her sahne aynı yerleşime, yay eğrisine veya geçişe zorlanmaz.
- Kapanış, yeni bir gösteriden önce gerçek sonucu açıkça okutmaya ayrılır.

[Skill talimatları](skills/minimal-video-presentation/SKILL.md) · [Art direction](skills/minimal-video-presentation/references/art-direction.md) · [Veri sözleşmesi](skills/minimal-video-presentation/references/data-contract.md) · [Hareket mühendisliği](skills/minimal-video-presentation/references/motion-engineering.md) · [Render ve inceleme](skills/minimal-video-presentation/references/render-and-review.md)

## Kontroller ve katkı

```sh
pnpm --dir skills/minimal-video-presentation/assets/project install
pnpm lint
pnpm typecheck
pnpm test
pnpm --dir skills/minimal-video-presentation/assets/project smoke
```

Depo kontrolü reçete kimliklerini, dosya bağlantılarını ve JavaScript sözdizimini doğrular. Tip kontrolü veri doğrulayıcısını kapsar. Tarayıcı smoke testi altı veri kümesinde sınır durumlarını, kare sırasından bağımsızlığı ve konumların kadrajda kalmasını denetler; inceleme için 24 kare üretir. Görsel kalite ayrıca bu karelerde ve oynatılan videoda değerlendirilmelidir.

Yeni reçete eklerken anlamını, veri sınırlarını, üç hareket evresini ve riskini yaz. `references/catalog.json` ile ilgili reçete dosyasını ve katalog dizinini birlikte güncelle. Hazır çalışan bir sahne ekliyorsan gerçek render ve doğrulama kanıtı ekle; bir tasarım fikrini test edilmiş özellik gibi adlandırma.

## Lisans

Projenin özgün talimatları ve kodu [MIT](LICENSE) lisanslıdır. ft-motion ve fontların lisansları korunmuştur: [third-party notices](THIRD_PARTY_NOTICES.md).
