import { Card } from "@/components/ui/card";
import { GraduationCap, Gamepad2 } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="section-container">
      <h2 className="section-title">About Me</h2>
      <Card className="p-8 md:p-12">
        <div className="space-y-8">
          <div className="space-y-6">
            <h3 className="text-2xl font-bold">Hello! I'm Chaitanya</h3>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                I'm a third-year BE student in Artificial Intelligence & Data Science at Global Academy of Technology. 
                My passion lies in Machine Learning and Automation Engineering, where I'm constantly exploring new technologies 
                and frameworks to build intelligent systems.
              </p>
              <p>
                When I'm not coding or studying, you can find me playing video games, watching anime, or hitting the gym. 
                I'm also a tech enthusiast who loves keeping up with the latest gadgets and automation tools.
              </p>
            </div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 pt-4">
            <div>
              <h4 className="font-semibold mb-4 flex items-center gap-2 text-lg">
                <GraduationCap className="h-5 w-5 text-primary" />
                Education
              </h4>
              <div className="pl-7 space-y-2">
                <p className="font-medium">BE in AI & Data Science</p>
                <p className="text-sm text-muted-foreground">Global Academy of Technology • 2023 - 2027</p>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4 flex items-center gap-2 text-lg">
                <Gamepad2 className="h-5 w-5 text-primary" />
                Hobbies & Interests
              </h4>
              <div className="flex flex-wrap gap-2 pl-7">
                {['Gaming', 'Anime', 'Fitness', 'Tech Gadgets', 'Automation'].map((hobby) => (
                  <span 
                    key={hobby}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-muted text-sm"
                  >
                    {hobby}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Card>
    </section>
  );
};

export default About;
