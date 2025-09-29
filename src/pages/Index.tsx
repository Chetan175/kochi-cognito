import Hero from "@/components/Hero";
import Problem from "@/components/Problem";
import Solution from "@/components/Solution";
import Features from "@/components/Features";
import Workflow from "@/components/Workflow";
import Categories from "@/components/Categories";
import Impact from "@/components/Impact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Hero />
      <Problem />
      <Solution />
      <Features />
      <Workflow />
      <Categories />
      <Impact />
      <Footer />
    </div>
  );
};

export default Index;
