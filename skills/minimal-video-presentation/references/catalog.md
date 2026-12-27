# Sahne ve hareket havuzu

142 tasarım reçetesi. Bunlar seçme ve kodlama rehberidir; hazır çalışan 142 şablon iddiası değildir. Çalıştırılabilir örnek ayrı olarak `assets/project` içindedir.

Arama: `node scripts/catalog.mjs --family physics` veya `node scripts/catalog.mjs --query belirsizlik`. Tek reçete: `--id mass-balanced-merge`. Aşağıdaki linklerden yalnız brief ile ilgili olanları oku.

## Tipografik anlatı (26)

Harf ve sözcükler kendi metin kutusunda kalır. Tam okuma evresinde konum, ölçek, ağırlık ve satır kırılımı değişmez. Harfleri Array.from veya Intl.Segmenter ile böl; birleşik karakter ve Türkçe İ/ı/Ş/Ğ dizilerini dene. Font ağırlığını tween etmek yerine iki yüklenmiş ağırlığı kısa opaklık devriyle değiştir.

| Reçete | Uygun anlatı/veri |
| --- | --- |
| [Satırlar arasında vurgu devri](recipes/baseline-relay.md) | Birbiriyle bağlı iki kısa ifade |
| [Taban çizgisi imzası](recipes/baseline-signature.md) | Kurum adı veya kısa kapanış |
| [Sıkışıp açılan sözcük](recipes/compressed-wordline.md) | Kısa slogan ve önem vurgusu |
| [Sayısal vurgu ve cümle](recipes/counter-accent-copy.md) | Doğrulanmış tek ölçüm |
| [Gecikmeli tipografik yankı](recipes/delayed-echo-type.md) | Kısa duygusal veya kavramsal vurgu |
| [Diyagonal satır desteği](recipes/diagonal-caption.md) | Kısa anlatısal ara cümle |
| [Ayırıcılarla üçlü ifade](recipes/divider-triptych.md) | Üç paralel mesaj |
| [İki cümle arasındaki nokta](recipes/dot-between-phrases.md) | Bağlantı veya ara vurgu |
| [Noktalardan sayı](recipes/dot-numeral.md) | Gerçek toplam veya açıkça kurgusal ölçüm |
| [Nokta ile alt vurgu](recipes/dot-underline.md) | Tek kısa önerme |
| [Ağırlıkla kurulan madde grubu](recipes/feature-stair-type.md) | Kısa özellik listesi |
| [Çerçeveli son çağrı](recipes/framed-action.md) | Eylem veya karar cümlesi |
| [Çerçeveli madde listesi](recipes/framed-bullet-list.md) | Kısa maddeler veya gerçek bulgular |
| [Yatay rayda metin](recipes/horizontal-rail-copy.md) | Kısa slogan ve yatay yön duygusu |
| [Koyu şeritte ifade](recipes/ink-ribbon-type.md) | Kısa vurgu veya alıntı |
| [Paragrafın yeniden kurulması](recipes/paragraph-reflow.md) | Kısa açıklama veya iki anlatı sürümü |
| [Noktalama ile kapanış](recipes/punctuation-close.md) | Tek sonuç veya son vurgu |
| [Noktalardan soru](recipes/question-assembly.md) | Araştırma sorusu veya belirsizlik |
| [Sessiz büyük önerme](recipes/quiet-statement.md) | Kısa slogan, ölçüm içermeyen ana fikir |
| [Satır boyunca halka vurgusu](recipes/reading-ring.md) | Slogan içindeki tek anahtar sözcük |
| [Yansımalı ikili ifade](recipes/reflected-copy.md) | Gündüz-gece veya karşıt durumlar |
| [Ters tonlu önerme](recipes/reverse-statement.md) | Bir önceki fikrin karşılığı veya bölüm değişimi |
| [Metinler arasında uydu](recipes/satellite-copy.md) | Birbirini izleyen kısa açıklamalar |
| [Katmanlı editoryal kartlar](recipes/stacked-editorial-cards.md) | İki veya üç kısa alıntı |
| [Sonucu taşıyan kapanış](recipes/takeaway-lockup.md) | Doğrulanmış tek çıkarım |
| [Sözcük penceresi](recipes/word-window.md) | Uzun olmayan bir ana ifade |

## Çizgi koreografisi (18)

Çizgi uzunluğunu transform ile başlangıç pivotundan ölçekle. Eğriyi hareketli bir path parametresiyle yeniden çizmek yerine statik kısa segmentlerden kur; segmentleri opacity ile sırala. Nokta konumunu aynı eğrinin yay uzunluğu tablosundan örnekle; parametre t ile sabit hız varsayma. Okuma sırasında çizgiler metin kutusuna girmez.

| Reçete | Uygun anlatı/veri |
| --- | --- |
| [Yaydan köşebende](recipes/arc-to-bracket.md) | Bir fikrin ayrıntısını seçme |
| [Kısa kuyruklu döngü](recipes/comet-loop.md) | Süreklilik veya tekrar metaforu |
| [Köşeli çerçeve anlatısı](recipes/corner-caption-path.md) | Kısa cümleler veya iki adım |
| [Kesişen dalgalar](recipes/crossing-waves.md) | Çoklu nitel akış veya gerçek sinyaller |
| [Kıvrılan ince iz](recipes/curling-trail.md) | Keşif veya merak metaforu |
| [Yönlü çizgi patikası](recipes/directional-speed-lines.md) | Hız veya yön metaforu |
| [Noktalı destek şeridi](recipes/dotted-support-ribbon.md) | Rota veya modüler bağlantı metaforu |
| [Eğri üzerinde yolculuk](recipes/hill-traveler.md) | Nitel zorluk veya gerçek profil |
| [Çizgide kısa dürtü](recipes/impulse-on-line.md) | Bir olay veya vurgu |
| [Dışa açılan ışınlar](recipes/outward-rays.md) | Yayılım veya açılış vurgusu |
| [Yay üzerindeki sarkaç](recipes/pendulum-arc.md) | Karar, dönüş veya döngü metaforu |
| [Radyal kısa çizgiler](recipes/radial-ticks.md) | Vurgu veya kutlama |
| [Basamaklı anlatı](recipes/stepped-narrative.md) | Sıralı aşamalar |
| [Nokta uçlu anlatı rayları](recipes/three-rail-statements.md) | İki veya üç kısa madde |
| [İki kollu kavşak](recipes/two-arm-junction.md) | İki girdiden tek sonuca geçiş |
| [Düşey işaretler](recipes/vertical-marker-lines.md) | Kısa maddeler veya zaman damgaları |
| [Düşey çizgi spektrumu](recipes/vertical-spectrum.md) | Gerçek sinyal veya dekoratif ritim |
| [Düşey iz şeridi](recipes/vertical-track-ribbon.md) | Yönlü süreç veya geçiş metaforu |

## Yay ve yörünge (9)

Bir yay nesnesini statik geometri olarak hazırla; grup transformu veya sabit segmentlerin opaklığıyla aç. Uyduların pozisyonu mutlak zamandan hesaplanır. Etiketler yörüngeyle dönmez. Dönüş hızını okuma evresinde azalt veya durdur; farklı yarıçaplar kendiliğinden farklı önem anlamına gelmez.

| Reçete | Uygun anlatı/veri |
| --- | --- |
| [Çemberi izleyen nokta](recipes/circle-traveler.md) | Döngü veya tek süreç metaforu |
| [Nokta saat kadranı](recipes/dot-clock.md) | Gerçek süre veya döngüsel metafor |
| [Kesişen büyük yaylar](recipes/intersecting-arcs.md) | Ortak kavramın birden çok bakışı |
| [Geniş yörüngede başlıklar](recipes/labeled-wide-orbits.md) | Ana bileşenler ve destekler |
| [Katmanlı açık yaylar](recipes/layered-open-arcs.md) | Ana tema çevresindeki bileşenler |
| [Boşluğu koruyan yörünge](recipes/negative-space-orbit.md) | Başlık çevresinde nitel hareket |
| [Halka ile varış](recipes/ring-arrival.md) | Kimlik veya bir sürecin başlangıcı |
| [Metin çevresinde uydular](recipes/satellite-discourse.md) | Ana fikir ve destekleyiciler |
| [Eğik yörünge ailesi](recipes/tilted-orbits.md) | Nitel ilişki, sistem veya bileşenler |

## Parçacık düzenleri (15)

Ölçü taşıyan noktaların kalıcı kimliği, kategori bağı ve birimi vardır. Dekoratif noktaları veri modelinden ayrı tut. Konumları seed ile önceden belirle; draw içinde rastgelelik, spawn veya kareler arası biriken durum kullanma. Çok kalabalık veride temsil birimini açıkça tanımla; noktaları sessizce eksiltme.

| Reçete | Uygun anlatı/veri |
| --- | --- |
| [Derinliği az nokta alanı](recipes/ambient-dot-field.md) | Ölçü taşımayan atmosfer |
| [Kümeden tek biçime](recipes/cluster-to-square.md) | Nitel sadeleştirme veya özet |
| [Sıkışan daire bulutu](recipes/compressed-circle-cloud.md) | Kalabalık veya yoğunluk metaforu |
| [Daralan nokta yüzeyi](recipes/contracting-field.md) | Özetten odaklanmış ana fikre geçiş |
| [Sıçrayan nokta ritmi](recipes/dot-cadence.md) | Madde sayısı veya dekoratif vurgu |
| [Nokta dizisinde vurgu](recipes/dot-ellipsis.md) | Kısa bekleme veya sıralı nitel öğeler |
| [Kenardan alana dağılım](recipes/edge-to-field.md) | Gerçek birimler veya giriş metaforu |
| [Boşlukla odak](recipes/focus-vacancy.md) | Yoğun kompozisyonda tek mesaj |
| [Karışık parçacık çemberi](recipes/mixed-particle-ring.md) | Birliktelik veya çeşitlilik metaforu |
| [Kutuda parçacık dolumu](recipes/particle-container.md) | Sayılabilir birimler veya nitel doluluk |
| [Geometrik mozaik](recipes/particle-mosaic.md) | Nitel zenginlik veya bileşik yapı |
| [Parçacık dokunun katlanması](recipes/pixel-texture-fold.md) | İçgörü veya gizli bilgi metaforu |
| [Halka ve disk koreografisi](recipes/ring-dot-choreography.md) | Nitel çeşitlilik veya birliktelik |
| [Halka ızgarasında vurgu](recipes/ring-grid-accent.md) | Seçilmiş öğeler veya uygun birim matrisi |
| [Tekten sıraya](recipes/single-to-sequence.md) | Tekil öğeden bir topluluğa geçiş |

## Ağ ve ilişki (9)

Gerçek düğüm ve kenarları veri modelinden al; nitel metaforları öyle etiketle. Yerleşimi bir kez çöz ve dondur. Kenarları sabit kalınlıkta tut; ağırlıkları sayı veya açıklanmış eş birimlerle ver. Etiketleri çakışma çözümünden sonra sabit tut. Hareketin yakınlaştırdığı düğümler yeni ilişki oluşturmaz.

| Reçete | Uygun anlatı/veri |
| --- | --- |
| [Dallanan düşünce ağacı](recipes/branching-canopy.md) | Gerçek hiyerarşi veya aşamalı fikir açılımı |
| [Devre gibi dallanma](recipes/circuit-branches.md) | Gerçek yönlendirme veya teknik bağlantılar |
| [Etiketli kavram takımyıldızı](recipes/concept-constellation.md) | Eş düzey nitel kavramlar |
| [Varsayım ayracı](recipes/hypothesis-fork.md) | Senaryolar veya karar dalları |
| [Etiketli kabarcık alanı](recipes/labeled-bubble-field.md) | Eş düzey temalar |
| [Labirent içindeki yollar](recipes/maze-routing.md) | Engeller, alternatif rotalar veya süreç karmaşıklığı |
| [Esnek merkez ve kollar](recipes/radial-elastic-hub.md) | Nitel bir ekosistem veya bağlantı fikri |
| [İnce kollu ağ](recipes/spoke-network.md) | Merkezle gerçek ilişkiler |
| [Ağırlığı belirtilen köprü](recipes/weighted-bridge.md) | Gerçek kenar ağırlıkları |

## Geometrik sahne (19)

Kare, disk ve çokgenler statik aktör geometrileridir; değişenler translate, rotate, scale ve alpha olur. Pivotu bilinçli seç; tüm aktörlere aynı spring eğrisini verme. Dolu alanın veri kodladığı durumda ölçeği alan hesabından türet. Geometrik metaforu ölçüm olarak sunma.

| Reçete | Uygun anlatı/veri |
| --- | --- |
| [Çizgisel bakış](recipes/aperture-eye.md) | Odak, gözlem veya inceleme anlatısı |
| [Yay üzerinde kare](recipes/arc-balanced-square.md) | Denge veya kararlılık metaforu |
| [Dengelenen biçimler](recipes/balanced-shapes.md) | Nitel denge veya alternatifler |
| [Damalı yüzeyde yer değişimi](recipes/checkerboard-migration.md) | Alternatifler veya açıkça tanımlı kategori matrisi |
| [Bölmeli çerçeve](recipes/compartment-frame.md) | Modüler sistem veya gerçek hiyerarşik alanlar |
| [Nokta ve yarım disk](recipes/dot-and-half-disc.md) | İki yaklaşım veya hafif mizahi vurgu |
| [Parçalara açılan panel](recipes/fractured-panel.md) | Bölüm sonu veya karşıt fikir |
| [Birbirine geçen düzenek](recipes/meshing-gears.md) | Gerçek karşılıklı işlev veya işbirliği metaforu |
| [Çokgen diyafram](recipes/polygon-iris.md) | Odaklanmış açılış veya bölüm sonu |
| [Çokgenin çözülmesi](recipes/polygon-resolve.md) | Nitel dönüşüm veya bölüm vurgusu |
| [Üç karenin dönüşü](recipes/rotating-square-trio.md) | Üç nitel katkı |
| [İkiye ayrılan disk](recipes/separated-halves.md) | İkili karşıtlık veya iki bölüm |
| [İki biçim arasında diyalog](recipes/shape-dialogue.md) | İki yöntem veya görüş |
| [Kayan dikdörtgen bağlantısı](recipes/sliding-rect-link.md) | Araçlar arasında aktarım metaforu |
| [Dolu ve boş denge](recipes/solid-outline-balance.md) | İki nitel yaklaşım |
| [Üç parçalı denge](recipes/square-dot-square.md) | İki girdi ve bir aracı |
| [Basamaklı blok dizisi](recipes/stepped-blocks.md) | Sıralı aşamalar veya gerçek kategori büyüklükleri |
| [İnce kutu yığını](recipes/thin-box-stack.md) | Kısa aşama veya katmanlar |
| [Düşey panel açılımı](recipes/vertical-panel-open.md) | Bölüm özeti veya editoryal ara |

## Veri odaklı sahne (19)

Önce birim, payda, dönem, sıfır tabanı ve eksik değer politikası. Aynı ölçüm karşılaştırmasında ortak ölçek. Gerçek tarihler ve değerler konumları belirler. Açılışta yaklaşık ara konumlar olabilir; son okuma evresi tam veri olmalı. Hesaplanmış özetin yöntemini ve gerekiyorsa belirsizliğini yaz.

| Reçete | Uygun anlatı/veri |
| --- | --- |
| [Kohortların taşınması](recipes/cohort-migration.md) | Aynı kişilerin iki dönemdeki durumları |
| [Korunan akış](recipes/flow-conservation.md) | Girdi ve çıktı toplamları doğrulanmış akış |
| [Kılavuzlu değişim çizgisi](recipes/guided-growth-line.md) | Gerçek zaman serisi ve doğrulanmış yön |
| [Toplamı uzlaştırma](recipes/ledger-reconcile.md) | Alt kalemler, toplam ve varsa fark |
| [Eksilen birim akışı](recipes/loss-funnel-dots.md) | Aşamaları ve paydası bilinen dönüşüm |
| [Eksik verinin boşluğu](recipes/missing-data-gap.md) | Eksik tarih veya eksik ölçüm |
| [Aykırı değerin ayrılması](recipes/outlier-isolation.md) | Gerçek dağılım ve açık aykırılık ölçütü |
| [Eşlenmiş önce ve sonra](recipes/paired-before-after.md) | Aynı öğelerin iki ölçümü |
| [Yüzdelik konum izi](recipes/percentile-track.md) | Dağılım ve doğrulanmış yüzdelik |
| [Noktalı zaman çizgisi](recipes/point-line-series.md) | Zamana bağlı gerçek gözlemler |
| [Dağılımın özetlenmesi](recipes/quantile-fold.md) | Ham veri ve hesaplanmış çeyreklikler |
| [Aralıkların karşılaştırılması](recipes/range-comparison.md) | Her kategori için alt ve üst sınırlar |
| [Sıralamanın yer değiştirmesi](recipes/rank-reorder.md) | Aynı kategorilerin iki dönem sırası |
| [Döngüsel dönemler](recipes/seasonal-phase.md) | Aylık veya saatlik döngüsel gerçek gözlemler |
| [Sıfırdan iki yöne](recipes/signed-divergence.md) | Pozitif ve negatif gerçek değişimler |
| [Küçük çoklu ritimler](recipes/small-multiple-pulses.md) | Aynı ölçekte birden çok gerçek seri |
| [Nokta uçlu karşılaştırma](recipes/stem-comparison.md) | Ortak birimde kategori değerleri |
| [Eşik çizgisinin geçilmesi](recipes/threshold-crossing.md) | Gerçek eşik ve ölçüm |
| [Belirsizlik parantezi](recipes/uncertainty-bracket.md) | Tahmin, güven aralığı veya aralık değeri |

## Organik temas ve kütle (8)

Düşüşleri aynı anda başlatma; doğum zamanı, temas, yön ve sakinleşmeyi ayrıştır. Sabit dt ile önceden simüle et ve çıktı tablosunu t üzerinden örnekle. Çarpışmada penetrasyonu, tabanı, duvarları ve alan toplamını kontrol et. Değişken kare sırasına bağlı fizik çalıştırma. Kuvvetli sekme veri metnini sallamamalı.

| Reçete | Uygun anlatı/veri |
| --- | --- |
| [Esnek hücre ayrışması](recipes/elastic-cell-division.md) | Gerçek parça-bütün veya nitel çoğalma |
| [Esnek ipin sakinleşmesi](recipes/elastic-rope-settle.md) | Nitel temas veya yük aktarımı |
| [Düşme, temas ve birleşme](recipes/fall-collide-coalesce.md) | Birikim, gerçek birim sayıları veya birlik metaforu |
| [Düşen küçük kareler](recipes/falling-squares.md) | Birikim veya üretim metaforu |
| [Tanelerin ayıklanması](recipes/granular-sieve.md) | Gerçek kuralla seçilmiş öğeler |
| [Alanı koruyan birleşme](recipes/mass-balanced-merge.md) | Aynı birimdeki toplamsal değerler |
| [Organik merkez](recipes/organic-central-disc.md) | Nitel çekim veya ortak fikir |
| [Sarkaçta yumuşak devir](recipes/pendulum-handoff.md) | Bir aşamadan diğerine nitel aktarım |

## Mekânsal kompozisyon (9)

Kamerayı sadece bir ayrıntıyı anlamayı kolaylaştırdığında seç. Genel görünümü önce okut; yolculuk sırasında yeni önemli metin sokma. Kamera sabitlenince etiketleri okut. Dünya ve ekran düzlemini ayır; kameranın taşıdığı objelerle ekran başlıklarını iki kez dönüştürme. Dikey ve kare formatı yeniden kompoze et; yatayı kırpma.

| Reçete | Uygun anlatı/veri |
| --- | --- |
| [Dairesel coğrafya](recipes/bubble-geography.md) | Bölge bazlı gerçek büyüklükler |
| [Derinlikli nokta perdesi](recipes/depth-dot-curtain.md) | Atmosfer veya katmanlı topluluk |
| [Noktalı küre](recipes/dotted-globe.md) | Coğrafi kapsam veya küresel metafor |
| [Katlanan metin yüzeyleri](recipes/folded-type-cube.md) | Bir fikrin farklı yüzleri |
| [İki düzlemin ayrılması](recipes/paired-planes.md) | Önce ve sonra veya iki yaklaşım |
| [İçe açılan kutu](recipes/recessed-frame.md) | Detay, odak veya derinlik metaforu |
| [Sakin ayrıntı kamerası](recipes/soft-camera-detail.md) | Genel görünüm içindeki gerçek ayrıntı |
| [Genel ve ayrıntı birlikte](recipes/two-scale-context.md) | Büyük veri içinde seçilmiş alt küme |
| [Çizgisel kutu](recipes/wireframe-box.md) | Kapsam veya çok yönlü düşünce |

## Kesintisiz geçiş (10)

Bir sahnenin noktaları sonraki sahnenin noktaları olur; ekran boşalmaz ve kesme olmaz. Komşu geçişlerde farklı yol seç. Metin geçiş başlamadan çıkar, yeni şekil yerine oturunca girer. Yöntem ve kod: [geçiş rehberi](seam-choreography.md).

| Reçete | Uygun anlatı/veri |
| --- | --- |
| [Ufka çöküp açılan alan](recipes/collapse-to-horizon.md) | Birbirinden bağımsız iki ölçüm arasında kısa nefes |
| [Rüzgârla taşınan alan](recipes/drifting-lift.md) | Dar bir ayrıntıdan geniş alana geçiş |
| [Düşüp yeniden kurulan şekil](recipes/fall-and-rebuild.md) | Bitmiş bir fikirden büyüme veya üretim fikrine geçiş |
| [Filmi taşıyan öncü nokta](recipes/guide-dot-continuity.md) | Çok bölümlü ve her bölümü farklı şekilli film |
| [Öncü noktadan geçen kalabalık](recipes/guide-funnel.md) | Tek bir ana fikirden topluluğa veya tersine geçiş |
| [Birçok yerden yanan alan](recipes/multi-origin-ignition.md) | Merkezi olmayan yaygınlık veya ortak katılım |
| [Tam tur atan devir](recipes/spiral-handoff.md) | Dairesel iki şekil arasında devamlılık |
| [Kalabalıktan işarete](recipes/swarm-to-mark.md) | Bütün parçaların tek sonuç veya logo olduğu kapanış |
| [Simgeden çerçeveye](recipes/symbol-to-frame.md) | Konusu bir nesneyle anlatılabilen tek ana sayı |
| [Yazıya yer açan zemin](recipes/text-safe-ground.md) | Sade zeminde uzun okuma anları |
