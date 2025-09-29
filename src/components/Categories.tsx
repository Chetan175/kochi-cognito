import { Shield, Wrench, DollarSign, Users, Scale, Leaf, Target, Cpu, Megaphone, Briefcase } from "lucide-react";
import { Card } from "@/components/ui/card";

const Categories = () => {
  const categories = [
    { icon: Shield, name: "Operations & Safety", color: "text-red-400" },
    { icon: Wrench, name: "Engineering & Maintenance", color: "text-orange-400" },
    { icon: DollarSign, name: "Procurement & Finance", color: "text-green-400" },
    { icon: Users, name: "Human Resources", color: "text-blue-400" },
    { icon: Scale, name: "Legal & Compliance", color: "text-purple-400" },
    { icon: Leaf, name: "Environmental & Sustainability", color: "text-emerald-400" },
    { icon: Target, name: "Executive & Strategic", color: "text-pink-400" },
    { icon: Cpu, name: "IT & Digital Systems", color: "text-cyan-400" },
    { icon: Megaphone, name: "Passenger Communication", color: "text-yellow-400" },
    { icon: Briefcase, name: "General Administration", color: "text-indigo-400" }
  ];

  return (
    <section className="py-24 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 space-y-4 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold">
            Document <span className="gradient-text">Categories</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            AI-powered classification across all KMRL functional areas
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {categories.map((category, index) => (
            <Card 
              key={index}
              className="p-6 bg-card border-border hover:border-primary/50 transition-all duration-300 group animate-fade-in-up text-center"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <div className="space-y-3 flex flex-col items-center">
                <div className="p-3 rounded-lg bg-primary/10 border border-primary/30 group-hover:bg-primary/20 transition-colors">
                  <category.icon className={`w-6 h-6 ${category.color}`} />
                </div>
                <h3 className="text-sm font-semibold text-foreground leading-tight">{category.name}</h3>
              </div>
            </Card>
          ))}
        </div>

        <div className="mt-12 p-6 bg-card border border-primary/30 rounded-lg">
          <h3 className="text-xl font-semibold mb-3 text-primary">How It Works</h3>
          <ul className="space-y-2 text-muted-foreground">
            <li className="flex items-start gap-2">
              <span className="text-primary mt-1">→</span>
              <span>AI classification using NLP keyword detection</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary mt-1">→</span>
              <span>Multi-label tagging for cross-department documents</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary mt-1">→</span>
              <span>Priority mapping (Critical, Important, FYI)</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary mt-1">→</span>
              <span>Automatic routing to department dashboards</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Categories;
