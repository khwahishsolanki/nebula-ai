"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import StarField from "@/components/shared/StarField";

export default function NotFound() {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center text-center px-6">
      <StarField count={80} />
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
        <div className="font-display text-9xl text-white/5 mb-4 select-none">404</div>
        <div className="text-6xl mb-6">🌌</div>
        <h1 className="font-display text-4xl text-white mb-3">Lost in the Cosmos</h1>
        <p className="text-white/40 mb-8 max-w-md">
          The stars couldn't guide you here — this page has drifted into a black hole.
        </p>
        <Link href="/">
          <Button variant="cosmic" size="lg">Return to Earth</Button>
        </Link>
      </motion.div>
    </div>
  );
}
