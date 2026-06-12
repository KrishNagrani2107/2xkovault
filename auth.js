const _AC = { u: 'KarmaVR_', p: '$Krishbabaji2331' };
const _SK = '2xko_session';
const _UK = '2xko_users';

function authSession() {
  try { return JSON.parse(localStorage.getItem(_SK)); } catch { return null; }
}
function authLoggedIn() { return !!authSession(); }
function authIsAdmin() { const s = authSession(); return s && s.u === _AC.u; }
function authUser() { const s = authSession(); return s ? s.u : null; }

function authLogin(u, p) {
  if (u === _AC.u && p === _AC.p) {
    localStorage.setItem(_SK, JSON.stringify({ u }));
    return { ok: true };
  }
  const users = JSON.parse(localStorage.getItem(_UK) || '[]');
  if (users.find(x => x.u === u && x.p === p)) {
    localStorage.setItem(_SK, JSON.stringify({ u }));
    return { ok: true };
  }
  return { ok: false, msg: 'Incorrect username or password.' };
}

function authRegister(u, p, p2) {
  if (!u || !p) return { ok: false, msg: 'All fields are required.' };
  if (u.length < 3) return { ok: false, msg: 'Username must be at least 3 characters.' };
  if (p.length < 6) return { ok: false, msg: 'Password must be at least 6 characters.' };
  if (p !== p2) return { ok: false, msg: 'Passwords do not match.' };
  if (u.toLowerCase() === _AC.u.toLowerCase()) return { ok: false, msg: 'That username is reserved.' };
  const users = JSON.parse(localStorage.getItem(_UK) || '[]');
  if (users.find(x => x.u.toLowerCase() === u.toLowerCase())) return { ok: false, msg: 'Username already taken.' };
  users.push({ u, p });
  localStorage.setItem(_UK, JSON.stringify(users));
  return { ok: true };
}

function authLogout() {
  localStorage.removeItem(_SK);
  location.href = 'index.html';
}

function authUpdateNav() {
  const el = document.getElementById('nav-user-area');
  if (!el) return;
  const u = authUser();
  if (u) {
    el.innerHTML = `
      ${authIsAdmin() ? '<a href="requests.html" class="btn-nav-requests">Requests</a>' : ''}
      <a href="saved.html" class="btn-nav-saved">★ Saved</a>
      <span class="nav-username">${u}${authIsAdmin() ? '<span class="nav-admin-tag">ADMIN</span>' : ''}</span>
      <button class="btn-nav-action" onclick="authLogout()">Logout</button>`;
  } else {
    el.innerHTML = `
      <a href="login.html" class="btn-nav-action">Login</a>
      <a href="register.html" class="btn-nav-register">Register</a>`;
  }
}
