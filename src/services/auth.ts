import { api } from "@/lib/api";

export const authService = {
  login: async (username: string, password: string) => {
    return api.post("/auth/login", { username, password, expiresInMins: 30, });
  },
  
  logout: () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem("TOKEN");
      localStorage.removeItem("USER");
    }
  },

  getToken: () => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("TOKEN");
    }
    return null;
  },

  getUser: () => {
    if (typeof window !== "undefined") {
      const user = localStorage.getItem("USER");
      return user ? JSON.parse(user) : null;
    }
    return null;
  }
};
