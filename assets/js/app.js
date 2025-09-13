/* ====================================================== */
/*  ERSAC STOK DASHBOARD – CORE JS                        */
/* ====================================================== */

/* -------------- SAYFA İÇERİKLERİ (örnek) -------------- */
const pages = {
  dashboard: `
    <div class="kpi-row">
      <div class="card"><h3>Toplam Stok SKUs</h3><div class="value">1 247</div></div>
      <div class="card"><h3>Bugünkü Çıkış Adedi</h3><div class="value">38</div></div>
      <div class="card"><h3>Kritik Ürün</h3><div class="value" style="color:var(--ersac-danger)">7</div></div>
    </div>
    <div class="card">
      <h3>Son 7 Gün Stok Hareketi</h3>
      <canvas id="chartArea" height="90"></canvas>
    </div>
  `,
  'stok-giris': `
    <div class="card">
      <h2>Stok Girişi</h2>
      <form id="formStokIn" class="form-grid">
        <label>Ürün Kategorisi
          <select required><option>Split Klima</option><option>Klima Bakır Boru</option><option>Klima Gazı</option></select>
        </label>
        <label>Ürün Kodu<input type="text" placeholder="SGM09INVDHD" required></label>
        <label>Minimum Stok<input type="number" readonly></label>
        <label>Eklenecek Adet<input type="number" min="1" required></label>
        <div class="actions"><button type="submit" class="btn-primary">Kaydet</button></div>
      </form>
    </div>
  `,
  'malzeme-cikis': `<div class="card"><h2>Malzeme Çıkışı</h2><p>Müşteri seç, ürünleri düşür.</p></div>`,
  'raporlar': `<div class="card"><h2>Raporlar</h2><p>Tarih aralığı seç ve Excel / PDF indir.</p></div>`,
  'urun-kart': `<div class="card"><h2>Ürün Kartları</h2><p>Split Klima, Bakır Boru, Gaz tanımları.</p></div>`,
  kullanicilar: `<div class="card"><h2>Kullanıcılar</h2><p>Personel yetkilendirme ekranı.</p></div>`,
  ayarlar: `<div class="card"><h2>Ayarlar</h2><p>Şirket bilgileri, e-posta şablonu.</p></div>`
};

/* -------------- SAYFA YÜKLEME -------------- */
function loadPage(page) {
  document.getElementById('content').innerHTML = pages[page] || pages.dashboard;
  document.querySelector('.page-title').textContent =
    document.querySelector(`[data-page="${page}"]`)?.textContent.trim() || 'Dashboard';
  if (window.innerWidth <= 768) sidebar.classList.remove('open');
}

/* -------------- NAVİGASYON -------------- */
document.querySelectorAll('#sidebar nav a').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    document.querySelector('#sidebar nav a.active')?.classList.remove('active');
    link.classList.add('active');
    loadPage(link.dataset.page);
  });
});

/* -------------- HAMBURGER & COLLAPSE -------------- */
const hamburger = document.getElementById('hamburger');
const sidebar = document.getElementById('sidebar');
hamburger.onclick = () => sidebar.classList.toggle('open');

let collapsed = localStorage.getItem('sidebarCollapsed') === 'true';
if (collapsed) sidebar.classList.add('collapsed');

/* -------------- DARK MODE -------------- */
const toggleDark = document.getElementById('toggleDark');

// Sistem tercihi
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
if (prefersDark) document.documentElement.setAttribute('data-theme', 'dark');

// Manuel toggle
toggleDark.addEventListener('click', () => {
  const html = document.documentElement;
  html.hasAttribute('data-theme')
    ? html.removeAttribute('data-theme')
    : html.setAttribute('data-theme', 'dark');
});

/* -------------- ÇIKIŞ -------------- */
document.getElementById('logout').onclick = () => {
  if (confirm('Çıkış yapmak istiyor musunuz?')) location.reload();
};

/* -------------- İLK YÜKLEME -------------- */
loadPage('dashboard');