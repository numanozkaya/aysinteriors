// Consultancy packages shown when the `packages` table is empty, plus the notes printed under the cards.
// Keep in sync with supabase/paketler.sql, which loads the same packages into the database.

export const FALLBACK_PACKAGES = [
  {
    id: 'p1', title: 'Temel Danışmanlık', price: '9.500 TL’den başlayan',
    slogan: 'Tek bir odayı yenilemek için yerleşim planı ve birlikte kullanabileceğiniz ürün önerileri.',
    features: [
      '1 online ihtiyaç görüşmesi',
      'Müşterinin ilettiği ölçülere göre 2D mobilya yerleşim planı',
      'Renk ve malzeme paletiyle konsept panosu',
      'Mobilya, aydınlatma, tekstil ve aksesuar önerileri',
      'Satın alma bağlantılarını içeren ürün listesi',
      '1 revizyon turu ve PDF teslim',
    ],
    featured: false, cta_text: 'Danışmanlık Talep Et',
  },
  {
    id: 'p2', title: 'Profesyonel Tasarım', price: '19.500 TL’den başlayan',
    slogan: 'Odanızın yerleşimini, renklerini ve malzemelerini karar vermeden önce 3D görsellerle görün.',
    features: [
      'Online ihtiyaç görüşmesi ve konsept tasarımı',
      'Ölçülü 2D mobilya yerleşim planı',
      'Renk, malzeme, mobilya ve aydınlatma seçimleri',
      'Onaylanan tasarım için 3 adet gerçekçi 3D görsel',
      'Ürün bağlantıları ve malzeme seçimlerini içeren PDF dosyası',
      '2 revizyon turu ve 1 online teslim görüşmesi',
    ],
    featured: true, cta_text: 'Tasarım Teklifi Al',
    note: 'Bu pakete uygulama çizimleri dahil değildir. Ustanızın veya ekibinizin kullanacağı teknik uygulama ve imalat çizimleri proje kapsamına göre ayrıca tekliflendirilir.',
  },
  {
    id: 'p3', title: 'Premium Anahtar Teslim', price: 'Projeye özel teklif',
    slogan: 'Keşif ve tasarımdan üretim, montaj ve son kontrollere kadar tüm süreci birlikte planlayalım.',
    features: [
      'Yerinde keşif, ölçü alımı ve ihtiyaç analizi',
      'Konsept tasarımı, 3D görseller ve uygulama çizimleri',
      'Malzeme seçimi, iş kalemleri, bütçe ve iş programı',
      'Teklifte belirlenen kalemlerde tedarik, özel üretim, uygulama ve montaj',
      'Uygulama ekiplerinin koordinasyonu ve saha takibi',
      'Son kontroller, varsa eksiklerin giderilmesi ve teslim',
    ],
    featured: false, cta_text: 'Keşif ve Teklif Talep Et',
  },
]

export const PACKAGE_NOTES = [
  'Başlangıç fiyatları tek oda içindir. Birden fazla oda, mutfak veya banyo, özel mobilya imalat çizimleri ve teknik uygulama paftaları ayrıca fiyatlandırılır.',
  'Premium Anahtar Teslim’de teslim takvimi, keşif ve proje kapsamı netleştikten sonra teklifte belirtilir. Sanal tur talebe bağlı sunulur; garanti ve teslim sonrası hizmetler teklif ve sözleşmede iş kalemlerine göre açıkça belirtilir.',
  'Revizyon: Her revizyon turunda geri bildirimlerinizi tek seferde alır ve seçilen tasarım doğrultusunda düzenlemeleri yaparız. Ek revizyonlar, yeni konsept talepleri ve onaylanan aşamaya dönülmesini gerektiren değişiklikler ayrıca fiyatlandırılır.',
]
