import { Card } from "@/components/ui/card";
import { Brain, Database, GitBranch, Users, MessageSquare, Target, Clock, Award, Cpu } from "lucide-react";

const Skills = () => {
  const skills = {
    technical: [
      { name: "Neural Networks", icon: <Brain className="h-4 w-4" /> },
      { name: "NLP", icon: <MessageSquare className="h-4 w-4" /> },
      { name: "Deep Learning", icon: <Cpu className="h-4 w-4" /> },
      { name: "Machine Learning", icon: <Brain className="h-4 w-4" /> },
      { name: "Data Science", icon: <Database className="h-4 w-4" /> },
      { name: "n8n", icon: <GitBranch className="h-4 w-4" /> },
    ],
    soft: [
      { name: "Leadership", icon: <Award className="h-4 w-4" /> },
      { name: "Teamwork", icon: <Users className="h-4 w-4" /> },
      { name: "Communication", icon: <MessageSquare className="h-4 w-4" /> },
      { name: "Problem Solving", icon: <Target className="h-4 w-4" /> },
      { name: "Time Management", icon: <Clock className="h-4 w-4" /> },
    ]
  };

  return (
    <section id="skills" className="section-container">
      <h2 className="section-title">Skills</h2>
      <div className="grid md:grid-cols-2 gap-6">
        {/* Technical Skills */}
        <Card className="p-6">
          <div className="flex items-center gap-2 mb-4">
            <Cpu className="h-5 w-5 text-primary" />
            <h3 className="text-xl font-semibold">Technical Skills</h3>
          </div>
          <div className="flex flex-wrap gap-3">
            {skills.technical.map((skill) => (
              <div 
                key={skill.name}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-muted text-sm font-medium"
              >
                {skill.icon}
                {skill.name}
              </div>
            ))}
          </div>
        </Card>

        {/* Soft Skills */}
        <Card className="p-6">
          <div className="flex items-center gap-2 mb-4">
            <Users className="h-5 w-5 text-primary" />
            <h3 className="text-xl font-semibold">Soft Skills</h3>
          </div>
          <div className="flex flex-wrap gap-3">
            {skills.soft.map((skill) => (
              <div 
                key={skill.name}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-muted text-sm font-medium"
              >
                {skill.icon}
                {skill.name}
              </div>
            ))}
          </div>
        </Card>
      </div>
    </section>
  );
};

export default Skills;
