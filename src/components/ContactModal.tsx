import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Send, CheckCircle2 } from "lucide-react";
import ContactButton from "./ContactButton";

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const [form, setForm] = useState({ name: "", email: "", projectType: "3D Modeling", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "success">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      alert("Please fill in all fields.");
      return;
    }
    
    setStatus("sending");
    setTimeout(() => {
      setStatus("success");
      // Reset form
      setForm({ name: "", email: "", projectType: "3D Modeling", message: "" });
    }, 1500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/85 backdrop-blur-md"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 30 }}
            transition={{ type: "spring", duration: 0.5 }}
            className="relative w-full max-w-xl bg-[#0E0E0E] border border-white/10 rounded-[32px] overflow-hidden shadow-2xl z-10 p-6 sm:p-8 md:p-10"
          >
            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-6 right-6 text-white/50 hover:text-white hover:bg-white/10 p-2 rounded-full transition-all duration-200 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {status !== "success" ? (
              <>
                <div className="mb-6">
                  <h2 className="text-2xl sm:text-3xl font-black uppercase text-white tracking-tight">
                    Start a Project
                  </h2>
                  <p className="text-xs sm:text-sm text-[#D7E2EA]/60 font-light uppercase tracking-wider mt-1">
                    Let&apos;s build something incredible together
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-[#D7E2EA]/60 font-medium mb-1.5">
                      Name
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Jack Kirby"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:ring-1 focus:ring-[#B600A8] focus:border-[#B600A8] transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-widest text-[#D7E2EA]/60 font-medium mb-1.5">
                      Email address
                    </label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="jack@example.com"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:ring-1 focus:ring-[#B600A8] focus:border-[#B600A8] transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-widest text-[#D7E2EA]/60 font-medium mb-1.5">
                      Services Needed
                    </label>
                    <select
                      value={form.projectType}
                      onChange={(e) => setForm({ ...form, projectType: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:ring-1 focus:ring-[#B600A8] focus:border-[#B600A8] transition-all"
                    >
                      <option value="3D Modeling" className="bg-[#0E0E0E]">3D Modeling</option>
                      <option value="Rendering" className="bg-[#0E0E0E]">Rendering</option>
                      <option value="Motion Design" className="bg-[#0E0E0E]">Motion Design</option>
                      <option value="Branding" className="bg-[#0E0E0E]">Branding</option>
                      <option value="Web Design" className="bg-[#0E0E0E]">Web Design</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-widest text-[#D7E2EA]/60 font-medium mb-1.5">
                      Project Details
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Describe the 3D assets or layout requirements..."
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:ring-1 focus:ring-[#B600A8] focus:border-[#B600A8] transition-all resize-none"
                    />
                  </div>

                  <div className="pt-2 flex justify-end">
                    <button
                      type="submit"
                      disabled={status === "sending"}
                      className="w-full bg-white hover:bg-neutral-200 text-black font-semibold uppercase tracking-widest py-3.5 rounded-xl flex items-center justify-center gap-2 transition duration-200 cursor-pointer text-xs sm:text-sm disabled:opacity-50"
                    >
                      {status === "sending" ? (
                        <span className="inline-block animate-spin rounded-full h-4 w-4 border-2 border-black border-t-transparent" />
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>Submit Request</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-8"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-400 mb-6 border border-emerald-500/20">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold uppercase text-white tracking-wide mb-2">
                  Message Sent!
                </h3>
                <p className="text-[#D7E2EA]/70 text-sm font-light max-w-sm mx-auto mb-8">
                  Thank you! Jack has received your project briefing and will follow up with pricing options inside 24 hours.
                </p>
                <button
                  onClick={onClose}
                  className="px-6 py-2.5 rounded-full bg-white/10 border border-white/20 hover:bg-white/15 text-white text-xs uppercase tracking-widest font-semibold transition cursor-pointer"
                >
                  Close Window
                </button>
              </motion.div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
