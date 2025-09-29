import { Download, Scan, Sparkles, Target, Share2, Database, FileCheck, Shield } from "lucide-react";

const Workflow = () => {
  const steps = [
    { icon: Download, title: "Document Ingestion", description: "Email, WhatsApp, PDF uploads" },
    { icon: Scan, title: "Preprocessing", description: "OCR, language detection, categorization" },
    { icon: Sparkles, title: "AI Summarization", description: "Extract key insights in 3 bullet points" },
    { icon: Target, title: "Prioritization", description: "Classify as Critical/Important/FYI" },
    { icon: Share2, title: "Smart Distribution", description: "Route to relevant departments" },
    { icon: FileCheck, title: "Compliance Tracking", description: "Extract deadlines, set reminders" },
    { icon: Database, title: "Knowledge Storage", description: "Save to searchable vault" },
    { icon: Shield, title: "Audit Logging", description: "Blockchain-based trail" }
  ];

  return (
    <section className="py-24 px-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,hsl(var(--primary)/0.1),transparent_70%)]" />
      
      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="text-center mb-16 space-y-4 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold">
            End-to-End <span className="gradient-text">Workflow</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            From document arrival to actionable intelligence in seconds
          </p>
        </div>

        <div className="relative">
          {/* Connection line */}
          <div className="absolute top-0 left-1/2 w-px h-full bg-gradient-to-b from-primary via-secondary to-primary opacity-30 hidden md:block" />
          
          <div className="space-y-8">
            {steps.map((step, index) => (
              <div 
                key={index}
                className={`flex items-center gap-8 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} animate-fade-in-up`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                  <h3 className="text-2xl font-semibold mb-2 text-foreground">{step.title}</h3>
                  <p className="text-muted-foreground">{step.description}</p>
                </div>
                
                <div className="relative z-10 p-4 rounded-full bg-card border-2 border-primary/50 shadow-[0_0_20px_hsl(var(--primary)/0.3)]">
                  <step.icon className="w-8 h-8 text-primary" />
                </div>
                
                <div className="flex-1 hidden md:block" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Workflow;
