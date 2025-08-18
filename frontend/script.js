const API = 'http://localhost:3000/api/posts';

const postsContainer = document.getElementById('posts-container');
const createBtn = document.getElementById('createBtn');
const updateBtn = document.getElementById('updateBtn');

const newTitleInput = document.getElementById('newTitle');
const newAuthorInput = document.getElementById('newAuthor');
const newTagsInput = document.getElementById('newTags');
const newContentInput = document.getElementById('newContent');

const updateSection = document.getElementById('update');
const updateIdInput = document.getElementById('updateId');
const updateTitleInput = document.getElementById('updateTitle');
const updateAuthorInput = document.getElementById('updateAuthor');
const updateTagsInput = document.getElementById('updateTags');
const updateContentInput = document.getElementById('updateContent');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');

function escapeHtml(s) {
  return String(s || '').replace(/[&<>"']/g, (m) => ({ '&': '&', '<': '<', '>': '>', '"': '"', "'": '&#39;' }[m]));
}

async function loadPosts() {
  postsContainer.innerHTML = '';
  try {
    const res = await fetch(API);
    const json = await res.json();
    if (json.error) throw new Error(json.error.message || 'Error');
    const posts = Array.isArray(json.data.items) ? json.data.items : [];

    if (posts.length === 0) {
      postsContainer.innerHTML = '<p class="light-text">No posts yet. Create one!</p>';
      return;
    }

    posts.forEach(p => {
      const el = document.createElement('div');
      el.className = 'post-item';
      // Use dataset to store data and add event listeners programmatically to avoid escaping issues
      el.innerHTML = `
        <div>
          <h3>${escapeHtml(p.title)}</h3>
          <p class="light-text">ID: ${p.id}</p>
        </div>
        <div>
          <button class="btn btn-sm edit-btn"><i class="fas fa-edit"></i></button>
          <button class="btn btn-sm btn-danger" onclick="deletePost('${p.id}')"><i class="fas fa-trash"></i></button>
          <button class="btn btn-sm details-btn"><i class="fas fa-info-circle"></i></button>
        </div>
      `;
      const editBtn = el.querySelector('.edit-btn');
      editBtn.addEventListener('click', () => {
        showUpdateForm(p.id, p.title, p.author, p.tags, p.content);
      });
      const detailsBtn = el.querySelector('.details-btn');
      detailsBtn.addEventListener('click', () => {
        window.location.href = `post.html?id=${p.id}`;
      });
      postsContainer.appendChild(el);
    });
  } catch (err) {
    postsContainer.innerHTML = `<p class="light-text">${err.message}</p>`;
  }
}

createBtn?.addEventListener('click', async () => {
  const title = newTitleInput.value.trim();
  const author = newAuthorInput.value.trim();
  const tags = newTagsInput.value.trim().split(',').map(s => s.trim()).filter(Boolean);
  const content = newContentInput.value.trim();

  if (!title || !content || !author) {
    return alert('Title, author, and content are required.');
  }
  if (title.length < 3 || title.length > 120) {
    return alert('Title must be between 3 and 120 characters.');
  }
  if (author.length < 2 || author.length > 60) {
    return alert('Author must be between 2 and 60 characters.');
  }
  if (content.length < 10 || content.length > 10000) {
    return alert('Content must be between 10 and 10,000 characters.');
  }
  if (tags.length > 20) {
    return alert('You can have a maximum of 20 tags.');
  }

  try {
    const res = await fetch(API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, author, tags, content }),
    });
    const json = await res.json();
    if (json.error) throw new Error(JSON.stringify(json.error));
    alert('Post created successfully!');
    newTitleInput.value = '';
    newAuthorInput.value = '';
    newTagsInput.value = '';
    newContentInput.value = '';
    loadPosts();
  } catch (err) {
    alert('Error: ' + err.message);
  }
});

function showUpdateForm(id, title, author, tags, content) {
  updateSection.style.display = 'block';
  updateSection.scrollIntoView({ behavior: 'smooth' });
  updateIdInput.value = id;
  updateTitleInput.value = title;
  updateAuthorInput.value = author;
  // tags may be an array or a comma-separated string; handle both
  updateTagsInput.value = Array.isArray(tags) ? tags.join(', ') : (tags || '');
  updateContentInput.value = content;
}

updateBtn?.addEventListener('click', async () => {
  const id = updateIdInput.value;
  const title = updateTitleInput.value.trim();
  const author = updateAuthorInput.value.trim();
  const tags = updateTagsInput.value.trim().split(',').map(s => s.trim()).filter(Boolean);
  const content = updateContentInput.value.trim();

  if (!title || !content || !author) {
    return alert('Title, author, and content are required.');
  }

  try {
    const res = await fetch(`${API}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, author, tags, content }),
    });
    const json = await res.json();
    if (json.error) throw new Error(JSON.stringify(json.error));
    alert('Post updated successfully!');
    updateSection.style.display = 'none';
    loadPosts();
  } catch (err) {
    alert('Error: ' + err.message);
  }
});

async function deletePost(id) {
  if (!confirm('Are you sure you want to delete this post?')) return;

  try {
    const res = await fetch(`${API}/${id}`, { method: 'DELETE' });
    if (res.status === 204) {
      alert('Post deleted successfully!');
      loadPosts();
    } else {
      const json = await res.json();
      if (json.error) throw new Error(json.error.message || 'Error');
    }
  } catch (err) {
    alert(err.message);
  }
}

window.deletePost = deletePost;
window.showUpdateForm = showUpdateForm;

searchBtn?.addEventListener('click', async () => {
  const id = searchInput.value.trim();
  if (!id) {
    return loadPosts();
  }
  postsContainer.innerHTML = '';
  try {
    const res = await fetch(`${API}/${id}`);
    const json = await res.json();
    if (json.error) throw new Error(json.error.message || 'Error');
    const p = json.data;
    const el = document.createElement('div');
    el.className = 'post-item';
    el.innerHTML = `
      <div>
        <h3>${escapeHtml(p.title)}</h3>
        <p class="light-text">ID: ${p.id}</p>
      </div>
      <div>
        <button class="btn btn-sm edit-btn"><i class="fas fa-edit"></i></button>
        <button class="btn btn-sm btn-danger" onclick="deletePost('${p.id}')"><i class="fas fa-trash"></i></button>
        <button class="btn btn-sm details-btn"><i class="fas fa-info-circle"></i></button>
      </div>
    `;
    const editBtn = el.querySelector('.edit-btn');
    editBtn.addEventListener('click', () => {
      showUpdateForm(p.id, p.title, p.author, p.tags, p.content);
    });
    const detailsBtn = el.querySelector('.details-btn');
    detailsBtn.addEventListener('click', () => {
      window.location.href = `post.html?id=${p.id}`;
    });
    postsContainer.appendChild(el);
  } catch (err) {
    postsContainer.innerHTML = `<p class="light-text">${err.message}</p>`;
  }
});

loadPosts();
