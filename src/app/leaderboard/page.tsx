"use client";

import { useState } from "react";
import { DailySparkNav } from "@/components/DailySparkNav";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { GLOBAL_LEADERBOARD, FRIENDS_LEADERBOARD, LeaderboardEntry } from "@/lib/mock-data";
import { Trophy, Flame, Crown, Medal, UserPlus } from "lucide-react";
import { cn } from "@/lib/utils";

export default function LeaderboardPage() {
  const [activeTab, setActiveTab] = useState("global");

  const renderLeaderboard = (data: LeaderboardEntry[]) => (
    <div className="space-y-3 pt-4">
      {data.map((entry, index) => (
        <div 
          key={entry.id}
          className={cn(
            "flex items-center gap-4 p-4 rounded-2xl border bg-white card-hover-effect relative overflow-hidden",
            entry.isCurrentUser && "border-primary ring-2 ring-primary/10 bg-primary/5 shadow-md",
            index === 0 && "bg-gradient-to-r from-white to-amber-50"
          )}
        >
          <div className="w-8 flex justify-center items-center">
            {index === 0 ? (
              <Crown className="w-6 h-6 text-amber-500 fill-amber-500" />
            ) : index === 1 ? (
              <Medal className="w-6 h-6 text-slate-400 fill-slate-400" />
            ) : index === 2 ? (
              <Medal className="w-6 h-6 text-amber-700 fill-amber-700" />
            ) : (
              <span className="text-sm font-black text-muted-foreground">{index + 1}</span>
            )}
          </div>

          <Avatar className="h-12 w-12 border-2 border-background shadow-sm">
            <AvatarImage src={entry.avatar} alt={entry.name} />
            <AvatarFallback>{entry.name[0]}</AvatarFallback>
          </Avatar>

          <div className="flex-1 min-w-0">
            <h3 className={cn("font-bold truncate text-foreground", entry.isCurrentUser && "text-primary")}>
              {entry.name} {entry.isCurrentUser && "(You)"}
            </h3>
            <div className="flex items-center gap-3 mt-0.5">
              <span className="text-xs text-muted-foreground font-medium">{entry.score.toLocaleString()} pts</span>
              <div className="flex items-center gap-0.5 text-xs text-orange-600 font-bold">
                <Flame className="w-3.5 h-3.5 fill-orange-600" />
                {entry.streak}
              </div>
            </div>
          </div>
          
          {index === 0 && (
            <div className="absolute right-0 top-0 h-full w-24 bg-gradient-to-l from-amber-200/20 to-transparent pointer-events-none" />
          )}
        </div>
      ))}
    </div>
  );

  return (
    <main className="min-h-screen pb-24 px-4 pt-12 max-w-2xl mx-auto flex flex-col bg-background">
      <header className="mb-8">
        <h1 className="text-3xl font-black font-headline tracking-tighter text-foreground mb-2">Hall of Fame</h1>
        <p className="text-muted-foreground">The brightest minds in the DailySpark universe.</p>
      </header>

      <Tabs defaultValue="global" className="w-full" onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-2 bg-secondary h-12 p-1 rounded-xl">
          <TabsTrigger value="global" className="rounded-lg font-bold data-[state=active]:bg-white data-[state=active]:shadow-sm">
            Global
          </TabsTrigger>
          <TabsTrigger value="friends" className="rounded-lg font-bold data-[state=active]:bg-white data-[state=active]:shadow-sm">
            Friends
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="global" className="animate-in fade-in slide-in-from-bottom-2 duration-300">
          {renderLeaderboard(GLOBAL_LEADERBOARD)}
        </TabsContent>
        
        <TabsContent value="friends" className="animate-in fade-in slide-in-from-bottom-2 duration-300">
          {renderLeaderboard(FRIENDS_LEADERBOARD)}
          <div className="mt-8 flex justify-center">
            <button className="flex items-center gap-2 text-primary font-bold bg-primary/10 px-6 py-3 rounded-full hover:bg-primary/20 transition-colors">
              <UserPlus className="w-5 h-5" />
              Invite More Friends
            </button>
          </div>
        </TabsContent>
      </Tabs>

      <DailySparkNav />
    </main>
  );
}