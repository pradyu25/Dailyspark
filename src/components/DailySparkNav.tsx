"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Trophy, Users, User } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Home", icon: Home, href: "/" },
  { label: "Leaderboard", icon: Trophy, href: "/leaderboard" },
  { label: "Friends", icon: Users, href: "/friends" },
  { label: "Profile", icon: "/profile", isProfile: true },
];

export function DailySparkNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-background border-t h-20 md:h-16 flex items-center justify-around px-4 pb-safe shadow-[0_-4px_10px_rgba(0,0,0,0.05)]">
      <Link
        href="/"
        className={cn(
          "flex flex-col items-center gap-1 p-2 transition-colors",
          pathname === "/" ? "text-primary" : "text-muted-foreground"
        )}
      >
        <Home className="w-6 h-6" />
        <span className="text-xs font-medium">Daily</span>
      </Link>
      <Link
        href="/leaderboard"
        className={cn(
          "flex flex-col items-center gap-1 p-2 transition-colors",
          pathname === "/leaderboard" ? "text-primary" : "text-muted-foreground"
        )}
      >
        <Trophy className="w-6 h-6" />
        <span className="text-xs font-medium">Rankings</span>
      </Link>
      <Link
        href="/friends"
        className={cn(
          "flex flex-col items-center gap-1 p-2 transition-colors",
          pathname === "/friends" ? "text-primary" : "text-muted-foreground"
        )}
      >
        <Users className="w-6 h-6" />
        <span className="text-xs font-medium">Friends</span>
      </Link>
      <Link
        href="/profile"
        className={cn(
          "flex flex-col items-center gap-1 p-2 transition-colors",
          pathname === "/profile" ? "text-primary" : "text-muted-foreground"
        )}
      >
        <User className="w-6 h-6" />
        <span className="text-xs font-medium">Profile</span>
      </Link>
    </nav>
  );
}