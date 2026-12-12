-- Supabase Dashboard → SQL Editor'de çalıştırın.

-- 1) Admin yetkisi: panelden kayıt/yükleme yapılamıyorsa giriş yaptığınız hesap
--    admins tablosunda değildir. Önce hesapları ve yetkilerini görün:
select u.email, (a.user_id is not null) as admin_mi
from auth.users u left join admins a on a.user_id = u.id;

--    Admin olması gereken hesabı ekleyin (e-postayı yukarıdaki listeden yazın):
insert into admins (user_id)
select id from auth.users where email = 'BURAYA-ADMIN-EPOSTANIZ'
on conflict do nothing;

-- 2) Hakkımda sayfasındaki uzun biyografi
update profile set long_bio = $bio$Tasarım benim için yalnızca mekanları şekillendirmek değil; insanların yaşam biçimlerini, alışkanlıklarını ve duygularını anlayarak onlar için daha anlamlı alanlar oluşturmaktır.

İç mimarlık eğitimimi TOBB Ekonomi ve Teknoloji Üniversitesi İç Mimarlık ve Çevre Tasarımı Bölümü'nde tamamladım. Eğitim sürecim boyunca mekanın estetik değerinin yanında işlevselliğini, malzeme bilgisini, üretim tekniklerini ve kullanıcı deneyimini merkeze alan bir yaklaşım geliştirdim.

Profesyonel kariyerime Ankara Siteler'de faaliyet gösteren bir tasarım ve üretim firmasında başladım. Yaklaşık üç yıl boyunca tasarım, üretim ve uygulama süreçlerinin içerisinde yer aldım. Bu deneyim bana bir projenin yalnızca çizimlerden ibaret olmadığını; detay çözümleri, malzeme seçimleri, üretim teknikleri ve uygulama kalitesinin tasarımın ayrılmaz parçaları olduğunu öğretti.

Bugün tasarıma hem yaratıcı hem de teknik bir bakış açısıyla yaklaşabiliyorum. Bir mekanı tasarlarken yalnızca nasıl görüneceğini değil, üretim ve uygulama süreçlerini bir de orada yaşayanların yıllar boyunca kendilerini nasıl rahat hissedeceğini de düşünüyorum.

İyi tasarımın gösterişli olmak zorunda olmadığına inanıyorum. Doğru tasarlanmış bir mekan; sakin, zamansız ve kullanıcıyla uyum içerisinde hissettirir.

Benim yaklaşımım da tam olarak bunu hedefliyor: estetik ile işlevselliğin dengelendiği, uzun yıllar değerini koruyan ve içinde yaşayan insanlara iyi hissettiren mekanlar tasarlamak.$bio$
where id = 1;

-- 3) Ana sayfa "Hakkımızda" bölümünün 2. paragrafı
insert into site_settings (key, value) values ('about_text2',
  'Türkiye geneli ve uluslararası projelerde 8 yılı aşkın deneyimimizle, konut, ofis ve ticari mekanları yaşayan birer sanat eserine dönüştürüyoruz.')
on conflict (key) do update set value = excluded.value;
