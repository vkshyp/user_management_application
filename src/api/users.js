const API_BASE_URL = 'https://jsonplaceholder.typicode.com';

async function request(url, options) {
  const response = await fetch(`${API_BASE_URL}${url}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
    ...options,
  });

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  return response.json();
}

export function getUsers() {
  return request('/users');
}

export function getUser(id) {
  return request(`/users/${id}`);
}

export function createUser(user) {
  return request('/users', {
    method: 'POST',
    body: JSON.stringify(user),
  });
}

export function updateUser(id, user) {
  return request(`/users/${id}`, {
    method: 'PUT',
    body: JSON.stringify({ id, ...user }),
  });
}

export async function deleteUser(id) {
  const response = await fetch(`${API_BASE_URL}/users/${id}`, { method: 'DELETE' });

  if (!response.ok) {
    throw new Error(`Delete failed with status ${response.status}`);
  }
}
