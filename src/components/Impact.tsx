import { TrendingUp, Clock, CheckCircle2, Brain, Globe, Zap } from "lucide-react";
import { Card } from "@/components/ui/card";

const Impact = () => {
  const impacts = [
    {
      icon: Clock,
      title: "80% Time Saved",
      description: "Frontline managers save hours daily on document processing"
    },
    {
      icon: CheckCircle2,
      title: "Zero Compliance Misses",
      description: "Automated tracking prevents regulatory failures"
    },
    {
      icon: TrendingUp,
      title: "Improved Coordination",
      description: "Cross-department alignment through knowledge graph"
    },
    {
      icon: Brain,
      title: "Permanent Knowledge",
      description: "Institutional memory survives staff transitions"
    },
    {
      icon: Globe,
      title: "Multi-Metro Scalability",
      description: "Solution ready for all Indian metro systems"
    },
    {
      icon: Zap,
      title: "Future-Ready",
      description: "IoT and AR integrations for next-gen operations"
    }
  ];

  return (
    <section className="py-24 px-4 relative">
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-background" />
      
      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="text-center mb-16 space-y-4 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold">
            Measurable <span className="gradient-text">Impact</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Transforming operations with quantifiable results
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {impacts.map((impact, index) => (
            <Card 
              key={index}
              className="p-6 bg-card border-border hover:border-secondary/50 transition-all duration-300 group animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="space-y-4">
                <div className="p-3 rounded-lg bg-secondary/10 border border-secondary/30 w-fit group-hover:bg-secondary/20 transition-colors">
                  <impact.icon className="w-6 h-6 text-secondary" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-semibold text-foreground">{impact.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{impact.description}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Pitch statement */}
        <div className="relative overflow-hidden rounded-2xl border border-primary/30 bg-gradient-to-br from-primary/10 via-secondary/5 to-primary/5 p-8 md:p-12 animate-fade-in-up">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-[100px]" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/20 rounded-full blur-[100px]" />
          
          <div className="relative z-10 text-center space-y-6">
            <div className="inline-block px-4 py-2 rounded-full border border-primary/30 bg-primary/10 backdrop-blur-sm">
              <span className="text-sm font-semibold text-primary">One-Line Pitch</span>
            </div>
            
            <h3 className="text-3xl md:text-4xl font-bold leading-tight">
              We're turning KMRL's scattered documents into an{" "}
              <span className="gradient-text">AI-powered Institutional Brain</span>
              {" "}— making every decision faster, safer, and smarter.
            </h3>
            
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Not just document management. A complete AI ecosystem with summaries, knowledge graphs, 
              compliance tracking, chatbots, and institutional memory — scalable to all Indian metros.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Impact;
