const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

let refreshPromise = null;

const clearAuthStorage = () => {
  if (typeof window === 'undefined') return;
  localStorage.removeItem('fioafio_token');
  localStorage.removeItem('fioafio_refresh_token');
  localStorage.removeItem('fioafio_userId');
  localStorage.setItem('fioafio_role', 'guest');
};

export const refreshTokenApi = async () => {
  const refreshToken = typeof window !== 'undefined' ? localStorage.getItem('fioafio_refresh_token') : null;
  const accessToken = typeof window !== 'undefined' ? localStorage.getItem('fioafio_token') : null;
  if (!refreshToken && !accessToken) {
    throw new Error('Sessão expirada. Faça login novamente.');
  }

  const response = await fetch(`${API_BASE_URL}/auth/refresh`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
    },
    body: JSON.stringify(refreshToken ? { refreshToken } : {}),
  });

  if (!response.ok) {
    clearAuthStorage();
    throw new Error('Sessão expirada. Faça login novamente.');
  }

  const data = await response.json();
  if (data?.token) localStorage.setItem('fioafio_token', data.token);
  if (data?.refreshToken) localStorage.setItem('fioafio_refresh_token', data.refreshToken);
  if (data?.user?.id) localStorage.setItem('fioafio_userId', data.user.id);
  if (data?.user?.role) localStorage.setItem('fioafio_role', data.user.role);
  return data;
};

const request = async (path, options = {}, hasRetried = false) => {
  const token = typeof window !== 'undefined' ? localStorage.getItem('fioafio_token') : null;
  const authHeaders = {};
  if (token) authHeaders['Authorization'] = `Bearer ${token}`;

  let response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      headers: { 'Content-Type': 'application/json', ...authHeaders, ...options?.headers },
      ...options,
    });
  } catch (networkError) {
    const error = new Error(`Não foi possível conectar ao servidor (${API_BASE_URL}). Verifique se o backend está ligado.`);
    error.isNetworkError = true;
    throw error;
  }

  const isAuthEndpoint = path.startsWith('/auth/login') || path.startsWith('/auth/register') || path.startsWith('/auth/refresh');
  if (response.status === 401 && !hasRetried && !isAuthEndpoint && typeof window !== 'undefined') {
    const refreshToken = localStorage.getItem('fioafio_refresh_token');
    if (refreshToken) {
      try {
        if (!refreshPromise) {
          refreshPromise = refreshTokenApi().finally(() => {
            refreshPromise = null;
          });
        }
        await refreshPromise;
        return await request(path, options, true);
      } catch (_) {
        clearAuthStorage();
      }
    }
  }

  if (!response.ok) {
    let errorMessage = `Falha na API (${response.status}) ao acessar ${path}`;
    try {
      const errData = await response.json();
      if (errData?.message) {
        errorMessage = errData.message;
      } else if (errData?.error) {
        errorMessage = errData.error;
      }
      if (Array.isArray(errData?.details) && errData.details.length > 0) {
        errorMessage = errData.details.map((d) => d.message || d).join(', ');
      }
    } catch (_) {}
    const error = new Error(errorMessage);
    error.status = response.status;
    throw error;
  }

  return response.status === 204 ? null : response.json();
};

const get = (resource) => request(`/${resource}`);
export const getById = (resource, id) => request(`/${resource}/${id}`);
export const createRecord = (resource, data) => request(`/${resource}`, { method: 'POST', body: JSON.stringify(data) });
export const updateRecord = (resource, id, data) => request(`/${resource}/${id}`, { method: 'PATCH', body: JSON.stringify(data) });
export const deleteRecord = (resource, id) => request(`/${resource}/${id}`, { method: 'DELETE' });

export const getMeApi = () => request('/auth/me');

export const loginApi = async (email, password) => {
  const data = await request('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email: email.trim(), password }),
  });
  if (data?.token) {
    localStorage.setItem('fioafio_token', data.token);
  }
  if (data?.refreshToken) {
    localStorage.setItem('fioafio_refresh_token', data.refreshToken);
  }
  if (data?.user?.id) {
    localStorage.setItem('fioafio_userId', data.user.id);
  }
  if (data?.user?.role) {
    localStorage.setItem('fioafio_role', data.user.role);
  }
  return data;
};

export const registerApi = async (userData) => {
  const data = await request('/auth/register', {
    method: 'POST',
    body: JSON.stringify(userData),
  });
  if (data?.token) {
    localStorage.setItem('fioafio_token', data.token);
  }
  if (data?.refreshToken) {
    localStorage.setItem('fioafio_refresh_token', data.refreshToken);
  }
  if (data?.user?.id) {
    localStorage.setItem('fioafio_userId', data.user.id);
  }
  if (data?.user?.role) {
    localStorage.setItem('fioafio_role', data.user.role);
  }
  return data;
};

export const likePost = async (postId) => {
  return await request(`/posts/${postId}/like`, {
    method: 'POST',
  });
};

export const toggleFollowUser = async (targetUserId) => {
  return await request(`/users/${targetUserId}/follow`, {
    method: 'POST',
  });
};

export const getUsers = () => get('users');
export const getPosts = async ({ includeRemoved = false } = {}) => {
  const queryParam = includeRemoved ? '?includeRemoved=true' : '';
  const [posts, comments] = await Promise.all([get(`posts${queryParam}`), get('comments')]);

  return posts
    .filter(post => includeRemoved || !['removed', 'pending'].includes(post.moderationStatus))
    .map(post => ({
      ...post,
      author: {
        ...(post.author || post.authorSnapshot),
        verified: Boolean(post.author?.verified || post.authorSnapshot?.verified),
      },
      comments: comments.filter(comment => comment.postId === post.id).map(comment => ({
        ...comment,
        author: comment.author || comment.authorSnapshot,
      })),
    }));
};

export const getStories = async () => {
  const stories = await get('stories');

  return stories.map(story => ({
    ...story,
    authorName: story.authorName || story.authorNameSnapshot,
    avatar: story.avatar || story.avatarSnapshot,
  }));
};

export const getConversations = async () => {
  const [conversations, messages] = await Promise.all([get('conversations'), get('messages')]);

  return conversations.map(conversation => {
    const conversationMessages = messages.filter(message => message.conversationId === conversation.id);
    const lastMessage = conversationMessages.at(-1);
    return {
      ...conversation,
      participants: Array.isArray(conversation.participants) ? conversation.participants : [],
      messages: conversationMessages,
      lastMessage: lastMessage ? {
        text: lastMessage.text,
        timestamp: lastMessage.timestamp,
        senderId: lastMessage.senderId,
        read: lastMessage.read ?? true,
      } : null,
    };
  });
};

export const getMaterials = () => get('materials');
export const getVideoLessons = async () => {
  const lessons = await get('videoLessons');

  return lessons.map(({ creatorId, creatorBio, creator, ...lesson }) => ({
    ...lesson,
    creatorId,
    creator: {
      ...(creator || { id: creatorId }),
      bio: creatorBio || creator?.bio,
    },
  }));
};

export const getPurchases = async () => {
  const [purchases, lessons] = await Promise.all([get('purchases'), getVideoLessons()]);
  const lessonById = new Map(lessons.map(lesson => [lesson.id, lesson]));

  return purchases.map(({ lessonId, lessonProgressPercent, ...purchase }) => ({
    ...purchase,
    lesson: { ...lessonById.get(lessonId), progressPercent: lessonProgressPercent },
  }));
};

export const getSalesReport = async () => {
  const [summary, recentSales] = await Promise.all([get('salesSummary'), get('sales')]);
  return { ...summary, recentSales };
};

export const createLessonReview = (lessonId, reviewData) =>
  request(`/videoLessons/${lessonId}/reviews`, {
    method: 'POST',
    body: JSON.stringify(reviewData),
  });

export const getLessonReviews = (lessonId) =>
  request(`/videoLessons/${lessonId}/reviews`);

export const getLessonQuestions = (lessonId) =>
  request(`/videoLessons/${lessonId}/questions`);

export const createLessonQuestion = (lessonId, data) =>
  request(`/videoLessons/${lessonId}/questions`, {
    method: 'POST',
    body: JSON.stringify(data),
  });

export const answerQuestion = (questionId, data) =>
  request(`/questions/${questionId}/answer`, {
    method: 'PATCH',
    body: JSON.stringify(data),
  });

export const getAdminDashboard = () => get('adminDashboard');
