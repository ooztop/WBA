// node prototip/tanitim/test.js home|login|mobile  (sayfa: file:// ile açılır)
const { chromium } = require('playwright');
const path = require('path');
const URL = 'file://' + path.resolve(__dirname, 'tanitim-sitesi.html');
const mode = process.argv[2] || 'home';
let fails = 0;
const ok = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) fails++; };
(async () => {
  const b = await chromium.launch();
  const mobile = mode === 'mobile';
  const p = await b.newPage({ viewport: mobile ? { width: 390, height: 844 } : { width: 1440, height: 900 } });
  await p.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort());
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  try {
    if (mode === 'home') {
      await p.goto(URL);
      ok((await p.textContent('h1')).trim() === 'Derslerin, kişilerin ve ödemelerin tek yerde.', 'h1 başlığı');
      ok(await p.locator('#planlar .plan').count() === 3, '3 plan');
      ok((await p.textContent('#pro-price')).trim() === '₺349', 'Pro aylık ₺349');
      await p.click('[data-bill=yil]');
      ok((await p.textContent('#pro-price')).trim() === '₺290', 'Pro yıllık ₺290');
      const st = p.locator('#planlar .plan', { hasText: 'Stüdyo' });
      ok((await st.textContent()).includes('Yakında') && await st.locator('button').count() === 0, 'Stüdyo Yakında, buton yok');
      ok((await p.textContent('#planlar')).includes('Fiyatlar taslak'), 'taslak notu');
      ok(await p.locator('#sss details').count() === 5, '5 SSS');
      await p.locator('#sss summary').first().focus(); await p.keyboard.press('Enter');
      ok(await p.locator('#sss details').first().evaluate(d => d.open), 'SSS klavyeyle açılır');
      await p.click('header nav a[href="#planlar"]'); await p.waitForTimeout(900);
      ok(await p.locator('#planlar h2').evaluate(e => { const r = e.getBoundingClientRect(); return r.top >= 0 && r.top < innerHeight; }), 'Planlar bağlantısı kaydırır');
      ok((await p.textContent('body')).includes('Bugün başla. Pro 14 gün ücretsiz.'), 'kapanış metni');
    }
    if (mode === 'login') {
      await p.goto(URL + '#giris');
      ok(await p.isVisible('#v-login') && !(await p.isVisible('#v-home')), '#giris doğrudan açılış');
      await p.goto(URL); await p.click('header a:has-text("Giriş yap")');
      await p.waitForTimeout(200);
      ok(await p.isVisible('#v-login'), 'menüden Giriş yap');
      await p.fill('#email', '   '); await p.click('#login-form button[type=submit]');
      ok((await p.textContent('#email-err')).trim() === 'E-posta adresini yaz.', 'boşluklu e-posta hatası');
      ok((await p.textContent('#pass-err')).trim() === 'Şifreni yaz.', 'boş şifre hatası');
      ok(await p.getAttribute('#email', 'aria-invalid') === 'true', 'aria-invalid');
      await p.click('#pass-eye');
      ok(await p.getAttribute('#pass', 'type') === 'text', 'şifre göster');
      ok(await p.locator('#v-login a:has-text("Hesap oluştur")').count() === 1 && await p.locator('#v-login a:has-text("Şifremi unuttum")').count() === 1, 'bağlantılar');
      await p.fill('#email', 'a@b.co'); await p.fill('#pass', 'x');
      const nav = p.waitForRequest(r => decodeURIComponent(r.url()).includes('Pro App - Web Paneli · Ortak Tasarım 2.dc.html'), { timeout: 3000 }).then(() => true).catch(() => false);
      await p.click('#login-form button[type=submit]');
      ok(await nav, 'başarılı giriş Web Paneli\'ne gider');
      await p.goto(URL + '#giris'); await p.click('#v-login .logo');
      ok(await p.isVisible('#v-home'), 'logo ana sayfaya döner');
    }
    if (mode === 'mobile') {
      await p.goto(URL);
      const sw = () => p.evaluate(() => document.documentElement.scrollWidth);
      ok(await sw() <= 390, 'ana sayfa yatay taşma yok (' + await sw() + ')');
      await p.click('#menu-btn');
      await p.click('#mnav a[href="#sss"]'); await p.waitForTimeout(900);
      ok(!(await p.isVisible('#mnav')), 'menü bağlantıdan sonra kapanır');
      ok(await p.locator('#sss h2').evaluate(e => { const r = e.getBoundingClientRect(); return r.top >= 0 && r.top < innerHeight; }), 'SSS görünür');
      const tops = await p.locator('#planlar .plan').evaluateAll(els => els.map(e => [e.getBoundingClientRect().top, e.textContent.includes('Pro')&&e.classList.contains('pro')]));
      tops.sort((a, b) => a[0] - b[0]);
      ok(tops[0][1] && tops[1][0] > tops[0][0] + 50, 'kartlar alt alta, Pro ilk');
      await p.goto(URL + '#giris');
      ok(await sw() <= 390, 'giriş yatay taşma yok');
    }
  } catch (e) { ok(false, 'hata: ' + e.message.split('\n')[0]); }
  ok(errs.length === 0, 'JS hatası yok ' + errs.join(' | '));
  await b.close();
  console.log(fails ? `${fails} FAIL` : 'ALL PASS'); process.exit(fails ? 1 : 0);
})();
