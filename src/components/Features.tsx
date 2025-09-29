import { Languages, Network, Mic, Bell, Archive, Copy, LayoutDashboard, AlertTriangle, Cpu, Lock } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const Features = () => {
  const coreFeatures = [
    {
      icon: Languages,
      title: "Multi-Language AI Summarizer",
      description: "Extracts key insights from documents in English, Malayalam, or bilingual formats. Reduces 20-page reports to 3-4 actionable lines.",
      tech: "IndicBERT, mT5, OCR (Tesseract)"
    },
    {
      icon: Network,
      title: "Document Knowledge Graph",
      description: "Links related documents, assets, and departments. Prevents information silos and enables smart cross-department notifications.",
      tech: "Neo4j Graph DB, NER"
    },
    {
      icon: Mic,
      title: "Voice & Chatbot Interface",
      description: "Query documents using voice or text in multiple languages. Integrated with WhatsApp Business API for accessibility.",
      tech: "Rasa, Dialogflow, WhatsApp API"
    },
    {
      icon: Bell,
      title: "Compliance Tracker",
      description: "Automatically detects deadlines and regulatory requirements. Creates reminders and escalation workflows.",
      tech: "SpaCy, Duckling, Calendar API"
    }
  ];

  const advancedFeatures = [
    {
      icon: Archive,
      title: "Institutional Memory Vault",
      description: "Permanent searchable repository with vector embeddings. Knowledge survives staff transitions and retirements.",
      tech: "Elasticsearch, Pinecone"
    },
    {
      icon: Copy,
      title: "Duplicate Effort Eliminator",
      description: "Detects when multiple teams summarize the same document. Creates centralized summaries to save time.",
      tech: "Cosine Similarity, Embeddings"
    },
    {
      icon: LayoutDashboard,
      title: "Personalized Dashboards",
      description: "Role-based access control ensures each user sees only relevant information. Reduces information overload.",
      tech: "RBAC, Custom Filters"
    },
    {
      icon: AlertTriangle,
      title: "Priority Classification",
      description: "AI classifies documents as Critical, Important, or FYI. Ensures urgent matters get immediate attention.",
      tech: "NLP Classifiers"
    }
  ];

  const innovativeFeatures = [
    {
      icon: Cpu,
      title: "IoT Integration",
      description: "Links incident reports with live IoT sensor data for predictive maintenance and real-time insights.",
      tech: "Unified Namespace, IoT APIs"
    },
    {
      icon: Lock,
      title: "Blockchain Audit Trail",
      description: "Immutable logging of all document actions. Provides full transparency for regulatory audits.",
      tech: "Hyperledger Fabric"
    }
  ];

  return (
    <section className="py-24 px-4 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-background to-background/50" />
      
      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-16 space-y-4 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold">
            Powerful <span className="gradient-text">Features</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Built with cutting-edge AI and designed for real-world impact
          </p>
        </div>

        <Tabs defaultValue="core" className="w-full">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-3 mb-12 bg-card border border-border">
            <TabsTrigger value="core" className="data-[state=active]:bg-primary/20 data-[state=active]:text-primary">
              Core
            </TabsTrigger>
            <TabsTrigger value="advanced" className="data-[state=active]:bg-secondary/20 data-[state=active]:text-secondary">
              Advanced
            </TabsTrigger>
            <TabsTrigger value="innovative" className="data-[state=active]:bg-primary/20 data-[state=active]:text-primary">
              Innovative
            </TabsTrigger>
          </TabsList>

          <TabsContent value="core" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {coreFeatures.map((feature, index) => (
                <Card 
                  key={index}
                  className="p-6 bg-card border-border hover:border-primary/50 transition-all duration-300 group animate-fade-in-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="space-y-4">
                    <div className="flex items-start gap-4">
                      <div className="p-3 rounded-lg bg-primary/10 border border-primary/30 group-hover:bg-primary/20 transition-colors">
                        <feature.icon className="w-6 h-6 text-primary" />
                      </div>
                      <div className="flex-1 space-y-2">
                        <h3 className="text-xl font-semibold text-foreground">{feature.title}</h3>
                        <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                        <div className="pt-2">
                          <span className="text-xs text-primary/70 font-mono">{feature.tech}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="advanced" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {advancedFeatures.map((feature, index) => (
                <Card 
                  key={index}
                  className="p-6 bg-card border-border hover:border-secondary/50 transition-all duration-300 group animate-fade-in-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="space-y-4">
                    <div className="flex items-start gap-4">
                      <div className="p-3 rounded-lg bg-secondary/10 border border-secondary/30 group-hover:bg-secondary/20 transition-colors">
                        <feature.icon className="w-6 h-6 text-secondary" />
                      </div>
                      <div className="flex-1 space-y-2">
                        <h3 className="text-xl font-semibold text-foreground">{feature.title}</h3>
                        <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                        <div className="pt-2">
                          <span className="text-xs text-secondary/70 font-mono">{feature.tech}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="innovative" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {innovativeFeatures.map((feature, index) => (
                <Card 
                  key={index}
                  className="p-6 bg-card border-border hover:border-primary/50 transition-all duration-300 group animate-fade-in-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="space-y-4">
                    <div className="flex items-start gap-4">
                      <div className="p-3 rounded-lg bg-primary/10 border border-primary/30 group-hover:bg-primary/20 transition-colors">
                        <feature.icon className="w-6 h-6 text-primary" />
                      </div>
                      <div className="flex-1 space-y-2">
                        <h3 className="text-xl font-semibold text-foreground">{feature.title}</h3>
                        <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                        <div className="pt-2">
                          <span className="text-xs text-primary/70 font-mono">{feature.tech}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
};

export default Features;
