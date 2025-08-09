import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Star, MessageCircle, Users, BookOpen } from "lucide-react";

const Community = () => {
  const testimonials = [
    {
      name: "Sarah Chen",
      role: "Senior Developer",
      company: "TechFlow Inc",
      avatar: "SC",
      content: "The Gemini API has transformed how we build conversational interfaces. The quality of responses is incredible.",
      rating: 5
    },
    {
      name: "Marcus Rodriguez",
      role: "AI Engineer",
      company: "DataVision Labs",
      avatar: "MR",
      content: "Integration was seamless, and the documentation is top-notch. Our image generation pipeline is now 10x faster.",
      rating: 5
    },
    {
      name: "Emily Watson",
      role: "Product Manager",
      company: "InnovateCorp",
      avatar: "EW",
      content: "Google AI Studio made prototyping so much easier. We went from idea to MVP in just two weeks.",
      rating: 5
    }
  ];

  const communityStats = [
    { icon: <Users className="w-8 h-8" />, value: "1M+", label: "Developers" },
    { icon: <MessageCircle className="w-8 h-8" />, value: "50K+", label: "Monthly Discussions" },
    { icon: <BookOpen className="w-8 h-8" />, value: "500+", label: "Tutorials" },
    { icon: <Star className="w-8 h-8" />, value: "4.9", label: "Average Rating" }
  ];

  return (
    <section id="community" className="py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
            Join the Community
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Connect with thousands of developers building the future with AI. 
            Share ideas, get help, and showcase your creations.
          </p>
        </div>

        {/* Community Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          {communityStats.map((stat, index) => (
            <div 
              key={stat.label}
              className="text-center"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 text-primary rounded-2xl mb-4">
                {stat.icon}
              </div>
              <div className="text-3xl font-bold text-gradient mb-2">{stat.value}</div>
              <p className="text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {testimonials.map((testimonial, index) => (
            <Card 
              key={testimonial.name}
              className="bg-gradient-card border-border/50 hover-lift"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <CardHeader>
                <div className="flex items-center space-x-4">
                  <Avatar>
                    <AvatarImage src={`https://api.dicebear.com/7.x/initials/svg?seed=${testimonial.name}`} />
                    <AvatarFallback className="bg-primary/10 text-primary">
                      {testimonial.avatar}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <CardTitle className="text-lg">{testimonial.name}</CardTitle>
                    <CardDescription className="text-sm">
                      {testimonial.role} at {testimonial.company}
                    </CardDescription>
                  </div>
                </div>
                <div className="flex items-center space-x-1 mt-2">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
              </CardHeader>
              
              <CardContent>
                <p className="text-muted-foreground">"{testimonial.content}"</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-primary rounded-2xl p-8 md:p-12 text-center text-white">
          <h3 className="text-3xl md:text-4xl font-display font-bold mb-4">
            Ready to build something amazing?
          </h3>
          <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
            Join thousands of developers already building with Google AI. 
            Get started for free and bring your ideas to life.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button 
              size="lg" 
              variant="secondary"
              className="bg-white text-primary hover:bg-white/90 font-semibold px-8"
            >
              Start Building
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="border-white/30 text-white hover:bg-white/10 font-semibold px-8"
            >
              Join Discord
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Community;