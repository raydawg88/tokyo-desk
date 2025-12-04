"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils/cn";

interface NewsletterFormProps {
  variant?: "inline" | "footer" | "full";
  source?: string;
}

export function NewsletterForm({ variant = "inline", source = "website" }: NewsletterFormProps) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !email.includes("@")) {
      setStatus("error");
      setErrorMessage("Please enter a valid email address");
      return;
    }

    setStatus("loading");

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source }),
      });

      if (response.ok) {
        setStatus("success");
        setEmail("");
      } else {
        const data = await response.json();
        setStatus("error");
        setErrorMessage(data.error || "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setErrorMessage("Something went wrong. Please try again.");
    }
  };

  if (status === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className={cn(
          "flex items-center gap-3 p-4 bg-dark-800 border border-success/30 rounded",
          variant === "full" && "justify-center"
        )}
      >
        <div className="w-8 h-8 rounded-full bg-success/20 flex items-center justify-center">
          <Check className="w-4 h-4 text-success" />
        </div>
        <div>
          <p className="font-medium text-white">You&apos;re subscribed!</p>
          <p className="text-sm text-white/60">Check your inbox for a welcome email.</p>
        </div>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <div
        className={cn(
          "flex gap-3",
          variant === "full" ? "flex-col sm:flex-row max-w-md mx-auto" : "flex-col sm:flex-row"
        )}
      >
        <div className="flex-1 relative">
          <input
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (status === "error") setStatus("idle");
            }}
            placeholder="Enter your email"
            className={cn(
              "input-field w-full",
              status === "error" && "border-error focus:border-error focus:ring-error/20"
            )}
            disabled={status === "loading"}
          />
        </div>
        <button
          type="submit"
          disabled={status === "loading"}
          className={cn(
            "btn-primary whitespace-nowrap",
            status === "loading" && "opacity-70 cursor-not-allowed"
          )}
        >
          {status === "loading" ? (
            <Loader2 className="w-5 h-5 animate-spin" />
          ) : (
            <>
              Subscribe
              <ArrowRight className="w-4 h-4 ml-2" />
            </>
          )}
        </button>
      </div>

      {status === "error" && (
        <motion.p
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-2 text-sm text-error"
        >
          {errorMessage}
        </motion.p>
      )}

      {variant !== "inline" && (
        <p className="mt-3 text-xs text-white/40">
          By subscribing, you agree to our{" "}
          <a href="/privacy" className="underline hover:text-white/60">
            Privacy Policy
          </a>
          . Unsubscribe anytime.
        </p>
      )}
    </form>
  );
}
