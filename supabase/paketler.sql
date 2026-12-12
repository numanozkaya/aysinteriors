-- Danışmanlık paketlerini veritabanına yükler; böylece admin panelde görünür ve düzenlenebilir.
-- Supabase Dashboard → SQL Editor'de bir kez çalıştırın. Tablodaki mevcut paketleri silip bu üçünü ekler.
-- İçerik lib/packages.ts ile aynıdır.

-- Paket kartında maddelerin altında gösterilen opsiyonel not alanı
alter table packages add column if not exists note text;

delete from packages;

insert into packages (title, slogan, price, features, featured, cta_text, theme, sort_order) values
(
  'Temel Danışmanlık',
  'Tek bir odayı yenilemek için yerleşim planı ve birlikte kullanabileceğiniz ürün önerileri.',
  '9.500 TL’den başlayan',
  array[
    '1 online ihtiyaç görüşmesi',
    'Müşterinin ilettiği ölçülere göre 2D mobilya yerleşim planı',
    'Renk ve malzeme paletiyle konsept panosu',
    'Mobilya, aydınlatma, tekstil ve aksesuar önerileri',
    'Satın alma bağlantılarını içeren ürün listesi',
    '1 revizyon turu ve PDF teslim'
  ],
  false, 'Danışmanlık Talep Et', 'standard', 1
),
(
  'Profesyonel Tasarım',
  'Odanızın yerleşimini, renklerini ve malzemelerini karar vermeden önce 3D görsellerle görün.',
  '19.500 TL’den başlayan',
  array[
    'Online ihtiyaç görüşmesi ve konsept tasarımı',
    'Ölçülü 2D mobilya yerleşim planı',
    'Renk, malzeme, mobilya ve aydınlatma seçimleri',
    'Onaylanan tasarım için 3 adet gerçekçi 3D görsel',
    'Ürün bağlantıları ve malzeme seçimlerini içeren PDF dosyası',
    '2 revizyon turu ve 1 online teslim görüşmesi'
  ],
  true, 'Tasarım Teklifi Al', 'standard', 2
),
(
  'Premium Anahtar Teslim',
  'Keşif ve tasarımdan üretim, montaj ve son kontrollere kadar tüm süreci birlikte planlayalım.',
  'Projeye özel teklif',
  array[
    'Yerinde keşif, ölçü alımı ve ihtiyaç analizi',
    'Konsept tasarımı, 3D görseller ve uygulama çizimleri',
    'Malzeme seçimi, iş kalemleri, bütçe ve iş programı',
    'Teklifte belirlenen kalemlerde tedarik, özel üretim, uygulama ve montaj',
    'Uygulama ekiplerinin koordinasyonu ve saha takibi',
    'Son kontroller, varsa eksiklerin giderilmesi ve teslim'
  ],
  false, 'Keşif ve Teklif Talep Et', 'standard', 3
);

update packages set note = 'Bu pakete uygulama çizimleri dahil değildir. Ustanızın veya ekibinizin kullanacağı teknik uygulama ve imalat çizimleri proje kapsamına göre ayrıca tekliflendirilir.'
where title = 'Profesyonel Tasarım';
