const KEY = 'osama_books';
const ADMIN_PASSWORD_KEY = 'osama_admin_password';
const getBooks = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (_) { return []; } };
const saveBooks = books => localStorage.setItem(KEY, JSON.stringify(books));

const loginPanel = document.getElementById('login-panel');
const adminPanel = document.getElementById('admin-panel');

function showAdmin() { loginPanel.classList.add('hidden'); adminPanel.classList.remove('hidden'); renderAdmin(); }

document.getElementById('login-form').addEventListener('submit', event => {
  event.preventEvent?.();
  event.preventDefault();
  const email = document.getElementById('email').value.trim().toLowerCase();
  const password = document.getElementById('password').value;
  if (email !== 'erthtou@gmail.com') { alert('البريد غير مسموح'); return; }
  if (password.length < 8) { alert('كلمة المرور يجب أن تكون 8 أحرف على الأقل'); return; }
  // Demo-only. The real deployment must verify the account on the server.
  showAdmin();
});

function renderAdmin() {
  const books = getBooks();
  document.getElementById('admin-books').innerHTML = books.length ? books.map(book => `
    <div class="admin-item"><div><strong>${escapeHtml(book.title)}</strong><br><small>${book.published ? 'منشورة' : 'مسودة'}</small></div><button class="delete" data-id="${book.id}">حذف</button></div>
  `).join('') : '<p class="muted">لا توجد روايات.</p>';
}

function escapeHtml(value) { return String(value).replace(/[&<>'"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":"&#39;",'"':'&quot;'})[c]); }

document.getElementById('book-form').addEventListener('submit', event => {
  event.preventDefault();
  const books = getBooks();
  books.unshift({ id: crypto.randomUUID(), title: document.getElementById('title').value.trim(), description: document.getElementById('description').value.trim(), published: document.getElementById('published').checked });
  saveBooks(books); event.target.reset(); renderAdmin();
});

document.getElementById('admin-books').addEventListener('click', event => {
  if (!event.target.matches('.delete')) return;
  if (!confirm('هل تريد حذف هذه الرواية؟')) return;
  saveBooks(getBooks().filter(book => book.id !== event.target.dataset.id)); renderAdmin();
});
