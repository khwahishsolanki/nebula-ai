"use client";
import { motion } from "framer-motion";
import { Moon, Star, TrendingUp, Heart, Briefcase, Zap } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MOCK_USER, ZODIAC_SIGNS } from "@/lib/mock-data";

const MONTHLY_DATA = [
  { week: "Week 1", dates: "1-7", theme: "Foundation", energy: 78, reading: "Set powerful intentions as the month opens. Mercury supports clear thinking and strategic planning." },
  { week: "Week 2", dates: "8-14", theme: "Growth", energy: 85, reading: "Jupiter expands your opportunities. A significant career or financial door opens mid-week." },
  { week: "Week 3", dates: "15-21", theme: "Peak Power", energy: 95, reading: "Full Moon illuminates your path. Relationships deepen and creative projects reach completion." },
  { week: "Week 4", dates: "22-31", theme: "Harvest", energy: 88, reading: "Reap the rewards of your efforts. Venus blesses love and abundance as the month closes beautifully." },
];

const MONTHLY_THEMES = [
  { icon: Heart, label: "Love", score: 88, desc: "Venus favors deep romantic connections this month", color: "text-pink-400" },
  { icon: Briefcase, label: "Career", score: 92, desc: "Jupiter opens major professional opportunities", color: "text-cyan-400" },
  { icon: TrendingUp, label: "Finance", score: 75, desc: "Steady growth with one major opportunity mid-month", color: "text-amber-400" },
  { icon: Zap, label: "Energy", score: 83, desc: "High vitality with peak power in week three", color: "text-violet-400" },
];

export default function MonthlyPage() {
  const sign = ZODIAC_SIGNS.find(z => z.sign === MOCK_USER.sign)!;
  const monthName = new Date().toLocaleDateString("en-US", { month: "long", year: "numeric" });

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
      <motion.div className="mb-8" initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <Badge variant="cosmic" className="mb-3">This Month</Badge>
        <h1 className="font-display text-4xl sm:text-5xl text-white mb-2">
          Monthly <span className="gradient-text italic">Horoscope</span>
        </h1>
        <p className="text-white/40 text-sm">
          <span style={{ color: sign.color }}>{sign.symbol}</span> {MOCK_USER.sign} · {monthName}
        </p>
      </motion.div>

      {/* Month Overview */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="flex items-center gap-2 mb-4">
              <Moon className="w-5 h-5 text-cyan-400" />
              <span className="text-white font-medium text-lg">Month Overview</span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-4">
              {monthName} brings extraordinary cosmic gifts for {MOCK_USER.sign}. Jupiter, your expansion planet, aligns with Venus creating a rare window of abundance in love, career, and creative pursuits. The Full Moon mid-month serves as your cosmic spotlight — step boldly into your power and let the universe witness your magnificence.
            </p>
            <div className="grid grid-cols-2 gap-3">
              <div className="glass rounded-xl p-3 text-center">
                <div className="text-2xl font-bold text-amber-400">87%</div>
                <div className="text-xs text-white/40 mt-1">Overall Energy</div>
              </div>
              <div className="glass rounded-xl p-3 text-center">
                <div className="text-2xl font-bold text-violet-400">⭐ Strong</div>
                <div className="text-xs text-white/40 mt-1">Cosmic Rating</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Life Areas */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        {MONTHLY_THEMES.map(({ icon: Icon, label, score, desc, color }, i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className="card-hover">
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <Icon className={`w-4 h-4 ${color}`} />
                  <span className={`font-bold ${color}`}>{score}%</span>
                </div>
                <div className="text-white font-medium text-sm mb-1">{label}</div>
                <div className="h-1.5 rounded-full bg-white/10 mb-2">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-violet-500 to-purple-400"
                    initial={{ width: 0 }}
                    animate={{ width: `${score}%` }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                  />
                </div>
                <p className="text-white/40 text-xs">{desc}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Weekly Breakdown */}
      <div className="space-y-3">
        {MONTHLY_DATA.map((week, i) => (
          <motion.div
            key={week.week}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className="card-hover">
              <CardContent className="p-5">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-600 to-purple-800 flex items-center justify-center">
                      <Star className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <div className="text-white font-medium">{week.week}</div>
                      <div className="text-white/40 text-xs">Days {week.dates} · {week.theme}</div>
                    </div>
                  </div>
                  <div className="text-violet-400 font-semibold">{week.energy}%</div>
                </div>
                <p className="text-white/60 text-sm leading-relaxed pl-13">{week.reading}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}