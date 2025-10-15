// src/services/user.service.ts
export type User = {
  id: string;
  name: string;
  email: string;
  avatar: string;
};

export const MOCK_USER: User = {
  id: "1",
  name: "Caynnan",
  avatar: "https://cdn.discordapp.com/attachments/1213611539936976996/1427828148179046543/7fa9133e43a67499567c1a134a3ad3d9.gif?ex=68f04816&is=68eef696&hm=df471e2049951369b100bab11f6663bb7a903484ac60b271df16ee19a2ae7632&",
  email: "caynnan@example.com",
};

const STORAGE_KEY = "mock_auth";

export function saveAuth(user: User) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
}

export function clearAuth() {
  localStorage.removeItem(STORAGE_KEY);
}

export function getSavedAuth(): User | null {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as User;
  } catch {
    return null;
  }
}
