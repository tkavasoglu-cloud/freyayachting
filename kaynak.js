/* Freya Yachting: ziyaretçinin geldiği kaynak (Tolga onaylı plan, 29 Ara 2026).
   İlk girilen sayfada geliş yeri tek harfle sınıflanır: G arama motoru, I Instagram, Y yapay zekâ, D doğrudan, B başka site.
   Yalnız bu harf sekmenin oturum belleğinde durur (sekme kapanınca silinir; çerez yok, kişisel veri yok).
   WhatsApp düğmesine basılınca hazır mesajın sonuna "(web·X)" eklenir. */
(function () {
  'use strict';
  var ANAHTAR = 'freya_kaynak';
  var Y = /(^|\.)(chatgpt\.com|openai\.com|perplexity\.ai|gemini\.google\.com|copilot\.microsoft\.com|claude\.ai|you\.com|phind\.com)$/;
  var G = /(^|\.)(google\.[a-z.]+|bing\.com|yandex\.[a-z.]+|duckduckgo\.com|yahoo\.com|ecosia\.org|baidu\.com|naver\.com)$/;
  var I = /(^|\.)(instagram\.com|ig\.me)$/;
  var UTM_Y = /^(chatgpt|openai|perplexity|gemini|copilot|claude)/;
  var UTM_G = /^(google|bing|yandex|duckduckgo|yahoo|ecosia)/;
  var UTM_I = /^(instagram|ig)$/;

  function sinifla(adres, onceki, kendi, tarayici) {
    var utm = '';
    try { utm = (new URL(adres).searchParams.get('utm_source') || '').toLowerCase(); } catch (e) {}
    if (utm) return UTM_Y.test(utm) ? 'Y' : UTM_I.test(utm) ? 'I' : UTM_G.test(utm) ? 'G' : 'B';
    if (/\bInstagram\b/.test(tarayici || '')) return 'I';
    if (!onceki) return 'D';
    var host = '';
    try { host = new URL(onceki).hostname.toLowerCase(); } catch (e) { return 'D'; }
    if (!host) return 'D';
    if (host === kendi || host === 'www.' + kendi || 'www.' + host === kendi) return null;
    if (Y.test(host)) return 'Y';
    if (I.test(host)) return 'I';
    if (G.test(host)) return 'G';
    return 'B';
  }

  function oku() { try { return window.sessionStorage.getItem(ANAHTAR); } catch (e) { return null; } }
  function yaz(k) { try { window.sessionStorage.setItem(ANAHTAR, k); } catch (e) {} }

  var kod = oku();
  if (!/^[GIYDB]$/.test(kod || '')) {
    kod = sinifla(location.href, document.referrer, location.hostname.toLowerCase(), navigator.userAgent);
    if (kod) yaz(kod);
  }

  function ekle(a) {
    if (!kod || !a || !a.href) return;
    var u;
    try { u = new URL(a.href); } catch (e) { return; }
    if (!/(^|\.)(wa\.me|api\.whatsapp\.com)$/.test(u.hostname)) return;
    var metin = u.searchParams.get('text') || '';
    if (metin.indexOf('(web\u00b7') !== -1) return;
    u.searchParams.set('text', (metin ? metin + ' ' : '') + '(web\u00b7' + kod + ')');
    a.href = u.toString();
  }
  function tikla(e) { var a = e.target && e.target.closest ? e.target.closest('a[href]') : null; if (a) ekle(a); }
  document.addEventListener('click', tikla, true);
  document.addEventListener('auxclick', tikla, true);
})();
