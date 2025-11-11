import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { CampusMap } from "@/components/CampusMap";
import { ChatBot } from "@/components/ChatBot";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <CampusMap />
      <ChatBot />
    </div>
  );
};

export default Index;
