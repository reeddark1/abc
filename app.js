const STORAGE_KEY = 'osama_books';

function getBooks() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []; }
  catch (_) { return []; }
}

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>'"]/g, character => ({
    '&':'&amp;', '<':'&lt;', '>':'&gt;', "'":"&#39;", '"':'&quot;'
  })[character]);
}

const list = document.getElementById('books-list');
if (list) {
  const books = getBooks();
  document.getElementById('book-count').textContent = `${books.length} رواية`;
  if (!books.length) {
    list.innerHTML = '<div class="empty">لا توجد روايات منشورة حاليًا.<br>ستظهر الروايات هنا فور نشرها.</div>';
  } else {
    list.innerHTML = books.filter(book => book.published).map(book => `
      <a class="book-card" href="reader.html?id=${encodeURIComponent(book.id)}">
        <div class="cover">📖</div>
        <div class="book-info">
          <h3>${escapeHtml(book.title)}</h3>
          <p>${escapeHtml(book.description)}</p>
        </div>
      </a>
    `).join('');
  }
}

document.getElementById('year').textContent = new Date().getFullYear();
