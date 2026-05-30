import { SignInButton } from "@clerk/nextjs";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Code2, Users, Video, Calendar } from "lucide-react";

const FEATURES = [
  {
    icon: Code2,
    title: "Live Coding Editor",
    description: "Collaborative, real-time code editor with multi-language support.",
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    icon: Video,
    title: "Integrated Video",
    description: "High-quality, low-latency video calls built directly into the platform.",
    color: "text-purple-500",
    bgColor: "bg-purple-500/10",
  },
  {
    icon: Users,
    title: "Candidate Management",
    description: "Easily track interviews, notes, and technical feedback in one place.",
    color: "text-blue-500",
    bgColor: "bg-blue-500/10",
  },
  {
    icon: Calendar,
    title: "Smart Scheduling",
    description: "Streamlined interview scheduling with automated reminders.",
    color: "text-orange-500",
    bgColor: "bg-orange-500/10",
  },
];

export default function SignedOutView() {
  return (
    <div className="container mx-auto py-16 px-4 md:px-8 max-w-7xl flex flex-col items-center justify-center min-h-[calc(100vh-4rem)] space-y-16">
      
      {/* HERO SECTION */}
      <div className="text-center space-y-6 max-w-3xl">
        <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-foreground">
          Master Technical Interviews with <span className="text-primary">CodeSync</span>
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
          The all-in-one platform for collaborative coding, real-time video, and seamless technical assessments.
        </p>
        <div className="flex items-center justify-center gap-4 pt-6">
          {/* 
            Using mode="modal" opens the Clerk sign-in gracefully 
            over your UI rather than redirecting entirely.
          */}
          <SignInButton mode="modal">
            <Button size="lg" className="text-base px-8 h-12 font-medium">
              Sign In to Get Started
            </Button>
          </SignInButton>
        </div>
      </div>

      {/* FEATURE CARDS (Matches your dashboard UI style) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full max-w-6xl">
        {FEATURES.map((feature, index) => (
          <Card 
            key={index} 
            className="p-6 flex flex-col items-start gap-4 hover:border-primary/50 transition-colors bg-card/50"
          >
            <div className={`p-3 rounded-xl ${feature.bgColor}`}>
              <feature.icon className={`h-6 w-6 ${feature.color}`} />
            </div>
            <div className="space-y-2">
              <h3 className="font-semibold text-lg">{feature.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          </Card>
        ))}
      </div>
      
    </div>
  );
}