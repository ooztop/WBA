# Tanıtım sitesi: giriş sayfası ve giriş ekranı

Tarih: 27 Kasım 2026 · Durum: tasarım onaylandı, spec incelemede

## Amaç
Pro App'i serbest çalışan uzmanlara (psikolog, PT, diyetisyen, eğitmen) tanıtan sayfa.
Ziyaretçi üç şey yapabilmeli: ürünün ne olduğunu anlamak, abonelik planlarını görmek, hesabına giriş yapmak.

## Kapsam
- Wellness artifact'ine tek düz HTML sayfa (`Tanıtım Sitesi.html`, `kind: plain`), içinde iki görünüm:
  - **Tanıtım · Ana sayfa:** tek sayfa, kaydırmalı.
  - **Tanıtım · Giriş:** giriş ekranı.
- Kapsam dışı: gerçek kayıt/ödeme akışı, blog, danışan tarafı, Kurum/Mekân.

## Tasarım dili
Web Paneli ile aynı: Manrope, `--accent` #2F4BD1, koyu yüzey (`--surface-dark`) yalnız öne çıkan kart ve seçili ders için,
kırmızı yok. Sade, kalabalık değil; büyük boşluklar, küçük büyük-harf bölüm etiketleri (Web Paneli `.ph-k` gibi).
Açık/koyu tema token'ları `:root` üzerinde.

## Ana sayfa bölümleri
1. **Üst menü (yapışkan):** logo "WBA Pro" · Özellikler · Planlar · SSS · `Giriş yap` (çerçeveli) · `Ücretsiz başla` (mavi).
   Bağlantılar aynı sayfada bölüme kaydırır; `Giriş yap` Giriş sayfasına gider. Telefonda menü ☰ ile açılır.
2. **Karşılama:** başlık "Derslerin, kişilerin ve ödemelerin tek yerde." + bir cümle açıklama + iki buton.
   Sağda Web Paneli takviminden sade bir görüntü (HTML ile çizilmiş küçük hafta görünümü, bir koyu seçili ders kartı).
3. **Kimin için:** 4 kart — Psikolog, Kişisel antrenör, Diyetisyen, Eğitmen; her biri bir cümle.
4. **Ne yapar:** 4 özellik satırı, her biri kısa metin + uygulamadan küçük bir parça:
   Takvim ve talepler · Kişiler ve paketler · Ödeme takibi ve makbuz · Telefonda ve bilgisayarda.
5. **Planlar:** Aylık / Yıllık seçimi (yıllıkta 2 ay hediye). Üç kart, "Fiyatlar taslak" notu:
   - **Başlangıç** — ₺0. 10 kişiye kadar, takvim, talepler. Buton: Ücretsiz başla.
   - **Pro** (öne çıkan, koyu kart) — ₺349/ay (yıllık ₺290/ay). Sınırsız kişi, paket ve üyelik, ödeme takibi, makbuz, doküman. Buton: Pro'yu dene (14 gün ücretsiz).
   - **Stüdyo** — "Yakında" etiketi, birden çok uzman. Buton yok, "Haber ver" bağlantısı.
6. **SSS:** 5 soru, açılır-kapanır (Ücretsiz plan ne kadar sürer? Verilerim nerede? Danışanlarım uygulama indirmeli mi? İstediğim zaman iptal edebilir miyim? Telefon ve web aynı hesap mı?).
7. **Kapanış bandı** (koyu): "Bugün başla. Pro 14 gün ücretsiz." + buton. **Altbilgi:** Kullanım koşulları · Gizlilik · Destek · © 2026.

## Giriş sayfası
İki sütun (masaüstü): solda koyu tanıtım şeridi (logo, tek cümle, küçük takvim parçası); sağda kart:
E-posta, Şifre (göster/gizle), `Şifremi unuttum`, `Giriş yap` (mavi, tam genişlik), "Hesabın yok mu? Hesap oluştur".
Boş alanla basınca alan altında kısa hata ("E-posta adresini yaz."). Telefonda tek sütun, şerit gizli.
`Giriş yap` başarılıysa Web Paneli sayfasına geçer (prototipte doğrulama yok, boş değilse geçer).

## Telefon
16px kenar boşluğu, yatay kaydırma yok; plan kartları alt alta, Pro ilk sırada; karşılama görseli metnin altına iner.

## Doğrulama
Yerelde Playwright ile 1440px ve 390px ekran görüntüsü; menü bağlantıları, plan seçimi, SSS, giriş hatası ve geçiş tıklanarak denenir.
Sonra Wellness'a yayın (compat.json'a bir sayfa eklenir, diğer girdiler olduğu gibi kalır).
