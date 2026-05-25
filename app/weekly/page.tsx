"use client";
import { motion } from "framer-motion";
import { useState } from "react";
import { Calendar, Star, ChevronDown, ChevronUp } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MOCK_USER, ZODIAC_SIGNS } from "@/lib/mock-data";

const WEEKLY_DATA = [
  { day: "Monday", energy: 85, theme: "New Beginnings", reading: "The week opens with powerful lunar energy supporting fresh starts. Your natural leadership shines brightest today." },
  { day: "Tuesday", energy: 72, theme: "Communication", reading: "Mercury aligns favorably — perfect for important conversations, emails, and negotiations." },
  { day: "Wednesday", energy: 90, theme: "Peak Power", reading: "Mid-week brings your highest cosmic energy. Take bold action on your most important goals." },
  { day: "Thursday", energy: 68, theme: "Reflection", reading: "Jupiter asks you to pause and reflect. Review your progress and adjust your strategy." },
  { day: "Friday", energy: 95, theme: "Abundance", reading: "Venus blesses your Friday with magnetic charm and financial opportunity. Social connections flourish." },
  { day: "Saturday", energy: 88, theme: "Romance", reading: "Weekend energy favors love and creativity. Express your heart freely — someone special notices." },
  { day: "Sunday", energy: 76, theme: "Rest & Recharge", reading: "The Sun encourages restoration. Spend time in nature or with loved ones to replenish your cosmic reserves." },
];

export default function WeeklyPage() {
  const [expanded, setExpanded] = useState<number | null>(null);
  const sign = ZODIAC_SIGNS.find(z => z.sign === MOCK_USER.sign)!;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
      <motion.div className="mb-8" initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <Badge variant="cosmic" className="mb-3">This Week</Badge>
        <h1 className="font-display text-4xl sm:text-5xl text-white mb-2">
          Weekly <span className="gradient-text italic">Horoscope</span>
        </h1>
        <p className="text-white/40 text-sm">
          <span style={{ color: sign.color }}>{sign.symbol}</span> {MOCK_USER.sign} · {new Date().toLocaleDateString("en-US", { month: "long", day: "numeric" })} — {new Date(Date.now() + 6 * 24 * 60 * 60 * 1000).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
        </p>
      </motion.div>

      {/* Week Overview */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
        <Card className="mb-6">
          <CardContent className="p-5">
            <div className="flex items-center gap-2 mb-3">
              <Star className="w-4 h-4 text-amber-400" />
              <span className="text-white font-medium">Week Overview</span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed">
              This week carries transformative energy for {MOCK_USER.sign}. The Sun's journey through your sector illuminates hidden opportunities while Jupiter expands your horizons. Mid-week brings peak cosmic power — use it wisely. The weekend opens beautiful doors in love and creativity.
            </p>
            {/* Energy bar */}
            <div className="mt-4">
              <div className="flex justify-between text-xs text-white/40 mb-1">
                <span>Weekly Energy</span>
                <span>82%</span>
              </div>
              <div className="h-2 rounded-full bg-white/10">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-violet-500 to-pink-500"
                  initial={{ width: 0 }}
                  animate={{ width: "82%" }}
                  transition={{ delay: 0.5, duration: 0.8 }}
                />
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Daily breakdown */}
      <div className="space-y-3">
        {WEEKLY_DATA.map((day, i) => (
          <motion.div
            key={day.day}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.08 }}
          >
            <Card
              className="cursor-pointer card-hover"
              onClick={() => setExpanded(expanded === i ? null : i)}
            >
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-600 to-purple-800 flex items-center justify-center">
                      <Calendar className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <div className="text-white font-medium">{day.day}</div>
                      <div className="text-white/40 text-xs">{day.theme}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <div className="text-violet-400 font-semibold">{day.energy}%</div>
                      <div className="text-white/30 text-xs">energy</div>
                    </div>
                    {expanded === i ? (
                      <ChevronUp className="w-4 h-4 text-white/40" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-white/40" />
                    )}
                  </div>
                </div>
                {expanded === i && (
                  <motion.p
                    className="mt-3 text-white/60 text-sm leading-relaxed pl-13 border-t border-white/8 pt-3"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    {day.reading}
                  </motion.p>
                )}
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}