import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Github, ExternalLink, Filter } from "lucide-react";

const Projects = () => {
  const [filter, setFilter] = useState("All");

  const projects = [
    {
      id: 1,
      title: "E-Commerce Platform",
      description: "A full-stack e-commerce solution with payment integration, user authentication, and admin dashboard.",
      category: "Web",
      techStack: ["React", "Node.js", "PostgreSQL", "Stripe"],
      image: "/placeholder.svg",
      github: "https://github.com/username/project1",
      live: "https://project1.demo.com",
      featured: true
    },
    {
      id: 2,
      title: "Task Management App",
      description: "A collaborative task management application with real-time updates and team collaboration features.",
      category: "Web",
      techStack: ["React", "TypeScript", "Firebase", "Tailwind"],
      image: "/placeholder.svg",
      github: "https://github.com/username/project2",
      live: "https://project2.demo.com",
      featured: false
    },
    {
      id: 3,
      title: "Portfolio Website",
      description: "A responsive portfolio website showcasing projects and skills with modern design and animations.",
      category: "Web",
      techStack: ["React", "Vite", "Tailwind CSS", "Framer Motion"],
      image: "/placeholder.svg",
      github: "https://github.com/username/portfolio",
      live: "https://portfolio.demo.com",
      featured: true
    },
    {
      id: 4,
      title: "REST API Service",
      description: "A scalable REST API with authentication, rate limiting, and comprehensive documentation.",
      category: "Backend",
      techStack: ["Node.js", "Express", "MongoDB", "JWT"],
      image: "/placeholder.svg",
      github: "https://github.com/username/api",
      live: null,
      featured: false
    }
  ];

  const categories = ["All", "Web", "Mobile", "Backend"];
  
  const filteredProjects = filter === "All" 
    ? projects 
    : projects.filter(project => project.category === filter);

  return (
    <div className="pt-20 pb-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
            My Projects
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A collection of projects I've built while learning and exploring different technologies.
            Each project represents a step in my journey as a developer.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex justify-center mb-12">
          <div className="flex items-center space-x-2 glass-card p-2 rounded-xl">
            <Filter className="w-4 h-4 text-muted-foreground mr-2" />
            {categories.map((category) => (
              <Button
                key={category}
                variant={filter === category ? "default" : "ghost"}
                size="sm"
                onClick={() => setFilter(category)}
                className={filter === category ? "bg-gradient-accent text-white" : ""}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <Card key={project.id} className="project-card group border-0 overflow-hidden">
              {/* Project Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
                {project.featured && (
                  <Badge className="absolute top-4 left-4 bg-gradient-accent text-white border-0">
                    Featured
                  </Badge>
                )}
              </div>

              <CardHeader className="pb-4">
                <CardTitle className="text-xl mb-2">
                  {project.title}
                </CardTitle>
                <p className="text-muted-foreground text-sm">
                  {project.description}
                </p>
              </CardHeader>

              <CardContent className="pt-0">
                {/* Tech Stack */}
                <div className="mb-6">
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <Badge
                        key={tech}
                        variant="secondary"
                        className="bg-hero-primary/20 text-accent border-0 text-xs"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-3">
                  <Button variant="outline" size="sm" asChild className="flex-1">
                    <a href={project.github} target="_blank" rel="noopener noreferrer">
                      <Github className="w-4 h-4 mr-2" />
                      Code
                    </a>
                  </Button>
                  {project.live && (
                    <Button size="sm" asChild className="flex-1 bg-gradient-accent text-white border-0">
                      <a href={project.live} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="w-4 h-4 mr-2" />
                        Live Demo
                      </a>
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-16">
            <div className="w-32 h-32 mx-auto mb-4 rounded-full bg-gradient-accent/20 flex items-center justify-center">
              <Filter className="w-16 h-16 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-semibold mb-2">No projects found</h3>
            <p className="text-muted-foreground">
              Try adjusting your filter or check back later for more projects.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Projects;