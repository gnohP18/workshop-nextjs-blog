export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  timestamp: string;
}

const STORAGE_KEY = "CONTACT_MESSAGES";

export const contactService = {
  submitContactForm: (data: Omit<ContactMessage, "id" | "timestamp">) => {
    if (typeof window === "undefined") return;

    const messages = contactService.getMessages();
    const newMessage: ContactMessage = {
      ...data,
      id: Math.random().toString(36).substr(2, 9),
      timestamp: new Date().toISOString(),
    };

    messages.push(newMessage);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
    return newMessage; // Simulate API response
  },

  getMessages: (): ContactMessage[] => {
    if (typeof window === "undefined") return [];
    
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  },
};
