const API_URL = 'http://localhost:3000/api'; // Αλλάξτε το port αν τρέχει αλλού

async function request(endpoint: string, options: RequestInit = {}) {
  const token = localStorage.getItem('token');
  
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
    ...options.headers,
  };

  
  const response = await fetch(`${API_URL}${endpoint}`, { ...options, headers });
  
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || 'Κάτι πήγε στραβά');
  }
  
  return response.json();
}

export const api = {
  auth: {
    login: (data: any) => request('/auth/login', { method: 'POST', body: JSON.stringify(data) }),
    register: (data: any) => request('/auth/register', { method: 'POST', body: JSON.stringify(data) }),
  },
  sections: {
    getAll: () => request('/sections'),
    getById: (id: string | number) => request(`/sections/${id}`),
  },
  quizzes: {
  getBySection: (sectionId: string | number, difficulty: string = 'easy') => 
  request(`/quizzes/sections/${sectionId}/quizzes?difficulty=${difficulty}`),    submitAnswer: (quizId: number, answer: string) => request('/quizzes/answers', {
      method: 'POST',
      body: JSON.stringify({ quizId, answer })
    }),
    getReview: () => request('/quizzes/review'),
    getReviewTest: (testNumber: number) => request(`/quizzes/review/${testNumber}`),
  },
  progress: {
    getStats: () => request('/progress/stats'),
  },
  adaptive: {
    getRecommendations: () => request('/adaptive/recommendations'),
  },
  admin: {
  createSection: (data: any) => request('/admin/section', {
    method: 'POST',
    body: JSON.stringify(data)
  }),
  deleteSection: (id: number) => request(`/admin/section/${id}`, {
    method: 'DELETE'
  }),
},
  
};