'use strict';

const vcsName = 'Grand Theft Auto: Vice City Stories';
const vcsMap = 'https://www.gta-maps.com/gta-vice-city-stories/vice-city/guides/100-completion';
const vcsChecklist = 'https://www.gtabase.com/articles/gta-vice-city-stories-100-completion-guide-checklist';
const vcsStages = [['Başlangıç','Starting out'],['İşletmeler açık','Businesses unlocked'],['Doğu adası açık','East island unlocked'],['Hikâye bitti','Story complete']];
const vcsTips = {
  336221:['Taksiye binip taksi görevini başlat. Yolculukları kısa ve aracı temiz tut. 50 yolcuya veya $5.000 kazanca ulaş.','Start Taxi Driver in a cab. Favor short fares and keep the car intact. Reach 50 fares or $5,000.'],
  336222:['Polis aracıyla Vigilante başlat. Görevli araçları köşeye sıkıştır. 15. seviyeye kadar devam et.','Start Vigilante in a police vehicle. Box target cars in and keep going through level 15.'],
  336223:['İtfaiye aracıyla başla. Aracı döndürmek yerine su akışını hedeflere sırayla gezdir. 15. seviyeyi bitir.','Use a fire truck. Sweep the water stream from target to target instead of turning the truck. Clear level 15.'],
  336224:['Ambulansla Paramedic aç. Hastaları kapasiteye göre kümeler hâlinde topla. Her alımda hızla uzaklaşmadan önce hastanın bindiğini doğrula. 15. seviyeyi tamamla.','Start Paramedic in an ambulance. Group pickups within its capacity and wait for patients to board before accelerating. Clear level 15.'],
  336225:['Doğu adasındaki sahilde Beach Patrol başlat. Oyun her dalganın görevini gösterir. 15. seviyeye kadar sürdür.','Start Beach Patrol on the east island beach. Follow the prompt for each event and clear level 15.'],
  336226:['Beach Patrol’da Lifeguard etkinliğini seç. Halka atışı için önce aracı su çizgisine paralel konumlandır. Aynı turda 10 seviye tamamla.','Select Lifeguard in Beach Patrol. Line up along the shore before throwing rings. Clear ten levels in one run.'],
  336227:['Air Ambulance helikopterini kullan. İniş işaretine yaklaşmadan hız kes ve işaretin üzerinde alçal. 15. seviyeyi bitir.','Use the Air Ambulance helicopter. Brake before landing markers and descend straight over them. Finish level 15.'],
  336228:['Fire Copter’da yangınların üzerinden yavaş geç, işareti ortala ve suyu bırak. 5. seviyeyi tamamla.','Fly slowly over fires in Fire Copter and center the marker before releasing water. Clear level five.'],
  336229:['Vice Sights’ta önce bir deneme turu yap. Kontrol noktalarına düz yaklaş ve sert dönüşlerden önce hız kes. 5. seviyeyi tamamla.','Scout the Vice Sights route first. Line up with checkpoints and slow down before sharp turns. Clear level five.'],
  336230:['Phil’in atış poligonunda ilk hedeflere yumuşak nişanla alış. Tur puanlarını kontrol ederek beş turu da bitir.','Practice smooth aim on the first targets at Phil’s range and finish all five rounds.'],
  336231:['Protection Racket işletmesi al. İçerideki işaretle işletme işlerini başlat ve kıyafet açılana kadar sürdür.','Acquire a Protection Racket site and use its job marker until the outfit unlocks.'],
  336232:['Loan Shark işletmesinde işler yap. Hedef aracı sağlam teslim etmeyi seç ve kıyafet bildirimini kontrol et.','Run Loan Shark jobs, deliver target vehicles intact where possible, and check for the outfit unlock.'],
  336233:['Prostitution işletmesinde görev zincirini ilerlet. Araç kullanırken koruduğun kişiyi geride bırakma.','Advance Prostitution jobs. Keep the person you are escorting with you when switching vehicles.'],
  336234:['Drugs işletmesi açıldığında ayrı kayıt al. Bu işletmenin işleriyle kıyafeti aç.','Keep a separate save when Drugs businesses become available and run their jobs to unlock the outfit.'],
  336235:['Son rakip bölgelerini almadan önce Smuggling işletmesini kur ve kıyafeti açacak işleri bitir.','Build a Smuggling business and finish its outfit jobs before taking the last rival sites.'],
  336236:['Son bölgeleri ele geçirmeden önce Robbery işletmesini kur ve kıyafeti açacak işleri bitir.','Build a Robbery business and finish its outfit jobs before taking the last rival sites.'],
  336237:['Altı işletme türüne erişimin ve kaçırılabilir iş başarımların tamamlanınca 30 bölgeyi ele geçir. Her ada için bölge listesini karşılaştır.','Finish missable business achievements and confirm access to all six businesses before taking all 30 sites. Check each island separately.'],
  336244:['PS2 haritasından adalara göre rota çiz. Her konumda Rampage’i tamamladıktan sonra işaretle. Toplam 35 adet var.','Use a PS2 map and work island by island. Mark each successfully completed Rampage. There are 35.'],
  336245:['Turismo yarışlarını açınca parkurları tek tek kaydet. Önce kazan, sonra süre başarımlarına dön.','Record Turismo routes as they open. Win each first, then return for time achievements.'],
  336246:['Jet Ski ile tüm sekiz Watersports parkurunu bitir. Şamandıralara erken dön ve son kontrol noktasını kaçırma.','Finish all eight Watersports routes on the Jet Ski. Set up turns early and watch for the final checkpoint.'],
  336247:['BMX denemelerinde tüm parkurları bitir. Kısa zıplamalarda bisikleti havada düz tut.','Finish all BMX courses. Keep the bike level during short jumps.'],
  336248:['Sanchez ile tüm parkurları bitir. Gevşek zeminde kontrollü gaz ve erken fren kullan.','Finish every Sanchez course. Use steady throttle and brake early on loose ground.'],
  336249:['Quad ile tüm parkurları bitir. Tekerlekler yerdeyken dön ve tepelere düz çık.','Finish every Quad course. Turn with the wheels grounded and climb hills straight on.'],
  336250:['Swinger’s Club’da önce güç göstergesini öğren. Sonraki denemelerde hedef merkezine yönel ve 900 puanı geç.','Learn the power meter at Swinger’s Club, then aim for the center of the target and reach 900 points.'],
  336251:['Crash! ve PS2’ye özel Rush! etkinliklerini ikisini de geç. Başlangıçta yoğun trafiğin olduğu yönü seç.','Clear both Crash! and PS2-exclusive Rush! Start toward clustered traffic.'],
  336252:['Checkpoint etkinliklerini PS2 listesinden adlarıyla takip et. İlk turu rotayı öğrenmek için kullan.','Check off every PS2 checkpoint event by name. Use the first attempt to learn the route.'],
  336253:['Impound panosundaki aracı getir ve teslim onayını bekle. Dört listeyi ayrı ayrı takip et. Toplam 32 araç.','Deliver the listed car and wait for confirmation. Track all four impound lists separately for 32 vehicles.'],
  336277:['İlgili hikâye görevlerinden sonra konser mekânına serbest dolaşımda dön. Bileti öde ve etkinliği başlat.','After the related story missions, return to the venue in free roam, pay admission, and start the concert.'],
  336371:['Cholo Victory öncesi ayrı kayıt al. Takipte Phil’in araca çok fazla hasar vermesine izin verme. Sabre’yi uygun bir araçla sıkıştırmak için bağlantıdaki adımları izle.','Save before Cholo Victory. Keep Phil from damaging the Sabre too much during the chase. Use the linked method to pin the car with a nearby vehicle.'],
  336278:['Home’s on the Range öncesi ayrı kayıt aç. İlk golf atışını hizalamadan önce başarma koşulunu oku ve ilk atış başarısız olursa kaydı yeniden yükle.','Keep a save before Home’s on the Range. Review the hole-in-one condition before lining up the first golf shot. Reload if that shot fails.'],
  336281:['Beach Patrol’da Paramedic etkinliğini seç. Sahilde sıradaki işarete doğrudan git, araçla insanlara yaklaşırken hız kes. Aralıksız 10 seviye tamamla.','Select Paramedic in Beach Patrol. Head straight to each marker and slow near pedestrians. Complete ten consecutive levels.'],
  337478:['Serbest dolaşımda görev açmadan altı yıldız al. Sağlık, zırh ve kaçış aracını önceden hazırla.','Reach six wanted stars in free roam, outside any mission. Prepare armor and an escape vehicle first.'],
  337479:['Toplam en az 1.000 atış gerekiyor. Yakın ve sabit hedeflerde tek tek ateş ederek ıskaları azalt, istatistikte %84’ü kontrol et.','Fire at least 1,000 rounds. Use controlled shots at close, stationary targets to limit misses and check for 84% accuracy.'],
  337480:['Uzun ve düz bir yol seç. Motosikletle düşük hızda ön tekeri kaldır, gaza kısa dokunuşlarla 30 saniye boyunca dengeyi koru.','Use a long straight road. Lift the front wheel at low speed and feather the throttle for 30 seconds.'],
  337481:['Vigilante başlat ve ateş etmeden hedef araçlara çarp. Beş işi tamamlayana kadar silah kullanma.','Start Vigilante and ram target cars. Avoid using weapons until five missions count.']
};

function vcsMethod(row) {
  const [id,,type,group,arg]=row;
  if (vcsTips[id]) return L(...vcsTips[id]);
  if (group==='story') return L(`Görev verenin işaretini takip edip “${arg}” görevini baştan sona bitir. Zorlanırsan göreve girmeden sağlık ve zırh al.`,`Follow the story marker and finish “${arg}” from start to finish. Stock up on health and armor before attempting it.`);
  if (group==='balloons') return L(`PS2 haritasından semt semt ilerle. Görüşü kapalı balonlara başka açıdan yaklaş ve her patlattığını işaretle. Hedef: ${arg}.`,`Clear one district at a time on a PS2 map. Change your angle for obstructed balloons and tick off each one. Target: ${arg}.`);
  if (group==='jumps') return L(`PS2 atlayış haritasını kullan. Rampaya düz yaklaş ve başarılı iniş bildirimini bekle. Hedef: ${arg}.`,`Use the PS2 jump map, approach ramps straight and wait for the successful landing notification. Target: ${arg}.`);
  if (group==='eggs') return L(`Bağlantıdaki konum açıklamasından ${arg} işaretini bul. Bölgeye girmeden, özellikle çatı veya iç mekân varsa yaklaşma yolunu kontrol et.`,`Find marker ${arg} using the linked location notes. Check the approach first, especially for rooftops and interiors.`);
  if (group==='business') return L(`${arg[1]} işletmesinin işaretinden görev başlat. ${arg[0]} tamamlanana dek aynı iş kolunda kal. Son rakip bölgelerine geçmeden önce yedek kayıt tut.`,`Start jobs at the ${arg[1]} site marker and stay in that business until ${arg[0]} jobs count. Keep a save before the last rival sites.`);
  if (group==='range') return L(`Phil’in poligonunda ${arg[0]}. turda ${arg[1]} puanı hedefle. Hedefler çıkmadan nişangâhı ortala ve gereksiz atış yapma.`,`Score ${arg[1]} in round ${arg[0]} of Phil’s range. Center the reticle between targets and avoid wasted shots.`);
  if (group==='race') {
    const [name,secs]=arg, time=secs?`${Math.floor(secs/60)}:${String(secs%60).padStart(2,'0')}`:'';
    if (!secs) return L(`${name} etkinliğinde 3.000 $ hasara ulaş. Süreyi beklerken kaybetmemek için yakın araç gruplarına yönel.`,`Reach $3,000 of damage in ${name}. Target clusters of nearby vehicles early to conserve time.`);
    const tip = id>=336339&&id<=336350 ? L('Sanchez ile yokuş inişlerinde virajdan önce frenle.','Brake before downhill bends on the Sanchez.') :
      id>=336351&&id<=336358 ? L('BMX’te inişten hemen sonra pedala dön.','On the BMX, resume pedaling as soon as you land.') :
      id>=336359&&id<=336362 ? L('Quad ile keskin virajlara girmeden yavaşla.','On the Quad, slow down before tight bends.') :
      id>=336363&&id<=336370 ? L('Jet Ski ile şamandıraya çapraz değil düz yaklaş.','Line up straight with buoys on the Jet Ski.') :
      L('İlk denemede rotayı öğren, süre denemesinde viraja girmeden frenle ve çıkışta hızlan.','Scout the route first, then brake before bends and accelerate out on the timed run.');
    return `${name} · ${time}. ${tip}`;
  }
  if (group==='vehicle') {
    const [mission,model]=arg;
    if (id===336385) return L('Kill Phil öncesi ayrı kayıt al. Siyah limuzini bariyerlerden ve çatışmadan uzak tut, görev sonunda dayanıklılığı en az %95 olsun.','Save before Kill Phil. Keep the black limo clear of barriers and combat and finish with at least 95% durability.');
    if (id===336387) return L('In the Air Tonight öncesinde ayrı kayıt al. Altı korumalı siyah aracı ve dönüştürme sırasını bağlantıdan kontrol et, sonra görevi bitir.','Keep a save before In the Air Tonight. Check the linked six protected black cars and conversion order before finishing the mission.');
    if (id===336373) return L('Truck Stop öncesi ayrı kayıt al. Korunmuş Admiral’i elde et ve Got Protection? görevindeki dönüşüm için sakla. Yöntemi görevden önce bağlantıdan kontrol et.','Save before Truck Stop. Obtain the protected Admiral and retain it for conversion in Got Protection?. Review the linked method before the mission.');
    return L(`${mission || 'İlgili görev'} öncesi ayrı kayıt al. Hedef araç: ${model}. Araç koşulunu görevden önce bağlantıdan doğrula ve başardığında garaja götür.`,`Keep a separate save before ${mission || 'the mission'}. Target: ${model}. Check the linked vehicle setup before attempting it and garage the vehicle after success.`);
  }
  return '';
}

