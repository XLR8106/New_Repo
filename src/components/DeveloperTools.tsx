import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Terminal, Palette, Smartphone, Globe, Database, Shield } from "lucide-react";

const DeveloperTools = () => {
  const tools = [
    {
      icon: <Terminal className="w-6 h-6" />,
      title: "AI Studio",
      description: "Interactive development environment for testing and refining AI models",
      features: ["Visual prompt engineering", "Model comparison", "Real-time testing"]
    },
    {
      icon: <Palette className="w-6 h-6" />,
      title: "Creative Tools",
      description: "Design and content creation APIs for innovative applications",
      features: ["Image generation", "Style transfer", "Content editing"]
    },
    {
      icon: <Smartphone className="w-6 h-6" />,
      title: "Mobile SDKs",
      description: "Native integration for iOS and Android applications",
      features: ["Offline capabilities", "Optimized performance", "Easy integration"]
    },
    {
      icon: <Globe className="w-6 h-6" />,
      title: "Web APIs",
      description: "RESTful APIs for seamless web application integration",
      features: ["RESTful design", "WebSocket support", "Global endpoints"]
    },
    {
      icon: <Database className="w-6 h-6" />,
      title: "Data Platform",
      description: "Comprehensive data management and training infrastructure",
      features: ["Custom datasets", "Model training", "Version control"]
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Safety & Ethics",
      description: "Built-in safety features and responsible AI guidelines",
      features: ["Content filtering", "Bias detection", "Compliance tools"]
    }
  ];

  return (
    <section id="solutions" className="py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
            Developer-First Tools
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Everything you need to build, test, and deploy AI-powered applications. 
            From prototyping to production, we've got you covered.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {tools.map((tool, index) => (
            <Card 
              key={tool.title}
              className="bg-card border-border/50 hover-lift"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardHeader>
                <div className="flex items-center space-x-3 mb-4">
                  <div className="p-2 bg-primary/10 text-primary rounded-lg">
                    {tool.icon}
                  </div>
                  <CardTitle className="text-xl font-display">
                    {tool.title}
                  </CardTitle>
                </div>
                <CardDescription className="text-base">
                  {tool.description}
                </CardDescription>
              </CardHeader>
              
              <CardContent>
                <ul className="space-y-2 mb-6">
                  {tool.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-sm text-muted-foreground">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full mr-3" />
                      {feature}
                    </li>
                  ))}
                </ul>
                
                <Button variant="outline" className="w-full">
                  Learn More
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DeveloperTools;