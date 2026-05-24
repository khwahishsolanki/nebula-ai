"use client";
import { motion } from "framer-motion";
import { useState } from "react";
import { Star, Sun, Moon, Globe } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import BirthChartWheel from "@/components/charts/BirthChartWheel";
import { BIRTH_CHART_DATA, MOCK_USER } from "@/lib/mock-data";

const PLANET_SYMBOLS: Record<string, string> = {
  Sun: "☉", Moon: "☽", Mercury: "☿", Venus: "♀", Mars: "♂",
  Jupiter: "♃", Saturn: "♄", Uranus: "♅", Neptune: "♆", Pluto: "♇",
};
const PLANET_COLORS: Record<string, string> = {
  Sun: "#ffd700", Moon: "#c8e6ff", Mercury: "#a0a0ff", Venus: "#ffb3de",
  Mars: "#ff6060", Jupiter: "#ffa040", Saturn: "#aac8a0", Uranus: "#00cfcf",
  Neptune: "#8080ff", Pluto: "#c080ff",
};

const elementColors: Record<string, string> = { Fire: "#ff6040", Earth: "#80c080", Air: "#ffe066", Water: "#7ec8e3" };

export default function BirthChartPage() {
  const [selected, setSelected] = useState<string | null>(null);
  const selectedPlanet = BIRTH_CHART_DATA.planets.find(p => p.planet === selected);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <motion.div className="mb-8" initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <Badge variant="cosmic" className="mb-3">Natal Chart</Badge>
        <h1 className="font-display text-4xl sm:text-5xl text-white mb-2">
          Your Birth <span className="gradient-text italic">Chart</span>
        </h1>
        <p className="text-white/40 text-sm">Born {MOCK_USER.birthDate} · {MOCK_USER.birthTime} · {MOCK_USER.birthPlace}</p>
      </motion.div>

      <div className="grid lg:grid-cols-5 gap-6">
        {/* Chart Wheel */}
        <motion.div
          className="lg:col-span-2"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="sticky top-24">
            <CardContent className="p-6 flex flex-col items-center">
              <BirthChartWheel size={300} />
              <div className="mt-4 grid grid-cols-2 gap-3 w-full">
                <div className="glass rounded-xl p-3 text-center">
                  <div className="text-xs text-white/40 mb-1">Ascendant</div>
                  <div className="text-white font-medium">{BIRTH_CHART_DATA.ascendant.sign}</div>
                  <div className="text-purple-400 text-xs">{BIRTH_CHART_DATA.ascendant.degree}</div>
                </div>
                <div className="glass rounded-xl p-3 text-center">
                  <div className="text-xs text-white/40 mb-1">Midheaven</div>
                  <div className="text-white font-medium">{BIRTH_CHART_DATA.midheaven.sign}</div>
                  <div className="text-purple-400 text-xs">{BIRTH_CHART_DATA.midheaven.degree}</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Planets */}
        <motion.div className="lg:col-span-3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }}>
          <Tabs defaultValue="planets">
            <TabsList className="mb-6">
              <TabsTrigger value="planets">Planets</TabsTrigger>
              <TabsTrigger value="insights">Insights</TabsTrigger>
              <TabsTrigger value="elements">Elements</TabsTrigger>
            </TabsList>

            <TabsContent value="planets">
              <div className="space-y-3">
                {BIRTH_CHART_DATA.planets.map((p, i) => {
                  const color = PLANET_COLORS[p.planet] || "#fff";
                  const isSelected = selected === p.planet;
                  return (
                    <motion.div
                      key={p.planet}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                    >
                      <div
                        className={`glass rounded-xl p-4 cursor-pointer transition-all duration-200 border ${
                          isSelected ? "border-purple-500/50 bg-purple-500/10" : "border-white/8 hover:border-white/20"
                        }`}
                        onClick={() => setSelected(isSelected ? null : p.planet)}
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full flex items-center justify-center text-lg"
                            style={{ background: color + "20", border: `1px solid ${color}40` }}>
                            <span style={{ color }}>{PLANET_SYMBOLS[p.planet]}</span>
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="text-white font-medium text-sm">{p.planet}</span>
                              <span className="text-white/40 text-xs">in</span>
                              <span className="text-purple-300 text-sm">{p.sign}</span>
                            </div>
                            <div className="flex items-center gap-3 mt-0.5">
                              <span className="text-white/30 text-xs">{p.house} House</span>
                              <span className="text-white/30 text-xs">{p.degree}</span>
                            </div>
                          </div>
                        </div>
                        {isSelected && (
                          <motion.p
                            className="mt-3 text-white/60 text-xs leading-relaxed pl-13"
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                          >
                            {p.influence}
                          </motion.p>
                        )}
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </TabsContent>

            <TabsContent value="insights">
              <div className="space-y-4">
                {[
                  { title: "Core Identity", icon: Sun, color: "#ffd700", text: "Your Leo Sun in the 5th house blazes with creative fire. You're here to shine, lead, and inspire through authentic self-expression. The 5th house amplifies your natural Leo radiance — joy, creativity, and romance are your evolutionary themes." },
                  { title: "Emotional Nature", icon: Moon, color: "#c8e6ff", text: "Cancer Moon in the 4th house creates deep roots and profound emotional sensitivity. Your emotional intelligence is extraordinary — you feel everything deeply and process it through the lens of home and family legacy." },
                  { title: "Life Path", icon: Star, color: "#a898ff", text: "With Aries rising, you meet the world with bold initiative and pioneering energy. Mars rules your chart, giving you natural leadership presence and the courage to forge new paths where none exist." },
                  { title: "Soul Purpose", icon: Globe, color: "#00e5ff", text: "Jupiter in the 9th house in Sagittarius at home — your soul thrives through wisdom, travel, and expanding philosophy. Teaching, writing, and sharing your cosmic perspective brings greatest fulfillment." },
                ].map(({ title, icon: Icon, color, text }, i) => (
                  <motion.div key={title} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
                    <Card className="card-hover">
                      <CardContent className="p-5">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: color + "20" }}>
                            <Icon className="w-4 h-4" style={{ color }} />
                          </div>
                          <h3 className="font-display text-lg text-white">{title}</h3>
                        </div>
                        <p className="text-white/55 text-sm leading-relaxed">{text}</p>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="elements">
              <div className="grid grid-cols-2 gap-4">
                {Object.entries({ Fire: 3, Earth: 2, Air: 2, Water: 3 }).map(([element, count]) => (
                  <Card key={element} className="card-hover">
                    <CardContent className="p-5">
                      <div className="flex items-center justify-between mb-3">
                        <span className="font-display text-xl text-white">{element}</span>
                        <span className="text-2xl font-bold" style={{ color: elementColors[element] }}>{count}</span>
                      </div>
                      <div className="h-2 rounded-full bg-white/5 overflow-hidden">
                        <motion.div
                          className="h-full rounded-full"
                          style={{ background: elementColors[element] }}
                          initial={{ width: 0 }}
                          animate={{ width: `${(count / 10) * 100}%` }}
                          transition={{ delay: 0.3, duration: 0.8 }}
                        />
                      </div>
                      <p className="text-white/40 text-xs mt-2">
                        {element === "Fire" && "Passion & initiative"}
                        {element === "Earth" && "Stability & practicality"}
                        {element === "Air" && "Intellect & communication"}
                        {element === "Water" && "Emotion & intuition"}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>
    </div>
  );
}
