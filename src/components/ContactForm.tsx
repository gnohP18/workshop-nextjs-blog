"use client";

import { contactService } from "@/services/contact";
import { useState } from "react";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      contactService.submitContactForm(formData);
      setStatus("success");
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <form onSubmit={handleSubmit} className="mb-12">
      {status === "success" && (
        <div className="bg-green-100 text-green-700 p-4 mb-6 rounded">
          Message sent successfully!
        </div>
      )}
      <div className="form-field mb-6">
        <input
          name="name"
          type="text"
          placeholder="Your Name"
          className="w-full h-[54px] px-6 bg-[#f2f2f2] border-none outline-none focus:bg-[#e6e6e6] transition-colors"
          value={formData.name}
          onChange={handleChange}
          required
        />
      </div>
      <div className="form-field mb-6">
        <input
          name="email"
          type="email"
          placeholder="Your Email"
          className="w-full h-[54px] px-6 bg-[#f2f2f2] border-none outline-none focus:bg-[#e6e6e6] transition-colors"
          value={formData.email}
          onChange={handleChange}
          required
        />
      </div>
      <div className="form-field mb-6">
        <input
          name="subject"
          type="text"
          placeholder="Subject"
          className="w-full h-[54px] px-6 bg-[#f2f2f2] border-none outline-none focus:bg-[#e6e6e6] transition-colors"
          value={formData.subject}
          onChange={handleChange}
          required
        />
      </div>
      <div className="form-field mb-6">
        <textarea
          name="message"
          placeholder="Your Message"
          className="w-full h-[200px] p-6 bg-[#f2f2f2] border-none outline-none focus:bg-[#e6e6e6] transition-colors resize-y"
          value={formData.message}
          onChange={handleChange}
          required
        ></textarea>
      </div>
      <button
        type="submit"
        className="submit-button uppercase tracking-[2px] font-bold text-white bg-[#151515] h-[54px] px-10 hover:bg-[#cc005f] transition-colors"
      >
        Submit
      </button>
    </form>
  );
}
