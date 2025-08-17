const API = 'http://localhost:3000/api/posts';

async function loadPosts(){
  const container = document.getElementById('posts');
  container.innerHTML = '';
  try{
    const res = await fetch(API);
    const json = await res.json();
    if(json.error) throw new Error(json.error.message || 'Error');
    const posts = Array.isArray(json.data.items) ? json.data.items : json.data || [];
    posts.forEach(p => {
      const el = document.createElement('div'); el.className='post';
      el.innerHTML = `<h3>${escapeHtml(p.title)}</h3><p>${escapeHtml(p.content)}</p><small class="small">${p.id}</small>`;
      container.appendChild(el);
    });
  }catch(err){ container.innerHTML = `<p class="small">${err.message}</p>` }
}

function escapeHtml(s){ return String(s||'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;') }

// create
document.getElementById('createBtn')?.addEventListener('click', async ()=>{
  const title = (document.getElementById('newTitle').value||'').trim();
  const content = (document.getElementById('newContent').value||'').trim();
  const author = (document.getElementById('newAuthor').value||'').trim();
  const tagsRaw = (document.getElementById('newTags').value||'').trim();
  const tags = tagsRaw ? tagsRaw.split(',').map(s=>s.trim()).filter(Boolean) : undefined;

  // Client-side validation to match backend rules
  const errors = [];
  if(title.length < 3 || title.length > 120) errors.push('Title must be 3-120 chars');
  if(content.length < 10 || content.length > 10000) errors.push('Content must be 10-10000 chars');
  if(author.length < 2 || author.length > 60) errors.push('Author must be 2-60 chars');
  if(tags && (!Array.isArray(tags) || tags.length > 20)) errors.push('Tags must be up to 20 items');
  if(errors.length) return alert('Validation: ' + errors.join('; '));

  try{
    const res = await fetch(API, { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({title,content,author,tags}) });
    const json = await res.json(); if(json.error) throw new Error(JSON.stringify(json.error));
    alert('Created: '+json.data.id); loadPosts();
  }catch(err){ alert('Error: '+err.message) }
});

// update
document.getElementById('updateBtn')?.addEventListener('click', async ()=>{
  const id = (document.getElementById('updateId').value||'').trim();
  const title = (document.getElementById('updateTitle').value||'').trim();
  const content = (document.getElementById('updateContent').value||'').trim();
  const author = (document.getElementById('updateAuthor').value||'').trim();
  const tagsRaw = (document.getElementById('updateTags').value||'').trim();
  const tags = tagsRaw ? tagsRaw.split(',').map(s=>s.trim()).filter(Boolean) : undefined;

  if(!id) return alert('Provide ID');
  const payload = {};
  if(title) payload.title = title; if(content) payload.content = content; if(author) payload.author = author; if(tags) payload.tags = tags;

  try{
    const res = await fetch(`${API}/${id}`, { method:'PUT', headers:{'Content-Type':'application/json'}, body:JSON.stringify(payload) });
    const json = await res.json(); if(json.error) throw new Error(JSON.stringify(json.error));
    alert('Updated'); loadPosts();
  }catch(err){ alert('Error: '+err.message) }
});

// delete
document.getElementById('deleteBtn')?.addEventListener('click', async ()=>{
  const id = document.getElementById('deleteId').value;
  if(!id) return alert('Provide id');
  try{
    const res = await fetch(`${API}/${id}`, { method:'DELETE' });
    if(res.status === 204){ alert('Deleted'); loadPosts(); return }
    const json = await res.json(); if(json.error) throw new Error(json.error.message||'Err');
    alert('Deleted'); loadPosts();
  }catch(err){ alert(err.message) }
});

loadPosts();
