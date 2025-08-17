const API = 'http://localhost:3000/api/posts';
const postsContainer = document.getElementById('posts-container');
const searchBtn = document.getElementById('searchBtn');
const searchId = document.getElementById('searchId');

async function loadPosts(){
  postsContainer.innerHTML = '';
  try{
    const res = await fetch(`${API}`);
    if(!res.ok) throw new Error('Failed');
    const json = await res.json();
    if(json.error) throw new Error(json.error.message || 'Error');
    const posts = Array.isArray(json.data.items) ? json.data.items : json.data || [];

    if(posts.length === 0) postsContainer.innerHTML = '<p class="small">No posts yet</p>';

    posts.forEach(p => {
      const d = document.createElement('div'); d.className='post card';
      d.innerHTML = `\n        <h2>${escapeHtml(p.title)}</h2>\n        <p>${escapeHtml((p.content||'').slice(0,140))}...</p>\n        <a href="post.html?id=${p.id}">Read more</a>\n      `;
      postsContainer.appendChild(d);
    });
  }catch(err){
    postsContainer.innerHTML = `<p class="small">${err.message}</p>`;
  }
}

function escapeHtml(s){ return String(s||'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;') }

searchBtn?.addEventListener('click', ()=>{
  const id = (searchId?.value||'').trim();
  if(!id) return alert('Enter an ID');
  location.href = `post.html?id=${encodeURIComponent(id)}`;
});

loadPosts();

const backToTopButton = document.getElementById("back-to-top");

window.onscroll = function() {
  scrollFunction();
};

function scrollFunction() {
  if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
    backToTopButton.style.display = "block";
  } else {
    backToTopButton.style.display = "none";
  }
}

backToTopButton.addEventListener("click", function() {
  document.body.scrollTop = 0;
  document.documentElement.scrollTop = 0;
});
