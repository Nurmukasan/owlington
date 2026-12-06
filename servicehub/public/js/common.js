// Ортақ функциялар: API сұраулары, header, статус атаулары
const STATUS = {
  new: 'Жаңа', accepted: 'Қабылданды', in_progress: 'Орындалуда', done: 'Орындалды', cancelled: 'Бас тартылды',
};

async function api(url, opts = {}) {
  const res = await fetch(url, {
    method: opts.method || 'GET',
    headers: { 'Content-Type': 'application/json' },
    body: opts.body ? JSON.stringify(opts.body) : undefined,
    credentials: 'same-origin',
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'Қате');
  return data;
}

function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function stars(n) {
  const r = Math.round(n || 0);
  return '★'.repeat(r) + '☆'.repeat(5 - r);
}

function showMsg(el, text, ok = false) {
  el.textContent = text;
  el.className = 'msg ' + (ok ? 'ok' : 'err');
}

async function currentUser() {
  try { return (await api('/api/auth/me')).user; } catch { return null; }
}

async function renderNav() {
  const nav = document.querySelector('nav');
  const user = await currentUser();
  nav.innerHTML = user
    ? `<span class="muted">${esc(user.fullName)} · ${user.role === 'specialist' ? 'Маман' : 'Клиент'}</span>
       <a class="btn small" href="/dashboard.html">Жеке кабинет</a>
       <button class="btn small ghost" id="logout">Шығу</button>`
    : `<a class="btn small ghost" href="/login.html">Кіру</a><a class="btn small" href="/register.html">Тіркелу</a>`;
  const lo = document.getElementById('logout');
  if (lo) lo.onclick = async () => { await api('/api/auth/logout', { method: 'POST' }); location.href = '/'; };
  return user;
}
