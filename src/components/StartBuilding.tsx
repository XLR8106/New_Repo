import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Database, Terminal } from "lucide-react";

const StartBuilding = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-normal mb-6">
            Start building
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Get started building with cutting-edge AI models and tools
          </p>
        </div>

        {/* Integration Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          {/* Left Content */}
          <div className="space-y-6">
            <h3 className="text-4xl md:text-5xl font-normal leading-tight">
              Integrate Google AI models with an API key
            </h3>
            <p className="text-lg text-muted-foreground">
              Build with cutting-edge AI models, like Gemini, Imagen, and Veo, from Google DeepMind
            </p>
            <Button className="bg-primary hover:bg-primary/90 rounded-full px-6">
              View Gemini API docs
            </Button>
          </div>

          {/* Right - 3D Code Illustration */}
          <div className="relative">
            <div className="relative transform rotate-3 perspective-1000">
              {/* Stacked Code Cards */}
              <div className="space-y-4">
                <div className="bg-gradient-to-br from-primary/20 to-purple-500/20 backdrop-blur-xl border border-border/30 rounded-xl p-6 transform -rotate-2 shadow-xl">
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-green-400 rounded-full" />
                      <span className="text-xs text-muted-foreground">main.py</span>
                    </div>
                    <div className="font-mono text-sm space-y-1">
                      <div className="text-purple-400">import</div>
                      <div className="text-blue-400">genai.configure()</div>
                      <div className="text-green-400">model.generate()</div>
                    </div>
                  </div>
                </div>
                
                <div className="bg-gradient-to-br from-blue-500/20 to-cyan-500/20 backdrop-blur-xl border border-border/30 rounded-xl p-6 transform rotate-2 shadow-xl relative z-10">
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-blue-400 rounded-full" />
                      <span className="text-xs text-muted-foreground">api.js</span>
                    </div>
                    <div className="font-mono text-sm space-y-1">
                      <div className="text-yellow-400">const response</div>
                      <div className="text-blue-400">await gemini.generate</div>
                      <div className="text-green-400">return data</div>
                    </div>
                  </div>
                </div>
                
                <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 backdrop-blur-xl border border-border/30 rounded-xl p-6 transform -rotate-1 shadow-xl">
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-purple-400 rounded-full" />
                      <span className="text-xs text-muted-foreground">app.swift</span>
                    </div>
                    <div className="font-mono text-sm space-y-1">
                      <div className="text-orange-400">let model</div>
                      <div className="text-blue-400">AIStudio.shared</div>
                      <div className="text-green-400">generate(prompt)</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Two Column Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Integrate Models Card */}
          <Card className="bg-card/50 backdrop-blur-sm border-border/50 p-8 group hover:bg-card/70 transition-all duration-300">
            <CardHeader className="p-0 mb-6">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <Database className="w-8 h-8 text-primary" />
              </div>
              <CardTitle className="text-2xl font-normal">
                Integrate models into apps
              </CardTitle>
              <CardDescription className="text-base text-muted-foreground">
                Unlock AI capabilities for your apps with a simple call to the Gemini API.
              </CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <Button variant="outline" className="rounded-full">
                <span className="mr-2">⚡</span>
                Gemini API docs
              </Button>
            </CardContent>
          </Card>

          {/* Explore AI Models Card */}
          <Card className="bg-card/50 backdrop-blur-sm border-border/50 p-8 group hover:bg-card/70 transition-all duration-300">
            <CardHeader className="p-0 mb-6">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <Terminal className="w-8 h-8 text-primary" />
              </div>
              <CardTitle className="text-2xl font-normal">
                Explore AI models
              </CardTitle>
              <CardDescription className="text-base text-muted-foreground">
                Quickly evaluate AI models, develop prompts, and transform ideas into code.
              </CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <Button variant="outline" className="rounded-full">
                <span className="mr-2">⚡</span>
                Google AI Studio
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default StartBuilding;