"use client";

import { useEffect, useRef, useState } from "react";

const About = () => {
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

  return (
    <section
      ref={sectionRef}
      id="about"
      className="py-20 bg-background"
    >
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">About Me</h2>
            <p className="text-muted-foreground text-lg">
              A multidisciplinary engineer passionate about secure development and data-driven solutions
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className={`space-y-6 ${isVisible ? "animate-in slide-in-from-left duration-700" : "opacity-0"}`}>
              <h3 className="text-2xl font-semibold mb-4">Hello! I'm Shamiur Rashid Sunny</h3>
              <p className="text-muted-foreground leading-relaxed">
                I'm a versatile Full Stack Developer, DevSecOps Engineer, and Data Scientist based in Chittagong, Bangladesh. 
                My unique combination of skills allows me to build secure applications, automate deployment pipelines, 
                and derive meaningful insights from data.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                As a <strong>Full Stack Developer</strong>, I craft robust web applications using modern frameworks and cloud technologies. 
                My expertise spans frontend frameworks like React and Next.js to backend services with Node.js, Python, and various databases.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                As a <strong>DevSecOps Engineer</strong>, I implement security-first approaches to development and deployment, 
                ensuring applications are not only functional but also secure and scalable. I automate CI/CD pipelines, 
                implement monitoring solutions, and integrate security testing throughout the development lifecycle.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                As a <strong>Data Scientist</strong>, I leverage machine learning and statistical analysis to extract valuable insights 
                from complex datasets. I build predictive models, create data visualizations, and transform raw data into actionable business intelligence.
              </p>
              <div className="flex flex-wrap gap-2">
                {["React", "Next.js", "TypeScript", "Node.js", "Python", "Docker", "Kubernetes", "AWS", "Azure", "CI/CD", "Machine Learning", "SQL", "MongoDB", "Redis"].map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className={`${isVisible ? "animate-in slide-in-from-right duration-700" : "opacity-0"}`}>
              <div className="bg-gradient-to-br from-primary/10 to-primary/5 p-8 rounded-2xl">
                <div className="space-y-6">
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium">Full Stack Development</span>
                      <span className="text-sm text-muted-foreground">95%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div 
                        className="bg-primary h-2 rounded-full transition-all duration-1000"
                        style={{ width: isVisible ? "95%" : "0%" }}
                      ></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium">DevSecOps Engineering</span>
                      <span className="text-sm text-muted-foreground">90%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div 
                        className="bg-primary h-2 rounded-full transition-all duration-1000 delay-200"
                        style={{ width: isVisible ? "90%" : "0%" }}
                      ></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium">Data Science & ML</span>
                      <span className="text-sm text-muted-foreground">88%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div 
                        className="bg-primary h-2 rounded-full transition-all duration-1000 delay-400"
                        style={{ width: isVisible ? "88%" : "0%" }}
                      ></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium">Cloud & Infrastructure</span>
                      <span className="text-sm text-muted-foreground">85%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div 
                        className="bg-primary h-2 rounded-full transition-all duration-1000 delay-600"
                        style={{ width: isVisible ? "85%" : "0%" }}
                      ></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium">Security & Compliance</span>
                      <span className="text-sm text-muted-foreground">82%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div 
                        className="bg-primary h-2 rounded-full transition-all duration-1000 delay-800"
                        style={{ width: isVisible ? "82%" : "0%" }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;