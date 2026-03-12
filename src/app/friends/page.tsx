"use client";

import { DailySparkNav } from "@/components/DailySparkNav";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Search, UserPlus, MessageCircle, MoreVertical, Flame } from "lucide-react";
import { FRIENDS_LEADERBOARD } from "@/lib/mock-data";

export default function FriendsPage() {
  const friends = FRIENDS_LEADERBOARD.filter(f => !f.isCurrentUser);

  return (
    <main className="min-h-screen pb-24 px-4 pt-12 max-w-2xl mx-auto flex flex-col bg-background">
      <header className="mb-8 flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-black font-headline tracking-tighter text-foreground mb-2">Spark Crew</h1>
          <p className="text-muted-foreground">Compete and grow with your friends.</p>
        </div>
        <Button size="icon" variant="outline" className="rounded-full h-12 w-12 border-primary/20 bg-white shadow-sm">
          <UserPlus className="w-6 h-6 text-primary" />
        </Button>
      </header>

      <div className="relative mb-8">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
        <Input 
          placeholder="Search friends by name or ID..." 
          className="h-12 pl-12 rounded-xl bg-white border-none shadow-sm focus-visible:ring-accent"
        />
      </div>

      <div className="space-y-6">
        <section>
          <h2 className="text-sm font-black text-muted-foreground uppercase tracking-widest mb-4">Your Crew ({friends.length})</h2>
          <div className="grid gap-3">
            {friends.map((friend) => (
              <div key={friend.id} className="bg-white p-4 rounded-2xl border shadow-sm flex items-center justify-between card-hover-effect">
                <div className="flex items-center gap-4">
                  <Avatar className="h-14 w-14 shadow-sm">
                    <AvatarImage src={friend.avatar} />
                    <AvatarFallback>{friend.name[0]}</AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-bold text-foreground">{friend.name}</h3>
                    <div className="flex items-center gap-2 mt-0.5">
                      <div className="flex items-center gap-0.5 text-xs text-orange-600 font-bold bg-orange-50 px-2 py-0.5 rounded-full">
                        <Flame className="w-3 h-3 fill-orange-600" />
                        {friend.streak}
                      </div>
                      <span className="text-[10px] text-muted-foreground uppercase tracking-wider font-bold">Active Today</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button size="icon" variant="ghost" className="rounded-full text-muted-foreground hover:text-primary">
                    <MessageCircle className="w-5 h-5" />
                  </Button>
                  <Button size="icon" variant="ghost" className="rounded-full text-muted-foreground">
                    <MoreVertical className="w-5 h-5" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-gradient-to-br from-primary to-accent rounded-3xl p-6 text-white shadow-xl relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-xl font-black mb-2">Challenge a Friend!</h2>
            <p className="text-white/80 text-sm mb-6 max-w-[200px]">Send a personalized puzzle to see who solves it faster.</p>
            <Button className="bg-white text-primary hover:bg-white/90 font-bold rounded-xl px-6 h-12 shadow-lg">
              Start Duel
            </Button>
          </div>
          <div className="absolute top-1/2 -right-4 -translate-y-1/2 opacity-20">
             <Flame className="w-40 h-40 fill-white" />
          </div>
        </section>
      </div>

      <DailySparkNav />
    </main>
  );
}