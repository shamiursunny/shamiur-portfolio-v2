"use client";

import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";

const Hero = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background to-muted"
    >
      <div className="container mx-auto px-4 text-center">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
            Shamiur Rashid Sunny
          </h1>
          <div className="space-y-2 mb-8">
            <h2 className="text-xl md:text-2xl text-muted-foreground font-semibold">
              Full Stack Developer
            </h2>
            <h2 className="text-xl md:text-2xl text-muted-foreground font-semibold">
              DevSecOps Engineer
            </h2>
            <h2 className="text-xl md:text-2xl text-muted-foreground font-semibold">
              Data Scientist
            </h2>
          </div>
          <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
            Bridging the gap between development, security, operations, and data science. 
            Building secure, scalable applications with intelligent data-driven solutions 
            and automated DevSecOps pipelines.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <button
              onClick={() => scrollToSection("projects")}
              className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors"
            >
              View My Work
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="px-8 py-3 border border-border rounded-lg font-medium hover:bg-accent transition-colors"
            >
              Get In Touch
            </button>
          </div>

          <div className="flex justify-center space-x-6 mb-12">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-card hover:bg-accent transition-colors"
              title="GitHub"
            >
              <Github size={20} />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-card hover:bg-accent transition-colors"
              title="LinkedIn"
            >
              <Linkedin size={20} />
            </a>
            <a
              href="mailto:shamiur@engineer.com"
              className="p-3 rounded-full bg-card hover:bg-accent transition-colors"
              title="Email"
            >
              <Mail size={20} />
            </a>
          </div>

          <button
            onClick={() => scrollToSection("about")}
            className="animate-bounce"
            aria-label="Scroll to about section"
          >
            <ArrowDown size={24} className="text-muted-foreground" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;