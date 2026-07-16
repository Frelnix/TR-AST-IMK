const countries = [
  {code:'ID', name:'Indonesia', color:'#e11d2e'},
  {code:'MY', name:'Malaysia', color:'#1a3e73'},
  {code:'SG', name:'Singapura', color:'#e11d2e'},
  {code:'VN', name:'Vietnam', color:'#c8102e'},
  {code:'PH', name:'Filipina', color:'#0038a8'},
];

const currencies = [
  {code:'IDR', name:'Rupiah', color:'#e11d2e'},
  {code:'MYR', name:'Ringgit Malaysia', color:'#1a3e73'},
  {code:'SGD', name:'Dolar Singapura', color:'#e11d2e'},
  {code:'VND', name:'Dong Vietnam', color:'#c8102e'},
  {code:'PHP', name:'Peso Filipina', color:'#0038a8'},
];

let selectedCountry = 0;
let selectedCurrency = 0;

const templates = {
  informasi: () => `
    <h2>Informasi Pribadi</h2>
    <div class="form-grid">
      <div class="field">
        <label>Nama Lengkap</label>
        <input type="text" placeholder="Masukkan nama lengkap" value="Jovan Pratama">
      </div>
      <div class="field">
        <label>Email</label>
        <input type="email" placeholder="Masukkan email" value="jovan.pratama@email.com">
      </div>
      <div class="field">
        <label>Nomor Telepon</label>
        <input type="tel" placeholder="Masukkan nomor telepon" value="+62 812 3456 7890">
      </div>
      <button class="btn-primary save-btn">Simpan Perubahan</button>
    </div>
  `,
  pemesanan: () => `
    <h2>Pemesanan Sebelumnya</h2>
    <div class="order-card">
      <div class="order-brand">🚌 LBus</div>
      <div class="order-route">
        <span>Salatiga</span> → <span>Jakarta</span>
        <span class="order-pax">👤 1</span>
      </div>
      <div class="order-meta">3 Jul 2026, 06:00 · Sinar Jaya</div>
    </div>
  `,
  metode: () => `
    <h2>Metode Pembayaran</h2>
    <div class="empty-state">
      ${emptyIllustration()}
      <div class="empty-title">Belum ada metode pembayaran</div>
      <div class="empty-sub">Tambahkan metode pembayaran agar transaksi lebih cepat di kemudian hari.</div>
      <button class="btn-primary">+ Tambahkan Metode Pembayaran</button>
    </div>
  `,
  rekening: () => `
    <h2>Rekening Pengembalian Dana</h2>
    <div class="empty-state">
      ${emptyIllustration()}
      <div class="empty-title">Tidak ada akun yang ditambahkan</div>
      <div class="empty-sub">Ketika anda memiliki akun, itu akan muncul disini</div>
      <button class="btn-primary">+ Tambahkan Rekening Baru</button>
    </div>
  `,
  negara: () => `
    <h2>Negara</h2>
    <div class="option-list" id="country-list"></div>
    <div class="confirm-wrap"><button class="btn-primary" style="width:100%;max-width:300px;">Konfirmasi</button></div>
  `,
  'mata-uang': () => `
    <h2>Mata Uang</h2>
    <div class="option-list" id="currency-list"></div>
    <div class="confirm-wrap"><button class="btn-primary" style="width:100%;max-width:300px;">Konfirmasi</button></div>
  `,
};

function emptyIllustration(){
  return `<svg width="140" height="120" viewBox="0 0 140 120" fill="none">
    <circle cx="70" cy="60" r="52" fill="#fdeceb"/>
    <rect x="38" y="42" width="64" height="46" rx="6" fill="#fff" stroke="#e11d2e" stroke-width="2.5"/>
    <circle cx="70" cy="62" r="12" fill="none" stroke="#e11d2e" stroke-width="2.5"/>
    <path d="M78 70l8 8" stroke="#e11d2e" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M52 42v-6a6 6 0 0112 0v6M64 42v-6a6 6 0 0112 0v6" stroke="#e11d2e" stroke-width="2.5" stroke-linecap="round"/>
  </svg>`;
}

function renderOptionList(container, list, selectedIndex, onSelect){
  container.innerHTML = list.map((item, i) => `
    <div class="option-row ${i === selectedIndex ? 'selected' : ''}" data-index="${i}">
      <div class="flag" style="background:${item.color}">${item.code}</div>
      <span>${item.name}</span>
      <div class="radio"></div>
    </div>
  `).join('');
  container.querySelectorAll('.option-row').forEach(row => {
    row.addEventListener('click', () => {
      onSelect(parseInt(row.dataset.index));
    });
  });
}

function renderContent(tab){
  const contentEl = document.getElementById('content');
  contentEl.innerHTML = templates[tab]();

  if(tab === 'negara'){
    const list = document.getElementById('country-list');
    const handleSelect = (i) => {
      selectedCountry = i;
      renderOptionList(list, countries, selectedCountry, handleSelect);
    };
    renderOptionList(list, countries, selectedCountry, handleSelect);
  }

  if(tab === 'mata-uang'){
    const list = document.getElementById('currency-list');
    const handleSelect = (i) => {
      selectedCurrency = i;
      renderOptionList(list, currencies, selectedCurrency, handleSelect);
    };
    renderOptionList(list, currencies, selectedCurrency, handleSelect);
  }
}

document.querySelectorAll('.nav-item').forEach(item => {
  item.addEventListener('click', () => {
    document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
    item.classList.add('active');
    renderContent(item.dataset.tab);
  });
});

// initial render
renderContent('pemesanan');