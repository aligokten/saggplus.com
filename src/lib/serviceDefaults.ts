/**
 * Hizmet sayfaları için hazır taslak metinler. Panelde "Sayfa metni" ya da
 * "Sık sorulan sorular" alanı boş bırakılan hizmette, adresi (slug) buradaki
 * bir anahtarla eşleşiyorsa bu taslak gösterilir. Panelden yazılan metin her
 * zaman önceliklidir. Biçim için bkz. serviceText.ts.
 */
type Draft = { detail: string; faq: string };

const REGION_FAQ = `S: Hangi bölgelerde hizmet veriyorsunuz?
C: Ofisimiz Milas'ta. Milas ve Bodrum başta olmak üzere Muğla genelinde hizmet veriyoruz.`;

export const SERVICE_DRAFTS: Record<string, Draft> = {
  "mimari-proje": {
    detail: `Bir yapının ilk eskizinden ruhsat dosyasına ve uygulama çizimlerine kadar mimari proje sürecinin tamamını ofisimizdeki mimar kadromuzla yürütüyoruz. Milas ve Bodrum'da konut, villa ve ticari yapılar için proje hazırlıyoruz.

## Neleri kapsar
- Arsanın imar durumuna ve ihtiyaç programına göre konsept tasarım
- Yapı ruhsatı için mimari proje
- Uygulama projeleri ve detay çizimleri
- Üç boyutlu görselleştirme

## Süreç nasıl ilerler
- İlk görüşme: arsanızı, ihtiyaçlarınızı ve bütçenizi konuşuruz
- Konsept: yerleşim ve kütle önerilerini birlikte değerlendiririz
- Ruhsat projesi: onayladığınız tasarım ruhsat dosyasına dönüşür
- Uygulama projesi: şantiyede kullanılacak çizimler hazırlanır`,
    faq: `S: Teklif almak için hangi bilgiler gerekli?
C: Arsanın tapu bilgisi, imar durumu ve nasıl bir yapı istediğinizi anlatan kısa bir ihtiyaç listesi yeterli. Eksik belgeler için yol gösteririz.

${REGION_FAQ}`,
  },
  "ic-mekan-tasarimi": {
    detail: `Konut, ofis ve ticari alanlar için işlevsel ve estetik iç mekanlar tasarlıyor, isterseniz uygulamasını da üstleniyoruz. Tasarım kararlarını mekanın kullanımına, ışığına ve bütçenize göre veriyoruz.

## Neleri kapsar
- Yerleşim planı ve mekan organizasyonu
- Malzeme, renk ve aydınlatma seçimi
- Özel üretim mobilya ve detay çizimleri
- Üç boyutlu görselleştirme
- Talep edilirse uygulama ve şantiye takibi

## Süreç nasıl ilerler
- Keşif ve ölçü alma
- Konsept ve yerleşim önerileri
- Malzeme seçimi ve görselleştirme
- Uygulama çizimleri ve, istenirse, uygulama`,
    faq: `S: Yalnızca tasarım hizmeti alabilir miyim?
C: Evet. Tasarımı teslim edip uygulamayı kendi ekibinizle yapabilir ya da uygulamayı da bize bırakabilirsiniz.

${REGION_FAQ}`,
  },
  "akustik-rapor": {
    detail: `Binaların Gürültüye Karşı Korunması Hakkında Yönetmelik kapsamında yapı ruhsatı aşamasında istenen akustik proje ve raporu hazırlıyoruz. Hizmeti Türkiye'nin her yerine online olarak sunuyoruz: proje dosyalarınızı bize iletmeniz yeterli, ofisimize gelmeniz gerekmez.

Duvar, döşeme ve cephe kesitlerinin ses yalıtımını hesaplıyor, yönetmelik sınır değerlerini sağlamayan kesitler için çözüm öneriyoruz.

## Neleri kapsar
- Ruhsat dosyası için akustik proje ve rapor
- Daireler arası duvar ve döşemelerde ses yalıtımı hesabı
- Dış cephe ses yalıtımı değerlendirmesi
- Yönetmeliği sağlamayan kesitler için malzeme ve katman önerisi
- Akustik konfor danışmanlığı

## Süreç nasıl ilerler
- Mimari projeyi ve yapı kesitlerini bize online iletirsiniz
- Hesapları yapar, sonuçları yönetmelik sınır değerleriyle karşılaştırırız
- Gerekli düzeltmeleri mimarla birlikte netleştiririz
- Raporu ruhsat dosyasına eklenecek biçimde size iletiriz`,
    faq: `S: Başka bir şehirdeyim, hizmet alabilir miyim?
C: Evet. Akustik rapor hizmetini Türkiye geneline online veriyoruz. Proje dosyalarınızı e-posta ya da WhatsApp ile iletmeniz yeterli.

S: Akustik rapor için hangi belgeler gerekli?
C: Mimari proje (plan, kesit, görünüş) ile duvar ve döşeme katmanlarının bilgisi yeterli. Eksik bilgi olursa sizinle birlikte tamamlarız.

S: Hesap sonuçları ölçüm yerine geçer mi?
C: Hayır. Hesaplar tasarım aşamasındaki tahminlerdir; yapı tamamlandıktan sonra yapılan saha ölçümünün yerine geçmez.`,
  },
  "ui-ux-design": {
    detail: `Web sitesi, mobil ve web uygulamaları için arayüz tasarlıyor ve geliştiriyoruz. Hizmeti Türkiye'nin her yerine online olarak sunuyoruz; görüşmeler ve teslimler uzaktan yürütülür.

Ruhsat360, Tadilat Bodrum ve SAGG Akustik Hesap gibi kendi dijital ürünlerimizi de aynı ekiple tasarlayıp geliştirdik.

## Neleri kapsar
- UI/UX tasarımı: kullanıcı akışları, ekran tasarımları ve prototip
- Kurumsal ve tanıtım amaçlı web sitesi tasarımı ve geliştirme
- Web ve mobil uygulama geliştirme
- Mevcut site ve uygulamalar için arayüz yenileme

## Süreç nasıl ilerler
- İhtiyaç görüşmesi: hedefi, kullanıcıyı ve kapsamı netleştiririz
- Tasarım: ekranları ve prototipi birlikte değerlendiririz
- Geliştirme: onaylanan tasarım çalışan ürüne dönüşür
- Yayın ve teslim`,
    faq: `S: Başka bir şehirdeyim, birlikte çalışabilir miyiz?
C: Evet. Bu hizmeti Türkiye geneline online veriyoruz; görüşmeleri ve teslimleri uzaktan yürütüyoruz.

S: Yalnızca tasarım ya da yalnızca geliştirme hizmeti alabilir miyim?
C: Evet. İhtiyacınıza göre yalnızca tasarım, yalnızca geliştirme ya da ikisini birlikte üstlenebiliriz.`,
  },
  "anahtar-teslim-insaat": {
    detail: `Projelendirmeden teslimata kadar inşaat sürecinin tamamını tek elden yönetiyoruz. Tasarımı yapan ekip uygulamayı da takip ettiği için proje ile şantiye arasında kopukluk olmuyor.

## Neleri kapsar
- Mimari proje ve ruhsat süreci
- Kaba inşaat ve ince işler
- Malzeme temini ve taşeron ekiplerin koordinasyonu
- Şantiye yönetimi ve iş programı takibi
- Teslim öncesi kontroller

## Süreç nasıl ilerler
- Arsa ve ihtiyaç üzerine ilk görüşme
- Proje, keşif ve teklif
- Sözleşme ve iş programı
- Uygulama ve düzenli bilgilendirme
- Anahtar teslimi`,
    faq: `S: Projem başka bir ofiste hazırlandı, uygulamayı siz yapar mısınız?
C: Evet. Mevcut projenizi inceleyip uygulama için teklif hazırlayabiliriz.

${REGION_FAQ}`,
  },
  tadilat: {
    detail: `Konut ve iş yerlerinde kapsamlı yenileme ve tadilat işlerini projelendirip uyguluyoruz. İşe başlamadan önce mevcut durumu yerinde inceliyor, yapılacakları ve maliyeti netleştiriyoruz.

## Neleri kapsar
- Mutfak ve banyo yenileme
- Zemin, duvar ve tavan kaplamaları
- Elektrik ve sıhhi tesisat yenileme
- Mekan düzeninin değiştirilmesi
- Dış cephe ve çatı onarımları

## Süreç nasıl ilerler
- Yerinde keşif ve ölçü alma
- Kapsam, malzeme ve teklif
- İş programı ve uygulama
- Teslim ve son kontroller`,
    faq: `S: Keşif için ne yapmam gerekiyor?
C: İletişim formundan ya da telefonla bize ulaşın; uygun bir gün belirleyip mekanı yerinde inceleyelim.

${REGION_FAQ}`,
  },
};

export function serviceDraft(slug: string): Draft {
  return SERVICE_DRAFTS[slug] ?? { detail: "", faq: "" };
}
