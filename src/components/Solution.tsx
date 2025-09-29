import { Brain, Workflow, Shield, Database, MessageSquare, TrendingUp } from "lucide-react";
import { Card } from "@/components/ui/card";

const Solution = () => {
  const solutions = [
    {
      icon: Brain,
      title: "AI Summarization",
      description: "Automatically summarize documents in English & Malayalam"
    },
    {
      icon: Workflow,
      title: "Smart Routing",
      description: "Categorize and route to the right departments instantly"
    },
    {
      icon: Shield,
      title: "Compliance Tracking",
      description: "Track deadlines and remind staff automatically"
    },
    {
      icon: Database,
      title: "Knowledge Vault",
      description: "Permanent searchable repository of institutional knowledge"
    },
    {
      icon: MessageSquare,
      title: "AI Chatbot",
      description: "Voice & text queries in multiple languages"
    },
    {
      icon: TrendingUp,
      title: "Analytics Dashboard",
      description: "Real-time insights and performance metrics"
    }
  ];

  return (
    <section className="py-24 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 space-y-4 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold">
            Our <span className="gradient-text">Solution</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A centralized AI-powered system that transforms chaos into clarity
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-6">
          {solutions.map((solution, index) => (
            <Card 
              key={index}
              className="p-6 bg-card border-border hover:border-secondary/50 transition-all duration-300 hover:shadow-[0_0_30px_hsl(var(--secondary)/0.2)] group animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="space-y-4">
                <div className="p-3 rounded-lg bg-secondary/10 border border-secondary/30 w-fit group-hover:bg-secondary/20 transition-colors">
                  <solution.icon className="w-6 h-6 text-secondary" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-semibold text-foreground">{solution.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{solution.description}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Solution;
