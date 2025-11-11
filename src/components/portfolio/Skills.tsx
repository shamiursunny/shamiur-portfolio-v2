"use client";

import { useEffect, useRef, useState } from "react";
import { Code2, Palette, Server, Smartphone } from "lucide-react";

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
      title: "Frontend",
      icon: Code2,
      skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Vue.js", "Angular"]
    },
    {
      title: "Backend",
      icon: Server,
      skills: ["Node.js", "Python", "Express", "Django", "PostgreSQL", "MongoDB"]
    },
    {
      title: "Design",
      icon: Palette,
      skills: ["Figma", "Adobe XD", "Photoshop", "Illustrator", "UI/UX", "Prototyping"]
    },
    {
      title: "Mobile",
      icon: Smartphone,
      skills: ["React Native", "Flutter", "iOS", "Android", "Progressive Web Apps"]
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
            Tools and technologies I use to bring ideas to life
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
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

                <div className="space-y-2">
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
      </div>
    </section>
  );
};

export default Skills;