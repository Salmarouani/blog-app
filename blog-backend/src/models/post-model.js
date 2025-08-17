
import { readJson, writeJsonAtomic } from '../utils/file-store.js';
import { v4 as uuid } from 'uuid';

const STORE = 'data/posts.json';

function normalizeSort(sort) {
    return ['createdAt', 'title'].includes(sort) ? sort : 'createdAt';
}

function normalizeOrder(order){
    return String(order).toLowerCase() === 'asc' ? 'asc' : 'desc';
}

function cmp(a, b){
    if (a < b) return -1;
    if (a > b) return 1;
    return 0;
}

export async function findAll({ page = 1, limit = 10, sort = 'createdAt', order = 'desc', q = ''} = {}){
    const db = await readJson(STORE, { posts: [] });
    let items = Array.isArray(db.posts) ? JSON.parse(JSON.stringify(db.posts)) : [];

    // Search
    if (q){
        const needle = String(q).toLowerCase();
        items = items.filter(p =>
            (p.title ?? '').toLowerCase().includes(needle) ||
            (p.content ?? '').toLowerCase().includes(needle)
        );
    }

    // sort
    const s = normalizeSort(sort);
    const o = normalizeOrder(order);
    items.sort((a, b) => {
        const av = s === 'createdAt' ? new Date(a.createdAt).getTime() : (a.title ?? '');
        const bv = s === 'createdAt' ? new Date(b.createdAt).getTime() : (b.title ?? '');
        const base = cmp(av, bv);
        return o === 'asc' ? base : -base;
    });

    // paginate
    const p = Math.max(1, parseInt(page, 10) || 1);
    const l = Math.max(1, Math.min(100, parseInt(limit, 10) || 10));
    const total = items.length;
    const start = (p - 1) * l;
    const paged = items.slice(start, start + l);
    return { items: paged, page: p, limit: l, total };
}

export async function findById(id) {
    const db = await readJson(STORE, { posts: []});
    return (db.posts || []).find(p => p.id === id) || null;
}



export async function create(data) {
    const db = await readJson(STORE, { posts: [] });
    const now = new Date().toISOString();
    const post = { id: uuid(), createdAt: now, updatedAt: now, ...data };

    db.posts.push(post);
    await writeJsonAtomic(STORE, db);
    return post;
}


export async function update(id, updates) {
    const db = await readJson(STORE, { posts: []});
    const idx = db.posts.findIndex(p => p.id === id);
    if(idx === -1) return null;

    db.posts[idx] = { ...db.posts[idx], ...updates, updatedAt: new Date().toISOString() };
    await writeJsonAtomic(STORE, db);
    return db.posts[idx];
}

export async function remove(id) {
    const db = await readJson(STORE, { posts: []});
    const idx = db.posts.findIndex(p => p.id === id);
    if( idx === -1) return false;

    db.posts.splice(idx, 1);
    await writeJsonAtomic(STORE, db);
    return true;
}
