const API_URL = '/api/notices';

export const apiService = {
  // 1. GET ALL
  async getAllNotices() {
    const res = await fetch(API_URL);
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.error || 'Failed to fetch notices');
    }
    return res.json();
  },

  // 2. POST (Create)
  async createNotice(data: { title: string; body: string; category: string; priority: string }) {
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.error || 'Failed to create notice');
    }
    return res.json();
  },

  // 3. PUT (Update)
  async updateNotice(id: number, data: { title: string; body: string; category: string; priority: string }) {
    const res = await fetch(`${API_URL}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.error || 'Failed to update notice');
    }
    return res.json();
  },

  // 4. DELETE
  async deleteNotice(id: number) {
    const res = await fetch(`${API_URL}/${id}`, {
      method: 'DELETE',
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.error || 'Failed to delete notice');
    }
    return res.json();
  }
};