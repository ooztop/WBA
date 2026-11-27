# Tanıtım Sitesi Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Wellness artifact'ine Pro App tanıtım sitesini (ana sayfa + giriş ekranı) eklemek.

**Architecture:** Tek bir düz HTML sayfası (`kind: "plain"`, React/derleyici yok): `Tanıtım Sitesi.html`.
İçinde iki görünüm var: ana sayfa (`#` / bölüm çapaları) ve giriş (`#giris`); `hashchange` ile geçilir.
Düz HTML seçildi çünkü sayfa statik; `.dc.html` şablon kısıtları (yalnız `{{ ad }}`) burada yarar sağlamaz ve
sayfalar arası bağlantı artifact'te tek dosyada daha güvenli. (Spec'teki "iki sayfa" bu iki görünümle karşılanır.)

**Tech Stack:** HTML + CSS + az JS (vanilla), Manrope (Google Fonts), Playwright ile doğrulama.

**Spec:** `docs/superpowers/specs/2026-11-27-tanitim-sitesi-design.md`

## Global Constraints
- Font Manrope; `--accent: #2F4BD1`; token'lar `:root`'ta, koyu tema `@media (prefers-color-scheme: dark)` altında; `body` arka planı açık tanımlı.
- Kırmızı yalnız hata metni için; seçili çip/sekme mavi.
- Metinler Türkçe, spec'teki kopyalar aynen: başlık "Derslerin, kişilerin ve ödemelerin tek yerde.", kapanış "Bugün başla. Pro 14 gün ücretsiz.".
- Fiyatlar: Başlangıç ₺0 · Pro ₺349/ay, yıllık ₺290/ay · Stüdyo "Yakında"; planlar bölümünde "Fiyatlar taslak" notu.
- 390px genişlikte yatay kaydırma yok, 16px kenar boşluğu.
- Harici script yok.

## Review Focus
- 390px'te karşılama görseli ve plan kartları taşmamalı → Task 3'te `scrollWidth <= innerWidth` testi.
- Giriş: yalnız boşluk yazılmış e-posta "boş" sayılmalı → Task 2'de `"   "` ile hata testi.
- Doğrudan `#giris` ile açılış giriş görünümünü göstermeli (yenileme/paylaşım) → Task 2 testi.
- Telefonda ☰ menüden bir bağlantıya basınca menü kapanmalı → Task 3 testi.
- Klavye: SSS soruları `<button>`/`<details>` ile, Tab + Enter ile açılmalı → Task 1 testi.

---

### Task 1: Ana sayfa görünümü

**Files:**
- Create: `scratchpad/work/project/Tanıtım Sitesi.html`
- Test: `scratchpad/landing-test.js` (Playwright; `node landing-test.js <görev>`; yerel sunucu `http://localhost:8080/`)

**Interfaces:**
- Produces: bölüm id'leri `#ozellikler`, `#planlar`, `#sss`; görünüm kapları `#v-home`, `#v-login`;
  plan düğmesi `[data-bill="ay"|"yil"]`, Pro fiyat öğesi `#pro-price`; JS işlevi `show(view: "home"|"login")`.

- [ ] **Step 1: Testi yaz** (`home`): sayfa açılır, `h1` metni spec başlığı; `#planlar .plan` sayısı 3; `#pro-price` "₺349";
  `[data-bill=yil]` tıklanınca `#pro-price` "₺290"; Stüdyo kartında "Yakında" var ve `button` yok;
  `#sss details` sayısı 5, ilkine Tab ile odaklanıp Enter → `open` true; menüde "Planlar" tıklanınca `#planlar` görünür alanda.
- [ ] **Step 2: Çalıştır, FAIL gör** (dosya yok).
- [ ] **Step 3: Sayfayı yaz:** yapışkan üst menü, karşılama (sağda HTML/CSS ile çizilmiş mini hafta takvimi, bir koyu seçili ders kartı), Kimin için (4 kart), Ne yapar (4 satır, her biri küçük UI parçası), Planlar (aylık/yıllık + 3 kart, Pro koyu ve "Pro'yu dene · 14 gün ücretsiz"), SSS (5 `<details>`), koyu kapanış bandı, altbilgi.
- [ ] **Step 4: Testi çalıştır, PASS.** 1440px ekran görüntüsü al ve gözle kontrol et.

### Task 2: Giriş görünümü

**Files:** Modify: `Tanıtım Sitesi.html` · Test: `landing-test.js login`

**Interfaces:**
- Consumes: `show(view)`, `#v-login`.
- Produces: `#login-form`, `#email`, `#pass`, hata öğeleri `#email-err`, `#pass-err`; başarıda `location.href = "Pro App - Web Paneli · Ortak Tasarım 2.dc.html"`.

- [ ] **Step 1: Testi yaz:** `#giris` ile doğrudan açılışta `#v-login` görünür, `#v-home` gizli; menüde "Giriş yap" → `#v-login`;
  e-posta `"   "` ve şifre boşken gönder → `#email-err` "E-posta adresini yaz.", `#pass-err` "Şifreni yaz."; göz düğmesi `#pass` tipini `text` yapar;
  ikisi doluyken gönder → istek Web Paneli adresine gider (route yakalanır); "Hesap oluştur" ve "Şifremi unuttum" bağlantıları var; logo → `#v-home`.
- [ ] **Step 2: FAIL gör.**
- [ ] **Step 3: Uygula:** iki sütun (solda koyu şerit, sağda kart), 900px altında tek sütun ve şerit gizli; hata `aria-describedby` ile bağlı.
- [ ] **Step 4: PASS.** 1440px ekran görüntüsü.

### Task 3: Telefon düzeni

**Files:** Modify: `Tanıtım Sitesi.html` · Test: `landing-test.js mobile`

- [ ] **Step 1: Testi yaz** (390×844): her iki görünümde `document.documentElement.scrollWidth <= 390`; ☰ açılır, "SSS"ye basınca menü kapanır ve `#sss` görünür; plan kartları alt alta ve ilk kart Pro.
- [ ] **Step 2: FAIL gör.**
- [ ] **Step 3: Uygula:** 760px altı ☰ menü, kartlar tek sütun (Pro `order:-1`), karşılama görseli metnin altına.
- [ ] **Step 4: PASS.** 390px ekran görüntüleri; kullanıcıya masaüstü + telefon görüntülerini gönder.

### Task 4: Yayın ve kayıt

**Files:** Modify: `scratchpad/work/project/compat.json`, `HANDOFF.md`; Create: `prototip/tanitim/tanitim-sitesi.html` (kopya)

- [ ] **Step 1:** Artifact'i `read` ile oku; `compat.json`'un `pages` dizisinin başına `{"path":"Tanıtım Sitesi.html","title":"Pro App · Tanıtım Sitesi","kind":"plain","name":"Pro App - Tanıtım Sitesi"}` ekle; `entry` ve diğer girdiler değişmez.
- [ ] **Step 2:** HANDOFF.md yayın yöntemiyle yayınla; yayınlanan sayfayı `read` ile açıp yeni sayfanın listede olduğunu doğrula.
- [ ] **Step 3:** Kopyayı `prototip/tanitim/`'e koy, HANDOFF.md'ye kısa not (sayfa, taslak fiyatlar, açık sorular) ekle, commit + push.
