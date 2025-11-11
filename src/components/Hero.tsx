import { MapPin, MessageSquare, Calendar, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-gradient-hero">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMtMy4zMTQgMC02IDIuNjg2LTYgNnMyLjY4NiA2IDYgNiA2LTIuNjg2IDYtNi0yLjY4Ni02LTYtNnoiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjEpIiBzdHJva2Utd2lkdGg9IjIiLz48L2c+PC9zdmc+')] opacity-30 animate-fade-in" />
      
      <div className="container relative z-10 px-4 mx-auto text-center">
        <div className="max-w-4xl mx-auto space-y-8">
          <h1 className="text-5xl md:text-7xl font-bold text-white drop-shadow-lg animate-slide-up">
            Navigate Vignan University
            <span className="block text-3xl md:text-5xl mt-4 text-white/90">
              with AI-Powered Intelligence
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-white/90 max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: "0.2s" }}>
            Your smart campus companion for directions, events, and everything you need to know about VFSTR
          </p>

          <div className="flex flex-wrap gap-4 justify-center pt-4 animate-scale-in" style={{ animationDelay: "0.4s" }}>
            <Button 
              size="lg"
              className="bg-white text-primary hover:bg-white/90 shadow-glow transition-all duration-300 hover:scale-110 hover:shadow-neon"
              onClick={() => document.getElementById('map-section')?.scrollIntoView({ behavior: 'smooth' })}
            >
              <MapPin className="mr-2 h-5 w-5" />
              Explore Campus Map
            </Button>
            <Button 
              size="lg"
              variant="outline"
              className="border-2 border-white text-white hover:bg-white hover:text-primary transition-all duration-300 hover:scale-110 hover:shadow-glow"
              onClick={() => document.getElementById('chat-section')?.scrollIntoView({ behavior: 'smooth' })}
            >
              <MessageSquare className="mr-2 h-5 w-5" />
              Ask AI Assistant
            </Button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-12 max-w-3xl mx-auto">
            {[
              { icon: MapPin, label: "Interactive Maps", count: "50+" },
              { icon: Calendar, label: "Campus Events", count: "100+" },
              { icon: MessageSquare, label: "AI Assistance", count: "24/7" },
              { icon: TrendingUp, label: "Live Updates", count: "Real-time" },
            ].map((feature, idx) => (
              <div 
                key={idx} 
                className="text-center p-4 rounded-xl bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-all duration-300 hover:scale-110 animate-fade-in cursor-pointer"
                style={{ animationDelay: `${0.6 + idx * 0.1}s` }}
              >
                <feature.icon className="h-8 w-8 mx-auto mb-2 text-white" />
                <div className="text-2xl font-bold text-white">{feature.count}</div>
                <div className="text-sm text-white/90">{feature.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};
