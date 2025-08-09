import { Button } from "@/components/ui/button";
import { ArrowRight, Play, Zap, Cpu, Brain } from "lucide-react";
import ParticleField from "./ParticleField";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <ParticleField />
      
      {/* Animated background gradients */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 animate-pulse" />
      <div className="absolute inset-0 bg-gradient-to-tl from-transparent via-primary/3 to-transparent" />
      
      <div className="relative z-10 container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8 animate-fade-in">
            <div className="space-y-6">
              <div className="inline-flex items-center space-x-2 bg-gradient-primary px-4 py-2 rounded-full text-sm font-medium text-white animate-glow-pulse">
                <Zap className="w-4 h-4" />
                <span>Next-Gen AI Technology</span>
              </div>
              
              <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold leading-tight font-display">
                <span className="text-neon">AI</span> for every{" "}
                <span className="block text-gradient animate-neon-flicker">developer</span>
              </h1>
              
              <p className="text-xl md:text-2xl text-muted-foreground max-w-xl leading-relaxed">
                Unlock <span className="text-primary font-semibold">quantum-powered</span> AI models to build 
                innovative apps and transform development workflows with 
                <span className="text-accent font-semibold"> futuristic tools</span> across platforms.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row items-start space-y-4 sm:space-y-0 sm:space-x-4">
              <Button 
                size="lg" 
                className="bg-gradient-primary hover:bg-gradient-secondary text-white font-medium px-8 py-4 h-auto rounded-full neon-blue hover-glow group"
              >
                <Brain className="mr-2 w-5 h-5 group-hover:animate-pulse" />
                Explore Neural Networks
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              
              <Button 
                variant="outline" 
                size="lg"
                className="border-primary/50 text-primary hover:bg-primary/10 font-medium px-8 py-4 h-auto rounded-full glass hover-float group"
              >
                <Play className="mr-2 w-5 h-5 group-hover:scale-110 transition-transform" />
                Watch Hologram Demo
              </Button>
            </div>
            
            {/* Floating Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8">
              <div className="text-center glass-card p-4 rounded-xl hover-float">
                <div className="text-3xl font-bold text-gradient mb-1">∞</div>
                <p className="text-sm text-muted-foreground">Quantum Models</p>
              </div>
              <div className="text-center glass-card p-4 rounded-xl hover-float">
                <div className="text-3xl font-bold text-gradient mb-1">10M+</div>
                <p className="text-sm text-muted-foreground">Cyber Developers</p>
              </div>
              <div className="text-center glass-card p-4 rounded-xl hover-float">
                <div className="text-3xl font-bold text-gradient mb-1">999+</div>
                <p className="text-sm text-muted-foreground">Alien Languages</p>
              </div>
            </div>
          </div>

          {/* Right - Futuristic AI Interface */}
          <div className="relative lg:block hidden">
            <div className="relative animate-hologram">
              {/* Main Holographic Interface */}
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-primary rounded-2xl opacity-20 blur-xl animate-pulse" />
                <div className="relative glass-card rounded-2xl p-8 neon-blue">
                  {/* Floating Header */}
                  <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center space-x-3">
                      <div className="w-4 h-4 bg-green-400 rounded-full animate-pulse" />
                      <div className="w-4 h-4 bg-primary rounded-full animate-pulse" />
                      <div className="w-4 h-4 bg-accent rounded-full animate-pulse" />
                    </div>
                    <div className="bg-gradient-primary text-white text-xs px-3 py-1 rounded-full neon-blue">
                      <Cpu className="inline w-3 h-3 mr-1" />
                      NEURAL CORE
                    </div>
                  </div>

                  {/* Holographic Content */}
                  <div className="space-y-6">
                    <div className="text-sm text-accent font-semibold">QUANTUM USER INPUT</div>
                    <div className="glass rounded-xl p-4 border border-primary/30">
                      <p className="text-foreground font-medium">
                        Generate interdimensional audio segments with 
                        <span className="text-primary"> quantum transcriptions</span>
                      </p>
                    </div>

                    {/* Neural Audio Visualizer */}
                    <div className="glass-card rounded-xl p-6 space-y-4">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center animate-float">
                          <div className="text-white text-xl">🧠</div>
                        </div>
                        <div className="flex-1 space-y-2">
                          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                            <Play className="w-4 h-4 text-primary" />
                            <span>∞:∞ / ∞:∞</span>
                            <span className="text-xs text-accent">quantum_neural_audio.wav</span>
                          </div>
                          {/* Animated waveform */}
                          <div className="flex items-center space-x-1 h-8">
                            {Array.from({ length: 20 }, (_, i) => (
                              <div
                                key={i}
                                className="bg-gradient-neon rounded-full animate-pulse"
                                style={{
                                  width: '3px',
                                  height: `${Math.random() * 30 + 5}px`,
                                  animationDelay: `${i * 100}ms`,
                                }}
                              />
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Quantum Processing Status */}
                      <div className="flex items-center justify-between glass rounded-xl p-4 border border-accent/30">
                        <span className="text-sm text-accent font-medium">Processing Neural Patterns...</span>
                        <Button size="sm" className="bg-gradient-secondary text-white neon-purple">
                          <Zap className="w-4 h-4 mr-1" />
                          Quantum Stop
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Neural Model Selector */}
              <div className="absolute -right-6 top-12 glass-card rounded-xl p-4 neon-purple animate-float">
                <div className="space-y-3">
                  <div className="bg-gradient-secondary text-white text-xs px-3 py-1 rounded-full text-center">
                    QuantumAI v2.5
                  </div>
                  <div className="text-xs text-muted-foreground space-y-2">
                    <div className="flex items-center space-x-2 text-primary">
                      <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                      <span>Neural Gemini</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-muted rounded-full" />
                      <span>Quantum Flash</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-muted rounded-full" />
                      <span>Veo Infinity</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-muted rounded-full" />
                      <span>Alien Protocols</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Floating neon orbs */}
      <div className="absolute top-20 left-10 w-4 h-4 bg-primary rounded-full animate-float neon-blue opacity-60" />
      <div className="absolute bottom-32 right-16 w-6 h-6 bg-accent rounded-full animate-float neon-purple opacity-40" 
           style={{ animationDelay: '2s' }} />
      <div className="absolute top-1/2 left-20 w-2 h-2 bg-primary rounded-full animate-float neon-blue opacity-80" 
           style={{ animationDelay: '1s' }} />
    </section>
  );
};

export default Hero;