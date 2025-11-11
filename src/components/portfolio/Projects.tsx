"use client";

import { useEffect, useRef, useState } from "react";
import { ExternalLink, Github } from "lucide-react";

const Projects = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const projects = [
    {
      title: "Secure E-commerce Platform",
      description: "Full-stack e-commerce solution with advanced security features, DevSecOps pipeline, and real-time analytics. Includes PCI compliance and automated security testing.",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=250&fit=crop",
      technologies: ["React", "Node.js", "PostgreSQL", "Docker", "Kubernetes", "AWS"],
      category: "Full Stack + DevSecOps",
      liveLink: "#",
      githubLink: "#"
    },
    {
      title: "ML-Powered Analytics Dashboard",
      description: "Real-time business intelligence dashboard with predictive analytics, automated reporting, and machine learning insights. Processes millions of data points.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=250&fit=crop",
      technologies: ["Python", "FastAPI", "TensorFlow", "PostgreSQL", "React", "Docker"],
      category: "Data Science",
      liveLink: "#",
      githubLink: "#"
    },
    {
      title: "DevSecOps CI/CD Pipeline",
      description: "Automated deployment pipeline with security scanning, code quality checks, and compliance monitoring. Reduces deployment time by 80%.",
      image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=250&fit=crop",
      technologies: ["Jenkins", "Docker", "Kubernetes", "SonarQube", "Terraform", "AWS"],
      category: "DevSecOps",
      liveLink: "#",
      githubLink: "#"
    },
    {
      title: "Weather Intelligence Platform",
      description: "Weather prediction system using machine learning models, real-time data processing, and interactive visualizations for climate analysis.",
      image: "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=400&h=250&fit=crop",
      technologies: ["Python", "FastAPI", "React", "PostgreSQL", "Machine Learning", "Docker"],
      category: "Data Science + Full Stack",
      liveLink: "#",
      githubLink: "#"
    },
    {
      title: "Secure Cloud Infrastructure",
      description: "Multi-cloud deployment architecture with automated scaling, security compliance, and disaster recovery. Achieved 99.9% uptime.",
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&h=250&fit=crop",
      technologies: ["AWS", "Azure", "Terraform", "Kubernetes", "Docker", "Monitoring"],
      category: "DevOps + Security",
      liveLink: "#",
      githubLink: "#"
    },
    {
      title: "Customer Churn Prediction Model",
      description: "Machine learning model to predict customer churn with 94% accuracy. Includes automated retraining pipeline and real-time scoring.",
      image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&h=250&fit=crop",
      technologies: ["Python", "Scikit-learn", "Pandas", "PostgreSQL", "FastAPI", "Docker"],
      category: "Data Science",
      liveLink: "#",
      githubLink: "#"
    }
  ];

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="py-20 bg-background"
    >
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Projects</h2>
          <p className="text-muted-foreground text-lg">
            Showcasing expertise in Full Stack Development, DevSecOps, and Data Science
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className={`group bg-card rounded-xl overflow-hidden shadow-sm border hover:shadow-lg transition-all duration-300 ${
                isVisible 
                  ? "animate-in slide-in-from-bottom duration-700" 
                  : "opacity-0"
              }`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-4">
                  <a
                    href={project.liveLink}
                    className="p-2 bg-white rounded-full hover:bg-gray-100 transition-colors"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink size={16} />
                  </a>
                  <a
                    href={project.githubLink}
                    className="p-2 bg-white rounded-full hover:bg-gray-100 transition-colors"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Github size={16} />
                  </a>
                </div>
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-primary/90 text-white text-xs rounded-full font-medium">
                    {project.category}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 bg-primary/10 text-primary text-xs rounded"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Project Categories Summary */}
        <div className="mt-16 max-w-4xl mx-auto">
          <div className="bg-gradient-to-r from-muted/50 to-muted/30 rounded-2xl p-8">
            <h3 className="text-2xl font-semibold mb-6 text-center">Project Expertise</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center p-4 bg-card rounded-lg">
                <h4 className="font-semibold mb-2 text-primary">Full Stack Applications</h4>
                <p className="text-sm text-muted-foreground">Modern web apps with secure, scalable architecture</p>
              </div>
              <div className="text-center p-4 bg-card rounded-lg">
                <h4 className="font-semibold mb-2 text-primary">DevSecOps Solutions</h4>
                <p className="text-sm text-muted-foreground">Automated pipelines with security and compliance</p>
              </div>
              <div className="text-center p-4 bg-card rounded-lg">
                <h4 className="font-semibold mb-2 text-primary">Data Science Projects</h4>
                <p className="text-sm text-muted-foreground">ML models and analytics for business intelligence</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;