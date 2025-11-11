"use client";

import { Github, Linkedin, Mail, Heart, Twitter } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      icon: Github,
      label: "GitHub",
      href: "https://github.com",
      color: "hover:text-gray-900 dark:hover:text-gray-100"
    },
    {
      icon: Linkedin,
      label: "LinkedIn", 
      href: "https://linkedin.com",
      color: "hover:text-blue-600"
    },
    {
      icon: Twitter,
      label: "Twitter",
      href: "https://twitter.com",
      color: "hover:text-blue-400"
    },
    {
      icon: Mail,
      label: "Primary Email",
      href: "mailto:shamiur.sunny@gmail.com",
      color: "hover:text-red-500"
    }
  ];

  const quickLinks = [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" }
  ];

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId.replace("#", ""));
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-background border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <button
              onClick={scrollToTop}
              className="text-2xl font-bold hover:text-primary transition-colors"
            >
              Shamiur Rashid Sunny
            </button>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Full Stack Developer & Software Engineer from Chittagong, Bangladesh. 
              Building exceptional digital experiences with modern technologies.
            </p>
            <div className="space-y-1 text-xs text-muted-foreground">
              <p>📧 shamiur@engineer.com</p>
              <p>📱 +880 1737 394735</p>
              <p>📍 Chittagong, Bangladesh</p>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-semibold">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-muted-foreground hover:text-primary transition-colors text-sm"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links */}
          <div className="space-y-4">
            <h3 className="font-semibold">Connect</h3>
            <div className="flex space-x-4">
              {socialLinks.map((social) => {
                const IconComponent = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`p-2 rounded-lg bg-muted hover:bg-primary/10 transition-colors ${social.color}`}
                    aria-label={social.label}
                  >
                    <IconComponent size={20} />
                  </a>
                );
              })}
            </div>
            
            {/* Contact Info */}
            <div className="mt-4 space-y-2 text-sm">
              <p className="font-medium text-primary">Get in touch:</p>
              <a 
                href="https://wa.me/8801737394735" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors block"
              >
                📱 WhatsApp: +880 1737 394735
              </a>
              <a 
                href="mailto:shamiur@engineer.com"
                className="text-muted-foreground hover:text-primary transition-colors block"
              >
                📧 shamiur@engineer.com
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-muted-foreground text-sm flex items-center">
              © {currentYear} Shamiur Rashid Sunny. Made with{' '}
              <Heart size={16} className="mx-1 text-red-500" />
              and passion for code.
            </p>
            <div className="text-muted-foreground text-sm text-center md:text-right">
              <p>Built with Next.js & Tailwind CSS</p>
              <p className="text-xs">Ready for shamiur.com deployment</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;