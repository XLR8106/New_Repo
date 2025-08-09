import Header from "@/components/Header";
import Hero from "@/components/Hero";
import StartBuilding from "@/components/StartBuilding";
import ModelShowcase from "@/components/ModelShowcase";
import DeveloperTools from "@/components/DeveloperTools";
import CodeExample from "@/components/CodeExample";
import Community from "@/components/Community";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <Header />
      <main className="pt-12 relative z-10">
        <Hero />
        <StartBuilding />
        <ModelShowcase />
        <DeveloperTools />
        <CodeExample />
        <Community />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
