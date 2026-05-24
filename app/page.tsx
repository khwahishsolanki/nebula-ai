"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { Sparkles, Star, ArrowRight, Globe, MessageCircle, Heart, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import StarField from "@/components/shared/StarField";
import ZodiacWheel from "@/components/charts/ZodiacWheel";
import { ZODIAC_SIGNS } from "@/lib/mock-data";

const features = [
  { icon: Star, title: "Daily Horoscopes", desc: "Personalized celestial guidance tailored to your unique cosmic signature.", color: "from-violet-500 to-purple-600" },
  { icon: Globe, title: "Birth Chart Analysis", desc: "Deep planetary insights reveal your strengths, challenges, and soul purpose.", color: "from-cyan-500 to-blue-600" },
  { icon: Heart, title: "Compatibility Reports", desc: "Discover cosmic chemistry between any two signs with detailed analysis.", color: "from-pink-500 to-rose-600" },
  { icon: MessageCircle, title: "AI Astrology Chat", desc: "Ask Nebula anything about your chart, transits, or cosmic timing.", color: "from-amber-500 to-orange-600" },
];

export default function LandingPage() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <StarField count={150} />

      {/* Ambient orbs */}
      <div className="fixed top-20 left-1/4 w-96 h-96 rounded-full bg-violet-600/10 blur-3xl pointer-events-none" />
      <div className="fixed bottom-40 right-1/4 w-80 h-80 rounded-full bg-cyan-500/8 blur-3xl pointer-events-none" />
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-purple-900/10 blur-3xl pointer-events-none" />

      {/* Header */}
      <header className="relative z-10 flex items-center justify-between px-6 py-5 max-w-7xl mx-auto">
        <motion.div className="flex items-center gap-2.5" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
          <div className="relative w-9 h-9 rounded-full bg-gradient-to-br from-violet-500 to-purple-700 flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-white" />
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-violet-500 to-purple-700 blur-md opacity-50" />
          </div>
          <span className="font-display text-xl font-semibold text-white">Nebula <span className="gradient-text">AI</span></span>
        </motion.div>
        <motion.div className="flex items-center gap-3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
          <Link href="/auth">
            <Button variant="ghost" size="sm">Sign In</Button>
          </Link>
          <Link href="/auth">
            <Button variant="cosmic" size="sm">Get Started</Button>
          </Link>
        </motion.div>
      </header>

      {/* Hero */}
      <section className="relative z-10 min-h-[90vh] flex flex-col items-center justify-center text-center px-6 pt-10">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <Badge variant="cosmic" className="mb-6 px-4 py-1.5 text-xs gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse" />
            Powered by Cosmic Intelligence
          </Badge>

          <h1 className="font-display text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-light text-white leading-none mb-6">
            Read the{" "}
            <span className="gradient-text font-normal italic">Stars</span>
          </h1>

          <p className="text-white/50 text-lg sm:text-xl max-w-xl mx-auto mb-10 leading-relaxed">
            AI-powered astrology that decodes your cosmic blueprint — from birth chart to daily guidance, your celestial story awaits.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/auth">
              <Button variant="cosmic" size="xl" className="gap-2 group">
                Begin Your Journey
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link href="#features">
              <Button variant="glass" size="xl">Explore Features</Button>
            </Link>
          </div>
        </motion.div>

        {/* Zodiac wheel */}
        <motion.div
          className="mt-20 relative"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 1 }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-900/10 to-[#020010] rounded-full" />
          <ZodiacWheel size={320} />
        </motion.div>

        <motion.div
          className="mt-8 text-white/30 flex flex-col items-center gap-2 animate-bounce"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          <span className="text-xs">Scroll to explore</span>
          <ChevronDown className="w-4 h-4" />
        </motion.div>
      </section>

      {/* Features */}
      <section id="features" className="relative z-10 py-32 px-6 max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-display text-5xl sm:text-6xl text-white mb-4">
            Cosmic <span className="gradient-text italic">Features</span>
          </h2>
          <p className="text-white/40 text-lg max-w-lg mx-auto">Everything you need to navigate your celestial journey</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map(({ icon: Icon, title, desc, color }, i) => (
            <motion.div
              key={title}
              className="glass rounded-2xl p-6 card-hover border border-white/8 cursor-default"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center mb-4 shadow-cosmic`}>
                <Icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-display text-xl text-white mb-2">{title}</h3>
              <p className="text-white/40 text-sm leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Zodiac strip */}
      <section className="relative z-10 py-20 overflow-hidden">
        <div className="text-center mb-12">
          <h2 className="font-display text-4xl text-white">The <span className="gradient-text italic">Twelve Signs</span></h2>
        </div>
        <div className="flex gap-4 px-6 flex-wrap justify-center max-w-6xl mx-auto">
          {ZODIAC_SIGNS.map((z, i) => (
            <motion.div
              key={z.sign}
              className="glass rounded-2xl p-4 card-hover border border-white/8 w-[calc(50%-8px)] sm:w-40 text-center cursor-pointer"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04 }}
            >
              <div className="text-3xl mb-2" style={{ color: z.color }}>{z.symbol}</div>
              <div className="font-display text-white text-base">{z.sign}</div>
              <div className="text-white/40 text-xs mt-1">{z.dates}</div>
              <Badge variant="outline" className="mt-2 text-xs" style={{ borderColor: z.color + "40", color: z.color }}>
                {z.element}
              </Badge>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="relative z-10 py-32 px-6 text-center">
        <motion.div
          className="max-w-2xl mx-auto glass rounded-3xl p-12 border border-purple-500/20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="text-5xl mb-6">✨</div>
          <h2 className="font-display text-5xl text-white mb-4">
            Your Stars Are <span className="gradient-text italic">Waiting</span>
          </h2>
          <p className="text-white/40 mb-8">Join thousands discovering their cosmic path with Nebula AI</p>
          <Link href="/auth">
            <Button variant="cosmic" size="xl" className="gap-2">
              <Sparkles className="w-5 h-5" />
              Start Reading the Stars
            </Button>
          </Link>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/5 py-8 px-6 text-center text-white/20 text-sm">
        <p>© 2024 Nebula AI · The cosmos guide your way</p>
      </footer>
    </div>
  );
}
