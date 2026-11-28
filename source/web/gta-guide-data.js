'use strict';

// Stages reflect confirmed unlocks. Later mission names stay out of the default view.
const gtaStages = {
  'GTA IV': ['Başlangıç / Broker', 'İlk arkadaşlıklar ve yan işler', 'Algonquin açıldı', 'Tüm adalar açık', 'Final öncesi', 'Hikâye bitti'],
  TLAD: ['Başlangıç', 'Motosiklet yarışları açık', 'Terry ve Clay desteği açık', 'Hikâye bitti'],
  TBoGT: ['Başlangıç / kulüpler', 'Drug Wars açık', 'BASE jumping açık', 'Hikâye bitti']
};
const gtaGuideEntries = `
Off The Boat|0|hikaye|İlk görevi baştan sona tamamla. Roman’ı arabayla işaretlenen eve götür.
Fed The Fish|0|hikaye|Roman ve Vlad’ın ana görev zincirine devam et. Bu başarım ilgili görev tamamlanınca kendiliğinden açılır.
Lowest Point|1|hikaye|Roman’ın erken hikâye zincirine devam et. Geçişten sonra oyun otomatik olarak başarımı verir.
Warm Coffee|0|yan|Michelle’i ara, sevdiği bir etkinlik seç ve zamanında eve bırak. Başarılı bir buluşmada içeri davet iste.
Wheelie Rider|0|yan|Düz ve uzun bir yol bul. Motosikletin önünü kaldırıp yaklaşık 152 metre boyunca yere indirmeden dengede tut.
One Percenter|0|hikaye|The Lost and Damned’i aç ve ilk hikâye görevini sonuna kadar tamamla.
One Man Army|0|yan|Henüz kapalı bir adaya geçtiğinde aranma seviyesi altıya çıkar. Bir metro tüneline sığın ve altı yıldız kesilmeden beş dakika dayan.
Driving Mr. Bellic|1|risk|Roman’ın Beğeni oranını en az %60’a çıkar ve Car Service telefonunu bekle. Hizmet geçici olarak kapalıysa telefon menüsü yeniden açılana kadar bekle. Final kararından önce ayrı bir kayıt tut.
Retail Therapy|1|yan|Shadow sonrasında Jacob’la düzenli buluş. Beğeni %75’e ulaştığında indirimli silah hizmetini açan aramayı bekle.
Pool Shark|0|yan|Bir arkadaşını bilardoya davet et. Beyaz topun çizgisini kullan, siyah topu kendi topların bittikten sonra sok ve tam oyunu kazan.
One Hundred And Eighty|0|yan|Tek turda üç oku da 20 diliminin ince iç üçlü halkasına at. Aynı turda 60 + 60 + 60 puan gerekir.
Gobble Gobble|0|yan|Bowlingde art arda üç strike yap. Sol kulvarda iki küçük adım sola gidip düz atışı tekrarlamak iyi bir başlangıç.
It’ll Cost Ya|2|yan|Sokak taksisine yolcu olarak bin, başka adada hedef seç ve yolculuğu atlamadan varışa kadar otur.
Walk Free|0|yan|Dört yıldızdayken hızlı bir araçla polislerin görüşünden çık. Tünel veya yan yolları kullan, arama çemberinden ayrıl ve yıldızların sönmesini bekle.
Finish Him|0|yan|Rakibin hamlesini son anda savuştur ve hemen karşı saldırı yap. Dört dakikada on başarılı karşılık ver.
Chain Reaction|2|yan|Oyunda on aracı birbirine yakın diz ve patlayıcıyla zincir başlat. İlk ve son araç patlaması arasına en fazla on saniye girmeli.
Rolled Over|0|yan|Havalimanındaki yükseltilerden birine aracın tek tarafıyla gir. Tek kazada beş tam yuvarlanma hedefle. Sayaç takılıyorsa düşük FPS ile dene.
Genetically Superior|2|yan|No. 1 sonrasında Brucie’yi ara ve sokak yarışları iste. Hikâyedeki yarış hariç 20 galibiyet gerekir. Aynı parkuru tekrar kazanabilirsin.
Courier Service|1|yan|Shadow tamamlandıktan sonra Jacob’ı ara ve İş seçeneğini kullan. On teslimatı bitir.
Order Fulfilled|1|yan|Brucie’nin ilk işlerinden sonra internet kafede araç siparişlerini kontrol et. E-postayı kabul et, aracı al ve East Hook garajına götür. On sipariş var.
Manhunt|3|yan|Durmuş bir polis aracının bilgisayarında Most Wanted listesini aç. Üç bölgenin her birinde on hedefi tamamla.
Cleaned The Mean Streets|0|yan|Polis aracının bilgisayarında View Current Crimes seç. Yakın olaylardan başlayıp toplam yirmi işi bitir.
Full Exploration|3|hikaye|Ana görevleri sürdür. Son ada açıldığında başarım otomatik gelir.
Impossible Trinity|3|hikaye|Algonquin’deki ana görev zincirine devam et. İlgili hikâye görevi bitince başarım açılır.
Gracefully Taken|4|hikaye|İleri aşamadaki ana görevleri sırayla tamamla. Başarım ilgili görev sonunda otomatik gelir.
That Special Someone|4|hikaye|Finale yaklaşırken ana görev zincirine devam et. İlgili görevin sonunda otomatik açılır.
Half Million|2|yan|Bakiyenin tek seferde 500.000 dolara ulaşması gerekiyor. Hikâye gelirlerini biriktir ve büyük alımları ertele.
Assassin’s Greed|3|yan|Alderney’de Truck Hustle sonrasındaki aramayı bekle. Haritadaki telefon noktasından dokuz sözleşmeyi al ve tamamla.
You Won!|5|hikaye|Ana hikâyenin final görevini bitir. İki final rotası da bu başarımı verir.
Liberty City Minute|0|risk|Ana hikâyeyi istatistiklerdeki toplam süre 30 saatin altındayken bitir. Yan işleri sona bırak ve taksiyi yalnız bu hedef için kullanırken yolculuğu atla. Süre aşılırsa eski kayıt veya yeni oyun gerekir.
That’s How We Roll!|2|yan|No. 1 sonrası Brucie ile vakit geçir. Beğeni %75 olunca helikopter servisini açan aramayı bekle.
Dial B For Bomb|3|yan|Three Leaf Clover sonrası Packie’nin arkadaşlık aramasını bekle. Beğeni %75’e çıkınca bomba hizmeti için aranırsın.
Liberty City (5)|3|yan|Aktif arkadaşlarının Beğeni değerlerini istatistiklerden izle ve hepsini aynı anda %90 üzerine çıkar. Romantik partnerler sayılmaz.
No More Strangers|4|yan|Haritada mavi kişi simgesiyle çıkan karşılaşmaların her karakterde en az ilkini tamamla. Kayıtta erişilebilir kişi listesi seçimlere göre değişebilir.
Sightseer|2|yan|Algonquin’de Higgins Helitours noktasına git. Beş farklı güzergâhı ayrı ayrı uç. Bir helikopter eksikse başka bir zamanda dön.
Under The Radar|3|yan|Helikopterle 14 uygun köprünün altından geç. İlk geçişten sonra haritayı hemen açıp kısa süre görünen kalan köprü işaretlerinden yararlan.
Dare Devil|3|toplama|Atlayış rotasını numara sırasıyla izle. Her seferinde başarılı iniş mesajını bekle ve numarayı işaretle. Bazı atlayışlar su aracından yapılır.
Endangered Species|3|toplama|Güvercinleri tek harita ve bölge sırasıyla takip et. Her kuşu hemen işaretle ve aralıklı kaydet. Bu hedef iki ek paketteki martıları kapsamaz.
King of QUB3D|0|yan|Aynı renkteki parçaları birleştir, sıkışınca özel hamle kullan ve 10.950 puanı geç. Sonucun kaydedilmesi için oyunu bitir.
Key To The City|5|toplama|Ana oyun %100 listesindeki hikâye, yan işler, dostluk etkinlikleri, mini oyunlar ve koleksiyonları tamamla. Oyunun Game Progress istatistiğini kontrol et.
The Lost Boy|2|hikaye|Johnny’nin ana görevlerine devam et. İlgili dönüm noktasında başarım otomatik gelir.
Easy Rider|3|hikaye|Johnny’nin hikâyesindeki son görevi tamamla.
Get Good Wood|1|yan|Liberty City Choppers sonrasında yarışlara katıl. Sopayla toplam 69 rakibi motordan düşür. Yarış galibiyeti gerekmez.
Full Chat|2|yan|Destek açıldıktan sonra uygun görevlere Terry ve Clay’i çağır. İkisini hayatta tutarak dayanıklılıklarını %100’e yükselt. Eksik kalırsa Gang Wars yap.
Diamonds Forever|2|hikaye|Luis’in ana hikâye görevlerini ilerlet. İlgili zincir bittiğinde başarım açılır.
Maestro|3|hikaye|Luis’in hikâyesindeki son görevi tamamla.
Four Play|1|yan|Swingers’da golf oyna. Bayrağa toplam dört kez isabet ettir. İsabetler art arda olmak zorunda değil.
Bear Fight|0|yan|LC Cage Fighters şampiyonasına gir. Altı turun 18 rakibini tek şampiyonada geç. Savuşturduktan sonra karşı saldırı yap.
Catch the Bus|0|yan|Hercules ve Maisonette 9’da ayrı ayrı Bus Stop grup dansına ulaş. Gösterilen ritim girdilerini sonuna kadar başarıyla tamamla.
Gone Down|2|yan|High Dive sonrası haritada beliren 15 BASE atlayışını bitir. Beşi hedefe, beşi araca, beşi helikopterden yapılır.
Adrenaline Junkie|2|yan|Helikopterle en yüksek irtifaya çık. Serbest düşüşü uzat, paraşütü yere yaklaşınca aç ve güvenli in.
Snow Queen|1|yan|Corner Kids sonrasında Drug Wars simgelerini takip et. Toplam 25 başarılı işi tamamla.
Past the Velvet Rope|3|toplama|Hikâye bitince telefondan görev tekrarı aç. Puanlanan 26 görevin her birinde en az %80 al. Ortalama puan yeterli olmaz.
Gold Star|3|toplama|Puanlanan 26 görevde bütün performans hedeflerini tamamla. Süre ve isabet gibi gerekleri ayrı tekrarlarda bitirebilirsin. Temiz denemeye baştan başla.
You Got The Message|3|yan|No. 1 ve Smackdown sonrası Stevie’nin SMS’lerini bekle. Her fotoğraftaki aracı bul ve garaja teslim et. Toplam 30 araç var.
`.trim().split('\n').map(line => {
  const [name, stage, kind, method] = line.split('|');
  return [norm(name), {stage: Number(stage), kind, method}];
});
const gtaGuideData = new Map(gtaGuideEntries);
