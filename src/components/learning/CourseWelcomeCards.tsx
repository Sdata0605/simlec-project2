import { useState, useEffect } from "react";
import { Star, FileText, Brain, Headphones, ClipboardCheck, BookOpen, Video, Award, Sparkles, Target } from "lucide-react";
import { Card } from "@/components/ui/card";

const instructions = [
  { icon: Star, text: "Star important questions to find them quickly in your tests.", gradient: "from-primary/20 to-primary/20", borderColor: "border-primary/50", iconColor: "text-primary" },
  { icon: FileText, text: "Practise with previous year papers in exam conditions.", gradient: "from-primary/20 to-accent/20", borderColor: "border-primary/50", iconColor: "text-primary" },
  { icon: Brain, text: "Stuck on something? Ask the AI assistant.", gradient: "from-primary/20 to-primary/20", borderColor: "border-primary/50", iconColor: "text-primary" },
  { icon: Headphones, text: "Listen to podcasts on the go.", gradient: "from-accent/20 to-accent/20", borderColor: "border-accent/50", iconColor: "text-accent" },
  { icon: ClipboardCheck, text: "Check your understanding with MCQs after each topic.", gradient: "from-primary/20 to-primary/20", borderColor: "border-primary/50", iconColor: "text-primary" },
  { icon: BookOpen, text: "Read your notes any time.", gradient: "from-primary/20 to-primary/20", borderColor: "border-primary/50", iconColor: "text-primary" },
  { icon: Video, text: "Watch video lectures at your own pace: pause, rewind, repeat.", gradient: "from-primary/20 to-primary/20", borderColor: "border-primary/50", iconColor: "text-primary" },
  { icon: Award, text: "Complete assignments to practise what you learned.", gradient: "from-primary/20 to-primary/20", borderColor: "border-primary/50", iconColor: "text-primary" },
  { icon: Target, text: "Use DPT tests to work through tricky questions.", gradient: "from-accent/20 to-accent/20", borderColor: "border-accent/50", iconColor: "text-accent" },
  { icon: Sparkles, text: "Pick a chapter from the sidebar to begin.", gradient: "from-primary/20 to-primary/20", borderColor: "border-primary/50", iconColor: "text-primary" },
];

interface CourseWelcomeCardsProps {
  courseName: string;
}

export function CourseWelcomeCards({ courseName }: CourseWelcomeCardsProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % instructions.length);
    }, 2000);
    
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center py-8">
      {/* Header */}
      <div className="text-center mb-8">
        <h3 className="text-2xl font-bold mb-2">Welcome to {courseName}!</h3>
        <p className="text-muted-foreground">What you can do in this course</p>
      </div>

      {/* Carousel Container */}
      <div className="relative h-[310px] w-full max-w-4xl flex items-center justify-center overflow-hidden">
        {instructions.map((item, index) => {
          const isActive = index === activeIndex;
          const isPrev = index === (activeIndex - 1 + instructions.length) % instructions.length;
          const isNext = index === (activeIndex + 1) % instructions.length;
          
          return (
            <Card 
              key={index}
              className={`
                absolute transition-all duration-700 ease-in-out
                p-5 md:p-6 flex items-center gap-5 rounded-2xl shadow-soft
                bg-gradient-to-br ${item.gradient}
                border ${item.borderColor}
                backdrop-blur-sm
                ${isActive 
                  ? 'scale-100 opacity-100 blur-none z-20' 
                  : isPrev || isNext
                    ? 'scale-75 opacity-40 blur-sm z-10'
                    : 'scale-50 opacity-0 blur-md z-0'
                }
                ${isPrev ? '-translate-y-24' : isNext ? 'translate-y-24' : ''}
              `}
              style={{ width: '500px', maxWidth: '90vw' }}
            >
              <div className={`p-4 rounded-xl bg-card ${item.iconColor} shrink-0`}>
                <item.icon className="h-8 w-8" />
              </div>
              <p className="text-lg font-semibold text-foreground">{item.text}</p>
            </Card>
          );
        })}
      </div>

      {/* Progress Dots */}
      <div className="flex gap-2 mt-6">
        {instructions.map((_, index) => (
          <div
            key={index}
            className={`h-2 rounded-full transition-all duration-300 ${
              index === activeIndex 
                ? 'w-6 bg-primary' 
                : 'w-2 bg-muted-foreground/30'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
