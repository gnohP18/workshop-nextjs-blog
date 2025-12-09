"use client";

import { authService } from "@/services/auth";
import { ContactMessage, contactService } from "@/services/contact";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function Admin() {
  const router = useRouter();
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    const token = authService.getToken();
    if (!token) {
      router.push("/login");
    } else {
      setAuthorized(true);
      setMessages(contactService.getMessages().reverse());
    }
  }, [router]);

  if (!authorized) return null;

  return (
    <section className="py-20 bg-[#f2f2f2] min-h-screen">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="flex justify-between items-center mb-12">
            <h1 className="text-4xl font-bold uppercase tracking-widest">Admin Dashboard</h1>
            <button onClick={() => { authService.logout(); router.push('/login'); }} className="text-red-600 font-bold hover:underline">Logout</button>
        </div>

        <div className="bg-white p-8 shadow-md">
            <h2 className="text-xl font-bold mb-6 border-b pb-4">Contact Messages</h2>
            
            {messages.length === 0 ? (
                <p className="text-gray-500">No messages yet.</p>
            ) : (
                <div className="space-y-6">
                    {messages.map((msg) => (
                        <div key={msg.id} className="border-b last:border-0 pb-6 last:pb-0">
                            <div className="flex justify-between mb-2">
                                <h3 className="font-bold text-lg">{msg.subject}</h3>
                                <span className="text-xs text-gray-500 uppercase">{new Date(msg.timestamp).toLocaleString()}</span>
                            </div>
                            <div className="text-sm text-gray-600 mb-2">
                                <strong>From:</strong> {msg.name} ({msg.email})
                            </div>
                            <p className="text-gray-800 bg-gray-50 p-4 rounded">
                                {msg.message}
                            </p>
                        </div>
                    ))}
                </div>
            )}
        </div>
      </div>
    </section>
  );
}
