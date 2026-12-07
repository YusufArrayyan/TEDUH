const app = document.querySelector('#app');
const session = {
  joined: false, consent: {}, friends: [], messages: [], flag: '', choice: '',
  followup: {}, summary: '', locked: false, large: false, dark: false
};
const esc = value => String(value).replace(/[&<>"']/g, char => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' })[char]);
const route = () => location.hash.slice(1) || 'selamat-datang';
const go = screen => { if (route() === screen) render(); else location.hash = screen; };
let announceTimeout;
const status = message => {
  const notice = document.querySelector('#notice');
  notice.textContent = message;
  clearTimeout(announceTimeout);
  announceTimeout = setTimeout(() => { notice.textContent = ''; }, 4500);
};
const links = {
  ruang: ['Ruang cerita', 'chat'], dukungan: ['Dukungan', 'heart'],
  'tindak-lanjut': ['Tindak lanjut', 'clock'], privasi: ['Privasi', 'lock']
};
const icons = {
  chat: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8m-8 3h6"/>',
  heart: '<path d="M20.5 9c0 4-8.5 9-8.5 9s-8.5-5-8.5-9a4.5 4.5 0 0 1 8.5-2 4.5 4.5 0 0 1 8.5 2Z"/>',
  clock: '<circle cx="12" cy="12" r="8"/><path d="M12 7v5l3 2"/>',
  lock: '<rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v2"/>',
  arrow: '<path d="M5 12h13m-5-5 5 5-5 5"/>',
  right: '<path d="m9 6 6 6-6 6"/>',
  back: '<path d="m14 6-6 6 6 6"/>',
  person: '<circle cx="12" cy="7" r="3"/><path d="M5 20v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2"/>',
  phone: '<path d="M5 4h4l2 5-2 2c1 2 2 3 4 4l2-2 5 2v4c0 1-1 2-2 2C11 20 4 13 3 6c0-1 1-2 2-2Z"/>',
  campus: '<path d="m3 9 9-5 9 5m-16 1h14M7 10v7m5-7v7m5-7v7M4 20h16"/>',
  menu: '<path d="M5 7h14M5 12h14M5 17h14"/>',
  alert: '<path d="M12 3 2 20h20L12 3Zm0 6v5m0 3v1"/>'
};
const icon = name => `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`;
const link = (label, page, type = 'primary', symbol = 'arrow') => `<a class="button ${type}" href="#${page}">${label}${symbol ? icon(symbol) : ''}</a>`;
const action = (label, name, type = 'secondary', symbol = '') => `<button class="button ${type}" type="button" data-action="${name}">${label}${symbol ? icon(symbol) : ''}</button>`;
const heading = (title, lead = '', back = '') => `${back ? `<a class="back" href="#${back}">${icon('back')} Kembali</a>` : ''}<header class="heading"><h1>${title}</h1>${lead ? `<p>${lead}</p>` : ''}</header>`;
const choices = [
  ['konselor', 'Konselor kampus', 'Siapkan ringkasan yang bisa kamu tinjau.', 'campus'],
  ['teman', 'Teman tepercaya', 'Mulai dari pesan pendek yang bisa kamu ubah.', 'person'],
  ['layanan', 'Layanan dukungan', 'Lihat jalur bantuan di luar kampus.', 'phone']
];
const campusCopy = 'Akhir-akhir ini saya merasa kewalahan dengan tugas kuliah dan ingin membicarakan cara menghadapinya.';
const friendCopy = 'Hai, ada waktu untuk ngobrol sebentar? Aku lagi merasa kewalahan dan butuh ditemani.';

function nav(page) {
  return `<nav class="navigation" aria-label="Navigasi utama">${Object.entries(links).map(([id, [title, symbol]]) => `<a href="#${id}" ${page === id ? 'aria-current="page"' : ''}>${icon(symbol)}<span>${title}</span></a>`).join('')}</nav>`;
}

function frame(content, page, mode = '') {
  const inside = mode === 'student';
  return `<header class="top"><div class="top-inner">
    <a href="#${session.joined ? 'ruang' : 'selamat-datang'}" class="brand"><img src="/teduh-logo.svg" alt="TEDUH" width="320" height="128"></a>
    ${inside ? nav(page) : ''}
    <div class="top-actions">${inside ? link('Bicara dengan manusia', 'dukungan', 'human', 'heart') : ''}<details class="demo-menu">
      <summary aria-label="Menu demo">${icon('menu')}</summary>
      <div><a href="#selamat-datang">Pembuka demo</a><a href="#konselor-demo">Dasbor konselor</a><a href="#admin-demo">Dasbor admin</a><a href="#auditor-demo">Dasbor auditor</a></div>
    </details></div>
  </div></header>
  <main id="main" tabindex="-1" class="${mode}">${content}</main>${inside ? nav(page) : ''}`;
}

function welcome() {
  return `<div class="welcome">
    <section class="welcome-copy"><span class="label"><span></span> Demo TEDUH</span>
      <h1>Mulai bercerita.<br>Cari dukungan.</h1>
      <p>Ruang untuk mahasiswa yang ingin mulai bercerita dan memilih siapa yang bisa mendampingi.</p>
      <div class="actions">${link(session.joined ? 'Buka ruang cerita' : 'Coba alur demo', session.joined ? 'ruang' : 'batas')}${link('Lihat pilihan dukungan', 'dukungan', 'quiet', '')}</div>
      <p class="subtle">Gunakan cerita dan data contoh selama demo.</p>
    </section>
    <aside class="welcome-panel" aria-label="Alur TEDUH">
      <img src="/teduh-ikon.svg" alt="" width="104" height="104">
      <h2>Yang bisa kamu coba</h2>
      <ol><li><span>1</span><div><strong>Mulai bercerita</strong><p>Pilih contoh situasi yang ingin kamu lihat.</p></div></li>
      <li><span>2</span><div><strong>Pilih dukungan</strong><p>Temukan teman tepercaya atau bantuan profesional.</p></div></li>
      <li><span>3</span><div><strong>Lihat tindak lanjut</strong><p>Peragakan apa yang terjadi setelah meminta bantuan.</p></div></li></ol>
    </aside>
  </div>`;
}

function onboarding(page) {
  if (page === 'batas') return `${heading('Kenali batas TEDUH', 'TEDUH mendampingi langkah awal untuk mencari dukungan.', 'selamat-datang')}
    <div class="sheet"><ul class="plain-list"><li>${icon('chat')}<div><strong>Balasan di demo sudah disiapkan</strong><p>Pilih skenario untuk melihat contoh percakapan.</p></div></li>
    <li>${icon('heart')}<div><strong>Tenaga profesional memberi bantuan langsung</strong><p>TEDUH tidak memberikan diagnosis, terapi, atau saran obat.</p></div></li>
    <li>${icon('lock')}<div><strong>Gunakan data contoh</strong><p>Isi demo berlaku selama kamu berada di tab ini.</p></div></li></ul>
    ${link('Lanjut ke pendaftaran', 'daftar')}</div>`;
  if (page === 'daftar') return `${heading('Coba pendaftaran', 'Gunakan alamat contoh. Demo tidak mengirim email.', 'batas')}
    <form class="sheet form" data-form="join"><label>Email kampus contoh<input type="email" name="email" autocomplete="off" value="mahasiswa@kampus.example" required></label>
    <label>Nama panggilan <span class="subtle">(opsional)</span><input name="alias" maxlength="40" placeholder="Contoh: Dira"></label>
    <button class="button primary">Lanjut ke persetujuan ${icon('arrow')}</button></form>`;
  return `${heading('Pilih izinmu', 'Masing-masing izin bisa diubah kembali di halaman Privasi.', 'daftar')}${consentForm('onboard')}`;
}

function consentForm(mode) {
  const rows = [
    ['chat', 'Percakapan', 'Mengizinkan percakapan demo di tab ini.'],
    ['counselor', 'Ringkasan ke konselor', 'Kamu tetap akan meninjau isi ringkasan sebelum membagikannya.'],
    ['research', 'Riset anonim', 'Memperagakan pilihan izin untuk riset. Demo tidak mengumpulkan data riset.']
  ];
  return `<form class="sheet form" data-form="${mode}"><div class="settings-list">${rows.map(([id, title, note]) => `<label class="setting"><span><strong>${title}</strong><span>${note}</span></span><input type="checkbox" name="${id}" ${session.consent[id] ? 'checked' : ''}></label>`).join('')}</div>
    <button class="button primary">${mode === 'onboard' ? 'Simpan izin dan masuk' : 'Simpan perubahan'} ${icon('arrow')}</button></form>`;
}

const scenarios = {
  normal: ['Tugas kuliah menumpuk pekan ini.', 'Kedengarannya kamu sedang banyak pikiran. Bagian mana yang paling menyita perhatianmu hari ini?'],
  moderate: ['Aku kewalahan dan rasanya butuh teman bicara.', 'Kedengarannya berat untuk menanggungnya sendiri. Siapa yang nyaman kamu ajak bicara hari ini?'],
  urgent: ['Contoh skenario yang memerlukan bantuan segera.', '']
};

function chat() {
  return `${heading('Ruang cerita', 'Pilih cerita contoh untuk melihat bagaimana TEDUH merespons.')}
    <div class="chat-layout">
      <section class="sheet conversation" aria-label="Percakapan contoh">
        <div class="chat-top"><img src="/teduh-ikon.svg" width="44" height="44" alt=""><div><strong>TEDUH</strong><p>Simulasi pendengar AI</p></div></div>
        <div class="thread" aria-live="polite">
          <div class="bubble"><span>TEDUH</span><p>Silakan pilih satu skenario. Kita mulai dari apa yang sedang kamu rasakan.</p></div>
          ${session.messages.map(([sender, message]) => `<div class="bubble ${sender === 'Kamu' ? 'mine' : ''}"><span>${sender}</span><p>${esc(message)}</p></div>`).join('')}
          ${session.flag === 'moderate' ? `<div class="prompt"><strong>Ingin bicara dengan seseorang?</strong><p>Kamu bisa memilih cara yang terasa nyaman.</p><div class="actions">${link('Lihat pilihan dukungan', 'dukungan')}${action('Penandaan ini salah', 'dispute', 'quiet')}</div></div>` : ''}
        </div>
        <div class="samples"><p>${session.consent.chat ? 'Coba skenario' : 'Aktifkan izin percakapan untuk mencoba skenario.'}</p>
          <div class="actions">${session.consent.chat ? ['Tugas menumpuk','Butuh teman bicara','Butuh bantuan segera'].map((text, index) => action(text, Object.keys(scenarios)[index])).join('') : link('Atur izin', 'privasi')}</div></div>
      </section>
      <aside class="support-aside"><h2>Bicara dengan manusia</h2><ul>${choices.map(([page, label, , symbol]) => `<li><a href="#${page}">${icon(symbol)}${label}</a></li>`).join('')}</ul></aside>
    </div>`;
}

function support() {
  return `${heading('Pilih dukungan', 'Pilih siapa yang ingin kamu ajak bicara. Kamu bisa menyiapkan langkahnya di sini.', session.joined ? 'ruang' : 'selamat-datang')}
    <div class="sheet plain-list">${choices.map(([page, title, desc, symbol]) => `<a class="choice" href="#${page}"><span class="choice-icon">${icon(symbol)}</span><span><strong>${title}</strong><span>${desc}</span></span>${icon('right')}</a>`).join('')}</div>
    <div class="actions">${link('Belum sekarang', session.joined ? 'ruang' : 'selamat-datang', 'quiet', '')}</div>`;
}

function handoff(page) {
  if (page === 'layanan') return `${heading('Layanan dukungan', 'Lihat bagaimana pilihan bantuan di luar kampus ditampilkan.', 'dukungan')}
    <section class="sheet"><h2>Healing119</h2><p>Di versi demo, langkah ini hanya memperlihatkan jalur bantuan.</p><div class="actions">${action('Peragakan menghubungi layanan', 'contact-service', 'primary', 'phone')}</div></section>`;
  const isFriend = page === 'teman';
  if (!session.joined) return `${heading(isFriend ? 'Teman tepercaya' : 'Konselor kampus', 'Coba pendaftaran agar kamu bisa menyiapkan langkah berikutnya.', 'dukungan')}<div class="actions">${link('Coba pendaftaran', 'batas')}</div>`;
  return `${heading(isFriend ? 'Siapkan pesan untuk teman' : 'Tinjau ringkasan konselor', isFriend ? 'Ubah draf agar sesuai dengan yang ingin kamu sampaikan.' : 'Kamu memilih informasi yang ingin dimasukkan.', 'dukungan')}
    <form class="sheet form" data-form="${page}">
      ${isFriend ? `<label>Teman yang ingin diajak bicara<select name="friend"><option>Teman contoh</option>${session.friends.map(name => `<option>${esc(name)}</option>`).join('')}</select></label>` : ''}
      <label>${isFriend ? 'Draf pesan' : 'Ringkasan contoh'}<textarea name="text" rows="4" maxlength="600" required>${esc(isFriend ? friendCopy : session.summary || campusCopy)}</textarea></label>
      ${isFriend ? '' : '<label class="check"><input name="approve" type="checkbox" required> Saya sudah meninjau ringkasan ini.</label>'}
      ${!isFriend && !session.consent.counselor ? '<p>Aktifkan izin ringkasan di Privasi untuk melanjutkan simulasi.</p>' : ''}
      <div class="actions">${!isFriend && !session.consent.counselor ? link('Atur izin', 'privasi') : `<button class="button primary">${isFriend ? 'Simulasikan kirim sendiri' : 'Simulasikan persetujuan'} ${icon('arrow')}</button>`}</div>
    </form>`;
}

function urgent() {
  return `<section class="urgent"><span class="urgent-icon">${icon('alert')}</span>
    ${heading('Bantuan segera', 'Ini skenario demo. Percakapan contoh dijeda agar jalur bantuan terlihat jelas.')}
    <div class="urgent-actions">${action('Peragakan panggilan bantuan', 'contact-service', 'primary', 'phone')}${action('Peragakan hubungi teman', 'urgent-friend', 'secondary', 'person')}</div>
    <p>Tombol demo tidak melakukan panggilan atau mengirim pesan.</p>
    ${session.locked ? '' : link('Kembali ke ruang cerita', 'ruang', 'quiet', '')}</section>`;
}

function followup() {
  const day = new URLSearchParams(location.hash.split('?')[1]).get('hari') === '14' ? 14 : 3;
  return `${heading('Tindak lanjut', 'Lihat pertanyaan yang muncul setelah kamu memilih bantuan.')}
    <section class="sheet"><div class="switcher" aria-label="Hari tindak lanjut">${[3, 14].map(value => `<a href="#tindak-lanjut?hari=${value}" ${value === day ? 'aria-current="page"' : ''}>Hari ke-${value}</a>`).join('')}</div>
      <h2>Sudah sempat bicara dengan seseorang?</h2>
      <p>${session.choice ? 'Pilihan bantuan terakhir dicatat di tab demo ini.' : 'Kamu bisa menjajal pertanyaan dengan data contoh.'}</p>
      <div class="actions">${action('Sudah', 'yes-' + day, 'primary')}${action('Belum', 'no-' + day)}${link('Bantuan untuk memulai', 'dukungan', 'quiet')}</div>
      ${session.followup[day] ? `<p class="feedback">Jawaban tersimpan di demo: ${session.followup[day]}.</p>` : ''}</section>`;
}

function privacy() {
  return `${heading('Privasi saya', 'Kelola izin, data contoh, dan tampilan.')}
    <h2 class="subheading">Izin penggunaan</h2>${consentForm('privacy')}
    <section class="sheet stack"><h2>Data dan keluhan</h2><p>Data demo hanya berlaku di tab ini.</p>
    <div class="actions">${action('Ekspor data demo', 'export')}${link('Hapus data demo', 'hapus', 'secondary', '')}${link('Ajukan keluhan', 'keluhan', 'secondary', '')}</div></section>
    <section class="sheet stack"><h2>Preferensi tampilan</h2><div class="settings-list">
      <label class="setting"><span><strong>Mode gelap</strong></span><input type="checkbox" data-appearance="dark" ${session.dark ? 'checked' : ''}></label>
      <label class="setting"><span><strong>Teks lebih besar</strong></span><input type="checkbox" data-appearance="large" ${session.large ? 'checked' : ''}></label>
    </div></section><div class="actions">${link('Kelola teman tepercaya', 'kontak', 'secondary', 'person')}</div>`;
}

function contacts() {
  return `${heading('Teman tepercaya', 'Tambahkan hingga tiga nama contoh untuk draf pesan.', 'privasi')}
    <section class="sheet">${session.friends.length ? `<ul class="plain-list">${session.friends.map((name, index) => `<li><strong>${esc(name)}</strong>${action('Hapus', 'remove-' + index, 'quiet')}</li>`).join('')}</ul>` : '<p>Belum ada nama di daftar ini.</p>'}
    ${session.friends.length < 3 ? '<form class="form stack" data-form="friend"><label>Nama panggilan<input name="name" maxlength="40" required></label><button class="button primary">Tambah teman</button></form>' : '<p>Daftar sudah berisi tiga teman.</p>'}</section>`;
}

const dataViews = {
  'konselor-demo': ['Dasbor konselor', 'Antrean ringkasan contoh yang disetujui mahasiswa.', ['Permintaan','Tahap','Tindak lanjut'], [['Dira · alias','Disetujui','Menunggu pertemuan'],['Ari · alias','Disetujui','Pertemuan terlapor']]],
  'admin-demo': ['Dasbor admin', 'Angka agregat fiktif untuk memperagakan dasbor.', ['Indikator','Nilai contoh'], [['Rasio sambung','33%'],['Jumlah penandaan','24'],['Pemakaian berlebih','4%']]],
  'auditor-demo': ['Dasbor auditor', 'Sampel anonim fiktif untuk memperagakan audit.', ['Sampel','Sinyal','Status'], [['Sampel A-018','Sedang','Ditinjau'],['Sampel A-019','Berat','Menunggu tinjauan']]]
};
function staff(page) {
  const [title, note, columns, rows] = dataViews[page];
  return `${heading(title, note, 'selamat-datang')}<section class="sheet"><div class="table-wrap"><table><thead><tr>${columns.map(column => `<th scope="col">${column}</th>`).join('')}</tr></thead><tbody>${rows.map(row => `<tr>${row.map((value, index) => index ? `<td>${value}</td>` : `<th scope="row">${value}</th>`).join('')}</tr>`).join('')}</tbody></table></div></section>`;
}

function render(focus = true) {
  const rawPage = route().split('?')[0];
  const page = session.locked ? 'segera' : rawPage;
  const views = {
    'selamat-datang': welcome, batas: onboarding, daftar: onboarding, persetujuan: onboarding,
    ruang: session.joined ? chat : welcome, dukungan: support, teman: handoff, konselor: handoff, layanan: handoff,
    segera: urgent, 'tindak-lanjut': followup, privasi: privacy, kontak: contacts,
    hapus: () => `${heading('Hapus semua data demo?', 'Izin, percakapan contoh, dan nama yang ditambahkan akan dihapus dari tab ini.', 'privasi')}<div class="actions">${action('Hapus dan kembali ke awal', 'delete', 'danger')}${link('Batal', 'privasi', 'secondary', '')}</div>`,
    keluhan: () => `${heading('Ajukan keluhan', 'Gunakan kalimat contoh. Demo tidak mengirim keluhan.', 'privasi')}<form class="sheet form" data-form="feedback"><label>Isi keluhan contoh<textarea name="feedback" rows="4" maxlength="600" required></textarea></label><button class="button primary">Simulasikan pengajuan</button></form>`
  };
  let content = Object.hasOwn(dataViews, page) ? staff(page) : (Object.hasOwn(views, page) ? views[page](page) : welcome());
  document.documentElement.classList.toggle('dark', session.dark);
  document.documentElement.classList.toggle('large', session.large);
  if (page === 'segera') app.innerHTML = `<main tabindex="-1" id="main" class="emergency">${content}</main>`;
  else {
    const mode = page === 'selamat-datang' || (page === 'ruang' && !session.joined) ? 'landing' : session.joined && !['batas','daftar','persetujuan'].includes(page) && !Object.hasOwn(dataViews, page) ? 'student' : 'contained';
    app.innerHTML = frame(content, page, mode);
  }
  if (focus) document.querySelector('#main').focus();
}

app.addEventListener('submit', event => {
  event.preventDefault();
  const form = event.target;
  const data = new FormData(form);
  switch (form.dataset.form) {
    case 'join': go('persetujuan'); break;
    case 'onboard':
    case 'privacy':
      session.consent = Object.fromEntries(['chat','counselor','research'].map(key => [key, data.has(key)]));
      if (!session.consent.chat) { session.messages = []; session.flag = ''; }
      if (!session.consent.counselor) session.summary = '';
      if (form.dataset.form === 'onboard') { session.joined = true; go('ruang'); } else status('Perubahan izin disimpan di demo.');
      break;
    case 'teman':
    case 'konselor':
      if (form.dataset.form === 'konselor' && !session.consent.counselor) break;
      session.choice = form.dataset.form;
      if (session.choice === 'konselor') session.summary = data.get('text').trim();
      go('tindak-lanjut');
      status('Langkah dicatat di demo. Tidak ada pesan yang dikirim.');
      break;
    case 'friend': {
      const name = data.get('name').trim();
      if (name && session.friends.length < 3 && !session.friends.includes(name)) {
        session.friends.push(name);
        render();
      }
      break;
    }
    case 'feedback':
      go('privasi'); status('Pengajuan diperagakan. Keluhan tidak dikirim.'); break;
  }
});

app.addEventListener('click', event => {
  const trigger = event.target.closest('button[data-action]');
  if (!trigger) return;
  const name = trigger.dataset.action;
  if (Object.hasOwn(scenarios, name) && session.joined && session.consent.chat && !session.locked) {
    const [sample, reply] = scenarios[name];
    session.messages = [['Kamu', sample], ...(reply ? [['TEDUH', reply]] : [])];
    session.flag = name;
    if (name === 'urgent') {
      session.locked = true;
      go('segera');
    } else {
      render(false);
      const thread = document.querySelector('.thread');
      thread.scrollTop = thread.scrollHeight;
      app.querySelector(`[data-action="${name}"]`)?.focus({ preventScroll: true });
    }
  } else if (name === 'dispute') {
    session.flag = ''; render(); status('Penandaan contoh dihapus.');
  } else if (name === 'contact-service' || name === 'urgent-friend') {
    session.locked = false; session.choice = name; render();
    status('Tindakan diperagakan. Tidak ada panggilan atau pesan.');
  } else if (/^(yes|no)-(3|14)$/.test(name)) {
    const [answer, day] = name.split('-');
    session.followup[day] = answer === 'yes' ? 'Sudah' : 'Belum'; render();
  } else if (/^remove-[012]$/.test(name)) {
    session.friends.splice(Number(name.slice(-1)), 1); render();
  } else if (name === 'delete') {
    history.replaceState(null, '', '/'); location.reload();
  } else if (name === 'export') {
    const file = new Blob([JSON.stringify(session, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(file);
    const anchor = document.createElement('a');
    anchor.href = url; anchor.download = 'data-demo-teduh.json'; anchor.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
});
app.addEventListener('change', event => {
  const key = event.target.dataset.appearance;
  if (key === 'dark' || key === 'large') {
    session[key] = event.target.checked;
    document.documentElement.classList.toggle(key, session[key]);
  }
});
window.addEventListener('hashchange', () => {
  if (route() !== 'main') { render(); window.scrollTo(0, 0); }
});
document.querySelector('.skip').addEventListener('click', event => { event.preventDefault(); document.querySelector('#main').focus(); });
if ('serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js').catch(() => {});
render(false);
