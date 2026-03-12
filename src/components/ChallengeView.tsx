"use client";

import { useState, useEffect } from "react";
import { GenerateDailyMicroChallengeOutput } from "@/ai/flows/generate-daily-micro-challenge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Timer, Brain, CheckCircle2, XCircle, ArrowRight, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

interface ChallengeViewProps {
  challenge: GenerateDailyMicroChallengeOutput;
  onComplete: (isCorrect: boolean) => void;
}

export function ChallengeView({ challenge, onComplete }: ChallengeViewProps) {
  const [answer, setAnswer] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [timeLeft, setTimeLeft] = useState(challenge.estimatedTimeSeconds);
  const [isGameOver, setIsGameOver] = useState(false);

  useEffect(() => {
    if (isSubmitted || isGameOver) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setIsGameOver(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isSubmitted, isGameOver]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitted || isGameOver) return;

    const normalizedAnswer = answer.trim().toLowerCase();
    const normalizedExpected = challenge.expectedAnswer.trim().toLowerCase();
    
    // Simple check for now, can be more complex
    const correct = normalizedAnswer === normalizedExpected || normalizedExpected.includes(normalizedAnswer) && normalizedAnswer.length > 2;
    
    setIsCorrect(correct);
    setIsSubmitted(true);
    onComplete(correct);
  };

  return (
    <div className="w-full max-w-lg mx-auto space-y-6">
      <Card className="border-none shadow-xl overflow-hidden relative bg-card">
        <div className="absolute top-0 left-0 w-full h-1.5 bg-secondary">
          <div 
            className={cn(
              "h-full transition-all duration-1000 ease-linear",
              timeLeft < 10 ? "bg-destructive" : "bg-primary"
            )}
            style={{ width: `${(timeLeft / challenge.estimatedTimeSeconds) * 100}%` }}
          />
        </div>

        <CardHeader className="pt-8">
          <div className="flex justify-between items-center mb-2">
            <Badge variant="secondary" className="font-medium">
              {challenge.difficulty.toUpperCase()}
            </Badge>
            <div className="flex items-center gap-1.5 text-muted-foreground text-sm font-medium">
              <Timer className="w-4 h-4" />
              <span>{timeLeft}s remaining</span>
            </div>
          </div>
          <CardTitle className="text-2xl font-bold tracking-tight text-foreground">
            {challenge.title}
          </CardTitle>
          <CardDescription className="text-lg leading-relaxed text-muted-foreground pt-2 italic">
            "{challenge.description}"
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          {!isSubmitted && !isGameOver ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="relative">
                <Input
                  autoFocus
                  placeholder="Type your answer..."
                  className="h-14 text-lg px-4 border-2 focus-visible:ring-accent"
                  value={answer}
                  onChange={(e) => setAnswer(e.target.value)}
                />
              </div>
              <Button type="submit" size="lg" className="w-full sparkle-gradient h-14 text-lg font-bold">
                Submit Answer
              </Button>
            </form>
          ) : (
            <div className={cn(
              "p-6 rounded-xl flex flex-col items-center gap-4 text-center animate-in fade-in zoom-in duration-300",
              isCorrect ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"
            )}>
              {isCorrect ? (
                <>
                  <CheckCircle2 className="w-16 h-16 text-green-500" />
                  <div>
                    <h3 className="text-xl font-bold">Sparkling Result!</h3>
                    <p className="opacity-90">You nailed it in record time.</p>
                  </div>
                </>
              ) : (
                <>
                  <XCircle className="w-16 h-16 text-red-500" />
                  <div>
                    <h3 className="text-xl font-bold">Almost Had It!</h3>
                    <p className="opacity-90">
                      {isGameOver ? "Time's up!" : "Not quite correct."}
                    </p>
                    <p className="mt-2 font-semibold">Answer: {challenge.expectedAnswer}</p>
                  </div>
                </>
              )}
              
              <Button asChild variant="outline" className="mt-4 bg-white hover:bg-white/80">
                <a href="/leaderboard" className="flex items-center gap-2">
                  Check Leaderboard <ArrowRight className="w-4 h-4" />
                </a>
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
      
      <div className="flex justify-center items-center gap-6">
        <div className="flex flex-col items-center">
          <Brain className="w-8 h-8 text-primary opacity-50 mb-1" />
          <span className="text-xs text-muted-foreground uppercase tracking-widest font-bold">Daily Logic</span>
        </div>
        <div className="flex flex-col items-center">
          <Zap className="w-8 h-8 text-accent opacity-50 mb-1" />
          <span className="text-xs text-muted-foreground uppercase tracking-widest font-bold">Quick Reflex</span>
        </div>
      </div>
    </div>
  );
}