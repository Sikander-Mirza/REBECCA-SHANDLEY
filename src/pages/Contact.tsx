import { useState } from "react";
import { motion } from "framer-motion";
import { Instagram } from "lucide-react";
import { z } from "zod";
import { useToast } from "@/hooks/use-toast";
import Layout from "@/components/Layout";
import contactBg from "@/assets/contact-banner.png";

const contactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Please enter a valid email").max(255),
  message: z.string().trim().min(1, "Message is required").max(1000),
});

const Contact = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});

 const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  const result = contactSchema.safeParse(form);
  if (!result.success) {
    const fieldErrors: Record<string, string> = {};
    result.error.errors.forEach((err) => {
      if (err.path[0]) fieldErrors[err.path[0] as string] = err.message;
    });
    setErrors(fieldErrors);
    return;
  }

  setErrors({});

  try {
    const res = await fetch("http://localhost:5000/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    if (!res.ok) throw new Error("Request failed");

    toast({
      title: "Message sent",
      description: "Thank you for reaching out. I'll get back to you soon!",
    });

    setForm({ name: "", email: "", message: "" });
  } catch (err) {
    toast({
      title: "Error",
      description: "Message could not be sent. Please try again.",
      variant: "destructive",
    });
  }
};

  return (
    <Layout>
      <section className="relative min-h-[calc(100vh-5rem)] flex items-center justify-center">
        
        <div className="absolute inset-0">
          <img src={contactBg} alt="" className="w-full h-full object-cover" />
          <div className="contact absolute inset-0 bg-foreground/60" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 w-full max-w-lg mx-auto px-6 py-16 text-center"
        >
          <h1 className="heading-display text-primary-foreground mb-12 text-4xl md:text-5xl tracking-[0.2em]">
            Contact
          </h1>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <input
                type="text"
                placeholder="Your name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full bg-transparent border-b border-primary-foreground/40 text-primary-foreground placeholder:text-primary-foreground/50 py-3 text-sm font-body tracking-wider focus:outline-none focus:border-primary-foreground transition-colors"
              />
              {errors.name && <p className="text-destructive text-xs mt-1 text-left">{errors.name}</p>}
            </div>

            <div>
              <input
                type="email"
                placeholder="Your email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full bg-transparent border-b border-primary-foreground/40 text-primary-foreground placeholder:text-primary-foreground/50 py-3 text-sm font-body tracking-wider focus:outline-none focus:border-primary-foreground transition-colors"
              />
              {errors.email && <p className="text-destructive text-xs mt-1 text-left">{errors.email}</p>}
            </div>

            <div>
              <textarea
                placeholder="Your message"
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full bg-transparent border-b border-primary-foreground/40 text-primary-foreground placeholder:text-primary-foreground/50 py-3 text-sm font-body tracking-wider focus:outline-none focus:border-primary-foreground transition-colors resize-none"
              />
              {errors.message && <p className="text-destructive text-xs mt-1 text-left">{errors.message}</p>}
            </div>

            <button
              type="submit"
              className="mt-4 px-10 py-3 border border-primary-foreground/60 text-primary-foreground text-xs tracking-[0.3em] uppercase font-body hover:bg-primary-foreground hover:text-foreground transition-colors duration-300"
            >
              Send
            </button>
          </form>

          
          <div className="flex items-center justify-center gap-8 mt-16">
            <a href="https://www.instagram.com/rebeccashandley?igsh=MWUzMXl4dDV2cDBwdw%3D%3D&utm_source=qr " target="_blank" rel="noopener noreferrer" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors" aria-label="Instagram">
              <Instagram size={22} />
            </a>
            <a href="https://www.tiktok.com/@rebeccashandley?_r=1&_t=ZS-95xiCCZHQpg" target="_blank" rel="noopener noreferrer" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors" aria-label="TikTok">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
              </svg>
            </a>
            <a href="https://www.facebook.com/share/1AQEA4G6hJ/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors" aria-label="Facebook">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>
          </div>
        </motion.div>
      </section>
    </Layout>
  );
};

export default Contact;
