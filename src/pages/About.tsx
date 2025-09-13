import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin, GraduationCap, Briefcase } from "lucide-react";

const About = () => {
  const skills = [
    {
      category: "Frontend",
      items: ["React", "TypeScript", "Tailwind CSS", "JavaScript"],
    },
    {
      category: "Backend",
      items: ["Node.js", "Express", "ASP.NET/C#", "PHP/LARAVEL", "JAVA"],
    },
    {
      category: "Database",
      items: ["MySql", "MongoDB", "Firebase", "SQLServer"],
    },
    { category: "Tools", items: ["Git", "Docker", "VS Code", "Swagger"] },
  ];

  const timeline = [
    {
      type: "education",
      title: "Bachelor Science Information Technology Student",
      organization: "Eastern Samar State University GUIUAN Eastern Samar",
      period: "2020 - 2025",
      description:
        "Learning Information technology basic fundamentals and OOP.",
    },
    {
      type: "experience",
      title:
        "I Have No Experience Yet But I Have have some Systems and My Capstone Project",
      organization: "None",
      period: "None",
      description:
        "Developed responsive web applications using React and JavaScript.",
    },
  ];

  return (
    <div className="pt-20 pb-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
            About Me
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Passionate developer with a love for creating Systems, functional
            web applications. Always eager to learn new technologies and solve
            complex problems to gain more knowledge about Development.
          </p>
        </div>

        {/* Profile + Skills/Timeline Section */}
        <div className="grid lg:grid-cols-3 gap-12 items-start">
          {/* Profile Image Section */}
          <div className="flex justify-center lg:justify-start">
            <img
              src="../../public/CamScanner 11-21-2023 07.27_1.jpg"
              alt="Profile"
              className="w-64 h-64 object-cover rounded-2xl shadow-lg border-4 border-blue-500"
            />
          </div>

          {/* Skills Section */}
          <div className="lg:col-span-1">
            <h2 className="text-2xl font-bold mb-8 text-center lg:text-left">
              Skills & Technologies
            </h2>
            <div className="space-y-6">
              {skills.map((skillGroup) => (
                <div key={skillGroup.category} className="skill-card">
                  <h3 className="text-lg font-semibold mb-4 text-accent">
                    {skillGroup.category}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {skillGroup.items.map((skill) => (
                      <Badge
                        key={skill}
                        variant="secondary"
                        className="bg-hero-primary/20 text-accent border-0"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Fun Facts */}
            <div className="mt-8 skill-card">
              <h3 className="text-lg font-semibold mb-4 text-accent">
                Fun Facts
              </h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>• Love Coding at Night with coffee ☕</li>
                <li>• Favorite tech stack: React + JavaScript + Tailwind</li>
                <li>
                  • Favorite backend Languages: Node.js + Express + ASP.NET +
                  PHP Laravel
                </li>
                <li>• Always learning something new 📚</li>
                <li>• Dream project: Building the next big thing 🚀</li>
              </ul>
            </div>
          </div>

          {/* Timeline Section */}
          <div className="lg:col-span-1">
            <h2 className="text-2xl font-bold mb-8 text-center lg:text-left">
              Education & Experience
            </h2>
            <div className="space-y-6">
              {timeline.map((item, index) => (
                <Card key={index} className="project-card border-0">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="p-2 rounded-lg bg-gradient-accent">
                        {item.type === "education" ? (
                          <GraduationCap className="w-4 h-4 text-white" />
                        ) : (
                          <Briefcase className="w-4 h-4 text-white" />
                        )}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-lg mb-1">
                          {item.title}
                        </h3>
                        <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-2">
                          <span className="flex items-center">
                            <MapPin className="w-3 h-3 mr-1" />
                            {item.organization}
                          </span>
                          <span className="flex items-center">
                            <Calendar className="w-3 h-3 mr-1" />
                            {item.period}
                          </span>
                        </div>
                        <p className="text-muted-foreground">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
