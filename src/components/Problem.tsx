import { AlertCircle, FileX, Clock, Users } from "lucide-react";
import { Card } from "@/components/ui/card";

const Problem = () => {
  const problems = [
    {
      icon: FileX,
      title: "Document Overload",
      description: "Safety reports, invoices, circulars in multiple formats from different sources"
    },
    {
      icon: Clock,
      title: "Decision Delays",
      description: "Critical information buried inside documents causes operational delays"
    },
    {
      icon: AlertCircle,
      title: "Compliance Risks",
      description: "Missed regulatory deadlines and duplicated efforts across departments"
    },
    {
      icon: Users,
      title: "Knowledge Loss",
      description: "Institutional knowledge disappears when staff retire or transfer"
    }
  ];

  return (
    <section className="py-24 px-4 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/50 to-background" />
      
      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="text-center mb-16 space-y-4 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold">
            The <span className="gradient-text">Challenge</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            KMRL processes thousands of documents daily, creating operational bottlenecks
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6">
          {problems.map((problem, index) => (
            <Card 
              key={index}
              className="p-6 bg-card border-border hover:border-primary/50 transition-all duration-300 hover:shadow-[0_0_30px_hsl(var(--primary)/0.2)] group animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-primary/10 border border-primary/30 group-hover:bg-primary/20 transition-colors">
                  <problem.icon className="w-6 h-6 text-primary" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-semibold text-foreground">{problem.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{problem.description}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Problem;
