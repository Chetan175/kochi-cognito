import { Train, Github, Linkedin, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-border py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Train className="w-6 h-6 text-primary" />
              <span className="font-bold text-xl">KMRL AI</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Smart Document Ecosystem for Kochi Metro Rail Limited
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Solution</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>Features</li>
              <li>Workflow</li>
              <li>Categories</li>
              <li>Impact</li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Technology</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>AI & NLP</li>
              <li>Knowledge Graph</li>
              <li>IoT Integration</li>
              <li>Blockchain</li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Connect</h4>
            <div className="flex gap-4">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Github className="w-5 h-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-border text-center text-sm text-muted-foreground">
          <p>© 2025 KMRL AI Document Ecosystem. Built for Smart India Hackathon 2025.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
