import { Button } from "@/components/ui/button";
import { Github, Linkedin, Mail, Download, Facebook } from "lucide-react";
import { Link } from "react-router-dom";
import TypingAnimation from "./ui/typingAnimation";

const HeroSection = () => {
  const socialLinks = [
    { icon: Github, href: "https://github.com/RodelPaano/", label: "GitHub" },
    {
      icon: Facebook,
      href: "https://web.facebook.com/rodelmacawile.paano",
      label: "faceBook",
    },
    { icon: Mail, href: "mailto:your.rodel09paano@gmail.com", label: "Email" },
  ];

  const handleDownloadCV = () => {
    // This would typically download your actual CV file
    console.log("Downloading CV...");
  };

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-hero opacity-90" />
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-64 h-64 bg-hero-primary/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-hero-secondary/20 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="container mx-auto px-4 text-center relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Hero Image/Avatar Placeholder */}
          <div className="w-32 h-32 mx-auto mb-8 rounded-full bg-gradient-accent shadow-glow float-animation">
            <div className="w-full h-full rounded-full border-4 border-white/20 flex items-center justify-center text-4xl font-bold text-white">
              👨‍💻
            </div>
          </div>

          {/* Main Heading with Typing Effect */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6">
            <span className="text-4xl font-bold text-primary block">
              <TypingAnimation
                strings={['"Hi!"', "I'm Rodel."]}
                autoStart={true}
              />
            </span>
            <span className="gradient-text block">Aspiring Developer</span>
            <br />
            <span className="text-2xl md:text-3xl lg:text-4xl font-normal text-muted-foreground typing-animation block">
              Web Developer | Problem Solver
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed">
            Passionate about creating System, functional web applications.
            Always learning, always growing, always coding.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button onClick={handleDownloadCV} className="hero-button group">
              <Download className="w-4 h-4 mr-2 group-hover:animate-bounce" />
              Download CV
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link to="/projects">View My Work</Link>
            </Button>
          </div>

          {/* Social Links */}
          <div className="flex justify-center space-x-6">
            {socialLinks.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full glass-card hover:scale-110 transition-all duration-300 group"
                aria-label={label}
              >
                <Icon className="w-5 h-5 text-muted-foreground group-hover:text-accent transition-colors" />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="w-6 h-10 border border-white/20 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/40 rounded-full animate-bounce mt-2" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
