import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Brain, Image, MessageSquare, Code, Zap, Cpu, Sparkles, Atom, Rocket } from "lucide-react";

const ModelShowcase = () => {
  const models = [
    {
      icon: <Brain className="w-8 h-8" />,
      title: "Quantum Gemini Pro",
      description: "Neural quantum reasoning across infinite dimensions with consciousness simulation",
      category: "Quantum Neural Net",
      features: ["Multi-dimensional", "∞k context", "Consciousness AI"],
      color: "from-blue-500 via-purple-600 to-pink-500",
      glow: "neon-blue"
    },
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: "HyperImagen X",
      description: "Reality-bending image synthesis with molecular-level photorealism control",
      category: "Reality Engine",
      features: ["8K Holographic", "Style Fusion", "Quantum Filters"],
      color: "from-green-400 via-cyan-500 to-blue-600",
      glow: "neon-purple"
    },
    {
      icon: <MessageSquare className="w-8 h-8" />,
      title: "PaLM Infinity",
      description: "Telepathic communication model with alien language understanding",
      category: "Telepathic AI",
      features: ["Mind Reading", "Xenolingual", "Emotion Synthesis"],
      color: "from-purple-500 via-pink-500 to-red-500",
      glow: "neon-pink"
    },
    {
      icon: <Atom className="w-8 h-8" />,
      title: "QuantumCode",
      description: "Atomic-level code generation with quantum entanglement debugging",
      category: "Quantum Dev",
      features: ["999+ languages", "Time-travel debug", "Quantum compilation"],
      color: "from-orange-400 via-red-500 to-pink-600",
      glow: "neon-blue"
    },
    {
      icon: <Rocket className="w-8 h-8" />,
      title: "HyperStudio",
      description: "Intergalactic development environment for building across universes",
      category: "Space Station",
      features: ["Zero-gravity code", "Warp-speed iteration", "Alien testing"],
      color: "from-yellow-400 via-orange-500 to-red-500",
      glow: "neon-purple"
    },
    {
      icon: <Cpu className="w-8 h-8" />,
      title: "NeuroEdge",
      description: "Sentient AI models that evolve and adapt to your neural patterns",
      category: "Sentient Edge",
      features: ["Self-evolving", "Neural sync", "Quantum entangled"],
      color: "from-cyan-400 via-blue-500 to-purple-600",
      glow: "neon-pink"
    }
  ];

  return (
    <section id="models" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold mb-6 font-display">
            <span className="text-gradient">Quantum</span> AI Models
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Experience next-generation AI models from parallel dimensions, each optimized for 
            <span className="text-primary font-semibold"> interdimensional development</span> and ready to transcend reality.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {models.map((model, index) => (
            <Card 
              key={model.title} 
              className={`glass-card border-border/50 hover-float cursor-pointer group ${model.glow} transition-all duration-500`}
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <CardHeader>
                <div className="flex items-center justify-between mb-6">
                  <div className={`p-4 rounded-2xl bg-gradient-to-r ${model.color} text-white shadow-lg animate-float group-hover:scale-110 transition-transform`}>
                    {model.icon}
                  </div>
                  <Badge variant="secondary" className="bg-gradient-primary text-white border-none font-semibold">
                    {model.category}
                  </Badge>
                </div>
                <CardTitle className="text-xl font-bold group-hover:text-primary transition-colors font-display">
                  {model.title}
                </CardTitle>
                <CardDescription className="text-base">
                  {model.description}
                </CardDescription>
              </CardHeader>
              
              <CardContent>
                <div className="space-y-4">
                  <div className="flex flex-wrap gap-2 mb-6">
                    {model.features.map((feature) => (
                      <Badge 
                        key={feature} 
                        variant="outline" 
                        className="text-xs border-primary/30 bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
                      >
                        {feature}
                      </Badge>
                    ))}
                  </div>
                  
                  <div className="flex space-x-3">
                    <Button size="sm" className="flex-1 bg-gradient-primary hover:bg-gradient-secondary text-white font-semibold">
                      Neural Link
                    </Button>
                    <Button variant="outline" size="sm" className="border-primary/50 text-primary hover:bg-primary/10">
                      Quantum Docs
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-16">
          <Button size="lg" className="bg-gradient-neon hover:bg-gradient-secondary text-white font-bold px-8 py-4 rounded-full neon-blue hover-glow">
            <Zap className="mr-2 w-5 h-5" />
            Access All Quantum Models
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ModelShowcase;