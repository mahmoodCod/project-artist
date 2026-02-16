function validatePageData(data) {
  const errors = [];

  if (!data.title || typeof data.title !== 'string') {
    errors.push('Title is required and must be a string.');
  }

  if (!data.slug || typeof data.slug !== 'string') {
    errors.push('Slug is required and must be a string.');
  }

  if (!data.content || !Array.isArray(data.content)) {
    errors.push('Content is required and must be an array.');
  } else {
    data.content.forEach((item, index) => {
      if (!item.type || typeof item.type !== 'string') {
        errors.push(`Content item at index ${index} must have a type.`);
      }
      if (!('value' in item)) {
        errors.push(`Content item at index ${index} must have a value.`);
      }
    });
  }

  return errors;
}

module.exports = { validatePageData };
