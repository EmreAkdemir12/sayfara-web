// App Store Connect > App Information > Apple ID (yalnızca rakamlar, örnek: '1234567890').
// Yazılınca hem düğmeler hem de iPhone yönlendirmesi çalışır.
const APP_STORE_ID = '';
const APP_STORE = APP_STORE_ID && `https://apps.apple.com/app/id${APP_STORE_ID}`;

// iPhone ve iPad'den gelen doğrudan App Store'a gider. Oturumda bir kez: geri dönen siteyi görebilir.
// Bir bölüme verilen bağlantı (#gizlilik gibi) yönlendirilmez. Android'de App Store olmadığı için site açılır.
if (APP_STORE && /iPhone|iPad|iPod/.test(navigator.userAgent) && !location.hash) {
  let gitti = true;
  try { gitti = sessionStorage.getItem('magaza'); sessionStorage.setItem('magaza', '1'); } catch {}
  if (!gitti) location.replace(APP_STORE);
}
