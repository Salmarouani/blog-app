export function validatePostCreate(body) {
  const errors = {};

  if (!body.title || body.title.length < 3 || body.title.length > 120) {
    errors.title = 'Title must be between 3 and 120 characters';
  }
  if (!body.content || body.content.length < 10 || body.content.length > 10000) {
    errors.content = 'Content must be between 10 and 10000 characters';
  }
  if (!body.author || body.author.length < 2 || body.author.length > 60) {
    errors.author = 'Author must be between 2 and 60 characters';
  }
  if (body.tags && (!Array.isArray(body.tags) || body.tags.length > 20 || body.tags.some(t => typeof t !== 'string'))) {
    errors.tags = 'Tags must be an array of up to 20 strings';
  }

  return Object.keys(errors).length ? { value: null, error: errors } : { value: body, error: null };
}

export function validatePostUpdate(body) {
  const errors = {};
  const value = {};

  if (body.title !== undefined) {
    if (body.title.length < 3 || body.title.length > 120) {
      errors.title = 'Title must be between 3 and 120 characters';
    } else {
      value.title = body.title;
    }
  }
  if (body.content !== undefined) {
    if (body.content.length < 10 || body.content.length > 10000) {
      errors.content = 'Content must be between 10 and 10000 characters';
    } else {
      value.content = body.content;
    }
  }
  if (body.author !== undefined) {
    if (body.author.length < 2 || body.author.length > 60) {
      errors.author = 'Author must be between 2 and 60 characters';
    } else {
      value.author = body.author;
    }
  }
  if (body.tags !== undefined) {
    if (!Array.isArray(body.tags) || body.tags.length > 20 || body.tags.some(t => typeof t !== 'string')) {
      errors.tags = 'Tags must be an array of up to 20 strings';
    } else {
      value.tags = body.tags;
    }
  }

  return Object.keys(errors).length ? { value: null, error: errors } : { value, error: null };
}
