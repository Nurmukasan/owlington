let user, tab;

const CLIENT_TABS = [['all', 'Барлығы'], ['new', 'Жаңа'], ['accepted', 'Қабылданды'], ['in_progress', 'Орындалуда'], ['done', 'Орындалды'], ['cancelled', 'Бас тартылды']];
const SPEC_TABS = [['available', '🔔 Жаңа өтінімдер'], ['accepted', 'Қабылдағандарым'], ['in_progress', 'Орындалуда'], ['done', 'Орындалды']];

(async () => {
  user = await renderNav();
  if (!user) return (location.href = '/login.html');
  const isSpec = user.role === 'specialist';
  document.getElementById('hello').textContent = `Сәлем, ${user.fullName}!`;
  document.getElementById('profile').innerHTML = isSpec
    ? `Маман · ${esc(user.city)} · <span class="stars">${stars(user.specialistInfo.ratingAvg)}</span>
       ${user.specialistInfo.ratingAvg} (${user.specialistInfo.ratingCount} пікір) ·
       ${user.specialistInfo.services.map((s) => esc(s.icon + ' ' + s.name)).join(', ')}`
    : `Клиент · ${esc(user.city)} · ${esc(user.phone)}`;

  if (!isSpec) {
    document.getElementById('newReq').classList.remove('hidden');
    const services = await api('/api/services');
    document.getElementById('service').innerHTML =
      '<option value="">— таңдаңыз —</option>' + services.map((s) => `<option value="${s._id}">${esc(s.icon + ' ' + s.name)}</option>`).join('');
  }

  const tabs = isSpec ? SPEC_TABS : CLIENT_TABS;
  tab = tabs[0][0];
  const tabsEl = document.getElementById('tabs');
  tabsEl.innerHTML = tabs.map(([k, v]) => `<button data-k="${k}">${v}</button>`).join('');
  tabsEl.onclick = (e) => { if (e.target.dataset.k) { tab = e.target.dataset.k; load(); } };
  load();
})();

async function load() {
  document.querySelectorAll('#tabs button').forEach((b) => b.classList.toggle('active', b.dataset.k === tab));
  const list = document.getElementById('list');
  let items;
  try {
    items = tab === 'available'
      ? await api('/api/requests/available')
      : await api('/api/requests/my' + (tab !== 'all' ? '?status=' + tab : ''));
  } catch (e) { list.innerHTML = `<p class="msg err">${esc(e.message)}</p>`; return; }
  list.innerHTML = items.length ? items.map(card).join('') : '<p class="muted">Өтінімдер жоқ.</p>';
}

function card(r) {
  const isSpec = user.role === 'specialist';
  const date = r.preferredDate ? new Date(r.preferredDate).toLocaleString('kk-KZ') : '—';
  const who = isSpec
    ? `👤 Клиент: ${esc(r.client?.fullName)} ${r.status !== 'new' ? '· ' + esc(r.client?.phone) : ''}`
    : r.specialist ? `🧰 Маман: ${esc(r.specialist.fullName)} · ${esc(r.specialist.phone)}` : '🧰 Маман әлі тағайындалмаған';

  const btn = (status, text, cls = '') => `<button class="btn small ${cls}" onclick="setStatus('${r._id}','${status}')">${text}</button>`;
  let actions = '';
  if (isSpec) {
    if (r.status === 'new') actions = btn('accepted', '✅ Қабылдау', 'ok');
    if (r.status === 'accepted') actions = btn('in_progress', '▶️ Бастау') + btn('cancelled', 'Бас тарту', 'ghost');
    if (r.status === 'in_progress') actions = btn('done', '🏁 Аяқтау', 'ok');
  } else {
    if (['new', 'accepted'].includes(r.status)) actions = btn('cancelled', 'Бас тарту', 'bad');
    if (r.status === 'done' && !r.reviewed) actions = `<button class="btn small warn" onclick="openReview('${r._id}')">⭐ Бағалау</button>`;
    if (r.reviewed) actions = '<span class="muted">✔ Бағаланды</span>';
  }

  return `<div class="card req">
    <div class="req-head"><b>${esc(r.service?.icon)} ${esc(r.title)}</b><span class="badge s-${r.status}">${STATUS[r.status]}</span></div>
    <div class="muted">${esc(r.service?.name)} · 📍 ${esc(r.address)} · 🗓 ${date}</div>
    ${r.description ? `<div>${esc(r.description)}</div>` : ''}
    <div class="muted">${who}</div>
    <details class="muted"><summary>Статус тарихы</summary>
      ${r.history.map((h) => `<div>${new Date(h.at).toLocaleString('kk-KZ')} — ${STATUS[h.status]}${h.note ? ': ' + esc(h.note) : ''}</div>`).join('')}
    </details>
    <div class="actions">${actions}</div>
  </div>`;
}

async function setStatus(id, status) {
  if (status === 'cancelled' && !confirm('Өтінімнен бас тартасыз ба?')) return;
  try {
    await api(`/api/requests/${id}/status`, { method: 'PATCH', body: { status } });
    load();
  } catch (e) { alert(e.message); }
}

// Клиент: жаңа өтінім жіберу
document.getElementById('reqForm').onsubmit = async (e) => {
  e.preventDefault();
  const msg = document.getElementById('reqMsg');
  const body = Object.fromEntries(new FormData(e.target));
  if (!body.service) return showMsg(msg, 'Қызмет түрін таңдаңыз');
  try {
    await api('/api/requests', { method: 'POST', body });
    showMsg(msg, 'Өтінім жіберілді! Маман жақын арада қабылдайды.', true);
    e.target.reset();
    tab = 'all';
    load();
  } catch (err) { showMsg(msg, err.message); }
};

// Бағалау
let reviewId, rating = 5;
const pick = document.getElementById('starPick');
function drawStars() {
  pick.innerHTML = [1, 2, 3, 4, 5].map((i) => `<span data-v="${i}" class="${i <= rating ? 'on' : ''}">★</span>`).join('');
}
pick.onclick = (e) => { if (e.target.dataset.v) { rating = +e.target.dataset.v; drawStars(); } };
function openReview(id) {
  reviewId = id; rating = 5; drawStars();
  document.getElementById('comment').value = '';
  document.getElementById('revMsg').className = 'msg';
  document.getElementById('reviewDlg').showModal();
}
document.getElementById('sendReview').onclick = async () => {
  try {
    await api(`/api/requests/${reviewId}/review`, { method: 'POST', body: { rating, comment: document.getElementById('comment').value } });
    document.getElementById('reviewDlg').close();
    load();
  } catch (e) { showMsg(document.getElementById('revMsg'), e.message); }
};
