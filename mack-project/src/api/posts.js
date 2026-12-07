const BASE_URL = 'https://6b127c21346a7b14ea75191c.mockapi.io/posts';

export async function getPosts() {
  const response = await fetch(BASE_URL);
  if (!response.ok) {
    throw new Error(`HTTP ошибка: ${response.status}`);
  }

  return response.json();
}
