"use client";

import { useState, useEffect } from "react";
import { generateDailyMicroChallenge, GenerateDailyMicroChallengeOutput } from "@/ai/flows/generate-daily-micro-challenge";
import { DailySparkNav } from "@/components/DailySparkNav";
import { ChallengeView } from "@/components/ChallengeView";
import { Flame, Sparkles, Trophy, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function Home() {
  const [challenge, setChallenge] = useState<GenerateDailyMicroChallengeOutput | null>(null);
  const [loading, setLoading] = useState(true);
  const [completed, setCompleted] = useState(false);
  const [streak, setStreak] = useState(7); // Mock streak

  useEffect(() => {
    async function loadChallenge() {
      try {
        // In a real app, we'd check if the user already did today's challenge in a DB
        const result = await generateDailyMicroChallenge({});
        setChallenge(result);
      } catch (error) {
        console.error("Failed to load challenge", error);
      } finally {
        setLoading(false);
      }
    }
    loadChallenge();
  }, []);

  const handleComplete = (isCorrect: boolean) => {
    if (isCorrect) {
      setStreak(prev => prev + 1);
    }
    setCompleted(true);
    // Real app would persist completion date and streak here
  };

  return (
    <main className="min-h-screen pb-24 px-4 pt-12 max-w-2xl mx-auto flex flex-col items-center bg-background">
      <header className="w-full flex justify-between items-center mb-12">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 sparkle-gradient rounded-xl flex items-center justify-center text-white shadow-lg">
            <Sparkles className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-black font-headline tracking-tighter text-foreground">
            DailySpark
          </h1>
        </div>

        <div className="flex items-center gap-3 bg-white px-4 py-2 rounded-full shadow-sm border">
          <div className="flex items-center gap-1.5">
            <Flame className="w-5 h-5 text-orange-500 fill-orange-500 animate-pulse-subtle" />
            <span className="font-bold text-foreground">{streak}</span>
          </div>
        </div>
      </header>

      {loading ? (
        <div className="flex flex-col items-center justify-center flex-1 min-h-[40vh]">
          <Loader2 className="w-12 h-12 text-primary animate-spin mb-4" />
          <p className="text-muted-foreground font-medium animate-pulse">Igniting your daily challenge...</p>
        </div>
      ) : challenge ? (
        <div className="w-full flex flex-col gap-8 animate-in slide-in-from-bottom-4 duration-500">
          <div className="text-center space-y-2 mb-4">
            <h2 className="text-4xl font-black text-foreground">Today's Spark</h2>
            <p className="text-muted-foreground">Ready to sharpen your mind in 60 seconds?</p>
          </div>
          
          <ChallengeView 
            challenge={challenge} 
            onComplete={handleComplete} 
          />
        </div>
      ) : (
        <div className="text-center py-20">
          <p className="text-destructive font-bold">Failed to load today's spark. Try refreshing!</p>
        </div>
      )}

      <section className="mt-12 w-full grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white p-6 rounded-2xl border shadow-sm flex items-center gap-4 card-hover-effect">
          <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-primary">
            <Trophy className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-foreground">Global Rank</h3>
            <p className="text-sm text-muted-foreground">#1,204 worldwide</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border shadow-sm flex items-center gap-4 card-hover-effect">
          <div className="w-12 h-12 rounded-full bg-purple-50 flex items-center justify-center text-accent">
            <Sparkles className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-foreground">Next Unlock</h3>
            <p className="text-sm text-muted-foreground">"Puzzle Master" Badge (3 days)</p>
          </div>
        </div>
      </section>

      <DailySparkNav />
    </main>
  );
}