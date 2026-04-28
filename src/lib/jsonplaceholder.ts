const API_BASE_URL = "https://jsonplaceholder.typicode.com";

export type User = {
  id: number;
  name: string;
  email: string;
  username?: string;
  phone?: string;
  website?: string;
};

type UpdateUserInput = {
  name: string;
  email: string;
};

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...init?.headers,
    },
  });

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  return response.json() as Promise<T>;
}

export async function getUsers() {
  return request<User[]>("/users", { cache: "no-store" });
}

export async function getUser(id: string) {
  const response = await fetch(`${API_BASE_URL}/users/${id}`, {
    cache: "no-store",
  });

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  return response.json() as Promise<User>;
}

export async function updateUser(id: number, user: UpdateUserInput) {
  return request<User>(`/users/${id}`, {
    method: "PUT",
    body: JSON.stringify(user),
  });
}

export async function deleteUser(id: number) {
  await fetch(`${API_BASE_URL}/users/${id}`, {
    method: "DELETE",
  }).then((response) => {
    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }
  });
}
