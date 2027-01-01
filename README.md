# Sayfara web sitesi

Sayfara uygulamasının tanıtım sitesi. Derleme gerekmez, düz HTML, CSS ve JavaScript.

| Dosya | Görevi |
|---|---|
| `index.html` | Metinler ve bölümler |
| `style.css` | Görünüm |
| `app.js` | Çalışan telefon, albüm çizimleri, örnek not |
| `magaza.js` | App Store numarası ve iPhone yönlendirmesi |

## App Store bağlantısını açmak

Uygulama yayınlandıktan sonra `magaza.js` içindeki `APP_STORE_ID` değerine App Store Connect'teki Apple ID'yi yaz. Düğmeler ve iPhone yönlendirmesi birlikte açılır.

## Yayın

Settings > Pages > Deploy from a branch > `main`, `/ (root)`.
Adres: https://emreakdemir12.github.io/sayfara-web/

Site adresi değişirse `index.html` içindeki `canonical`, `og:url`, `og:image` ve `sitemap.xml` de değişmeli.
