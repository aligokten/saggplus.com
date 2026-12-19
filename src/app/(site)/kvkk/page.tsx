import type { Metadata } from "next";
import CookiePrefsButton from "@/components/CookiePrefsButton";
import Footer from "@/components/Footer";
import SectionHeading from "@/components/SectionHeading";
import { company, phoneHref } from "@/lib/content";

export const metadata: Metadata = {
  title: "KVKK Aydınlatma Metni",
  alternates: { canonical: "/kvkk" },
  description:
    "SAGG+ web sitesi ve SAGG Akustik Hesap üzerinden toplanan kişisel verilerin hangi amaçla işlendiğine ve haklarınıza dair aydınlatma metni.",
};

// Metin değiştiğinde bu tarihi de güncelleyin.
const LAST_UPDATED = "19 Aralık 2026";

type Section = { title: string; paragraphs?: string[]; items?: string[]; after?: string[] };

const SECTIONS: Section[] = [
  {
    title: "1. Veri sorumlusu",
    paragraphs: [
      `6698 sayılı Kişisel Verilerin Korunması Kanunu ("KVKK") uyarınca kişisel verileriniz, veri sorumlusu sıfatıyla ${company.legalName} ("SAGG+") tarafından aşağıda açıklanan kapsamda işlenmektedir.`,
      `Adres: ${company.address}`,
    ],
  },
  {
    title: "2. İşlenen kişisel veriler",
    paragraphs: ["Web sitelerimiz üzerinden yalnızca sizin ilettiğiniz bilgiler toplanır:"],
    items: [
      "İletişim formu: ad soyad, e-posta adresi, telefon numarası (isteğe bağlı) ve mesajınızın içeriği.",
      "Staj başvuru formu: ad soyad, okul, bölüm, dönem, staj türü, zorunlu staj süresi, e-posta adresi, telefon numarası (isteğe bağlı) ve eklediğiniz notlar.",
      "SAGG Akustik Hesap demo / abonelik talep formu: ad soyad, firma adı (isteğe bağlı), e-posta adresi, telefon numarası, talep türü, tercih edilen ödeme yöntemi ve notunuz.",
      "SAGG Akustik Hesap kullanıcı hesabı: e-posta adresi, şifrenin geri döndürülemez biçimde saklanan özeti ve abonelik süresi bilgisi.",
      "İşlem güvenliği verisi: form gönderimi ve giriş denemelerinde IP adresi (kötüye kullanımı önlemek amacıyla, kısa süreli).",
    ],
    after: [
      "Formlar aracılığıyla sağlık, din, sendika üyeliği gibi özel nitelikli kişisel veri talep edilmez; lütfen mesajlarınızda bu tür bilgilere yer vermeyiniz.",
    ],
  },
  {
    title: "3. İşleme amaçları",
    items: [
      "Bilgi, teklif ve randevu taleplerinize dönüş yapılması,",
      "Hizmet sözleşmesinin kurulmasına yönelik görüşmelerin yürütülmesi,",
      "Staj başvurularının değerlendirilmesi ve başvuru sahibiyle iletişime geçilmesi,",
      "SAGG Akustik Hesap demo ve abonelik süreçlerinin yürütülmesi, kullanıcı hesaplarının oluşturulması ve giriş güvenliğinin sağlanması,",
      "Web sitesinin ve formların güvenliğinin sağlanması, kötüye kullanımın önlenmesi,",
      "Mevzuattan doğan yükümlülüklerin yerine getirilmesi.",
    ],
    after: ["Verileriniz, açık rızanız olmaksızın reklam veya pazarlama iletisi gönderimi için kullanılmaz."],
  },
  {
    title: "4. Toplama yöntemi ve hukuki sebep",
    paragraphs: [
      "Kişisel verileriniz, web sitelerimizdeki formları doldurmanız ve SAGG Akustik Hesap paneline giriş yapmanız yoluyla elektronik ortamda toplanır.",
      "Bu veriler KVKK'nın 5. maddesinin 2. fıkrasında yer alan; bir sözleşmenin kurulması veya ifasıyla doğrudan doğruya ilgili olması, veri sorumlusunun hukuki yükümlülüğünü yerine getirebilmesi ve ilgili kişinin temel hak ve özgürlüklerine zarar vermemek kaydıyla veri sorumlusunun meşru menfaati hukuki sebeplerine dayanılarak işlenir.",
    ],
  },
  {
    title: "5. Verilerin aktarılması ve saklandığı yer",
    paragraphs: [
      "Kişisel verileriniz üçüncü kişilere satılmaz ve pazarlama amacıyla paylaşılmaz. Veriler yalnızca aşağıdaki durumlarda ve gerektiği ölçüde aktarılır:",
    ],
    items: [
      "Barındırma hizmeti: Web sitesi ve veritabanı, Google Cloud altyapısında Almanya'da (Frankfurt) bulunan sunucuda barındırılmaktadır.",
      "Anlık bildirim: Form gönderimleri, yetkili çalışanlarımızın hızlı dönüş yapabilmesi için Telegram mesajlaşma hizmeti üzerinden kendilerine bildirim olarak iletilir.",
      "Yetkili kamu kurum ve kuruluşları: Mevzuat gereği talep edilmesi hâlinde.",
    ],
    after: [
      "Sunucunun ve bildirim hizmetinin yurt dışında bulunması nedeniyle verileriniz, KVKK'nın 9. maddesinde öngörülen şartlara uygun olarak yurt dışına aktarılmaktadır.",
    ],
  },
  {
    title: "6. Saklama süresi",
    items: [
      "İletişim ve talep formu kayıtları: talebin sonuçlanmasından itibaren en fazla 2 yıl.",
      "Staj başvuruları: başvurunun değerlendirildiği dönemin sonundan itibaren en fazla 1 yıl.",
      "SAGG Akustik Hesap kullanıcı hesapları: abonelik süresince ve aboneliğin sona ermesinden itibaren en fazla 1 yıl.",
      "Sözleşme kurulması hâlinde: ilgili mevzuatta öngörülen zamanaşımı ve saklama süreleri boyunca.",
    ],
    after: ["Süre sonunda veya talebiniz üzerine verileriniz silinir, yok edilir ya da anonim hâle getirilir."],
  },
  {
    title: "7. Çerezler",
    paragraphs: [
      "Web sitemizde reklam çerezi kullanılmamaktadır. SAGG Akustik Hesap paneline ve yönetim paneline giriş yapan kullanıcıların oturumunu sürdürmek için zorunlu oturum çerezi kullanılır.",
      "Ziyaret istatistiklerini ölçmek için Google Analytics kullanılabilir. Bu hizmetin analitik çerezleri yalnızca sitede çıkan pencerede açık rıza vermeniz (\"Kabul et\") hâlinde yerleştirilir; reddetmeniz siteyi kullanmanıza engel olmaz. Kabul etmeniz hâlinde hangi sayfaları ziyaret ettiğiniz, yaklaşık konumunuz ve cihaz bilgileriniz Google'a aktarılır ve yurt dışındaki sunucularda işlenebilir. Tercihinizi bu sayfanın sonundaki düğmeyle dilediğiniz zaman sıfırlayabilirsiniz.",
      "İletişim bölümündeki haritayı açmanız hâlinde harita Google Maps üzerinden yüklenir ve Google kendi çerezlerini kullanabilir.",
    ],
  },
  {
    title: "8. Haklarınız",
    paragraphs: ["KVKK'nın 11. maddesi uyarınca SAGG+'a başvurarak;"],
    items: [
      "Kişisel verilerinizin işlenip işlenmediğini öğrenme,",
      "İşlenmişse buna ilişkin bilgi talep etme,",
      "İşlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme,",
      "Yurt içinde veya yurt dışında aktarıldığı üçüncü kişileri bilme,",
      "Eksik veya yanlış işlenmişse düzeltilmesini isteme,",
      "KVKK'nın 7. maddesindeki şartlar çerçevesinde silinmesini veya yok edilmesini isteme,",
      "Düzeltme, silme ve yok etme işlemlerinin verilerin aktarıldığı üçüncü kişilere bildirilmesini isteme,",
      "İşlenen verilerin münhasıran otomatik sistemler vasıtasıyla analiz edilmesi suretiyle aleyhinize bir sonucun ortaya çıkmasına itiraz etme,",
      "Kanuna aykırı işleme sebebiyle zarara uğramanız hâlinde zararın giderilmesini talep etme",
    ],
    after: ["haklarına sahipsiniz."],
  },
];

export default function KvkkPage() {
  return (
    <>
      <main className="flex-1">
        <section className="relative pt-36 pb-24 sm:pt-44 sm:pb-32">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <SectionHeading eyebrow="KVKK" title="Kişisel Verilerin Korunması Aydınlatma Metni" as="h1" />
            <p className="mt-4 text-xs text-ink-muted">Son güncelleme: {LAST_UPDATED}</p>

            <div className="mt-10 space-y-10">
              {SECTIONS.map((s) => (
                <section key={s.title}>
                  <h2 className="text-lg font-semibold text-ink">{s.title}</h2>
                  {s.paragraphs?.map((p) => (
                    <p key={p} className="mt-3 text-sm leading-relaxed text-ink-muted">
                      {p}
                    </p>
                  ))}
                  {s.items && (
                    <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-ink-muted marker:text-accent">
                      {s.items.map((i) => (
                        <li key={i}>{i}</li>
                      ))}
                    </ul>
                  )}
                  {s.after?.map((p) => (
                    <p key={p} className="mt-3 text-sm leading-relaxed text-ink-muted">
                      {p}
                    </p>
                  ))}
                </section>
              ))}

              <section>
                <h2 className="text-lg font-semibold text-ink">9. Başvuru</h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  Haklarınıza ilişkin taleplerinizi, kimliğinizi doğrulayan bilgilerle birlikte{" "}
                  <a
                    href={`mailto:${company.email}`}
                    className="font-medium text-ink underline underline-offset-4 hover:text-accent"
                  >
                    {company.email}
                  </a>{" "}
                  adresine e-posta ile ya da {company.address} adresine yazılı olarak iletebilirsiniz.
                  Sorularınız için{" "}
                  <a
                    href={phoneHref()}
                    className="font-medium text-ink underline underline-offset-4 hover:text-accent"
                  >
                    {company.phone}
                  </a>{" "}
                  numaralı telefondan da bize ulaşabilirsiniz.
                </p>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  Başvurunuz, talebin niteliğine göre en kısa sürede ve en geç 30 gün içinde ücretsiz
                  olarak sonuçlandırılır. Başvurunuzun reddedilmesi, verilen cevabın yetersiz bulunması
                  veya süresinde cevap verilmemesi hâlinde Kişisel Verileri Koruma Kurulu&apos;na şikâyette
                  bulunma hakkınız vardır.
                </p>
              </section>

              <section>
                <h2 className="text-lg font-semibold text-ink">Çerez tercihi</h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  Analitik çerezlerine verdiğiniz onayı ya da reddi buradan sıfırlayabilirsiniz; tercih
                  size yeniden sorulur.
                </p>
                <CookiePrefsButton />
              </section>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
