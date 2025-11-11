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
      
      // EmailJS configuration
      const serviceId = "service_6t12iva"; // ✅ Your actual Service ID
      const templateId = "template_contact"; // ❌ Need Template ID from you
      const publicKey = "YOUR_PUBLIC_KEY"; // ❌ Need Public Key from you

      // Check if EmailJS is properly configured
      if (publicKey === "YOUR_PUBLIC_KEY" || templateId === "template_contact") {
        throw new Error("EmailJS not fully configured - please provide Template ID and Public Key");
      }

      const templateParams = {
        from_name: formData.name,
        from_email: formData.email,
        subject: formData.subject || "Portfolio Contact Form",
        message: formData.message,
        to_email: "shamiur.sunny@gmail.com"
      };

      // Initialize EmailJS
      emailjs.init(publicKey);

      // Send the email
      const response = await emailjs.send(serviceId, templateId, templateParams) as EmailJSResponseStatus;
      
      console.log("Email sent successfully:", response);
      setSubmitStatus("success");
      setFormData({ name: "", email: "", subject: "", message: "" });
      
      // Show success message
      alert("🎉 Success! Message sent to shamiur.sunny@gmail.com");
      
    } catch (error: unknown) {
      console.error("Error sending email:", error);
      setSubmitStatus("error");
      
      let errorMessage = "❌ Error sending message. ";
      
      if (error instanceof Error && error.message?.includes("not fully configured")) {
        errorMessage = "📧 EmailJS setup incomplete. Please complete steps 3 & 4 below.";
      } else if (error instanceof Error && error.message?.includes("not configured")) {
        errorMessage += "Please follow the EmailJS setup instructions first.";
      } else {
        errorMessage += "Please try again or contact directly at shamiur.sunny@gmail.com";
      }
      
      alert(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "shamiur.sunny@gmail.com",
      link: "mailto:shamiur.sunny@gmail.com"
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+880 123 456 7890",
      link: "tel:+8801234567890"
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Dhaka, Bangladesh",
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
            Have a project in mind? Let's work together
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className={`${isVisible ? "animate-in slide-in-from-left duration-700" : "opacity-0"}`}>
              <h3 className="text-2xl font-semibold mb-6">Let's Talk</h3>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                I'm always interested in hearing about new opportunities and exciting projects. 
                Whether you have a question, want to collaborate, or just want to say hi, 
                feel free to reach out!
              </p>
              
              <div className="space-y-6">
                {contactInfo.map((info, index) => {
                  const IconComponent = info.icon;
                  return (
                    <a
                      key={info.label}
                      href={info.link}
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

              {/* Setup Progress */}
              <div className="mt-8 space-y-4">
                <div className="p-4 bg-green-50 dark:bg-green-950/20 rounded-lg border border-green-200 dark:border-green-800">
                  <h4 className="font-medium text-green-800 dark:text-green-200 mb-2">✅ Step 1 Complete: Gmail Service Connected</h4>
                  <p className="text-sm text-green-600 dark:text-green-300">
                    Service ID: <code>service_6t12iva</code>
                  </p>
                </div>

                <div className="p-4 bg-yellow-50 dark:bg-yellow-950/20 rounded-lg border border-yellow-200 dark:border-yellow-800">
                  <h4 className="font-medium text-yellow-800 dark:text-yellow-200 mb-2">⏳ Next Steps Required</h4>
                  <div className="text-sm text-yellow-600 dark:text-yellow-300 space-y-2">
                    <p><strong>Step 3:</strong> Create Email Template (get Template ID)</p>
                    <p><strong>Step 4:</strong> Get Public Key</p>
                    <p>See setup instructions below ↓</p>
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
                      Subject
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      disabled={isSubmitting}
                      className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors disabled:opacity-50"
                      placeholder="What is this about?"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium mb-2">
                      Message *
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
                      placeholder="Tell me about your project..."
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

                  {submitStatus === "error" && (
                    <p className="text-sm text-red-600 text-center">
                      Configuration incomplete. Please complete EmailJS setup.
                    </p>
                  )}

                  {/* EmailJS Setup Instructions */}
                  <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-950/20 rounded-lg border border-blue-200 dark:border-blue-800">
                    <h4 className="font-medium text-blue-800 dark:text-blue-200 mb-2 text-sm">📧 Complete EmailJS Setup</h4>
                    <div className="text-xs text-blue-600 dark:text-blue-300 space-y-2">
                      <p><strong>Step 3:</strong> Create Email Template</p>
                      <ol className="list-decimal list-inside space-y-1 ml-2">
                        <li>Go to EmailJS Dashboard → Email Templates</li>
                        <li>Click "Create New Template"</li>
                        <li>Name: "Portfolio Contact"</li>
                        <li>Subject: "New Portfolio Contact from {'{'}from_name{'}'}"</li>
                        <li>To Email: "shamiur.sunny@gmail.com"</li>
                        <li>Copy the Template ID (e.g., template_xyz789)</li>
                      </ol>
                      
                      <p className="mt-2"><strong>Step 4:</strong> Get Public Key</p>
                      <ol className="list-decimal list-inside space-y-1 ml-2">
                        <li>Go to Dashboard → Account</li>
                        <li>Copy Public Key (e.g., user_abc123)</li>
                      </ol>
                      
                      <p className="mt-2">Once you have both, message me and I'll update the code!</p>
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