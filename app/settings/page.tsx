"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { User, Bell, Shield, Palette, Globe, LogOut, ChevronRight, Camera } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { MOCK_USER, ZODIAC_SIGNS } from "@/lib/mock-data";

const SECTIONS = [
  { id: "profile", label: "Profile", icon: User },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "appearance", label: "Appearance", icon: Palette },
  { id: "privacy", label: "Privacy", icon: Shield },
];

export default function SettingsPage() {
  const [activeSection, setActiveSection] = useState("profile");
  const [saved, setSaved] = useState(false);
  const [notifications, setNotifications] = useState({
    dailyHoroscope: true,
    moonPhases: true,
    planetaryTransits: false,
    compatibilityUpdates: true,
    weeklyReport: false,
  });
  const [theme, setTheme] = useState("cosmic-dark");

  const handleSave = async () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
      <motion.div className="mb-8" initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <Badge variant="cosmic" className="mb-3">Account</Badge>
        <h1 className="font-display text-4xl sm:text-5xl text-white mb-2">
          <span className="gradient-text italic">Settings</span>
        </h1>
        <p className="text-white/40 text-sm">Manage your cosmic profile and preferences</p>
      </motion.div>

      <div className="grid lg:grid-cols-4 gap-6">
        {/* Sidebar */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
          <Card className="sticky top-24">
            {/* Avatar */}
            <CardContent className="p-5 border-b border-white/8">
              <div className="flex flex-col items-center text-center">
                <div className="relative mb-3">
                  <Avatar className="w-16 h-16 ring-2 ring-purple-500/40">
                    <AvatarFallback className="text-xl">{MOCK_USER.avatar}</AvatarFallback>
                  </Avatar>
                  <button className="absolute bottom-0 right-0 w-6 h-6 rounded-full bg-purple-600 flex items-center justify-center hover:bg-purple-500 transition-colors">
                    <Camera className="w-3 h-3 text-white" />
                  </button>
                </div>
                <div className="text-white font-medium text-sm">{MOCK_USER.name}</div>
                <div className="text-white/40 text-xs mt-0.5">{MOCK_USER.email}</div>
                <Badge variant="cosmic" className="mt-2 text-xs">
                  {ZODIAC_SIGNS.find(z => z.sign === MOCK_USER.sign)?.symbol} {MOCK_USER.sign}
                </Badge>
              </div>
            </CardContent>
            <CardContent className="p-2">
              {SECTIONS.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => setActiveSection(id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all duration-200 ${
                    activeSection === id
                      ? "bg-purple-600/30 text-white"
                      : "text-white/50 hover:text-white hover:bg-white/5"
                  }`}
                >
                  <Icon className="w-4 h-4 flex-shrink-0" />
                  {label}
                  {activeSection === id && <ChevronRight className="w-3 h-3 ml-auto" />}
                </button>
              ))}
              <div className="mt-2 pt-2 border-t border-white/8">
                <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-rose-400/70 hover:text-rose-400 hover:bg-rose-500/10 transition-all duration-200">
                  <LogOut className="w-4 h-4" />
                  Sign Out
                </button>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Content */}
        <motion.div
          className="lg:col-span-3 space-y-4"
          initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }}
        >
          {/* Profile */}
          {activeSection === "profile" && (
            <>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <User className="w-4 h-4 text-purple-400" />
                    Personal Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs text-white/40 mb-1.5 block">Full Name</label>
                      <Input defaultValue={MOCK_USER.name} />
                    </div>
                    <div>
                      <label className="text-xs text-white/40 mb-1.5 block">Email</label>
                      <Input type="email" defaultValue={MOCK_USER.email} />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs text-white/40 mb-1.5 block">Sun Sign</label>
                    <Select defaultValue={MOCK_USER.sign}>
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
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Globe className="w-4 h-4 text-cyan-400" />
                    Birth Details
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid sm:grid-cols-3 gap-4">
                    <div>
                      <label className="text-xs text-white/40 mb-1.5 block">Birth Date</label>
                      <Input type="date" defaultValue={MOCK_USER.birthDate} />
                    </div>
                    <div>
                      <label className="text-xs text-white/40 mb-1.5 block">Birth Time</label>
                      <Input type="time" defaultValue={MOCK_USER.birthTime} />
                    </div>
                    <div>
                      <label className="text-xs text-white/40 mb-1.5 block">Birth Place</label>
                      <Input defaultValue={MOCK_USER.birthPlace} />
                    </div>
                  </div>
                  <p className="text-white/30 text-xs">
                    Accurate birth time is crucial for precise Ascendant and house placements in your natal chart.
                  </p>
                </CardContent>
              </Card>

              <div className="flex justify-end">
                <Button variant="cosmic" onClick={handleSave} className="gap-2 min-w-32">
                  {saved ? "✓ Saved!" : "Save Changes"}
                </Button>
              </div>
            </>
          )}

          {/* Notifications */}
          {activeSection === "notifications" && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="w-4 h-4 text-amber-400" />
                  Notification Preferences
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-1">
                {Object.entries({
                  dailyHoroscope: { label: "Daily Horoscope", desc: "Receive your personalized daily reading each morning" },
                  moonPhases: { label: "Moon Phase Alerts", desc: "Get notified of new and full moons, and key lunar transitions" },
                  planetaryTransits: { label: "Planetary Transits", desc: "Updates when major planets change signs or aspect your chart" },
                  compatibilityUpdates: { label: "Compatibility Insights", desc: "New compatibility features and cosmic chemistry reports" },
                  weeklyReport: { label: "Weekly Cosmic Report", desc: "A comprehensive weekly overview of planetary influences" },
                }).map(([key, { label, desc }]) => (
                  <div key={key} className="flex items-center justify-between py-4 border-b border-white/5 last:border-0">
                    <div>
                      <div className="text-white text-sm font-medium">{label}</div>
                      <div className="text-white/30 text-xs mt-0.5">{desc}</div>
                    </div>
                    <Switch
                      checked={notifications[key as keyof typeof notifications]}
                      onCheckedChange={val => setNotifications(prev => ({ ...prev, [key]: val }))}
                    />
                  </div>
                ))}
              </CardContent>
            </Card>
          )}

          {/* Appearance */}
          {activeSection === "appearance" && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Palette className="w-4 h-4 text-pink-400" />
                  Theme & Display
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="mb-6">
                  <label className="text-xs text-white/40 mb-3 block">Color Theme</label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {[
                      { id: "cosmic-dark", label: "Cosmic Dark", colors: ["#020010", "#6030ff", "#00e5ff"] },
                      { id: "nebula-purple", label: "Nebula Purple", colors: ["#0d0023", "#9c40ff", "#ff4fa8"] },
                      { id: "deep-space", label: "Deep Space", colors: ["#00080f", "#0060ff", "#00cfcf"] },
                      { id: "aurora", label: "Aurora", colors: ["#001a08", "#00c080", "#00e5ff"] },
                      { id: "sunset-cosmos", label: "Sunset Cosmos", colors: ["#1a0005", "#ff4060", "#ffa040"] },
                      { id: "golden-hour", label: "Golden Hour", colors: ["#100800", "#ffa040", "#ffd700"] },
                    ].map(t => (
                      <button
                        key={t.id}
                        onClick={() => setTheme(t.id)}
                        className={`glass rounded-xl p-3 border transition-all ${
                          theme === t.id ? "border-purple-500 bg-purple-500/15" : "border-white/8 hover:border-white/20"
                        }`}
                      >
                        <div className="flex gap-1 mb-2">
                          {t.colors.map((c, i) => (
                            <div key={i} className="flex-1 h-6 rounded" style={{ background: c }} />
                          ))}
                        </div>
                        <div className="text-xs text-white/60">{t.label}</div>
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="text-xs text-white/40 mb-3 block">Language</label>
                  <Select defaultValue="en">
                    <SelectTrigger className="w-full sm:w-48">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="en">🇺🇸 English</SelectItem>
                      <SelectItem value="es">🇪🇸 Español</SelectItem>
                      <SelectItem value="fr">🇫🇷 Français</SelectItem>
                      <SelectItem value="de">🇩🇪 Deutsch</SelectItem>
                      <SelectItem value="ja">🇯🇵 日本語</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Privacy */}
          {activeSection === "privacy" && (
            <>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Shield className="w-4 h-4 text-emerald-400" />
                    Privacy Controls
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-1">
                  {[
                    { label: "Public Profile", desc: "Allow others to find your cosmic profile" },
                    { label: "Share Reading History", desc: "Let Nebula AI learn from your reading patterns" },
                    { label: "Analytics Cookies", desc: "Help us improve with anonymous usage data" },
                    { label: "Marketing Emails", desc: "Receive news about new features and updates" },
                  ].map(({ label, desc }, i) => (
                    <div key={label} className="flex items-center justify-between py-4 border-b border-white/5 last:border-0">
                      <div>
                        <div className="text-white text-sm font-medium">{label}</div>
                        <div className="text-white/30 text-xs mt-0.5">{desc}</div>
                      </div>
                      <Switch defaultChecked={i < 2} />
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-rose-400">Danger Zone</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center justify-between p-3 rounded-lg border border-white/8">
                    <div>
                      <div className="text-white text-sm">Export My Data</div>
                      <div className="text-white/30 text-xs">Download all your cosmic data</div>
                    </div>
                    <Button variant="outline" size="sm">Export</Button>
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-lg border border-rose-500/20">
                    <div>
                      <div className="text-rose-400 text-sm">Delete Account</div>
                      <div className="text-white/30 text-xs">Permanently remove your account</div>
                    </div>
                    <Button variant="destructive" size="sm">Delete</Button>
                  </div>
                </CardContent>
              </Card>
            </>
          )}
        </motion.div>
      </div>
    </div>
  );
}
