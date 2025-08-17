import { findAll, findById, create, update, remove } from '../models/post-model.js';
import { validatePostCreate, validatePostUpdate} from '../utils/validate.js';
export async function getAllPosts(req, res, next){
    try {
        const { page, limit, sort, order, q } = req.query;
        const result = await findAll({ page, limit, sort, order, q });
        res.json({ data: result, error: null });
    }catch (err) {
        next(err);
    }
}

export async function getPostById(req, res, next) {
    try{
        const post = await findById(req.params.id);
        if(!post){
            return res.status(404).json({
                data: null,
                error: { message: 'Post not found'}
            });
        }
        res.json({ data: post, error: null });
    }catch (err) {
        next(err);
    }
}

export async function createPost(req, res, next) {
  try {
    const { value, error } = validatePostCreate(req.body);
    if (error) {
      return res.status(400).json({ data: null, error: { message: 'Validation failed', details: error } });
    }
    const post = await create(value);
    res.status(201).json({ data: post, error: null });
  } catch (err) {
    next(err);
  }
}

export async function updatePost(req, res, next) {
  try {
    const { value, error } = validatePostUpdate(req.body);
    if (error) {
      return res.status(400).json({ data: null, error: { message: 'Validation failed', details: error } });
    }
    const post = await update(req.params.id, value);
    if (!post) {
      return res.status(404).json({ data: null, error: { message: 'Post not found' } });
    }
    res.json({ data: post, error: null });
  } catch (err) {
    next(err);
  }
}

export async function deletePost(req, res, next) {
  try {
    const ok = await remove(req.params.id);
    if (!ok) {
      return res.status(404).json({ data: null, error: { message: 'Post not found' } });
    }
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}