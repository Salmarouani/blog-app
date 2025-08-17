const API = 'http://localhost:3000/api/posts';

async function load() {
  const params = new URLSearchParams(location.search);
  const id = params.get('id');
  const el = document.getElementById('post');
  if(!id){ el.innerHTML = '<p class="small">No id provided</p>'; return }

  try{
    const res = await fetch(`${API}/${id}`);
    if (!res.ok) throw new Error('Not found');
    const json = await res.json();
    if (json.error) throw new Error(json.error.message || 'Error');
    const p = json.data;
    el.innerHTML = `\n      <h1>${escapeHtml(p.title)}</h1>\n      <p class="small">Created: ${new Date(p.createdAt).toLocaleString()}</p>\n      <div>${escapeHtml(p.content)}</div>\n    `;
  }catch(err){
    el.innerHTML = `<p class="small">${err.message}</p>`;
  }
}

function escapeHtml(s){ return String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;') }

load();
