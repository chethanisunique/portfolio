import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const Hero = () => {
  return (
    <section className="section-container min-h-[90vh] flex items-center justify-center py-12">
      <div className="flex flex-col items-center text-center space-y-8 max-w-4xl mx-auto px-4">
        {/* Circular Profile Image */}
        <div className="relative w-48 h-48 md:w-56 md:h-56 mb-8">
          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-primary to-blue-600 p-1">
            <div className="h-full w-full rounded-full bg-background p-1 overflow-hidden">
              <div className="relative h-full w-full rounded-full overflow-hidden border-2 border-muted-foreground/20">
                <img
                  src="/profile.png"
                  alt="Chaitanya A M"
                  className="absolute inset-0 w-full h-full object-cover"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    // If .png fails, try .jpg
                    if (target.src.endsWith('.png')) {
                      target.src = '/profile.jpg';
                    } else {
                      // If both fail, use a placeholder
                      target.src = `https://ui-avatars.com/api/?name=Chaitanya+A+M&background=random`;
                    }
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">
            CHAITANYA A M
          </h1>
          <h2 className="text-lg md:text-xl font-medium text-muted-foreground">
            AI & Data Science Student | Aspiring ML Engineer
          </h2>
        </div>
        
        <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
          Passionate about machine learning, deep learning, and building intelligent systems. 
          Currently pursuing my education in AI & Data Science while working on projects that make an impact.
        </p>
        
        <div className="pt-4 flex flex-col sm:flex-row gap-4 justify-center">
          <a href="#projects">
            <Button className="gap-2 group">
              View My Work
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </a>
          <a href="#contact">
            <Button variant="outline" className="gap-2">
              Get In Touch
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;