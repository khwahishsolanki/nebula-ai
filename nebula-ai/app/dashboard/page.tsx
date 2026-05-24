"use client";
import { motion } from "framer-motion";
import { useState } from "react";
import { Star, TrendingUp, Heart, Zap, Sun, Moon, Clock, Sparkles, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import ZodiacWheel from "@/components/charts/ZodiacWheel";
import { MOCK_USER, DAILY_HOROSCOPES, ZODIAC_SIGNS } from "@/lib/mock-data";

const stagger = { container: { hidden: {}, show: { transition: { staggerChildren: 0.1 } } }, item: { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } } };

export default function Dashboard() {
  const horoscope = DAILY_HOROSCOPES[MOCK_USER.sign];
  const sign = ZODIAC_SIGNS.find(z => z.sign === MOCK_USER.sign)!;
  const now = new Date();

  const stats = [
    { label: "Cosmic Energy", value: "87%", icon: Zap, color: "text-violet-400", bar: 87 },
    { label: "Love Alignment", value: "92%", icon: Heart, color: "text-pink-400", bar: 92 },
    { label: "Career Flow", value: "74%", icon: TrendingUp, color: "text-cyan-400", bar: 74 },
    { label: "Intuition", value: "96%", icon: Star, color: "text-amber-400", bar: 96 },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      {/* Header */}
      <motion.div className="mb-8" initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <p className="text-white/40 text-sm mb-1">
              {now.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl text-white">
              Welcome back, <span className="gradient-text italic">{MOCK_USER.name.split(" ")[0]}</span>
            </h1>
          </div>
          <div className="glass rounded-2xl p-4 flex items-center gap-4">
            <div className="text-4xl" style={{ color: sign.color }}>{sign.symbol}</div>
            <div>
              <div className="text-white font-medium">{sign.sign}</div>
              <div className="text-white/40 text-xs">{sign.dates}</div>
              <Badge variant="outline" className="mt-1 text-xs" style={{ borderColor: sign.color + "50", color: sign.color }}>
                {sign.element} Sign
              </Badge>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Stats Row */}
      <motion.div
        className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
        variants={stagger.container} initial="hidden" animate="show"
      >
        {stats.map(({ label, value, icon: Icon, color, bar }) => (
          <motion.div key={label} variants={stagger.item}>
            <Card className="card-hover">
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <Icon className={`w-4 h-4 ${color}`} />
                  <span className={`text-xl font-semibold ${color}`}>{value}</span>
                </div>
                <div className="text-white/50 text-xs mb-2">{label}</div>
                <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-violet-500 to-purple-400"
                    initial={{ width: 0 }}
                    animate={{ width: `${bar}%` }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                  />
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      {/* Main Grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Horoscope */}
        <motion.div className="lg:col-span-2" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }}>
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <Sun className="w-5 h-5 text-amber-400" />
                  Today's Horoscope
                </CardTitle>
                <Badge variant="gold">
                  <Clock className="w-3 h-3 mr-1" />
                  {now.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" })}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="general">
                <TabsList className="mb-4">
                  <TabsTrigger value="general">General</TabsTrigger>
                  <TabsTrigger value="love">Love</TabsTrigger>
                  <TabsTrigger value="career">Career</TabsTrigger>
                  <TabsTrigger value="health">Health</TabsTrigger>
                </TabsList>
                {(["general", "love", "career", "health"] as const).map(tab => (
                  <TabsContent key={tab} value={tab}>
                    <motion.p
                      className="text-white/70 leading-relaxed text-sm"
                      initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                    >
                      {horoscope[tab]}
                    </motion.p>
                  </TabsContent>
                ))}
              </Tabs>

              <div className="mt-6 pt-4 border-t border-white/8 grid grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-amber-400">{horoscope.lucky.number}</div>
                  <div className="text-xs text-white/40 mt-1">Lucky Number</div>
                </div>
                <div className="text-center">
                  <div className="text-sm font-semibold text-violet-400">{horoscope.lucky.color}</div>
                  <div className="text-xs text-white/40 mt-1">Lucky Color</div>
                </div>
                <div className="text-center">
                  <div className="text-sm font-semibold text-cyan-400">{horoscope.lucky.time}</div>
                  <div className="text-xs text-white/40 mt-1">Power Hour</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Zodiac Wheel + Quick Links */}
        <motion.div className="space-y-4" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }}>
          <Card>
            <CardContent className="p-4 flex flex-col items-center">
              <ZodiacWheel highlightSign={MOCK_USER.sign} size={220} />
              <div className="mt-2 text-center">
                <div className="text-white/50 text-xs">Current Solar Position</div>
                <div className="text-white text-sm font-medium mt-1">{sign.symbol} {sign.sign} in {sign.planet}</div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-purple-400" />
                Quick Actions
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {[
                { href: "/birth-chart", label: "View Birth Chart", icon: Star },
                { href: "/compatibility", label: "Check Compatibility", icon: Heart },
                { href: "/chat", label: "Ask Nebula AI", icon: Sparkles },
              ].map(({ href, label, icon: Icon }) => (
                <Link key={href} href={href}>
                  <div className="flex items-center justify-between p-3 rounded-lg hover:bg-white/5 transition-colors group cursor-pointer">
                    <div className="flex items-center gap-2 text-sm text-white/70 group-hover:text-white">
                      <Icon className="w-4 h-4 text-purple-400" />
                      {label}
                    </div>
                    <ArrowRight className="w-3 h-3 text-white/30 group-hover:text-white/70 group-hover:translate-x-1 transition-all" />
                  </div>
                </Link>
              ))}
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Moon Phase Bar */}
      <motion.div
        className="mt-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        <Card>
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
              <div className="flex items-center gap-2">
                <Moon className="w-5 h-5 text-cyan-400" />
                <span className="text-white font-medium">Current Moon Phase</span>
              </div>
              <Badge variant="cyan">Waxing Gibbous · 72% Full</Badge>
            </div>
            <div className="flex items-center gap-3">
              {["🌑", "🌒", "🌓", "🌔", "🌕", "🌖", "🌗", "🌘"].map((moon, i) => (
                <div key={i} className={`flex flex-col items-center gap-1 ${i === 3 ? "scale-125" : "opacity-40"}`}>
                  <span className="text-2xl">{moon}</span>
                  <div className={`w-1 h-1 rounded-full ${i === 3 ? "bg-cyan-400" : "bg-white/20"}`} />
                </div>
              ))}
            </div>
            <p className="text-white/40 text-xs mt-3">
              The waxing gibbous moon intensifies your {sign.sign} energy — ideal for completing projects and amplifying intentions set at the new moon.
            </p>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
