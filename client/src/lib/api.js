export const API_BASE = import.meta.env.VITE_API_URL || '';

export class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.status = status;
  }
}

async function request(path, options = {}) {
  const { token, ...fetchOptions } = options;
  const headers = { 'Content-Type': 'application/json', ...fetchOptions.headers };
  if (token) headers.Authorization = `Bearer ${token}`;

  let res;
  try {
    res = await fetch(`${API_BASE}${path}`, { ...fetchOptions, headers });
  } catch {
    throw new ApiError('Network error — is the API running?', 0);
  }

  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    if (res.status === 401) {
      window.dispatchEvent(new Event('travistan:unauthorized'));
    }
    throw new ApiError(body.message || res.statusText || 'Request failed', res.status);
  }

  if (res.status === 204) return null;
  return res.json();
}

export const api = {
  health: () => request('/api/health'),
  getRoads: () => request('/api/roads'),
  getGuides: (params = {}) => {
    const qs = new URLSearchParams(
      Object.entries(params).filter(([, v]) => v !== undefined && v !== '')
    ).toString();
    return request(`/api/guides${qs ? `?${qs}` : ''}`);
  },
  getGuide: (slug) => request(`/api/guides/${slug}`),
  submitReview: (slug, data) =>
    request(`/api/guides/${slug}/reviews`, { method: 'POST', body: JSON.stringify(data) }),
  submitContact: (data) =>
    request('/api/contact', { method: 'POST', body: JSON.stringify(data) }),

  login: (email, password) =>
    request('/api/admin/login', { method: 'POST', body: JSON.stringify({ email, password }) }),

  getAnalytics: (token) => request('/api/admin/analytics', { token }),
  getReviews: (token) => request('/api/admin/reviews', { token }),
  approveReview: (id, token) => request(`/api/admin/reviews/${id}/approve`, { method: 'POST', token }),
  deleteReview: (id, token) => request(`/api/admin/reviews/${id}`, { method: 'DELETE', token }),
  getMessages: (token) => request('/api/admin/messages', { token }),
  markMessageRead: (id, token) => request(`/api/admin/messages/${id}/read`, { method: 'PUT', token }),
  markAllMessagesRead: (token) =>
    request('/api/admin/messages/read-all', { method: 'PUT', token }),
  deleteMessage: (id, token) => request(`/api/admin/messages/${id}`, { method: 'DELETE', token }),
  changePassword: (currentPassword, newPassword, token) =>
    request('/api/admin/change-password', {
      method: 'POST',
      body: JSON.stringify({ currentPassword, newPassword }),
      token,
    }),
  getAllGuides: (token) => request('/api/admin/guides', { token }),
  getLeads: (token) => request('/api/admin/leads', { token }),
  trackLead: (slug, type) =>
    request(`/api/guides/${slug}/leads`, { method: 'POST', body: JSON.stringify({ type }) }),
  createRoad: (data, token) =>
    request('/api/admin/roads', { method: 'POST', body: JSON.stringify(data), token }),
  updateRoad: (id, data, token) =>
    request(`/api/admin/roads/${id}`, { method: 'PUT', body: JSON.stringify(data), token }),
  deleteRoad: (id, token) => request(`/api/admin/roads/${id}`, { method: 'DELETE', token }),
  createGuide: (data, token) =>
    request('/api/admin/guides', { method: 'POST', body: JSON.stringify(data), token }),
  updateGuide: (id, data, token) =>
    request(`/api/admin/guides/${id}`, { method: 'PUT', body: JSON.stringify(data), token }),
  deleteGuide: (id, token) => request(`/api/admin/guides/${id}`, { method: 'DELETE', token }),
  reorderGuides: (orderedIds, token) =>
    request('/api/admin/guides/reorder', { method: 'PUT', body: JSON.stringify({ orderedIds }), token }),
};
