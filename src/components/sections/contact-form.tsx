"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Check, Loader2 } from "lucide-react";

type Status = "idle" | "sending" | "sent";

const fields = [
  { name: "name", label: "Ad Soyad", type: "text", required: true },
  { name: "email", label: "E-posta", type: "email", required: true },
  { name: "phone", label: "Telefon", type: "tel", required: false },
] as const;

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  // Not: Şimdilik backend yok — gönderim simüle edilir.
  // Gerçek kullanımda /api/contact route'una bağlanmalı veya bir form servisi (Resend, Formspree) kullanılmalı.
  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setTimeout(() => {
      setStatus("sent");
      (e.target as HTMLFormElement).reset();
      setTimeout(() => setStatus("idle"), 4000);
    }, 1200);
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      <div className="grid gap-6 sm:grid-cols-2">
        {fields.map((field) => (
          <label
            key={field.name}
            className={field.name === "name" ? "flex flex-col gap-2 sm:col-span-2" : "flex flex-col gap-2"}
          >
            <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
              {field.label}
              {field.required && <span className="text-accent"> *</span>}
            </span>
            <input
              name={field.name}
              type={field.type}
              required={field.required}
              className="border-b border-border bg-transparent py-3 text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-accent"
              placeholder={field.label}
            />
          </label>
        ))}
      </div>

      <label className="flex flex-col gap-2">
        <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
          Mesajınız<span className="text-accent"> *</span>
        </span>
        <textarea
          name="message"
          required
          rows={5}
          className="resize-none border-b border-border bg-transparent py-3 text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-accent"
          placeholder="Projenizden kısaca bahsedin…"
        />
      </label>

      <motion.button
        type="submit"
        disabled={status !== "idle"}
        whileTap={{ scale: 0.98 }}
        className="mt-2 inline-flex w-fit items-center gap-2 rounded-full bg-foreground px-8 py-4 text-sm font-medium text-background transition-colors hover:bg-accent hover:text-accent-foreground disabled:opacity-70"
      >
        {status === "idle" && "Mesajı Gönder"}
        {status === "sending" && (
          <>
            <Loader2 className="h-4 w-4 animate-spin" /> Gönderiliyor…
          </>
        )}
        {status === "sent" && (
          <>
            <Check className="h-4 w-4" /> Teşekkürler, ulaştı!
          </>
        )}
      </motion.button>
    </form>
  );
}
