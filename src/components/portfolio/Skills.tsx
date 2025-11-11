"use client";

import { useEffect, useRef, useState } from "react";
import { Code2, Shield, Database, Server, Cloud, Brain, Smartphone } from "lucide-react";

const Skills = () => {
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

  const skillCategories = [
    {
      title: "Frontend Development",
      icon: Code2,
      skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Vue.js", "Angular", "JavaScript", "HTML5", "CSS3"]
    },
    {
      title: "Backend & APIs",
      icon: Server,
      skills: ["Node.js", "Python", "Express.js", "FastAPI", "Django", "PostgreSQL", "MongoDB", "Redis", "GraphQL"]
    },
    {
      title: "DevSecOps",
      icon: Shield,
      skills: ["Docker", "Kubernetes", "Jenkins", "GitHub Actions", "Terraform", "Ansible", "SonarQube", "OWASP", "Security Scanning"]
    },
    {
      title: "Data Science",
      icon: Brain,
      skills: ["Python", "Pandas", "NumPy", "Scikit-learn", "TensorFlow", "Matplotlib", "Jupyter", "Statistics", "Machine Learning"]
    },
    {
      title: "Cloud & Infrastructure",
      icon: Cloud,
      skills: ["AWS", "Azure", "Google Cloud", "Docker", "Kubernetes", "Linux", "Nginx", "CI/CD", "Monitoring"]
    },
    {
      title: "Databases & Analytics",
      icon: Database,
      skills: ["PostgreSQL", "MongoDB", "MySQL", "Redis", "Elasticsearch", "BigQuery", "Data Visualization", "SQL", "NoSQL"]
    }
  ];

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="py-20 bg-muted/30"
    >
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Skills & Technologies</h2>
          <p className="text-muted-foreground text-lg">
            Comprehensive expertise across development, security, operations, and data science
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => {
            const IconComponent = category.icon;
            return (
              <div
                key={category.title}
                className={`bg-background rounded-xl p-6 shadow-sm border hover:shadow-md transition-all duration-300 ${
                  isVisible 
                    ? "animate-in slide-in-from-bottom duration-700" 
                    : "opacity-0"
                }`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="text-center mb-6">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mb-4">
                    <IconComponent className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold">{category.title}</h3>
                </div>

                <div className="grid grid-cols-1 gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <div
                      key={skill}
                      className={`text-sm text-muted-foreground bg-muted/50 rounded px-3 py-2 ${
                        isVisible 
                          ? "animate-in slide-in-from-left duration-500" 
                          : "opacity-0"
                      }`}
                      style={{ animationDelay: `${(index * 100) + (skillIndex * 50)}ms` }}
                    >
                      {skill}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Professional Summary */}
        <div className="mt-16 max-w-4xl mx-auto">
          <div className="bg-gradient-to-r from-primary/10 to-primary/5 rounded-2xl p-8">
            <h3 className="text-2xl font-semibold mb-6 text-center">Professional Expertise</h3>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Code2 className="w-8 h-8 text-primary" />
                </div>
                <h4 className="font-semibold mb-2">Full Stack Development</h4>
                <p className="text-sm text-muted-foreground">
                  End-to-end application development with modern frameworks and best practices
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-8 h-8 text-primary" />
                </div>
                <h4 className="font-semibold mb-2">DevSecOps Engineering</h4>
                <p className="text-sm text-muted-foreground">
                  Secure, scalable infrastructure with automated CI/CD and security integration
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Brain className="w-8 h-8 text-primary" />
                </div>
                <h4 className="font-semibold mb-2">Data Science</h4>
                <p className="text-sm text-muted-foreground">
                  Machine learning, statistical analysis, and data-driven decision making
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;