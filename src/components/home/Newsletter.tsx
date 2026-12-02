"use client";

import { useState } from "react";
import { motion, useReducedMotion, AnimatePresence } from "framer-motion";
import { Bell, CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { scaleIn, fadeUp, viewport } from "@/lib/motion";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const shouldReduceMotion = useReducedMotion();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg("");

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }

    setStatus("loading");
    setTimeout(() => {
      setStatus("success");
      setEmail("");
    }, 800);
  }

  return (
    <section
      className="bg-brand-navy py-14 sm:py-16 relative overflow-hidden"
      aria-labelledby="newsletter-heading"
    >
      {/* Background glow */}
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full bg-brand-orange/5 blur-3xl pointer-events-none"
      />

      <div className="max-w-xl mx-auto px-4 sm:px-6 text-center relative">
        <motion.div
          variants={shouldReduceMotion ? undefined : scaleIn}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          className="w-12 h-12 rounded-xl bg-brand-orange/20 flex items-center justify-center mx-auto mb-5 border border-brand-orange/30"
        >
          <Bell className="w-6 h-6 text-brand-orange" aria-hidden="true" />
        </motion.div>

        <motion.div
          variants={shouldReduceMotion ? undefined : fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          <h2
            id="newsletter-heading"
            className="font-heading font-bold text-white text-2xl sm:text-3xl mb-3"
          >
            Get New Deal Alerts First
          </h2>
          <p className="text-white/70 text-base mb-8">
            New stock drops every week. Subscribe to get first pick of fresh
            inventory before it sells out.
          </p>
        </motion.div>

        <motion.div
          variants={shouldReduceMotion ? undefined : fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          <AnimatePresence mode="wait">
            {status === "success" ? (
              <motion.div
                key="success"
                initial={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center gap-3 text-white py-4"
                role="status"
              >
                <CheckCircle2 className="w-10 h-10 text-brand-green" />
                <p className="font-semibold">You&apos;re on the list!</p>
                <p className="text-sm text-white/70">
                  We&apos;ll email you when fresh deals arrive.
                </p>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                onSubmit={handleSubmit}
                noValidate
                aria-label="Subscribe to deal alerts"
                initial={shouldReduceMotion ? undefined : { opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <div className="flex flex-col sm:flex-row gap-3">
                  <Input
                    type="email"
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="flex-1 h-12 text-base bg-white/10 border-white/20 text-white placeholder:text-white/40 focus-visible:border-brand-orange focus-visible:ring-brand-orange/30"
                    aria-label="Email address"
                    aria-describedby={errorMsg ? "newsletter-error" : undefined}
                    aria-invalid={!!errorMsg}
                    disabled={status === "loading"}
                  />
                  <Button
                    type="submit"
                    className="bg-brand-orange hover:bg-brand-orange-dark text-white h-12 px-7 font-semibold text-base shrink-0 shadow-lg shadow-brand-orange/25 hover:shadow-brand-orange/40 transition-all duration-200"
                    disabled={status === "loading"}
                  >
                    {status === "loading" ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" aria-hidden="true" />
                        Subscribing…
                      </>
                    ) : (
                      "Subscribe"
                    )}
                  </Button>
                </div>
                {errorMsg && (
                  <p id="newsletter-error" className="text-red-400 text-sm mt-2 text-left" role="alert">
                    {errorMsg}
                  </p>
                )}
              </motion.form>
            )}
          </AnimatePresence>

          <p className="text-xs text-white/40 mt-4">
            No spam, ever. Unsubscribe anytime.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
