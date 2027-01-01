// Sayfara tanıtım sitesi: ilk ekrandaki çalışan telefon ve örnek not.
{
const $ = id => document.getElementById(id);
const KOD = 'mavi27';
const kucuk = s => s.toLocaleLowerCase('tr');
const sakin = matchMedia('(prefers-reduced-motion: reduce)').matches;

const notlar = [
  { ad: 'Market listesi', metin: 'Süt, yumurta, domates, kahve, zeytinyağı', sabit: true },
  { ad: 'Kaş tatili', metin: '4 gece, cuma sabahı yola çıkış\nTekne turu için ara\nDalış gözlüğü al' },
  { ad: 'Kapı kodları', metin: 'Şifreyle korunuyor', kilitli: true },
  { ad: 'Film listesi', metin: 'Cuma akşamı için komik bir şey' },
  { ad: 'Anneme hediye', metin: 'Seramik vazo ya da ipek fular' },
  { ad: 'Kitaptan notlar', metin: 'Üçüncü bölümü yeniden oku' },
];

// Albüm çizimleri, 100x100
const r = (x, y, w, h, f) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"/>`;
const c = (x, y, s, f) => `<circle cx="${x}" cy="${y}" r="${s}" fill="${f}"/>`;
const p = (d, f) => `<path d="${d}" fill="${f}"/>`;
const agac = (x, y, h, f) => p(`M${x} ${y - h}l${h * .32} ${h}h${-h * .64}z`, f);
const balon = (x, y, s, f, g) => c(x, y, s, f) + p(`M${x - s * .75} ${y + s * .62}h${s * 1.5}L${x + s * .25} ${y + s * 1.6}h${-s * .5}z`, f) + `<ellipse cx="${x}" cy="${y}" rx="${s * .4}" ry="${s}" fill="${g}"/>` + r(x - s * .22, y + s * 1.75, s * .44, s * .35, '#7a4a2b');
const cizimler = [
  r(0, 0, 100, 60, '#ffb27a') + c(62, 50, 14, '#ffe9a8') + r(0, 58, 100, 42, '#2f7a9c') + r(50, 64, 24, 2, '#ffe9a8') + r(54, 71, 16, 2, '#ffe9a8') + p('M28 38v18H16zM30 42l9 14h-9z', '#fff') + p('M14 58h26l-5 6H19z', '#7a3b2e'),
  r(0, 0, 100, 100, '#9fd0ee') + p('M-5 78L30 24l38 54z', '#4d6f9e') + p('M35 78L70 18l42 60z', '#3b5a88') + p('M30 24l11 17-7-3-5 5-5-6-5 3zM70 18l13 19-8-3-6 6-5-6-6 2z', '#fff') + r(0, 74, 100, 26, '#3f8f6a') + agac(14, 88, 20, '#1f5f4a') + agac(26, 92, 24, '#1f5f4a') + agac(84, 90, 22, '#1f5f4a'),
  r(0, 0, 100, 45, '#a9dcf2') + r(0, 44, 100, 56, '#4d9a4f') + ['#e63950', '#ffb400', '#ff7a2f', '#d936a0', '#ffd84a'].map((f, i) => p(`M${44 + i * 3} 44h3L${i * 24 + 8} 100h-20z`, f)).join('') + p('M70 44l3-18h8l3 18z', '#7a4a2b') + `<path d="M77 27L62 14M77 27l15-13M77 27L63 41M77 27l14 13" stroke="#fff" stroke-width="4"/>`,
  r(0, 0, 100, 100, '#2b1f63') + c(76, 20, 10, '#fff1b8') + [[12, 14], [30, 24], [48, 10], [56, 30], [92, 40], [8, 36]].map(q => c(...q, 1.1, '#fff')).join('') + [[0, 52, 20], [18, 40, 18], [34, 58, 20], [52, 46, 17], [67, 60, 17], [82, 50, 20]].map(([x, y, w], i) => r(x, y, w, 100, i % 2 ? '#15103a' : '#1d1650') + [0, 1, 2, 3].map(k => r(x + 4 + k % 2 * 7, y + 7 + k * 9, 4, 5, '#ffd25e')).join('')).join(''),
  r(0, 0, 100, 100, '#ffd9b0') + p('M0 84q25-14 50-4t50-4v24H0z', '#d98a5b') + balon(36, 32, 17, '#e5483f', '#ffc247') + balon(76, 22, 10, '#3e63d6', '#fff') + balon(70, 58, 8, '#1f9a80', '#ffe9a8'),
  r(0, 0, 100, 70, '#8ec9e6') + r(0, 62, 100, 38, '#2f6f97') + p('M36 100q8-22 34-20t34 20z', '#4b4453') + p('M56 82l4-50h16l4 50z', '#fff') + p('M59 46h18l1 11H58zM57 69h22l1 11H56z', '#d9363e') + r(60, 22, 16, 11, '#ffe27a') + p('M58 22l10-10 10 10z', '#d9363e'),
  r(0, 0, 100, 100, '#dcefd6') + [6, 22, 38, 54, 70, 86, 100].map(x => agac(x, 74, 52, '#8fc39a')).join('') + [0, 18, 80, 97, 32].map(x => agac(x, 98, 66, '#3d8a63')).join('') + p('M52 74h5l22 26H46z', '#d8b98a'),
  r(0, 0, 100, 100, '#c48a58') + r(0, 32, 100, 1.5, '#a87043') + r(0, 68, 100, 1.5, '#a87043') + p('M0 0h34l-5 20L0 15z', '#2c3f77') + c(50, 56, 32, '#fff') + `<circle cx="84" cy="56" r="9" fill="none" stroke="#fff" stroke-width="5"/>` + c(50, 56, 24, '#6b3a22') + p('M50 70C30 56 40 42 50 51c10-9 20 5 0 19z', '#f4d9b8'),
  r(0, 0, 100, 100, '#4b6fa8') + [[10, 12], [28, 30], [44, 10], [62, 24], [82, 12], [92, 34], [14, 48], [76, 44]].map(q => c(...q, 1.800, '#fff')).join('') + p('M0 76q30-12 60-4t40-2v30H0z', '#fff') + agac(14, 82, 30, '#274a72') + agac(88, 82, 34, '#274a72') + r(36, 58, 32, 22, '#8a4b2c') + p('M30 60l22-20 22 20z', '#f6f8ff') + r(41, 64, 8, 8, '#ffd25e') + r(55, 64, 8, 16, '#5a2c18'),
  r(0, 0, 100, 100, '#f7dca6') + p('M0 0h100v26Q76 42 52 30T0 40z', '#fff') + p('M0 0h100v20Q76 36 52 24T0 34z', '#2fb3bd') + [[28, 64, '#e5483f'], [72, 76, '#3e63d6']].map(([x, y, f]) => c(x, y, 15, '#fff') + [0, 120, 240].map(a => `<path transform="rotate(${a} ${x} ${y})" d="M${x} ${y}V${y - 15}A15 15 0 0 1 ${x + 13} ${y - 7.500}z" fill="${f}"/>`).join('')).join('') + `<rect x="50" y="48" width="11" height="22" rx="2" fill="#ffb400"/>`,
  r(0, 0, 100, 100, '#ffc693') + c(28, 28, 12, '#fff0c2') + p('M0 62q30-20 60-4t40-6v48H0z', '#e58a50') + p('M0 82q40-20 100 0v18H0z', '#c96a3a') + `<path d="M72 84V42M72 66H60V54M72 60h12V50" fill="none" stroke="#2f7d5b" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`,
  r(0, 0, 100, 54, '#f6c9d0') + r(0, 54, 100, 46, '#c9a9cf') + p('M0 54l28-30 24 30zM40 54l30-24 30 24z', '#7b5a9b') + p('M0 54l28 24 24-24zM40 54l30 18 30-18z', '#a884b8') + p('M36 82h40l-7 8H43z', '#8f3d3d'),
];
$('fotolar').innerHTML = cizimler.map((s, i) => `<svg viewBox="0 0 100 100" aria-hidden="true" style="--n:${i}">${s}</svg>`).join('');

// Ekranlar
const kutu = $('kutu'), liste = $('liste'), durum = $('durum');
const ekranlar = ['v-notlar', 'v-not', 'v-album'];
const goster = (id, odak = true) => {
  for (const e of ekranlar) $(e).hidden = e !== id;
  if (odak) $(id).querySelector('h2').focus({ preventScroll: true });
};
const acik = id => !$(id).hidden;

const satir = n => `<li><button type="button" data-n="${notlar.indexOf(n)}"><b>${n.ad}</b><span>${n.metin.replaceAll('\n', ' ')}</span>${n.sabit || n.kilitli ? `<svg aria-hidden="true"><use href="#${n.sabit ? 'igne' : 'kilit'}"/></svg>` : ''}</button></li>`;
const grup = (ad, l) => l.length ? `<h3>${ad}</h3><ul>${l.map(satir).join('')}</ul>` : '';
const ciz = () => {
  const ara = kucuk(kutu.value.trim());
  // Uygulamadaki gibi: kodun ilk 4 karakteri tutunca kutu gizlenir.
  kutu.classList.toggle('gizli', ara.length >= 4 && ara.slice(0, 4) === KOD.slice(0, 4));
  const l = notlar.filter(n => kucuk(n.ad + ' ' + n.metin).includes(ara));
  liste.innerHTML = grup('Sabitlenenler', l.filter(n => n.sabit)) + grup('Bugün', l.filter(n => !n.sabit)) || '<p class="none">Eşleşen not yok</p>';
  return l.length;
};
const temizle = () => { kutu.value = ''; ciz(); };
const ac = () => { kutu.blur(); temizle(); goster('v-album'); durum.textContent = 'Albüm açıldı.'; };
const kilitle = odak => { temizle(); goster('v-notlar', odak); durum.textContent = 'Albüm kilitlendi.'; };

kutu.addEventListener('input', ciz);
$('arama').addEventListener('submit', e => {
  e.preventDefault();
  if (kucuk(kutu.value.trim()) === KOD) return ac();
  const n = ciz();
  durum.textContent = n ? n + ' not bulundu.' : 'Eşleşen not yok.';
});
liste.addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  const n = notlar[b.dataset.n];
  $('not-ad').textContent = n.ad;
  $('not-metin').textContent = n.kilitli ? 'Bu not şifreli. Uygulamada okumak için notun kendi şifresini yazarsın.' : n.metin;
  goster('v-not');
});
$('geri').addEventListener('click', () => goster('v-notlar'));
$('kilitle').addEventListener('click', () => kilitle(true));
$('tema').addEventListener('click', e => e.currentTarget.setAttribute('aria-pressed', $('telefon').classList.toggle('koyu')));
// Uygulamadaki gibi: sayfadan ayrılınca albüm kilitlenir.
document.addEventListener('visibilitychange', () => { if (document.hidden && acik('v-album')) kilitle(false); });

// Kodu ziyaretçinin yerine yazar
const bekle = ms => new Promise(f => setTimeout(f, ms));
$('oynat').addEventListener('click', async e => {
  const b = e.currentTarget;
  b.disabled = true;
  temizle(); goster('v-notlar', false);
  const t = $('telefon').getBoundingClientRect();
  if (t.top > innerHeight * .5) { $('telefon').scrollIntoView({ block: 'center', behavior: sakin ? 'auto' : 'smooth' }); await bekle(sakin ? 0 : 600); }
  for (const h of KOD) { kutu.value += h; ciz(); await bekle(sakin ? 0 : 190); }
  await bekle(sakin ? 0 : 450);
  ac();
  b.disabled = false; b.textContent = 'Yeniden göster';
});
ciz();

// App Store düğmeleri (numara magaza.js içinde)
for (const a of document.querySelectorAll('.store')) {
  if (APP_STORE) { a.href = APP_STORE; continue; }
  a.addEventListener('click', e => {
    e.preventDefault();
    (a.closest('footer') ?? document.querySelector('.say')).querySelector('.msg').textContent = 'App Store bağlantısı henüz açılmadı.';
    if (a.classList.contains('pill')) scrollTo({ top: 0 });
  });
}

// Örnek notun biçim düğmeleri
const kagit = $('kagit'), dugmeler = [...document.querySelectorAll('.tools button')];
const bak = () => {
  if (!kagit.contains(getSelection().anchorNode)) return;
  for (const b of dugmeler) if (!b.dataset.v) b.setAttribute('aria-pressed', document.queryCommandState(b.dataset.c));
};
for (const b of dugmeler) {
  b.addEventListener('pointerdown', e => e.preventDefault()); // seçim kaybolmasın
  b.addEventListener('mousedown', e => e.preventDefault());
  b.addEventListener('click', () => {
    if (!kagit.contains(getSelection().anchorNode)) {
      kagit.focus({ preventScroll: true });
      getSelection().selectAllChildren(kagit.querySelector('p') ?? kagit);
    }
    document.execCommand('styleWithCSS', false, true);
    let v = b.dataset.v ?? null;
    if (v && /255, 226, 122|ffe27a/.test(document.queryCommandValue('backColor'))) v = 'transparent';
    document.execCommand(b.dataset.c, false, v);
    bak();
  });
}
document.addEventListener('selectionchange', bak);
// Yapıştırılan metin yalnızca düz metin olarak girer
kagit.addEventListener('paste', e => { e.preventDefault(); document.execCommand('insertText', false, e.clipboardData.getData('text/plain')); });
}
