"use client";

import { authService } from "@/services/auth";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Login() {
  const router = useRouter();
  const [formData, setFormData] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const data = await authService.login(formData.username, formData.password);
      if (data && data.accessToken) {
         localStorage.setItem("TOKEN", data.accessToken);
         localStorage.setItem("USER", JSON.stringify(data));
         router.push("/admin");
         router.refresh();
      } else {
          setError("Invalid credentials");
      }
    } catch (err: any) {
      setError(err.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-20 min-h-[60vh] flex items-center justify-center bg-[#f2f2f2]">
      <div className="w-full max-w-md bg-white p-8 md:p-12 shadow-md">
        <h1 className="text-3xl font-bold mb-8 text-center uppercase tracking-widest">Login</h1>
        
        {error && (
            <div className="bg-red-100 text-red-700 p-3 mb-4 rounded text-sm text-center">
                {error}
            </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-6">
            <label className="block text-xs font-bold uppercase tracking-[2px] mb-2">Username</label>
            <input
              type="text"
              className="w-full h-[50px] px-4 border border-gray-300 focus:border-black focus:outline-none transition-colors"
              value={formData.username}
              onChange={(e) => setFormData({...formData, username: e.target.value})}
              required
            />
          </div>
           <div className="mb-8">
            <label className="block text-xs font-bold uppercase tracking-[2px] mb-2">Password</label>
            <input
              type="password"
              className="w-full h-[50px] px-4 border border-gray-300 focus:border-black focus:outline-none transition-colors"
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
              required
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full h-[54px] bg-[#151515] text-white font-bold uppercase tracking-[2px] hover:bg-[#cc005f] transition-colors disabled:opacity-50"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>
        
        <div className="mt-6 text-center text-sm text-gray-500">
             (Use 'jamesd' / 'jamesdpass')
        </div>
      </div>
    </section>
  );
}
