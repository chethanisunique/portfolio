import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Github, ExternalLink } from "lucide-react";

const Projects = () => {
  const projects = [
    {
      title: "Plant Leaf Health Analysis",
      description: "A mini project where a plant's leaf is uploaded and identified. A Grad-CAM heatmap maps the affected spots, followed by a detailed role-based analysis (farmer, researcher, consumer). An AI chatbot is included for conversation, and users can track day-to-day analysis by re-uploading images.",
      imageUrl: "/plant.png",
      githubUrl: "https://github.com/chethanisunique/Plant_Disease_Detection",
      demoUrl: "",
    },
    {
      title: "AI Meeting Audio Transcripter",
      description: "A mini-project that processes meeting audio files to generate summaries and full transcripts, ensuring users never miss important details from their meetings.",
      imageUrl: "/zoom.png",
      githubUrl: "https://github.com/chethanisunique/ZoomTranscript",
      demoUrl: "",
    },
  ];

  return (
    <section id="projects" className="section-container">
      <h2 className="section-title">Projects</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        {projects.map((project, i) => (
          <Card key={i} className="card-hover flex flex-col">
            <CardHeader>
              <div className="aspect-video bg-muted rounded-md mb-4 overflow-hidden">
                <img 
                  src={project.imageUrl}
                  alt={project.title}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    if (project.imageUrl.endsWith('.png')) {
                      target.src = project.imageUrl.replace('.png', '.jpg');
                    } else {
                      target.style.display = 'none'; // Hide if both fail
                    }
                  }}
                />
              </div>
              <h3 className="text-xl font-semibold">{project.title}</h3>
            </CardHeader>
            <CardContent className="flex-1">
              <p className="text-muted-foreground">
                {project.description}
              </p>
            </CardContent>
            <CardFooter className="flex gap-2">
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="flex-1">
                <Button variant="outline" size="sm" className="w-full">
                  <Github className="h-4 w-4 mr-2" />
                  GitHub
                </Button>
              </a>
              {project.demoUrl && (
                <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="flex-1">
                  <Button variant="outline" size="sm" className="w-full">
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Demo
                  </Button>
                </a>
              )}
            </CardFooter>
          </Card>
        ))}
      </div>
    </section>
  );
};

export default Projects;
