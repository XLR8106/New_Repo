import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Copy, Play } from "lucide-react";

const CodeExample = () => {
  const codeSnippet = `import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-pro" });

async function generateContent(prompt) {
  const result = await model.generateContent(prompt);
  const response = await result.response;
  return response.text();
}

// Generate creative content
const story = await generateContent(
  "Write a short story about AI helping developers"
);
console.log(story);`;

  const languages = [
    { name: "JavaScript", active: true },
    { name: "Python", active: false },
    { name: "Java", active: false },
    { name: "Go", active: false },
  ];

  return (
    <section id="code" className="py-24 bg-muted/20">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
              Simple Integration
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Get started in minutes with our intuitive APIs and comprehensive SDKs. 
              From your first API call to production deployment.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Code Editor Mockup */}
            <Card className="bg-gradient-card border-border/50 overflow-hidden">
              <CardHeader className="bg-muted/50 border-b border-border/50">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="flex space-x-1">
                      <div className="w-3 h-3 bg-red-500 rounded-full" />
                      <div className="w-3 h-3 bg-yellow-500 rounded-full" />
                      <div className="w-3 h-3 bg-green-500 rounded-full" />
                    </div>
                    <span className="text-sm text-muted-foreground ml-4">
                      main.js
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button variant="ghost" size="sm">
                      <Copy className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Play className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="p-0">
                <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-green-400 p-6 font-mono text-sm overflow-x-auto">
                  <pre className="text-gray-300">
                    <code dangerouslySetInnerHTML={{ __html: 
                      codeSnippet
                        .replace(/import/g, '<span class="text-purple-400">import</span>')
                        .replace(/const|async|function|await/g, '<span class="text-blue-400">$&</span>')
                        .replace(/GoogleGenerativeAI|generateContent|API_KEY/g, '<span class="text-yellow-400">$&</span>')
                        .replace(/"[^"]*"/g, '<span class="text-green-400">$&</span>')
                        .replace(/\/\/.*$/gm, '<span class="text-gray-500">$&</span>')
                    }} />
                  </pre>
                </div>
              </CardContent>
            </Card>

            {/* Feature List */}
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-display font-bold mb-4">
                  Ready-to-use SDKs
                </h3>
                <p className="text-muted-foreground mb-6">
                  Choose from multiple programming languages and frameworks. 
                  All SDKs include comprehensive documentation and examples.
                </p>
                
                <div className="flex flex-wrap gap-2 mb-8">
                  {languages.map((lang) => (
                    <Badge 
                      key={lang.name}
                      variant={lang.active ? "default" : "outline"}
                      className="px-3 py-1"
                    >
                      {lang.name}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2" />
                  <div>
                    <h4 className="font-semibold mb-1">Type-safe APIs</h4>
                    <p className="text-sm text-muted-foreground">
                      Full TypeScript support with intelligent autocomplete
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2" />
                  <div>
                    <h4 className="font-semibold mb-1">Streaming responses</h4>
                    <p className="text-sm text-muted-foreground">
                      Real-time content generation for better user experience
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2" />
                  <div>
                    <h4 className="font-semibold mb-1">Error handling</h4>
                    <p className="text-sm text-muted-foreground">
                      Comprehensive error codes and retry mechanisms
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex space-x-3">
                <Button>
                  Get Started
                </Button>
                <Button variant="outline">
                  View Documentation
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CodeExample;