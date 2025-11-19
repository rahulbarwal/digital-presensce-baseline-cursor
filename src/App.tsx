import React from "react";
import { HeroSection } from "./components/HeroSection";
import { ProblemSection } from "./components/ProblemSection";
import { SolutionSection } from "./components/SolutionSection";
import { TestimonialsSection } from "./components/TestimonialsSection";
import { CTASection } from "./components/CTASection";

function App() {
  return (
    <main className="w-full overflow-x-hidden bg-background text-foreground antialiased">
      <HeroSection />
      <ProblemSection />
      <SolutionSection />
      <TestimonialsSection />
      <CTASection />

      <footer className="py-8 text-center text-sm text-muted-foreground border-t border-border">
        <p>
          © {new Date().getFullYear()} Interactive Storyboard. All rights
          reserved.
        </p>
      </footer>
    </main>
  );
}

export default App;
