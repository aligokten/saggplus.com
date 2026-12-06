// akustik.saggplus.com tanıtım sayfasının metinleri. Fiyat bilinçli olarak
// yazılmaz: abonelik ücreti talep üzerine teklif olarak iletilir.

export const AKUSTIK_URL = "https://akustik.saggplus.com";
export const AKUSTIK_INSTAGRAM = "https://www.instagram.com/saggakustikhesap/";

export const akustik = {
  name: "SAGG Akustik Hesap",
  tagline: "Ruhsat için akustik hesabı, yönetmeliğe uygun ve hızlı.",
  description:
    "Mimar ve mühendislerin ruhsat dosyası için akustik / ses yalıtım hesabını yönetmeliğe göre kontrol edip PDF rapor almasını sağlayan hesap paneli.",
  disclaimer:
    "Hesap sonuçları tasarım aşaması tahminidir; saha ölçümünün ya da akredite laboratuvar raporunun yerine geçmez.",
};

export const akustikNav = [
  { label: "Program", href: "#program" },
  { label: "Nasıl Çalışır", href: "#nasil-calisir" },
  { label: "Abonelik", href: "#abonelik" },
  { label: "Ödeme", href: "#odeme" },
];

export type AkustikFeatureIcon = "ruler" | "scale" | "layers" | "database" | "box" | "file";

export const akustikFeatures: { icon: AkustikFeatureIcon; title: string; text: string }[] = [
  {
    icon: "ruler",
    title: "TS EN ISO 12354 yöntemi",
    text: "Hava doğuşlu ve darbe sesi hesapları TS EN ISO 12354-1/2 yöntemiyle yapılır.",
  },
  {
    icon: "scale",
    title: "Yönetmelik kontrolü",
    text: "Sonuçlar Binaların Gürültüye Karşı Korunması Hakkında Yönetmelik'in (RG 31.05.2017, sayı 30082) sınır değerleriyle karşılaştırılır: sağlıyor / sağlamıyor.",
  },
  {
    icon: "layers",
    title: "Katman editörü",
    text: "Duvar ve döşeme katmanlarını tek tek girin; kütle yasasıyla Rw tahmini anında hesaplansın. Üç analiz tipi: DD / İD / DÖŞ.",
  },
  {
    icon: "database",
    title: "Malzeme veritabanı",
    text: "Türk ve KS referanslı malzeme veritabanından seçin, yoğunluk ve kalınlıkları elle yazmakla uğraşmayın.",
  },
  {
    icon: "box",
    title: "Yan iletim ve 3B oda",
    text: "Yan iletim (flanking) modülü komşu elemanların etkisini hesaba katar; odayı 3B görünümde kontrol edersiniz.",
  },
  {
    icon: "file",
    title: "PDF rapor",
    text: "Her kayıt ayrı sayfalanan, yazdırılabilir bir PDF rapora dönüşür; ruhsat dosyanıza ekleyebilirsiniz.",
  },
];

export const akustikSteps = [
  {
    title: "Elemanı tanımlayın",
    text: "Analiz tipini seçin, duvar ya da döşeme katmanlarını veritabanından ekleyin.",
  },
  {
    title: "Sonucu görün",
    text: "Hesap anında yapılır; yönetmelik sınır değerini sağlayıp sağlamadığı açıkça gösterilir.",
  },
  {
    title: "Raporu alın",
    text: "Kayıtlarınızı PDF rapor olarak indirin ya da yazdırın.",
  },
];

export const akustikPlans = [
  {
    id: "demo" as const,
    name: "Ücretsiz Demo",
    badge: "24 saat",
    summary: "Paneli kendi projenizle deneyin.",
    items: [
      "İlk girişinizden itibaren 24 saat geçerlidir",
      "Panelin tüm hesap modüllerine erişim",
      "Süre dolunca hesap kendiliğinden kapanır",
      "Ödeme bilgisi istenmez",
    ],
    cta: "Demo Talep Et",
  },
  {
    id: "abonelik" as const,
    name: "Abonelik",
    badge: "Tam erişim",
    summary: "Ofisiniz için sürekli kullanım.",
    items: [
      "Panelin tüm hesap modüllerine kesintisiz erişim",
      "Kayıt başına PDF rapor",
      "Web tabanlıdır; kurulum gerektirmez, tarayıcıdan çalışır",
      "Ücret ve süre, talebinize göre teklif olarak iletilir",
    ],
    cta: "Abonelik Talep Et",
  },
];

export const akustikAccountTerms = [
  "Hesaplar kişiye özeldir; her e-posta adresine tek hesap tanımlanır.",
  "Giriş bilgileri, hesabınız açıldığında e-posta ile iletilir.",
  "Güvenlik için oturumunuz 7 günde bir yeniden giriş ister.",
];

export const akustikPaymentSteps = [
  {
    title: "Talep",
    text: "Aşağıdaki formu doldurun; talebiniz doğrudan ekibimize ulaşır.",
  },
  {
    title: "Teklif",
    text: "Abonelik ücreti ve süresi e-posta ile teklif olarak iletilir.",
  },
  {
    title: "Ödeme",
    text: "Havale / EFT ile ya da size gönderilen güvenli ödeme linki üzerinden kredi kartıyla ödeyin.",
  },
  {
    title: "Erişim",
    text: "Ödemenin ardından faturanız düzenlenir, giriş bilgileriniz e-posta ile gönderilir.",
  },
];

export const akustikPaymentNotes = [
  "Bu sayfada kart bilgisi alınmaz; site üzerinden çevrimiçi tahsilat yapılmaz.",
  "Fatura, talep formunda belirttiğiniz kişi ya da firma adına düzenlenir.",
  "Demo hesabı için ödeme ya da kart bilgisi gerekmez.",
];
