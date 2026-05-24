"use client";
import { motion } from "framer-motion";
import { Clock, ArrowRight, Search, BookOpen, Zap, Moon } from "lucide-react";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { EXPLORE_ARTICLES, ZODIAC_SIGNS } from "@/lib/mock-data";

const CATEGORIES = ["All", "Planetary Events", "Birth Chart", "Transits", "Moon Cycles"];
const PLANETS_INFO = [
  { name: "Mercury", symbol: "☿", desc: "Mind & Communication", color: "#a0a0ff", period: "88 days" },
  { name: "Venus", symbol: "♀", desc: "Love & Beauty", color: "#ffb3de", period: "225 days" },
  { name: "Mars", symbol: "♂", desc: "Action & Desire", color: "#ff6060", period: "687 days" },
  { name: "Jupiter", symbol: "♃", desc: "Expansion & Luck", color: "#ffa040", period: "12 years" },
  { name: "Saturn", symbol: "♄", desc: "Discipline & Karma", color: "#aac8a0", period: "29 years" },
  { name: "Uranus", symbol: "♅", desc: "Revolution & Change", color: "#00cfcf", period: "84 years" },
];

export default function ExplorePage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");

  const filtered = EXPLORE_ARTICLES.filter(a => {
    const matchesCat = activeCategory === "All" || a.category === activeCategory;
    const matchesSearch = a.title.toLowerCase().includes(search.toLowerCase()) || a.excerpt.toLowerCase().includes(search.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <motion.div className="mb-8" initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <Badge variant="cyan" className="mb-3">Cosmic Library</Badge>
        <h1 className="font-display text-4xl sm:text-5xl text-white mb-2">
          Explore <span className="gradient-text italic">Astrology</span>
        </h1>
        <p className="text-white/40 text-sm">Deepen your cosmic knowledge</p>
      </motion.div>

      {/* Search */}
      <motion.div className="mb-6 relative" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
        <Input className="pl-10" placeholder="Search articles, topics, planets..." value={search} onChange={e => setSearch(e.target.value)} />
      </motion.div>

      {/* Categories */}
      <motion.div className="flex gap-2 mb-8 overflow-x-auto pb-2" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-1.5 rounded-full text-sm whitespace-nowrap border transition-all duration-200 ${
              activeCategory === cat
                ? "bg-purple-600/40 border-purple-500/60 text-white"
                : "glass border-white/10 text-white/50 hover:text-white hover:border-white/20"
            }`}
          >
            {cat}
          </button>
        ))}
      </motion.div>

      {/* Articles */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
        {filtered.map((article, i) => (
          <motion.div
            key={article.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
          >
            <Card className="card-hover cursor-pointer h-full flex flex-col overflow-hidden">
              <div className={`h-1.5 bg-gradient-to-r ${article.gradient}`} />
              <CardContent className="p-5 flex flex-col flex-1">
                <div className="flex items-center justify-between mb-3">
                  <Badge variant="outline" className="text-xs text-white/40 border-white/15">
                    {article.category}
                  </Badge>
                  <div className="flex items-center gap-1 text-white/30 text-xs">
                    <Clock className="w-3 h-3" />
                    {article.readTime}
                  </div>
                </div>
                <h3 className="font-display text-lg text-white mb-2 leading-tight">{article.title}</h3>
                <p className="text-white/40 text-sm leading-relaxed flex-1">{article.excerpt}</p>
                <div className="mt-4 flex items-center gap-1 text-purple-400 text-xs hover:gap-2 transition-all">
                  <span>Read more</span>
                  <ArrowRight className="w-3 h-3" />
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Planets Section */}
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        <div className="flex items-center gap-2 mb-6">
          <Zap className="w-5 h-5 text-amber-400" />
          <h2 className="font-display text-3xl text-white">The <span className="gradient-text-gold italic">Planets</span></h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
          {PLANETS_INFO.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
            >
              <Card className="card-hover">
                <CardContent className="p-5 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center text-2xl flex-shrink-0"
                    style={{ background: p.color + "20", border: `1px solid ${p.color}40` }}>
                    <span style={{ color: p.color, fontFamily: "serif" }}>{p.symbol}</span>
                  </div>
                  <div>
                    <h3 className="text-white font-medium">{p.name}</h3>
                    <p className="text-white/40 text-xs">{p.desc}</p>
                    <div className="text-white/25 text-xs mt-1">Orbit: {p.period}</div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Zodiac Quick Reference */}
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        <div className="flex items-center gap-2 mb-6">
          <Moon className="w-5 h-5 text-cyan-400" />
          <h2 className="font-display text-3xl text-white">Sign <span className="glow-cyan italic">Reference</span></h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px]">
            <thead>
              <tr className="text-white/30 text-xs border-b border-white/8">
                <th className="text-left py-3 pr-4">Sign</th>
                <th className="text-left py-3 pr-4">Dates</th>
                <th className="text-left py-3 pr-4">Element</th>
                <th className="text-left py-3 pr-4">Planet</th>
                <th className="text-left py-3">Traits</th>
              </tr>
            </thead>
            <tbody>
              {ZODIAC_SIGNS.map((z, i) => (
                <motion.tr
                  key={z.sign}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.04 }}
                  className="border-b border-white/5 hover:bg-white/3 transition-colors"
                >
                  <td className="py-3 pr-4">
                    <div className="flex items-center gap-2">
                      <span style={{ color: z.color }}>{z.symbol}</span>
                      <span className="text-white text-sm">{z.sign}</span>
                    </div>
                  </td>
                  <td className="py-3 pr-4 text-white/40 text-xs">{z.dates}</td>
                  <td className="py-3 pr-4">
                    <Badge variant="outline" className="text-xs" style={{ borderColor: z.color + "40", color: z.color }}>
                      {z.element}
                    </Badge>
                  </td>
                  <td className="py-3 pr-4 text-white/50 text-xs">{z.planet}</td>
                  <td className="py-3">
                    <div className="flex gap-1 flex-wrap">
                      {z.traits.slice(0, 2).map(t => (
                        <span key={t} className="text-xs text-white/30">{t}</span>
                      ))}
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}
