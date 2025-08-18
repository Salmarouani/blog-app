const API = 'http://localhost:3000/api/posts';

async function load() {
  const params = new URLSearchParams(location.search);
  const id = params.get('id');
  const el = document.getElementById('post-content');
  if(!id){ el.innerHTML = '<p class="small">No id provided</p>'; return }

  try{
    const res = await fetch(`${API}/${id}`);
    if (!res.ok) throw new Error('Not found');
    const json = await res.json();
    if (json.error) throw new Error(json.error.message || 'Error');
    const p = json.data;
    el.innerHTML = `
      <h1>${escapeHtml(p.title)}</h1>
      <p class="small">By ${escapeHtml(p.author)}</p>
      <p class="small">Created: ${new Date(p.createdAt).toLocaleString()}</p>
      <p class="small">Tags: ${p.tags.map(t => `#${escapeHtml(t)}`).join(' ')}</p>
      <hr>
      <div>${escapeHtml(p.content)}</div>
    `;
  }catch(err){
    el.innerHTML = `<p class="small">${err.message}</p>`;
  }
}

function escapeHtml(s){ return String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;') }

load();
