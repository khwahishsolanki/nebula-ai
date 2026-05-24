"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Sparkles, ArrowLeftRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { ZODIAC_SIGNS, getCompatibility } from "@/lib/mock-data";

const ELEMENT_COMPAT: Record<string, string> = {
  "Fire-Fire": "Explosive passion", "Fire-Air": "Dynamic synergy", "Fire-Earth": "Grounding tension",
  "Fire-Water": "Steam & steam", "Earth-Earth": "Solid foundation", "Earth-Air": "Practical dreams",
  "Earth-Water": "Nurturing growth", "Air-Air": "Mental connection", "Air-Water": "Emotional contrast",
  "Water-Water": "Psychic depths",
};

export default function CompatibilityPage() {
  const [sign1, setSign1] = useState("Leo");
  const [sign2, setSign2] = useState("Scorpio");
  const [revealed, setRevealed] = useState(false);
  const [loading, setLoading] = useState(false);

  const z1 = ZODIAC_SIGNS.find(z => z.sign === sign1)!;
  const z2 = ZODIAC_SIGNS.find(z => z.sign === sign2)!;
  const compatRaw = getCompatibility(sign1, sign2);
  const compat = compatRaw as unknown as { score: number; summary: string; strengths: string[]; challenges: string[] };

  const handleCheck = async () => {
    setRevealed(false);
    setLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    setLoading(false);
    setRevealed(true);
  };

  const swapSigns = () => { setSign1(sign2); setSign2(sign1); setRevealed(false); };

  const scoreColor = compat.score >= 85 ? "text-emerald-400" : compat.score >= 70 ? "text-amber-400" : "text-rose-400";
  const scoreGradient = compat.score >= 85 ? "from-emerald-500 to-teal-500" : compat.score >= 70 ? "from-amber-500 to-orange-500" : "from-rose-500 to-pink-500";

  const elKey = [z1.element, z2.element].sort().join("-") as string;
  const elCompat = ELEMENT_COMPAT[elKey] || ELEMENT_COMPAT[[z2.element, z1.element].join("-")] || "Cosmic contrast";

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
      <motion.div className="mb-8" initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <Badge variant="pink" className="mb-3">Cosmic Chemistry</Badge>
        <h1 className="font-display text-4xl sm:text-5xl text-white mb-2">
          Zodiac <span className="gradient-text italic">Compatibility</span>
        </h1>
        <p className="text-white/40 text-sm">Discover the cosmic chemistry between any two signs</p>
      </motion.div>

      {/* Selector */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="flex items-center gap-4 flex-wrap">
              <div className="flex-1 min-w-40">
                <label className="text-xs text-white/40 mb-2 block">First Sign</label>
                <Select value={sign1} onValueChange={v => { setSign1(v); setRevealed(false); }}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {ZODIAC_SIGNS.map(z => (
                      <SelectItem key={z.sign} value={z.sign}>
                        <span style={{ color: z.color }}>{z.symbol}</span> {z.sign}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <button onClick={swapSigns} className="mt-5 p-2 rounded-xl glass hover:bg-white/10 transition-colors">
                <ArrowLeftRight className="w-4 h-4 text-white/50" />
              </button>

              <div className="flex-1 min-w-40">
                <label className="text-xs text-white/40 mb-2 block">Second Sign</label>
                <Select value={sign2} onValueChange={v => { setSign2(v); setRevealed(false); }}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {ZODIAC_SIGNS.map(z => (
                      <SelectItem key={z.sign} value={z.sign}>
                        <span style={{ color: z.color }}>{z.symbol}</span> {z.sign}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <Button variant="cosmic" size="lg" onClick={handleCheck} disabled={loading} className="mt-5">
                {loading ? (
                  <span className="flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Analyzing...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <Heart className="w-4 h-4" />
                    Check Compatibility
                  </span>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Signs Preview */}
      <motion.div className="grid grid-cols-2 gap-4 mb-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
        {[{ z: z1, label: "Sign One" }, { z: z2, label: "Sign Two" }].map(({ z, label }) => (
          <Card key={z.sign} className="card-hover">
            <CardContent className="p-5 text-center">
              <div className="text-5xl mb-3" style={{ color: z.color }}>{z.symbol}</div>
              <h3 className="font-display text-2xl text-white mb-1">{z.sign}</h3>
              <div className="text-white/40 text-xs mb-3">{z.dates}</div>
              <div className="flex flex-wrap justify-center gap-1.5">
                {z.traits.map(t => (
                  <Badge key={t} variant="outline" className="text-xs" style={{ borderColor: z.color + "40", color: z.color }}>
                    {t}
                  </Badge>
                ))}
              </div>
              <div className="mt-3 text-xs text-white/30">{z.element} · {z.planet}</div>
            </CardContent>
          </Card>
        ))}
      </motion.div>

      {/* Results */}
      <AnimatePresence>
        {revealed && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="space-y-4"
          >
            {/* Score */}
            <Card className="overflow-hidden">
              <div className={`h-1 bg-gradient-to-r ${scoreGradient}`} />
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4 flex-wrap gap-4">
                  <div>
                    <h2 className="font-display text-2xl text-white">{compat.summary}</h2>
                    <div className="text-white/40 text-sm mt-1">
                      {z1.sign} × {z2.sign} · {elCompat}
                    </div>
                  </div>
                  <div className="text-center">
                    <motion.div
                      className={`font-display text-6xl font-bold ${scoreColor}`}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 200 }}
                    >
                      {compat.score}
                    </motion.div>
                    <div className="text-white/30 text-xs">/ 100</div>
                  </div>
                </div>
                <Progress
                  value={compat.score}
                  indicatorClassName={`bg-gradient-to-r ${scoreGradient}`}
                  className="h-3"
                />
              </CardContent>
            </Card>

            <div className="grid sm:grid-cols-2 gap-4">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base text-emerald-400 flex items-center gap-2">
                    <Sparkles className="w-4 h-4" />
                    Strengths
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {compat.strengths.map(s => (
                    <div key={s} className="flex items-center gap-2 text-sm text-white/60">
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 flex-shrink-0" />
                      {s}
                    </div>
                  ))}
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base text-rose-400 flex items-center gap-2">
                    <Heart className="w-4 h-4" />
                    Challenges
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {compat.challenges.map(c => (
                    <div key={c} className="flex items-center gap-2 text-sm text-white/60">
                      <div className="w-1.5 h-1.5 rounded-full bg-rose-400 flex-shrink-0" />
                      {c}
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            {/* Aspects */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base">Cosmic Dimensions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { label: "Romantic Chemistry", value: Math.min(100, compat.score + 5) },
                    { label: "Emotional Depth", value: Math.max(50, compat.score - 8) },
                    { label: "Intellectual Spark", value: Math.min(100, compat.score + 2) },
                    { label: "Long-term Potential", value: Math.max(45, compat.score - 15) },
                    { label: "Physical Attraction", value: Math.min(100, compat.score + 10) },
                  ].map(({ label, value }) => (
                    <div key={label}>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-white/50">{label}</span>
                        <span className="text-white/70">{value}%</span>
                      </div>
                      <Progress value={value} />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
