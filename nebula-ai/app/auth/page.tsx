"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { Sparkles, Eye, EyeOff, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import StarField from "@/components/shared/StarField";
import { ZODIAC_SIGNS } from "@/lib/mock-data";

export default function AuthPage() {
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1);
  const [selectedSign, setSelectedSign] = useState("");
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === "signup" && step === 1) { setStep(2); return; }
    setLoading(true);
    await new Promise(r => setTimeout(r, 1500));
    router.push("/dashboard");
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center px-4">
      <StarField count={100} />
      <div className="fixed top-20 right-20 w-80 h-80 rounded-full bg-violet-600/10 blur-3xl pointer-events-none" />
      <div className="fixed bottom-20 left-20 w-60 h-60 rounded-full bg-cyan-500/8 blur-3xl pointer-events-none" />

      <Link href="/" className="absolute top-6 left-6 flex items-center gap-2 text-white/50 hover:text-white transition-colors z-10">
        <ArrowLeft className="w-4 h-4" />
        <span className="text-sm">Back</span>
      </Link>

      <motion.div
        className="glass-strong rounded-3xl p-8 w-full max-w-md border border-white/10"
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="relative w-14 h-14 rounded-full bg-gradient-to-br from-violet-500 to-purple-700 flex items-center justify-center">
              <Sparkles className="w-7 h-7 text-white" />
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-violet-500 to-purple-700 blur-lg opacity-50" />
            </div>
          </div>
          <h1 className="font-display text-3xl text-white mb-1">
            {mode === "login" ? "Welcome Back" : step === 1 ? "Create Account" : "Your Sign"}
          </h1>
          <p className="text-white/40 text-sm">
            {mode === "login" ? "The stars await your return" : step === 1 ? "Begin your cosmic journey" : "Choose your sun sign"}
          </p>
        </div>

        <AnimatePresence mode="wait">
          {mode === "login" || step === 1 ? (
            <motion.form
              key="form"
              onSubmit={handleSubmit}
              className="space-y-4"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <div>
                <label className="text-xs text-white/50 mb-1.5 block">Email</label>
                <Input type="email" placeholder="lyra@cosmos.ai" defaultValue="lyra@nebula.ai" />
              </div>
              {mode === "signup" && (
                <div>
                  <label className="text-xs text-white/50 mb-1.5 block">Full Name</label>
                  <Input type="text" placeholder="Your cosmic name" />
                </div>
              )}
              <div>
                <label className="text-xs text-white/50 mb-1.5 block">Password</label>
                <div className="relative">
                  <Input type={showPass ? "text" : "password"} placeholder="••••••••" defaultValue="password" className="pr-10" />
                  <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60">
                    {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <Button type="submit" variant="cosmic" size="lg" className="w-full mt-2" disabled={loading}>
                {loading ? (
                  <span className="flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Consulting the stars...
                  </span>
                ) : mode === "login" ? "Enter the Cosmos" : "Continue"}
              </Button>
            </motion.form>
          ) : (
            <motion.div
              key="sign-picker"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <div className="grid grid-cols-4 gap-2 mb-6">
                {ZODIAC_SIGNS.map(z => (
                  <button
                    key={z.sign}
                    onClick={() => setSelectedSign(z.sign)}
                    className={`glass rounded-xl p-2 text-center transition-all duration-200 border ${
                      selectedSign === z.sign ? "border-purple-500 bg-purple-500/20" : "border-white/8 hover:border-white/20"
                    }`}
                  >
                    <div className="text-xl" style={{ color: z.color }}>{z.symbol}</div>
                    <div className="text-xs text-white/60 mt-0.5">{z.sign}</div>
                  </button>
                ))}
              </div>
              <Button
                onClick={handleSubmit}
                variant="cosmic" size="lg" className="w-full"
                disabled={!selectedSign || loading}
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Aligning the stars...
                  </span>
                ) : "Enter the Cosmos"}
              </Button>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-6 text-center">
          <span className="text-white/30 text-sm">
            {mode === "login" ? "New to Nebula? " : "Already aligned? "}
          </span>
          <button
            onClick={() => { setMode(mode === "login" ? "signup" : "login"); setStep(1); }}
            className="text-purple-400 hover:text-purple-300 text-sm font-medium transition-colors"
          >
            {mode === "login" ? "Create an account" : "Sign in"}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
