"use client";

import { useEffect, useRef, useState } from "react";
import { Mail, MapPin, Phone, Send, Loader2 } from "lucide-react";
import type { EmailJSResponseStatus } from '@emailjs/browser';

const Contact = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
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

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("idle");

    try {
      // Dynamically import EmailJS to avoid SSR issues
      const emailjs = await import("@emailjs/browser");
      
      // ✅ Complete EmailJS Configuration
      const serviceId = "service_6t12iva"; 
      const templateId = "template_37ehm4v"; 
      const publicKey = "2VAx9SdCgLXkejb0Z";

      const templateParams = {
        name: formData.name,
        email: formData.email,
        subject: formData.subject || "Portfolio Contact Form",
        message: formData.message,
        to_email: "shamiur.sunny@gmail.com"
      };

      // Initialize EmailJS
      emailjs.init(publicKey);

      // Send the email
      const response = await emailjs.send(serviceId, templateId, templateParams) as EmailJSResponseStatus;
      
      console.log("🎉 Email sent successfully:", response);
      setSubmitStatus("success");
      setFormData({ name: "", email: "", subject: "", message: "" });
      
      // Show success message
      alert("🎉 Success! Your message has been sent to shamiur.sunny@gmail.com\n\nCheck your Gmail inbox for confirmation!");
      
    } catch (error: unknown) {
      console.error("❌ Error sending email:", error);
      setSubmitStatus("error");
      
      let errorMessage = "❌ Error sending message. ";
      
      if (error instanceof Error) {
        if (error.message.includes("FAILED")) {
          errorMessage = "📧 Email sending failed. Please try again or contact directly.";
        } else if (error.message.includes("network")) {
          errorMessage = "🌐 Network error. Please check your connection and try again.";
        } else {
          errorMessage += "Please try again or contact directly.";
        }
      }
      
      alert(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: Mail,
      label: "Primary Email",
      value: "shamiur.sunny@gmail.com",
      link: "mailto:shamiur.sunny@gmail.com"
    },
    {
      icon: Mail,
      label: "Business Email",
      value: "shamiur@engineer.com",
      link: "mailto:shamiur@engineer.com"
    },
    {
      icon: Phone,
      label: "WhatsApp",
      value: "+880 1737 394735",
      link: "https://wa.me/8801737394735"
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Chittagong, Bangladesh",
      link: "#"
    }
  ];

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="py-20 bg-muted/30"
    >
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Get In Touch</h2>
          <p className="text-muted-foreground text-lg">
            Let's collaborate on your next Full Stack, DevSecOps, or Data Science project
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className={`${isVisible ? "animate-in slide-in-from-left duration-700" : "opacity-0"}`}>
              <h3 className="text-2xl font-semibold mb-6">Let's Build Something Amazing</h3>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                As a Full Stack Developer, DevSecOps Engineer, and Data Scientist, I bring a unique 
                combination of skills to tackle complex technical challenges. Whether you need a secure 
                web application, automated deployment pipeline, or data-driven insights, I'm here to help 
                bring your vision to life.
              </p>
              
              <div className="space-y-6 mb-8">
                <div className="p-4 bg-card rounded-lg border">
                  <h4 className="font-semibold mb-2 text-primary">What I Can Help With:</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Full-stack web application development</li>
                    <li>• DevSecOps and cloud infrastructure setup</li>
                    <li>• Data science and machine learning projects</li>
                    <li>• Security auditing and compliance</li>
                    <li>• Automated CI/CD pipeline implementation</li>
                  </ul>
                </div>
              </div>
              
              <div className="space-y-6">
                {contactInfo.map((info, index) => {
                  const IconComponent = info.icon;
                  return (
                    <a
                      key={info.label}
                      href={info.link}
                      target={info.link.startsWith('http') ? '_blank' : '_self'}
                      rel={info.link.startsWith('http') ? 'noopener noreferrer' : ''}
                      className="flex items-center space-x-4 p-4 bg-card rounded-lg hover:shadow-md transition-shadow"
                    >
                      <div className="p-3 bg-primary/10 rounded-lg">
                        <IconComponent className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">{info.label}</p>
                        <p className="font-medium">{info.value}</p>
                      </div>
                    </a>
                  );
                })}
              </div>

              {/* ✅ Setup Complete Status */}
              <div className="mt-8 space-y-4">
                <div className="p-4 bg-green-50 dark:bg-green-950/20 rounded-lg border border-green-200 dark:border-green-800">
                  <h4 className="font-medium text-green-800 dark:text-green-200 mb-2">🎉 Professional Portfolio Ready!</h4>
                  <div className="text-sm text-green-600 dark:text-green-300">
                    <p>✅ Full Stack Developer expertise showcased</p>
                    <p>✅ DevSecOps engineering capabilities highlighted</p>
                    <p>✅ Data science projects and skills displayed</p>
                    <p className="font-medium mt-2">🚀 Ready for shamiur.com deployment!</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className={`${isVisible ? "animate-in slide-in-from-right duration-700" : "opacity-0"}`}>
              <form onSubmit={handleSubmit} className="bg-card p-6 rounded-xl shadow-sm border">
                <h3 className="text-xl font-semibold mb-6">Send Message</h3>
                
                <div className="space-y-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium mb-2">
                      Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      disabled={isSubmitting}
                      className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors disabled:opacity-50"
                      placeholder="Your name"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      disabled={isSubmitting}
                      className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors disabled:opacity-50"
                      placeholder="your@email.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium mb-2">
                      Project Type
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange as any}
                      disabled={isSubmitting}
                      className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors disabled:opacity-50"
                    >
                      <option value="">Select project type...</option>
                      <option value="Full Stack Development">Full Stack Development</option>
                      <option value="DevSecOps Engineering">DevSecOps Engineering</option>
                      <option value="Data Science Project">Data Science Project</option>
                      <option value="Cloud Infrastructure">Cloud Infrastructure</option>
                      <option value="Security Audit">Security Audit</option>
                      <option value="Consultation">Consultation</option>
                    </select>
                  </div>
                  
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium mb-2">
                      Project Details *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      disabled={isSubmitting}
                      rows={5}
                      className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors resize-none disabled:opacity-50"
                      placeholder="Tell me about your project requirements, timeline, and goals..."
                    />
                  </div>
                  
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 size={16} className="animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <Send size={16} />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>

                  {submitStatus === "success" && (
                    <div className="p-3 bg-green-50 dark:bg-green-950/20 rounded-lg border border-green-200 dark:border-green-800">
                      <p className="text-sm text-green-600 dark:text-green-300 text-center">
                        🎉 Message sent successfully! Check your Gmail.
                      </p>
                    </div>
                  )}

                  {submitStatus === "error" && (
                    <div className="p-3 bg-red-50 dark:bg-red-950/20 rounded-lg border border-red-200 dark:border-red-800">
                      <p className="text-sm text-red-600 dark:text-red-300 text-center">
                        ❌ Failed to send message. Please try again or contact directly.
                      </p>
                    </div>
                  )}

                  {/* Professional Services Info */}
                  <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-950/20 rounded-lg border border-blue-200 dark:border-blue-800">
                    <h4 className="font-medium text-blue-800 dark:text-blue-200 mb-2 text-sm">💼 Professional Services</h4>
                    <div className="text-xs text-blue-600 dark:text-blue-300">
                      <p>📧 shamiur.sunny@gmail.com (Primary)</p>
                      <p>💼 shamiur@engineer.com (Business)</p>
                      <p>📱 Available for remote consultations worldwide</p>
                      <p className="mt-1 font-medium">Ready to discuss your next project!</p>
                    </div>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;