// Basic checks for product and download data sent by the admin panel.
const MAX_BYTES = 200 * 1024;
const LINK_FIELDS = ['image', 'file'];

function hasUnsafeKey(value) {
  if (!value || typeof value !== 'object') return false;
  return Object.entries(value).some(
    ([key, v]) => key.startsWith('$') || key === '__proto__' || hasUnsafeKey(v)
  );
}

export function checkCatalog(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) return 'Invalid data.';
  if (JSON.stringify(body).length > MAX_BYTES) return 'The data is too large.';
  if (hasUnsafeKey(body)) return 'Field names cannot start with $.';
  for (const field of LINK_FIELDS) {
    const link = String(body[field] || '');
    if (link && !/^(\/(?!\/)|https:\/\/)/.test(link)) return field + ' must start with / or https://';
  }
  return '';
}
