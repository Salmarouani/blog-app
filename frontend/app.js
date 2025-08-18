const API = 'http://localhost:3000/api/posts';
const postsContainer = document.getElementById('posts-container');
const searchBtn = document.getElementById('searchBtn');
const searchInput = document.getElementById('searchInput');

async function loadPosts(query = '') {
  postsContainer.innerHTML = '';
  try {
    const url = query ? `${API}?q=${encodeURIComponent(query)}` : API;
    const res = await fetch(url);
    if (!res.ok) throw new Error('Failed to fetch posts');
    const json = await res.json();
    if (json.error) throw new Error(json.error.message || 'Error');
    const posts = Array.isArray(json.data.items) ? json.data.items : [];

    if (posts.length === 0) {
      postsContainer.innerHTML = '<p class="light-text">No posts yet.</p>';
    }

    posts.forEach(p => {
      const d = document.createElement('div');
      d.className = 'post card';
      d.innerHTML = `
        <h2>${escapeHtml(p.title)}</h2>
        <p>${escapeHtml((p.content || '').slice(0, 140))}...</p>
        <a href="post.html?id=${p.id}">Read more</a>
      `;
      postsContainer.appendChild(d);
    });
  } catch (err) {
    postsContainer.innerHTML = `<p class="light-text">${err.message}</p>`;
  }
}

function escapeHtml(s) {
  return String(s || '').replace(/[&<>"']/g, (m) => ({ '&': '&', '<': '<', '>': '>', '"': '"', "'": '&#39;' }[m]));
}

searchBtn?.addEventListener('click', () => {
  const query = (searchInput?.value || '').trim();
  loadPosts(query);
});

loadPosts();
