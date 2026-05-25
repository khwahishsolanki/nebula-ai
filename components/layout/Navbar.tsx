"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Star, LayoutDashboard, Globe, MessageCircle, Settings, Heart, Sparkles, Calendar, Moon } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { MOCK_USER } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/birth-chart", label: "Birth Chart", icon: Star },
  { href: "/compatibility", label: "Compatibility", icon: Heart },
  { href: "/chat", label: "AI Chat", icon: MessageCircle },
  { href: "/weekly", label: "Weekly", icon: Calendar },
  { href: "/monthly", label: "Monthly", icon: Moon },
  { href: "/explore", label: "Explore", icon: Globe },
  { href: "/settings", label: "Settings", icon: Settings },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 h-16">
      <div className="glass border-b border-white/8 h-full">
        <div className="max-w-7xl mx-auto h-full px-4 flex items-center justify-between">
          <Link href="/dashboard" className="flex items-center gap-2 group">
            <div className="relative">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-purple-700 flex items-center justify-center shadow-cosmic group-hover:shadow-pink transition-all duration-300">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-violet-500 to-purple-700 blur-md opacity-40 group-hover:opacity-70 transition-opacity" />
            </div>
            <span className="font-display text-lg font-semibold text-white">Nebula <span className="gradient-text">AI</span></span>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {navItems.map(({ href, label, icon: Icon }) => {
              const active = pathname === href;
              return (
                <Link key={href} href={href} className="relative">
                  <div className={cn(
                    "flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium transition-all duration-200",
                    active ? "text-white bg-purple-600/30" : "text-white/50 hover:text-white hover:bg-white/5"
                  )}>
                    <Icon className="w-3.5 h-3.5" />
                    {label}
                  </div>
                  {active && (
                    <motion.div
                      layoutId="nav-active"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-violet-500 to-pink-500 rounded-full"
                    />
                  )}
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex flex-col items-end">
              <span className="text-xs font-medium text-white">{MOCK_USER.name}</span>
              <span className="text-xs text-purple-400">{MOCK_USER.sign} ♌</span>
            </div>
            <Link href="/settings">
              <Avatar className="h-8 w-8 ring-2 ring-purple-500/40 hover:ring-purple-400 transition-all">
                <AvatarFallback className="text-xs">{MOCK_USER.avatar}</AvatarFallback>
              </Avatar>
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile bottom nav */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 glass border-t border-white/8 z-50">
        <div className="flex items-center justify-around py-2 px-2">
          {navItems.slice(0, 5).map(({ href, label, icon: Icon }) => {
            const active = pathname === href;
            return (
              <Link key={href} href={href} className={cn(
                "flex flex-col items-center gap-0.5 p-2 rounded-lg transition-all",
                active ? "text-purple-400" : "text-white/40 hover:text-white/70"
              )}>
                <Icon className="w-5 h-5" />
                <span className="text-[9px]">{label}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}